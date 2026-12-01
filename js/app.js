/* Puts the page together and drives it from the scroll position.

   Two layouts share the same parts:
   - "cine": wide screens. Sections are pinned and choreographed by scroll.
   - "flat": phones, short windows and reduced motion. A normal stacked page. */
(function () {
  const { el, css, clamp, lerp, span, map, ease, Spring, mix, hexToRgb } = window.Core;
  const Parts = window.Parts;
  const data = window.PORTFOLIO;
  const root = document.getElementById('app');
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const cineQuery = matchMedia('(min-width: 900px) and (min-height: 500px)');

  const MENU = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'offerings', label: 'My Offerings' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact Me' },
  ];
  /* Notch look per stop: [menu id, icon, colour] */
  const LOOK = {
    home: ['home', 'home', '#A5C244'],
    about: ['about', 'about', '#C5FA85'],
    offer0: ['offerings', 'offerings', '#5A976C'],
    offer1: ['offerings', 'offerings', '#5A9782'],
    offer2: ['offerings', 'offerings', '#43898A'],
    projects: ['projects', 'projects', '#43898A'],
    experience: ['experience', 'experience', '#3D8FB0'],
    contact: ['contact', 'contact', '#2A7B9B'],
  };

  const blurOf = (px) => (px > 0.05 ? `blur(${px.toFixed(2)}px)` : 'none');

  /* About text lights up letter by letter. t runs 0..0.5. */
  function paintChars(chars, t) {
    const total = chars.length;
    chars.forEach((node, i) => {
      if (!node) return;
      const level = t >= 0.5 ? 1 : clamp((t - (i / Math.max(total - 1, 1)) * 0.472) / 0.028);
      const step = Math.round(level * 8);
      if (node._level === step) return;
      node._level = step;
      node.style.setProperty('--lit', (step / 8).toFixed(3));
    });
  }

  /* =================================================================
     Cinematic layout
     ================================================================= */
  function buildCine() {
    const cleanups = [];
    const abort = new AbortController();
    const hero = Parts.hero();
    const about = Parts.about();
    const cards = data.offerings.items.map(Parts.card);
    const pitches = data.offerings.items.map(Parts.pitch);
    const cycles = pitches.map((p) => Parts.glowCycle(p.words));
    const intro = Parts.projectsIntro();
    const projects = data.projects.map(Parts.project);
    const xp = Parts.experience();
    const footer = Parts.footer();
    const N = projects.length;

    /* Phase lengths, in percent of the viewport height. */
    const LEN = { off: 1000, curtain: 130, intro: 110, gallery: N * 150, xpIn: 100, xpHold: 90, foot: 110 };
    const AT = {};
    let total = 0;
    for (const [k, v] of Object.entries(LEN)) { AT[k] = total; total += v; }

    const offeringsTitle = el('h2', {}, data.offerings.heading);
    const cardWraps = cards.map((c, i) => el('div', { class: 'beat', style: { 'z-index': 10 + i * 20 } }, c.node));
    const pitchWraps = pitches.map((p, i) => el('div', { class: 'beat', style: { 'z-index': 20 + i * 20 } }, p.node));
    const panel = el('div', { class: 'panel' }, el('div', { class: 'panel-title' }, offeringsTitle),
      cardWraps.map((c, i) => [c, pitchWraps[i]]));

    const white = el('div', { class: 'layer bg-white' });
    const colour = el('div', { class: 'layer bg-colour' });
    const { grid, slab } = Parts.backdrop();
    const gallery = el('div', { class: 'layer gallery' }, projects.map((p) => p.node));
    const railButtons = projects.map((p, i) => el('li', {}, el('button', {
      type: 'button', 'aria-label': `Go to project ${i + 1}: ${data.projects[i].title}`,
      onclick: () => goProject(i),
    }, el('b', {}, String(i + 1).padStart(2, '0')), el('span', {}, data.projects[i].title))));
    const railCount = el('p', { class: 'rail-count' }, '');
    const rail = el('nav', { class: 'rail', 'aria-label': 'Project index' },
      el('div', {}, el('p', {}, 'Jump'), el('ul', {}, railButtons), railCount));
    const lift = el('div', { class: 'layer lift' }, white, colour, grid, slab, intro.node, gallery, rail, xp.node);
    const world = el('div', { class: 'layer world' }, footer.node, lift);
    const pin = el('div', { class: 'pin' }, world, panel);
    const stage = el('section', { class: 'stage', style: { height: `${total + 100}vh` } }, pin);

    const aboutWrap = el('section', { id: 'about', class: 'about' }, about.node);
    const main = el('main', {}, el('div', { class: 'opening' }, hero.node, aboutWrap), stage);
    root.append(main, footer.bubble);

    /* ----- scrolling ----- */
    const lenis = new window.Lenis({ lerp: 0.16, virtualScroll: onWheel });
    let vh = innerHeight, vw = innerWidth, stageTop = 0;
    const measure = () => {
      vh = innerHeight; vw = document.documentElement.clientWidth;
      stageTop = stage.getBoundingClientRect().top + scrollY;
    };
    measure();
    addEventListener('resize', measure, { signal: abort.signal });

    /** Scroll position for a point `u` (in vh percent) along the stage. */
    const yAt = (u) => stageTop + (u / 100) * vh;
    const projectY = (i) => yAt(AT.gallery + ((i + 0.5) / N) * LEN.gallery);
    const experienceY = () => yAt(AT.xpHold + LEN.xpHold * 0.4);
    const introY = () => yAt(AT.intro + LEN.intro * 0.85);

    const gate = { busy: false, armed: true, lastWheel: 0, lastSize: 0, since: 0, release: 0 };
    function glide(y, duration = 0.85) {
      gate.busy = true; gate.armed = false; gate.since = performance.now();
      clearTimeout(gate.release);
      gate.release = setTimeout(() => (gate.busy = false), duration * 1000 + 120);
      lenis.scrollTo(y, { duration, lock: true, force: true, easing: ease.inOut, onComplete: () => (gate.busy = false) });
    }
    const goProject = (i) => glide(projectY(clamp(i, 0, N - 1)));

    /** Moves one project forwards or back. Returns false when normal scrolling should happen. */
    function stepGallery(dir) {
      const u = ((scrollY - stageTop) / vh) * 100;
      const afterCurtain = u > AT.intro + 1;
      if (!afterCurtain || u >= AT.xpIn - 1) return false;
      if (u < AT.gallery - 1) {
        if (dir > 0 && u > AT.intro + LEN.intro * 0.45) { goProject(0); return true; }
        return false;
      }
      const q = ((u - AT.gallery) / LEN.gallery) * N - 0.5; // 0 = centre of first project
      const next = dir > 0 ? Math.floor(q + 0.03) + 1 : Math.ceil(q - 0.03) - 1;
      if (next >= N) glide(experienceY(), 1.1);
      else if (next < 0) glide(introY(), 0.8);
      else goProject(next);
      return true;
    }

    /* One wheel flick or trackpad swipe moves exactly one project. */
    function onWheel({ deltaY, event }) {
      if (!event.type.includes('wheel') || event.ctrlKey) return true;
      const now = performance.now();
      const size = Math.abs(deltaY);
      // A new gesture: a pause, a fresh push after momentum faded, or a mouse wheel still being turned.
      const settled = now - gate.since;
      if (now - gate.lastWheel > 160 || (settled > 1100 && size > gate.lastSize * 1.4 + 4) || (settled > 1500 && size >= 90 && size >= gate.lastSize)) gate.armed = true;
      gate.lastWheel = now;
      gate.lastSize = size;
      if (gate.busy) { event.preventDefault(); return false; }
      if (Math.abs(deltaY) < 4) return true;
      const u = ((scrollY - stageTop) / vh) * 100;
      const snapping = u >= AT.gallery - 1 && u < AT.xpIn - 1;
      if (snapping && !gate.armed) { event.preventDefault(); return false; } // leftover momentum
      if (stepGallery(Math.sign(deltaY))) { event.preventDefault(); return false; }
      return true;
    }

    addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('.notch, input, textarea')) return;
      const u = ((scrollY - stageTop) / vh) * 100;
      if (u < AT.gallery - 1 || u >= AT.xpIn - 1) return;
      if (/^[1-9]$/.test(e.key) && Number(e.key) <= N) { e.preventDefault(); goProject(Number(e.key) - 1); return; }
      const onControl = e.target.closest('a, button, [role=button]');
      const down = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey && !onControl);
      const up = e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !onControl);
      if (!down && !up) return;
      e.preventDefault();
      if (!gate.busy) stepGallery(down ? 1 : -1);
    }, { signal: abort.signal });

    /* Tabbing to something off screen scrolls the choreography to it. */
    main.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      const i = projects.findIndex((p) => p.node.contains(e.target));
      if (i >= 0 && Math.abs(scrollY - projectY(i)) > vh * 0.4) lenis.scrollTo(projectY(i), { immediate: true });
      else if (footer.node.contains(e.target)) lenis.scrollTo(yAt(total), { immediate: true });
    });

    const notch = window.Notch.create(MENU, (id) => {
      const y = {
        home: 0,
        about: vh,
        offerings: yAt(LEN.off * 0.125),
        projects: introY(),
        experience: experienceY(),
        contact: yAt(total),
      }[id];
      lenis.scrollTo(y, { duration: 1.4, easing: ease.inOut, force: true });
    });
    root.append(...notch.nodes);

    /* ----- motion state ----- */
    let mouseX = innerWidth / 2;
    addEventListener('mousemove', (e) => (mouseX = e.clientX), { passive: true, signal: abort.signal });
    const springs = {
      lean: new Spring(0, { stiffness: 80, damping: 5 }),
      orbit: new Spring(scrollY, { stiffness: 105, damping: 14, mass: 0.35 }),
      about: new Spring(scrollY, { stiffness: 70, damping: 28, mass: 0.65 }),
      title: new Spring(0, { stiffness: 220, damping: 45, mass: 0.3 }),
      curtain: new Spring(0, { stiffness: 100, damping: 32, mass: 0.45 }),
    };
    const rgbSprings = (hex) => hexToRgb(hex).map((v) => new Spring(v, { stiffness: 120, damping: 26, mass: 0.55 }));
    const first = data.projects[0];
    const tint = {
      bg: rgbSprings(first.bg), mesh: rgbSprings(first.mesh), a: rgbSprings(first.accent),
    };
    const born = performance.now();
    let last = born, raf = 0, activeProject = -1, shownProject = 0, swapTimer = 0, footerOpen = false;

    function frame(now) {
      raf = requestAnimationFrame(frame);
      lenis.raf(now);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const y = scrollY;
      const raw = y - stageTop;
      const u = clamp((raw / vh) * 100, 0, total);

      /* Hero */
      const heroVisible = y < vh * 2.05;
      css(hero.node, 'visibility', heroVisible ? 'visible' : 'hidden');
      if (heroVisible) {
        const k = clamp(y / (vh * 1.4));
        css(hero.inner, 'transform', `translateY(${(-140 * k).toFixed(1)}px) scale(${(1 - 0.05 * k).toFixed(4)})`);
        css(hero.inner, 'opacity', (1 - 0.6 * k).toFixed(3));
        springs.lean.set(6.5 - (mouseX / vw) * 13);
        css(hero.lean, 'transform', `skewX(${springs.lean.step(dt).toFixed(2)}deg)`);

        springs.orbit.set(y);
        const s = clamp(springs.orbit.step(dt) / (vh * 1.25));
        const spin = ease.expo(span((now - born) / 1000, 2.8, 11.8));
        const scale = clamp(vw / 1536, 0.62, 1.35);
        hero.rings.forEach((ring, r) => {
          const radius = (r ? 840 + 580 * s : 520 + 550 * s) * scale;
          const size = (r ? 240 + 250 * s : 155 + 150 * s) * scale;
          const blur = r ? 4 + 32 * s : 20 * s;
          css(ring.spin, 'transform', `rotate(${((r ? 280 : 230) * spin + (r ? 120 : 80) * s).toFixed(2)}deg)`);
          /* Circles are scaled, not resized, and blur moves in steps: both stay cheap to paint. */
          const base = (r ? 240 : 155) * scale;
          const grow = size / base;
          ring.circles.forEach((c, i) => {
            const a = (i / ring.circles.length) * Math.PI * 2;
            css(c, 'width', `${base.toFixed(1)}px`);
            css(c, 'height', `${base.toFixed(1)}px`);
            css(c, 'transform', `translate(-50%,-50%) translate(${(Math.cos(a) * radius).toFixed(1)}px,${(Math.sin(a) * radius).toFixed(1)}px) scale(${grow.toFixed(3)})`);
            css(c.firstChild, 'filter', blurOf(Math.round(blur / grow / 4) * 4));
          });
        });
      }

      /* About */
      springs.about.set(y);
      const ay = springs.about.step(dt) / vh;
      if (y < vh * 3.2) {
        const l = clamp(ay / 2);
        paintChars(about.chars, l);
        css(about.body, 'filter', blurOf(Math.round(map(l, [0, 0.1875, 0.25], [18, 4, 0]) / 2) * 2));
        css(about.body, 'opacity', (map(l, [0, 0.1125, 0.25], [0.15, 0.5, 1]) * map(ay / 3, [0.3, 0.9], [1, 0])).toFixed(3));
        css(about.body, 'transform', `translateY(${map(l, [0.78, 1], [0, -140]).toFixed(1)}px)`);
      }

      /* Offerings panel rises, then slides away like a curtain */
      const entry = clamp(1 + raw / vh);
      springs.title.set(entry * 0.62 + span(u, 0, 90) * 0.38);
      const titleT = springs.title.step(dt);
      springs.curtain.set(span(u, AT.curtain, AT.curtain + LEN.curtain));
      const curtain = clamp(springs.curtain.step(dt));
      const panelGone = curtain > 0.998;
      css(panel, 'visibility', panelGone ? 'hidden' : 'visible');
      if (!panelGone) {
        const round = lerp(Math.min(1000, vw * 0.55), 0, ease.inOut(entry));
        const side = (1 - Math.pow(1 - curtain, 2)) * 200;
        css(panel, 'border-radius', `${round.toFixed(0)}px ${Math.max(round, side).toFixed(0)}px ${side.toFixed(0)}px 0`);
        css(panel, 'transform', `translateX(${(-105 * curtain).toFixed(2)}%)`);
        css(offeringsTitle, 'transform', `translateX(${map(titleT, [0, 1], [-48, 50]).toFixed(2)}vw)`);
        css(offeringsTitle, 'opacity', map(titleT, [0.7, 0.94], [1, 0]).toFixed(3));
      }

      const P = span(u, 0, LEN.off);
      const beats = [
        { card: [0, 0.14], exit: [0.14, 0.2], text: [0.2, 0.3], out: [0.3, 0.34] },
        { card: [0.32, 0.48], exit: [0.48, 0.54], text: [0.54, 0.64], out: [0.64, 0.68] },
        { card: [0.66, 0.84], exit: [0.84, 0.9], text: [0.9, 1], out: null },
      ];
      beats.forEach((b, i) => {
        const c = cards[i];
        const p = span(P, ...b.card), x = span(P, ...b.exit);
        const gone = ease.inOut(x);
        const opacity = ease.out(span(p, 0, 0.3)) * (1 - gone);
        css(c.node, 'visibility', opacity > 0.002 ? 'visible' : 'hidden');
        if (opacity > 0.002) {
          const rise = (1 - ease.expo(span(p, 0, 0.6))) * 52 - 48 * gone;
          const dir = i % 2 ? -1 : 1;
          css(c.group, 'transform', `translate(${(dir * 1.6 * ease.out(span(p, 0, 0.45))).toFixed(2)}vw, ${rise.toFixed(2)}vh) scale(${(1 - 0.08 * gone).toFixed(4)})`);
          css(c.group, 'opacity', opacity.toFixed(3));
          css(c.group, 'filter', blurOf(14 * gone));
          const titleIn = ease.out(span(p, 0, 0.55));
          css(c.title, 'transform', `translate(-50%, ${(-24 - 60 * titleIn).toFixed(1)}%)`);
          const out = ease.out(span(p, 0, 0.62));
          css(c.number, 'transform', `translate(${(dir * (55 - 100 * out)).toFixed(1)}%, -50%)`);
          css(c.number, 'opacity', ease.out(span(p, 0, 0.22)).toFixed(3));
          c.mock.update(span(p, 0.12, 1));
        }

        const t = span(P, ...b.text);
        const leave = b.out ? span(P, ...b.out) : 0;
        const pitch = pitches[i];
        const seen = t > 0.001 && leave < 0.999 && !panelGone;
        css(pitch.node, 'visibility', seen ? 'visible' : 'hidden');
        cycles[i].set(seen && t > 0.18);
        if (seen) {
          css(pitch.node, 'opacity', (1 - leave).toFixed(3));
          css(pitch.node, 'transform', `translateY(${(-24 * leave).toFixed(1)}px)`);
          css(pitch.node, 'filter', blurOf(10 * leave));
          if (!b.out) css(pitch.stack, 'transform', `translateX(${(28 * curtain).toFixed(2)}vw)`);
          [[0.02, 0.2], [0.18, 0.38], [0.4, 0.62]].forEach(([from, to], n) => {
            const k = ease.out(span(t, from, to));
            css(pitch.parts[n], 'opacity', k.toFixed(3));
            css(pitch.parts[n], 'transform', `translateY(${((1 - k) * 24).toFixed(1)}px)`);
            css(pitch.parts[n], 'filter', blurOf((1 - k) * 10));
          });
        }
      });

      /* "My Projects" */
      const introT = span(u, AT.intro, AT.intro + LEN.intro);
      const G = span(u, AT.gallery, AT.gallery + LEN.gallery);
      const leaveIntro = span(G, 0, 0.27 / N);
      css(white, 'opacity', span(curtain, 0, 0.08).toFixed(3));
      const introOpacity = span(curtain, 0.02, 0.22) * (1 - leaveIntro);
      css(intro.node, 'visibility', introOpacity > 0.01 ? 'visible' : 'hidden');
      css(intro.node, 'opacity', introOpacity.toFixed(3));
      css(intro.node, 'transform', `translate(${map(curtain, [0.05, 0.95], [-42, 0]).toFixed(2)}vw, ${(-56 * leaveIntro).toFixed(1)}px) scale(${(1 - 0.08 * leaveIntro).toFixed(4)})`);
      css(intro.node, 'filter', blurOf(14 * leaveIntro));
      css(intro.title, 'transform', `translateY(${(-28 * span(introT, 0, 0.75)).toFixed(1)}px)`);
      css(intro.sub, 'opacity', span(introT, 0.12, 0.55).toFixed(3));
      css(intro.sub, 'transform', `translate(-50%, ${((1 - span(introT, 0.1, 0.6)) * 14).toFixed(1)}px)`);
      css(intro.sub, 'filter', blurOf((1 - span(introT, 0.1, 0.55)) * 8));

      /* Gallery */
      const galleryOn = G > 0.04 / N && u < AT.xpIn + LEN.xpIn;
      const index = clamp(Math.floor(G * N), 0, N - 1);
      if (index !== activeProject) {
        activeProject = index;
        clearTimeout(swapTimer);
        swapTimer = setTimeout(() => {
          shownProject = activeProject;
          const p = data.projects[shownProject];
          rail.style.setProperty('--accent', p.accent);
          rail.style.setProperty('--fg', p.fg);
          railButtons.forEach((li, i) => {
            li.firstChild.classList.toggle('on', i === shownProject);
            li.firstChild.toggleAttribute('aria-current', i === shownProject);
          });
          railCount.textContent = `${String(shownProject + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
        }, 140);
      }
      const theme = data.projects[index];
      const rgb = (key, hex) => {
        const goal = hexToRgb(hex);
        return tint[key].map((s, i) => { s.set(goal[i]); return Math.round(s.step(dt)); }).join(',');
      };
      const bg = rgb('bg', theme.bg), mesh = rgb('mesh', theme.mesh);
      const acc = rgb('a', theme.accent).split(',').map(Number);
      css(colour, 'background-color', `rgb(${bg})`);
      css(colour, 'opacity', span(G, 0, 0.24 / N).toFixed(3));
      css(grid, '--mesh', `rgba(${mesh},0.08)`);
      css(grid, 'opacity', span(G, 0, 0.18 / N).toFixed(3));
      const shade = (to, t) => `rgb(${acc.map((v) => Math.round(lerp(v, to, t))).join(',')})`;
      css(slab, 'background', `linear-gradient(90deg, ${shade(0, 0.4)}, ${shade(255, 0.42)})`);
      css(slab, 'opacity', span(G, 0, 0.2 / N).toFixed(3));
      css(slab, 'transform', `translateX(${map(G, [0, 0.3 / N], [-70, 0]).toFixed(2)}vw) rotate(-35deg)`);

      css(gallery, 'visibility', G > 0 && u < AT.xpIn + LEN.xpIn ? 'visible' : 'hidden');
      css(gallery, 'opacity', span(G, 0, 0.18 / N).toFixed(3));
      projects.forEach((p, i) => {
        const c = i / N, d = (i + 1) / N, m = (c + d) / 2, lastOne = i === N - 1;
        const near = G > c - 1 / N && G < d + 1 / N;
        const fade = 0.33 / N;
        const opacity = lastOne ? span(G, c, c + fade) : Math.min(span(G, c, c + fade), 1 - span(G, d - fade, d));
        css(p.node, 'visibility', near && opacity > 0.002 ? 'visible' : 'hidden');
        p.view.setActive(galleryOn && shownProject === i && u < AT.xpIn + LEN.xpIn * 0.5);
        p.node.classList.toggle('current', activeProject === i);
        if (!near) return;
        css(p.node, 'opacity', opacity.toFixed(3));
        const drift = (from, to) => map(G, [c, m, d], [from, 0, lastOne ? 0 : to]);
        const grow = (from, to) => map(G, [c, m, d], [from, 1, lastOne ? 1 : to]);
        css(p.media, 'transform', `translateY(${drift(48, -52).toFixed(2)}vh) scale(${grow(0.92, 0.96).toFixed(4)})`);
        css(p.text, 'transform', `translateY(${drift(32, -30).toFixed(2)}vh)`);
        css(p.number, 'transform', `translateY(${drift(18, -14).toFixed(2)}vh) scale(${grow(0.9, 0.94).toFixed(4)})`);
        css(p.title, 'transform', `translateY(${drift(8, -5).toFixed(2)}vh)`);
        css(p.copy, 'transform', `translateY(${drift(4, -2).toFixed(2)}vh)`);
        const n = p.tags.length;
        const stepIn = ((m - c) / (n + 1)) * 0.9, stepOut = ((d - m) / (n + 1)) * 0.9;
        p.tags.forEach((tag, t) => {
          const inK = span(G, c + t * stepIn, c + (t + 1) * stepIn);
          const outK = lastOne ? 0 : span(G, m + t * stepOut, m + (t + 1) * stepOut) * span(G, d - fade, d);
          css(tag, 'opacity', (inK * (1 - outK)).toFixed(3));
          css(tag, 'transform', `translateY(${((1 - inK) * 22 - outK * 22).toFixed(1)}px)`);
        });
      });

      /* Experience slides over the gallery */
      const X = span(u, AT.xpIn, AT.xpIn + LEN.xpIn);
      const F = span(u, AT.foot, AT.foot + LEN.foot);
      css(xp.node, 'visibility', X > 0.001 ? 'visible' : 'hidden');
      css(xp.node.firstChild, 'opacity', (1 - span(F, 0.45, 0.85)).toFixed(3));
      if (X > 0.001) {
        css(xp.node, 'transform', `translateY(${((1 - ease.inOut(X)) * 100).toFixed(2)}%)`);
        const show = (node, from) => {
          const k = ease.out(span(X, from, from + 0.28));
          css(node, 'opacity', k.toFixed(3));
          css(node, 'transform', `translateY(${((1 - k) * 36).toFixed(1)}px)`);
          css(node, 'filter', blurOf((1 - k) * 8));
        };
        show(xp.head, 0.3);
        xp.cards.forEach((c, i) => show(c, 0.38 + (i / xp.cards.length) * 0.32));
        show(xp.extra, 0.72);
      }

      const railOpacity = span(G, 0.12 / N, 0.42 / N) * (1 - span(X, 0, 0.3));
      css(rail, 'opacity', railOpacity.toFixed(3));
      css(rail, 'visibility', railOpacity > 0.05 ? 'visible' : 'hidden');

      /* Footer is revealed as everything above lifts away */
      // Transparent rather than hidden, so Tab can still reach the links.
      css(footer.node, 'opacity', F > 0 ? '1' : '0');
      css(lift, 'transform', `translateY(${(-80 * F).toFixed(2)}vh)`);
      css(footer.mark, 'transform', `translateY(${((1 - F) * 35).toFixed(2)}vh) scaleY(0.86)`);
      const open = F >= 0.88;
      if (open !== footerOpen) {
        footerOpen = open;
        footer.row.classList.toggle('on', open);
        if (!open) footer.hideBubble();
      }

      /* Notch */
      let stop = 'home';
      if (y > vh * 0.7) stop = 'about';
      if (raw > -vh * 0.3) stop = u < LEN.off * 0.32 ? 'offer0' : u < LEN.off * 0.66 ? 'offer1' : 'offer2';
      if (u > AT.curtain + LEN.curtain * 0.5) stop = 'projects';
      if (X > 0.5) stop = 'experience';
      if (F > 0.4) stop = 'contact';
      notch.show(...LOOK[stop]);
    }
    raf = requestAnimationFrame(frame);

    return {
      anchor: () => ({ y: scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) }),
      dispose() {
        cancelAnimationFrame(raf);
        abort.abort();
        clearTimeout(swapTimer); clearTimeout(gate.release);
        cycles.forEach((c) => c.set(false));
        projects.forEach((p) => p.view.dispose());
        notch.dispose();
        lenis.destroy();
        cleanups.forEach((f) => f());
      },
    };
  }

  /* =================================================================
     Stacked layout
     ================================================================= */
  function buildFlat() {
    const still = reducedQuery.matches;
    const abort = new AbortController();
    const observers = [], frames = new Set();
    const hero = Parts.hero();
    const about = Parts.about();
    const cards = data.offerings.items.map(Parts.card);
    const pitches = data.offerings.items.map(Parts.pitch);
    const cycles = pitches.map((p) => Parts.glowCycle(p.words));
    const intro = Parts.projectsIntro();
    const projects = data.projects.map(Parts.project);
    const xp = Parts.experience();
    const footer = Parts.footer();

    const offers = el('div', { class: 'offers' }, el('h2', { class: 'offers-title' }, data.offerings.heading),
      cards.map((c, i) => [
        el('section', { class: 'screen', 'data-stop': `offer${i}` }, c.node),
        el('section', { class: 'screen', 'data-stop': `offer${i}` }, pitches[i].node),
      ]));
    const works = projects.map((p, i) => {
      const d = data.projects[i];
      const { grid, slab } = Parts.backdrop();
      css(grid, '--mesh', mix(d.mesh, d.bg, 0.9));
      css(slab, 'background', `linear-gradient(90deg, ${mix(d.accent, '#000000', 0.4)}, ${mix(d.accent, '#ffffff', 0.42)})`);
      return el('section', { class: 'screen work', 'data-stop': 'projects', style: { background: d.bg } }, grid, slab, p.node);
    });
    const sections = {
      home: el('div', { class: 'screen', 'data-stop': 'home' }, hero.node),
      about: el('section', { id: 'about', class: 'screen about', 'data-stop': 'about' }, about.node),
      offerings: offers,
      projects: el('section', { class: 'screen intro-screen', 'data-stop': 'projects' }, intro.node),
      experience: el('section', { class: 'screen xp-screen', 'data-stop': 'experience' }, xp.node),
      contact: el('section', { class: 'screen contact-screen', 'data-stop': 'contact' }, footer.node),
    };
    const main = el('main', {}, sections.home, sections.about, offers, sections.projects, works, sections.experience, sections.contact);
    root.append(main, footer.bubble);

    const notch = window.Notch.create(MENU, (id) => {
      sections[id].scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    });
    root.append(...notch.nodes);
    notch.show(...LOOK.home);

    /* Runs a 0..1 animation over `ms`. */
    function tween(ms, fn) {
      if (still) return fn(1);
      const start = performance.now();
      const tick = (now) => {
        frames.delete(id);
        const t = clamp((now - start) / ms);
        fn(t);
        if (t < 1) { id = requestAnimationFrame(tick); frames.add(id); }
      };
      let id = requestAnimationFrame(tick);
      frames.add(id);
    }
    function watch(node, threshold, fn) {
      const o = new IntersectionObserver(([e]) => fn(e.isIntersecting && e.intersectionRatio >= threshold * 0.9), { threshold: [0, threshold] });
      o.observe(node);
      observers.push(o);
    }
    const once = (node, threshold, fn) => { let done = false; watch(node, threshold, (on) => { if (on && !done) { done = true; fn(); } }); };

    /* Which section is under the middle of the screen drives the notch. */
    const stops = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) notch.show(...LOOK[e.target.dataset.stop]); });
    }, { rootMargin: '-45% 0px -54% 0px' });
    main.querySelectorAll('[data-stop]').forEach((n) => stops.observe(n));
    observers.push(stops);

    once(sections.about, 0.2, () => tween(1800, (t) => paintChars(about.chars, t * 0.5)));
    cards.forEach((c) => {
      c.mock.update(still ? 1 : 0);
      once(c.node, 0.4, () => tween(3600, (t) => c.mock.update(t)));
    });
    pitches.forEach((p, i) => watch(p.node, 0.4, (on) => cycles[i].set(on && !still)));
    projects.forEach((p) => watch(p.media, 0.45, (on) => p.view.setActive(on)));
    footer.row.classList.toggle('on', still);
    if (!still) watch(sections.contact, 0.35, (on) => footer.row.classList.toggle('on', on));

    if (!still) {
      const targets = [intro.stack, ...pitches.flatMap((p) => p.parts), ...projects.flatMap((p) => [p.media, p.title, p.copy]), xp.head, ...xp.cards, xp.extra];
      targets.forEach((t, i) => {
        t.classList.add('reveal');
        t.style.setProperty('--delay', `${(i % 3) * 90}ms`);
        once(t, 0.12, () => t.classList.add('in'));
      });
    }
    document.documentElement.classList.toggle('snap', !still);

    return {
      anchor: () => ({ y: scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) }),
      dispose() {
        abort.abort();
        document.documentElement.classList.remove('snap');
        observers.forEach((o) => o.disconnect());
        frames.forEach(cancelAnimationFrame);
        cycles.forEach((c) => c.set(false));
        projects.forEach((p) => p.view.dispose());
        notch.dispose();
      },
    };
  }

  /* =================================================================
     Boot, and rebuild when the window crosses between layouts
     ================================================================= */
  let current = null, mode = '';
  function boot() {
    const next = cineQuery.matches && !reducedQuery.matches && window.Lenis ? 'cine' : 'flat';
    if (next === mode) return;
    const at = current && current.anchor();
    if (current) current.dispose();
    mode = next;
    root.textContent = '';
    document.documentElement.dataset.mode = mode;
    current = mode === 'cine' ? buildCine() : buildFlat();
    if (at) requestAnimationFrame(() => scrollTo({ top: at.y * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }));
  }
  history.scrollRestoration = 'manual';
  boot();
  cineQuery.addEventListener('change', boot);
  reducedQuery.addEventListener('change', boot);
})();

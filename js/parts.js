/* DOM builders for each section. They only create elements; app.js moves them. */
(function () {
  const { el, mix } = window.Core;
  const data = window.PORTFOLIO;

  const ICONS = {
    github: 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.500 11.500 0 0 1 6 0C17.2 5 18.2 5.300 18.2 5.300c.6 1.700.2 2.900.1 3.200.8.8 1.2 1.900 1.2 3.200 0 4.600-2.800 5.600-5.500 5.900.4.4.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z',
    linkedin: 'M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.4 8.3V19.5h3.4V9.3H4.4ZM6.1 4.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 5.1v10.200h3.4v-5.2c0-1.4.5-2.4 1.8-2.4s1.6 1.100 1.6 2.500v5.100h3.400v-5.9c0-3.100-1.700-4.500-3.900-4.500-1.800 0-2.600 1-3 1.700V9.3h-3.3Z',
    email: 'M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm.9 3.2L12 13.6l8.1-6.4-1.2-1.5L12 11.1 5.1 5.7 3.9 7.2Z',
  };

  const TECH = {
    TypeScript: ['#3178C6', '#fff'], React: ['#61DAFB', '#0b1a22'], 'Node.js': ['#339933', '#fff'], PostgreSQL: ['#336791', '#fff'],
    Docker: ['#2496ED', '#fff'], 'GitHub Actions': ['#2563EB', '#fff'], AWS: ['#FF9900', '#1a1a1a'], Nginx: ['#009639', '#fff'], NGINX: ['#009639', '#fff'],
    Kubernetes: ['#326CE5', '#fff'], KinD: ['#6747ED', '#fff'], Helm: ['#0F1689', '#fff'], Prometheus: ['#E6522C', '#fff'], Grafana: ['#F46800', '#1a1a1a'],
    Shell: ['#3E474A', '#fff'], Python: ['#3776AB', '#fff'], Django: ['#0C4B33', '#fff'], MySQL: ['#00758F', '#fff'], 'C++': ['#00599C', '#fff'],
    WebAssembly: ['#654FF0', '#fff'], Emscripten: ['#111', '#fff'], JavaScript: ['#F7DF1E', '#1a1a1a'], 'HTML Canvas': ['#E34F26', '#fff'],
    Flask: ['#111', '#fff'], Oracle: ['#C74634', '#fff'], 'PL/SQL': ['#8a2f23', '#fff'], HTML: ['#E34F26', '#fff'], Tkinter: ['#0078D4', '#fff'],
    'CI/CD': ['#1F3FBF', '#fff'], Azure: ['#0078D4', '#fff'], AKS: ['#326CE5', '#fff'], 'Amazon VPC': ['#8C4FFF', '#fff'], EC2: ['#D45B07', '#fff'],
    'Next.js': ['#111', '#fff'], 'Gemma 4': ['#1A73E8', '#fff'], FastAPI: ['#009688', '#fff'], C: ['#5C6BC0', '#fff'],
  };

  const externalAttrs = (href) => (href.startsWith('mailto:') ? { href } : { href, target: '_blank', rel: 'noopener noreferrer' });

  function arrowIcon() {
    return el('svg', { viewBox: '0 0 24 24', class: 'ic-ext', 'aria-hidden': 'true' },
      el('path', { d: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5' }));
  }

  /* ---------- Hero ---------- */
  function hero() {
    const orbit = (count, ring) => {
      const circles = Array.from({ length: count }, (_, i) =>
        el('div', { class: 'orb' }, el('div', { style: { 'animation-delay': `${2.9 + 0.08 * i}s` } })));
      const spin = el('div', { class: 'orbit-spin' }, circles);
      return { node: el('div', { class: `orbit orbit-${ring}`, 'aria-hidden': 'true' }, spin), spin, circles };
    };
    const rings = [orbit(10, 1), orbit(12, 2)];
    const last = data.hero.lines.length - 1;
    const lean = el('span', { class: 'lean' }, data.hero.lines[last]);
    const inner = el('div', { class: 'hero-inner' },
      el('div', { class: 'glow glow-a', 'aria-hidden': 'true' }),
      el('div', { class: 'glow glow-b', 'aria-hidden': 'true' }),
      rings.map((r) => r.node),
      el('div', { class: 'hero-copy' },
        el('p', { class: 'hero-kicker rise', style: { '--n': 0 } }, data.hero.kicker),
        el('h1', {}, data.hero.lines.map((line, i) =>
          el('span', { class: `hero-line line-${i} rise`, style: { '--n': i + 1 } }, i === last ? lean : line, ' ')))),
      el('div', { class: 'hero-fade', 'aria-hidden': 'true' }));
    return { node: el('section', { id: 'home', class: 'hero' }, inner), inner, rings, lean };
  }

  /* ---------- About ---------- */
  function about() {
    const chars = [];
    const split = (text, stroke) => text.split(/(\s+)/).map((word) => {
      if (/^\s+$/.test(word)) { chars.push(null); return ' '; }
      return el('span', { class: 'word' }, [...word].map((c) => {
        const s = el('span', { class: stroke ? 'ch ch-stroke' : 'ch' }, c);
        chars.push(s);
        return s;
      }));
    });
    const body = el('div', { class: 'about-body' },
      el('h2', { class: 'about-title', 'aria-label': data.about.heading }, split(data.about.heading, true)),
      el('p', { class: 'about-text', 'aria-label': data.about.text }, split(data.about.text, false)));
    const grid = el('div', { class: 'about-grid', 'aria-hidden': 'true' }, Array.from({ length: 8 }, () => el('i')));
    return { node: el('div', { class: 'about-frame' }, grid, body), body, chars };
  }

  /* ---------- Offerings ---------- */
  function card(item, index) {
    const mock = window.Mockups[item.mock]();
    const number = el('span', { class: 'card-number', 'aria-hidden': 'true' }, el('b', {}, index + 1));
    const title = el('h3', { class: 'card-title' }, item.card);
    const shell = el('div', { class: 'card-shell', style: { '--accent': item.accent } }, mock.node);
    const group = el('div', { class: 'card-group' }, number, title, shell);
    return { node: el('div', { class: `card-layer ${index % 2 ? 'from-right' : 'from-left'}` }, group), group, number, title, mock };
  }

  function pitch(item) {
    const words = [];
    const headline = el('h3', { class: 'pitch-head' }, item.headline.map((part, i) => {
      if (!item.glow || i % 2) return el('span', { class: item.glow ? 'dim' : '' }, part);
      const w = el('span', { class: 'glow-word' }, part);
      words.push(w);
      return w;
    }));
    let sub;
    if (item.emphasis) {
      const [a, b] = item.sub.split(item.emphasis);
      sub = el('p', { class: 'pitch-sub' }, a, el('em', {}, item.emphasis), b);
    } else sub = el('p', { class: 'pitch-sub' }, item.sub);
    const strong = item.strong && el('p', { class: 'pitch-strong' }, item.strong.map((s, i) => (i === 1 ? el('span', { style: { color: mix(item.accent, '#ffffff', 0.38) } }, s) : s)));
    const second = el('div', {}, sub, strong);
    const third = el('div', { class: 'pitch-note' }, el('p', {}, item.note, ' ',
      item.link && el('a', { ...externalAttrs(item.link.href), style: { color: mix(item.accent, '#ffffff', 0.45) } }, item.link.label),
      item.tail || ''));
    const stack = el('div', { class: 'pitch-stack' }, headline, second, third);
    return { node: el('div', { class: 'pitch' }, stack), stack, parts: [headline, second, third], words };
  }

  /* Highlights one headline word after another while the pitch is on screen. */
  function glowCycle(words) {
    let timer = 0, i = 0;
    const paint = () => words.forEach((w, n) => w.classList.toggle('lit', n === i));
    return {
      set(on) {
        if (on && !timer && words.length) {
          i = 0; paint();
          timer = setInterval(() => { i = (i + 1) % words.length; paint(); }, 720);
        } else if (!on && timer) {
          clearInterval(timer); timer = 0;
          words.forEach((w) => w.classList.remove('lit'));
        }
      },
    };
  }

  /* ---------- Projects ---------- */
  function projectsIntro() {
    const title = el('h2', {}, data.projectsIntro.heading);
    const sub = el('p', {}, data.projectsIntro.sub);
    const stack = el('div', { class: 'intro-stack' }, title, sub);
    return { node: el('div', { class: 'projects-intro' }, stack), stack, title, sub };
  }

  function browser(project) {
    const slides = project.slides.map((s, i) => window.Mockups.slide(s, i));
    const frames = slides.map((s, i) => el('div', { class: `slide${i ? '' : ' on'}` }, s.node));
    const counter = el('span', { class: 'browser-count' }, `1 / ${slides.length}`);
    const live = el('a', { class: 'browser-live', ...externalAttrs(project.link.href) }, project.link.label, arrowIcon());
    const pulse = el('i', { class: 'browser-pulse', 'aria-hidden': 'true' });
    let index = 0, timer = 0, hold = 0, active = false;

    function show(next) {
      next = (next + slides.length) % slides.length;
      const changed = next !== index;
      frames[index].classList.remove('on');
      slides[index].stop && changed && slides[index].stop();
      index = next;
      frames[index].classList.add('on');
      counter.textContent = `${index + 1} / ${slides.length}`;
      if (active && changed && slides[index].play) slides[index].play();
    }
    function setActive(on) {
      if (on === active) return;
      active = on;
      clearInterval(timer);
      if (on) {
        slides[index].play && slides[index].play();
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          timer = setInterval(() => { if (Date.now() > hold) show(index + 1); }, 2800);
        }
      } else {
        slides.forEach((s) => s.stop && s.stop());
        hold = 0; show(0);
      }
    }
    function jump(n) {
      hold = Date.now() + 6000;
      const target = Math.max(0, Math.min(slides.length - 1, n - 1));
      if (target === index && slides[index].play) slides[index].play();
      show(target);
      pulse.classList.remove('go');
      void pulse.offsetWidth; // restart the animation
      pulse.classList.add('go');
    }

    const screen = el('div', {
      class: 'browser-screen', role: 'button', tabindex: '0', 'aria-label': `${project.title}: next preview slide`,
      onclick: () => { hold = Date.now() + 6000; show(index + 1); },
      onkeydown: (e) => { if (e.key === 'Enter') { hold = Date.now() + 6000; show(index + 1); } },
    }, frames);
    const node = el('div', { class: 'browser-wrap' }, pulse,
      el('div', { class: 'browser' },
        el('div', { class: 'browser-bar' }, el('i'), el('i'), el('i'), el('span', {}, project.url)),
        el('div', { class: 'browser-body' }, screen, counter, live)));
    return { node, setActive, jump, dispose: () => { clearInterval(timer); slides.forEach((s) => s.stop && s.stop()); } };
  }

  function bullet(text, onJump) {
    const parts = text.split(/(\[[^\]]+\]\(\d+\))/g).filter(Boolean).map((part) => {
      const m = part.match(/^\[([^\]]+)\]\((\d+)\)$/);
      return m ? el('button', { class: 'feature', type: 'button', onclick: () => onJump(Number(m[2])), 'data-tip': 'Jump to this feature' }, m[1]) : part;
    });
    return el('li', {}, parts);
  }

  function project(p, i) {
    const view = browser(p);
    const number = el('span', { class: 'p-number', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0'));
    const title = el('h3', { class: 'p-title' }, p.title);
    const copy = el('div', { class: 'p-copy' },
      el('p', { class: 'p-desc' }, p.description),
      el('p', { class: 'p-label' }, p.listLabel),
      el('ul', {}, p.bullets.map((b) => bullet(b, view.jump))),
      el('a', { class: 'p-more', ...externalAttrs(p.link.href) }, p.link.more || (p.link.label === 'Live site' ? 'Open the live site' : 'Read the code on GitHub')));
    const tags = p.tech.map((t) => {
      const [bg, fg] = TECH[t] || ['#2a2a2a', '#fff'];
      return el('span', { class: 'tag', style: { background: bg, color: fg } }, t);
    });
    const media = el('div', { class: 'p-media' }, view.node, el('div', { class: 'p-tags' }, tags));
    const text = el('div', { class: 'p-text' }, number, title, copy);
    const node = el('article', {
      class: 'project', 'aria-label': `${p.title} project`,
      style: { '--accent': p.accent, '--ink': p.text, '--fg': p.fg },
    }, media, text);
    return { node, media, text, number, title, copy, tags, view };
  }

  /* Grid and slanted gradient behind a project. */
  function backdrop() {
    const grid = el('div', { class: 'bd-grid' });
    const slab = el('div', { class: 'bd-slab' });
    return { grid, slab };
  }

  /* ---------- Experience ---------- */
  function experience() {
    const x = data.experience;
    const cardsOf = (roles) => roles.map((r) => el('li', { class: 'xp-card' },
      el('small', {}, r.when), el('strong', {}, r.role), el('span', {}, r.org)));
    const work = cardsOf(x.roles);
    const groups = [x.volunteering, x.education].map((g) => {
      const label = el('h3', {}, g.heading);
      const items = cardsOf(g.roles);
      return { items: [label, ...items], node: el('section', { class: 'xp-group', style: { '--n': items.length } }, label, el('ol', {}, items)) };
    });
    const cards = [...work, ...groups.flatMap((g) => g.items)];
    const extra = el('div', { class: 'xp-extra' },
      el('p', { class: 'xp-community' }, x.community),
      el('div', { class: 'xp-skills' }, x.skills.map((s) => el('span', {}, s))),
      el('p', { class: 'xp-langs' }, x.languages));
    const head = el('h2', {}, x.heading);
    const node = el('div', { class: 'xp' }, el('div', { class: 'xp-inner' }, head, el('ol', {}, work),
      el('div', { class: 'xp-groups' }, groups.map((g) => g.node)), extra));
    return { node, head, cards, extra };
  }

  /* ---------- Contact footer ---------- */
  function footer() {
    const bubble = el('div', { class: 'cursor-bubble', 'aria-hidden': 'true' },
      el('svg', { viewBox: '0 0 24 24' }, el('path', { d: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1' })));
    const contacts = data.contacts.map((c, i) => {
      const link = el('a', { class: 'contact-link', 'aria-label': c.label, ...externalAttrs(c.href) },
        el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, el('path', { d: ICONS[c.id], 'fill-rule': 'evenodd' })),
        el('span', {}, c.label));
      const node = el('div', { class: 'contact', style: { '--i': i } },
        el('div', { class: 'contact-tip', role: 'tooltip' }, c.hint), link);
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        link.addEventListener('pointermove', (e) => {
          const r = node.getBoundingClientRect();
          link.style.transform = `translate(${(e.clientX - r.x - r.width / 2) * 0.16}px, ${(e.clientY - r.y - r.height / 2) * 0.35}px)`;
          bubble.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
          bubble.classList.add('on');
        });
        link.addEventListener('pointerleave', () => { link.style.transform = ''; bubble.classList.remove('on'); });
      }
      return node;
    });
    const mark = el('p', { class: 'wordmark', 'aria-hidden': 'true' }, data.wordmark);
    const row = el('div', { class: 'contacts' }, contacts);
    const node = el('footer', { class: 'footer', 'aria-label': 'Contact' }, row, el('div', { class: 'wordmark-clip' }, mark));
    return { node, row, mark, bubble, hideBubble: () => bubble.classList.remove('on') };
  }

  window.Parts = { hero, about, card, pitch, glowCycle, projectsIntro, project, backdrop, experience, footer };
})();

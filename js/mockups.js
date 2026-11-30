/* The animated illustrations: three offering cards and the project preview slides.
   Each offering mock returns { node, update(p) } where p runs from 0 to 1. */
(function () {
  const { el, css, span, map, ease, clamp } = window.Core;

  const reveal = (node, t, y = 14) => {
    css(node, 'opacity', t.toFixed(3));
    css(node, 'transform', `translateY(${((1 - t) * y).toFixed(2)}px)`);
  };
  const setText = (node, value) => { if (node.textContent !== value) node.textContent = value; };

  /* ---------- 01 · CI/CD pipeline ---------- */
  function pipeline() {
    const stageNames = ['Test', 'Build', 'Push to ECR', 'Deploy', 'Health check'];
    const stages = stageNames.map((name, i) =>
      el('div', { class: 'pl-stage' }, el('span', { class: 'pl-dot' }, i + 1), el('span', { class: 'pl-name' }, name)));
    const fill = el('i', { class: 'pl-line-fill' });
    const logs = [
      '$ git push origin main',
      '✓ npm test  (postgres:16 service)',
      '✓ frontend build check',
      '✓ pushed backend:$SHA and frontend:$SHA',
      '==> Deploying image tag: $SHA',
      '==> Health check passed',
    ].map((t) => el('p', {}, t));
    const count = el('b', {}, '0/5');
    const toast = el('div', { class: 'mk-toast' }, el('i'), 'Live on EC2. Rollback armed.');
    const node = el('div', { class: 'mk mk-pipeline' },
      el('div', { class: 'mk-head' }, el('strong', {}, 'From commit to production. No hands.'), el('span', { class: 'mk-badge' }, 'on: push → main')),
      el('div', { class: 'pl-track' }, el('div', { class: 'pl-line' }, fill), stages),
      el('div', { class: 'pl-bottom' },
        el('div', { class: 'pl-term' }, logs),
        el('div', { class: 'pl-stats' },
          el('div', { class: 'mk-stat' }, el('small', {}, 'Stages passed'), count),
          el('div', { class: 'mk-stat' }, el('small', {}, 'Health attempts'), el('b', {}, '≤ 15')),
          el('div', { class: 'mk-stat hot' }, el('small', {}, 'On failure'), el('b', {}, 'Rollback')))),
      toast);
    return {
      node,
      update(p) {
        const run = span(p, 0.2, 0.86);
        css(fill, 'transform', `scaleX(${run.toFixed(3)})`);
        let passed = 0;
        stages.forEach((s, i) => {
          const done = run >= (i + 0.6) / 5;
          if (done) passed++;
          reveal(s, span(p, 0.1 + i * 0.04, 0.3 + i * 0.04));
          s.classList.toggle('done', done);
        });
        logs.forEach((l, i) => reveal(l, span(p, 0.24 + i * 0.1, 0.32 + i * 0.1), 8));
        setText(count, `${passed}/5`);
        reveal(toast, span(p, 0.86, 0.96));
        node.classList.toggle('is-done', p > 0.88);
      },
    };
  }

  /* ---------- 02 · Kubernetes cluster ---------- */
  function cluster() {
    const panel = (name, status, body) => el('div', { class: 'cl-panel' },
      el('header', {}, el('span', {}, name), el('em', {}, status)), body);
    const pods = Array.from({ length: 5 }, () => el('i'));
    const podCount = el('b', {}, '1');
    const water = el('i', { class: 'cl-water' });
    const points = [62, 55, 58, 40, 46, 30, 36, 20, 28, 14, 18];
    const lineEl = el('polyline', { points: points.map((y, i) => `${i * 10},${y}`).join(' ') });
    const chart = el('svg', { class: 'cl-chart', viewBox: '0 0 100 70', preserveAspectRatio: 'none' }, lineEl);
    const panels = [
      panel('Pods', 'Scaling', el('div', { class: 'cl-body' }, el('div', { class: 'cl-pods' }, pods), el('p', {}, podCount, ' replicas'))),
      panel('Database', 'Syncing', el('div', { class: 'cl-body' }, el('div', { class: 'cl-db' }, water), el('p', {}, 'ClusterIP only'))),
      panel('Metrics', 'Scraping', el('div', { class: 'cl-body' }, chart, el('p', {}, 'Prometheus → Grafana'))),
    ];
    const wires = el('svg', { class: 'cl-wires', viewBox: '0 0 100 20', preserveAspectRatio: 'none' },
      ['M50 0L17 20', 'M50 0L50 20', 'M50 0L83 20'].map((d) => el('path', { d })));
    const hub = el('div', { class: 'cl-hub' }, 'K8s');
    const bar = el('i');
    const pct = el('span', {}, '0%');
    const badge = el('span', { class: 'mk-badge' }, 'self-healing');
    const toast = el('div', { class: 'mk-toast' }, el('i'), 'All pods healthy. Scales 1 → 5.');
    const node = el('div', { class: 'mk mk-cluster' },
      el('div', { class: 'mk-head' }, el('strong', {}, 'Many moving parts. One healthy cluster.'), badge),
      hub, wires, el('div', { class: 'cl-panels' }, panels),
      el('div', { class: 'mk-bar' }, bar),
      el('div', { class: 'mk-barlabel' }, el('span', {}, 'Cluster rollout'), pct),
      toast);
    return {
      node,
      update(p) {
        panels.forEach((n, i) => reveal(n, span(p, 0.08 + i * 0.07, 0.3 + i * 0.07), 30));
        const hubT = ease.out(span(p, 0.32, 0.46));
        css(hub, 'opacity', hubT.toFixed(3));
        css(hub, 'transform', `scale(${(0.6 + 0.4 * hubT).toFixed(3)})`);
        const wire = span(p, 0.42, 0.62);
        css(wires, 'clip-path', `inset(0 0 ${((1 - wire) * 100).toFixed(1)}% 0)`);
        const run = span(p, 0.12, 0.86);
        const n = 1 + Math.floor(clamp(run * 4.2, 0, 4));
        pods.forEach((d, i) => d.classList.toggle('on', i < n));
        setText(podCount, String(n));
        css(water, 'transform', `scaleY(${(0.12 + 0.88 * run).toFixed(3)})`);
        css(chart, 'clip-path', `inset(0 ${((1 - run) * 100).toFixed(1)}% 0 0)`);
        css(bar, 'transform', `scaleX(${run.toFixed(3)})`);
        setText(pct, `${Math.round(run * 100)}%`);
        reveal(badge, span(p, 0.5, 0.62), 0);
        reveal(toast, span(p, 0.86, 0.96));
        node.classList.toggle('is-done', p > 0.88);
      },
    };
  }

  /* ---------- 03 · Hardening, before and after ---------- */
  function harden() {
    const screen = (after) => {
      const rows = after
        ? [['80', 'Nginx', 'public'], ['5000', 'API', 'closed'], ['22', 'SSH', 'my IPs only'], ['ECR', 'image pull', 'IAM role']]
        : [['80', 'Web', 'public'], ['5000', 'API', 'public'], ['22', 'SSH', 'anyone'], ['ECR', 'image pull', 'saved keys']];
      return el('div', { class: `hd-screen ${after ? 'after' : 'before'}` },
        el('div', { class: 'hd-bar' }, el('i'), el('i'), el('i'),
          el('span', {}, after ? 'security group · hardened' : 'security group · default habits'),
          el('b', {}, after ? 'AFTER' : 'BEFORE')),
        el('ul', {}, rows.map(([port, what, state]) => el('li', {}, el('code', {}, port), el('span', {}, what), el('em', {}, state)))));
    };
    const after = screen(true);
    const wiper = el('i', { class: 'hd-wiper' });
    const ports = el('b', {}, '3');
    const keys = el('b', {}, 'Yes');
    const ssh = el('b', {}, 'Open');
    const stats = [
      el('div', { class: 'mk-stat hot' }, el('small', {}, 'Public ports'), ports),
      el('div', { class: 'mk-stat' }, el('small', {}, 'Keys on server'), keys),
      el('div', { class: 'mk-stat' }, el('small', {}, 'SSH access'), ssh),
    ];
    const bar = el('i');
    const badge = el('span', { class: 'mk-badge' }, 'surface down');
    const toast = el('div', { class: 'mk-toast' }, el('i'), 'Smaller surface. Fewer surprises.');
    const node = el('div', { class: 'mk mk-harden' },
      el('div', { class: 'mk-head' }, el('div', {}, el('small', {}, 'Security hardening'), el('strong', {}, 'From wide open to locked down')), badge),
      el('div', { class: 'hd-view' }, screen(false), after, wiper),
      el('div', { class: 'hd-stats' }, stats),
      el('div', { class: 'mk-bar' }, bar),
      toast);
    return {
      node,
      update(p) {
        const w = ease.inOut(span(p, 0.22, 0.56));
        css(after, 'clip-path', `inset(0 ${((1 - w) * 100).toFixed(2)}% 0 0)`);
        css(wiper, 'left', `${(w * 100).toFixed(2)}%`);
        css(wiper, 'opacity', w > 0.002 && w < 0.998 ? '1' : '0');
        const s = span(p, 0.52, 0.86);
        stats.forEach((n, i) => reveal(n, span(p, 0.5 + i * 0.04, 0.64 + i * 0.04)));
        setText(ports, String(Math.round(map(s, [0, 1], [3, 1]))));
        setText(keys, s > 0.5 ? 'None' : 'Yes');
        setText(ssh, s > 0.7 ? 'IP-locked' : 'Open');
        css(bar, 'transform', `scaleX(${span(p, 0.5, 0.92).toFixed(3)})`);
        reveal(badge, span(p, 0.7, 0.8), 0);
        reveal(toast, span(p, 0.86, 0.96));
        node.classList.toggle('is-done', p > 0.88);
      },
    };
  }

  /* ---------- Search grid used by the AI Search Lab slides ---------- */
  function searchSlide(slide) {
    const W = 26, H = 13;
    const canvas = el('canvas', { width: W * 40, height: H * 40, 'aria-label': slide.title });
    const meta = el('p', { class: 'sl-meta' }, '');
    const node = el('div', { class: 'sl sl-search' }, el('h4', {}, slide.title), canvas, meta);
    const ctx = canvas.getContext('2d');
    let timer = 0;

    function solve() {
      // Fixed maze so the picture is the same on every visit.
      const wall = new Set();
      for (let y = 0; y < 9; y++) wall.add(`6,${y}`);
      for (let y = 4; y < H; y++) wall.add(`12,${y}`);
      for (let y = 1; y < 10; y++) wall.add(`18,${y}`);
      for (let x = 19; x < 23; x++) wall.add(`${x},9`);
      const start = [1, 2], goal = [24, 6];
      const h = (x, y) => Math.abs(x - goal[0]) + Math.abs(y - goal[1]);
      const open = [{ x: start[0], y: start[1], g: 0, f: h(...start), prev: null }];
      const seen = new Map([[start.join(), 0]]);
      const order = [];
      let end = null;
      while (open.length) {
        open.sort((a, b) => a.f - b.f || h(a.x, a.y) - h(b.x, b.y));
        const cur = open.shift();
        order.push(cur);
        if (cur.x === goal[0] && cur.y === goal[1]) { end = cur; break; }
        for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
          const x = cur.x + dx, y = cur.y + dy, key = `${x},${y}`, g = cur.g + 1;
          if (x < 0 || y < 0 || x >= W || y >= H || wall.has(key)) continue;
          if (seen.has(key) && (slide.algo === 'greedy' || seen.get(key) <= g)) continue;
          seen.set(key, g);
          open.push({ x, y, g, f: (slide.algo === 'greedy' ? 0 : g) + h(x, y), prev: cur });
        }
      }
      const path = [];
      for (let n = end; n; n = n.prev) path.unshift(n);
      return { wall, start, goal, order, path };
    }
    const result = solve();

    function draw(visited, pathLen) {
      const cell = (x, y, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x * 40 + 2, y * 40 + 2, 36, 36, 7); ctx.fill(); };
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) cell(x, y, result.wall.has(`${x},${y}`) ? '#3b4a6b' : '#171c33');
      result.order.slice(0, visited).forEach((n) => cell(n.x, n.y, '#3866d6'));
      result.path.slice(0, pathLen).forEach((n) => cell(n.x, n.y, '#40ea6b'));
      cell(...result.start, '#22c55e');
      cell(...result.goal, '#ef4444');
      meta.textContent = `Visited ${Math.min(visited, result.order.length)} · Path ${pathLen ? pathLen - 1 : '—'}`;
    }

    function stop() { clearInterval(timer); timer = 0; }
    function play() {
      stop();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return draw(result.order.length, result.path.length);
      let v = 0, p = 0;
      const step = Math.max(1, Math.ceil(result.order.length / 40));
      draw(0, 0);
      timer = setInterval(() => {
        if (v < result.order.length) v += step; else p += 2;
        draw(v, Math.min(p, result.path.length));
        if (p >= result.path.length) stop();
      }, 40);
    }
    draw(result.order.length, result.path.length);
    return { node, play, stop };
  }

  /* ---------- Preview slides ---------- */
  function slide(data, index) {
    if (data.type === 'img') {
      return { node: el('img', { class: 'sl-img', src: data.src, alt: data.alt, loading: index ? 'lazy' : 'eager', decoding: 'async', draggable: 'false' }) };
    }
    if (data.type === 'search') return searchSlide(data);
    if (data.type === 'flow') {
      return {
        node: el('div', { class: 'sl sl-flow' }, el('h4', {}, data.title),
          el('ol', {}, data.steps.map(([a, b]) => el('li', {}, el('b', {}, a), el('span', {}, b))))),
      };
    }
    if (data.type === 'term') {
      return {
        node: el('div', { class: 'sl sl-term' }, el('h4', {}, data.title),
          el('div', {}, data.lines.map(([kind, text], i) => el('p', { class: kind, style: { '--i': i } }, text)))),
      };
    }
    return {
      node: el('div', { class: 'sl sl-table' }, el('h4', {}, data.title),
        el('dl', {}, data.rows.map(([a, b]) => el('div', {}, el('dt', {}, a), el('dd', {}, b))))),
    };
  }

  window.Mockups = { pipeline, cluster, harden, slide };
})();

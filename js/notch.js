/* The pill at the top of the screen: shows the current section, tucks itself
   against the edge when idle, and opens into the site menu. */
(function () {
  const { el } = window.Core;

  const ICONS = {
    home: 'M4 11.2 12 4l8 7.2V19a1.5 1.5 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19Z',
    about: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 11v5.500M12 7.500v.1',
    offerings: 'M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 20c0-3.500 3-6 7-6 1.200 0 2.300.2 3.200.6M17.500 13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5ZM15.700 17.800 12.500 21',
    projects: 'M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8M3 13h18M12 12v2.500',
    experience: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM8.500 14 7 21l5-2.600 5 2.600-1.500-7',
    contact: 'M6.500 3.500 9 3l2 5-2.200 1.600a12 12 0 0 0 5.600 5.600L16 13l5 2-.5 2.500c-.3 1.600-1.700 2.700-3.300 2.500C10 19.200 4.800 14 4 6.800 3.800 5.200 4.900 3.800 6.500 3.500Z',
  };

  /** items: [{ id, label }], go(id) scrolls there. */
  function create(items, go) {
    const dot = el('i', { class: 'notch-dot' });
    const iconPath = el('path', { d: ICONS.home });
    const icon = el('svg', { class: 'notch-icon', viewBox: '0 0 24 24', 'aria-hidden': 'true' }, iconPath);
    const highlight = el('span', { class: 'notch-highlight', 'aria-hidden': 'true' });
    const buttons = items.map((item, i) => el('button', {
      type: 'button', tabindex: '-1', style: { '--i': i },
      onclick: (e) => { e.stopPropagation(); close(); go(item.id); },
      onmouseenter: (e) => point(e.currentTarget), onfocus: (e) => point(e.currentTarget),
    }, item.label));
    const nav = el('nav', { 'aria-label': 'Sections', inert: true, onmouseleave: () => (highlight.style.opacity = '0') }, highlight, buttons);
    const toggle = el('button', { type: 'button', class: 'notch-toggle', 'aria-label': 'Open site menu', 'aria-expanded': 'false' }, dot, icon);
    const ripple = el('i', { class: 'notch-ripple', 'aria-hidden': 'true' });
    const pill = el('div', { class: 'notch-pill', style: { '--items': items.length } }, toggle, nav);
    const bob = el('div', { class: 'notch-bob' }, ripple, pill);
    const node = el('div', { class: 'notch' }, bob);
    const veil = el('div', { class: 'notch-veil', 'aria-hidden': 'true', onclick: () => close() });

    let open = false, idleTimer = 0, rippleTimer = 0, bobTimer = 0, lastY = scrollY, current = '', openedAt = 0;
    const abort = new AbortController();
    const opts = { passive: true, signal: abort.signal };

    function point(b) {
      highlight.style.opacity = '1';
      highlight.style.transform = `translateY(${b.offsetTop}px)`;
      highlight.style.height = `${b.offsetHeight}px`;
    }
    function wake() {
      node.classList.remove('idle');
      clearTimeout(idleTimer);
      if (!open) idleTimer = setTimeout(() => node.classList.add('idle'), 1500);
    }
    function scheduleRipple(delay) {
      clearTimeout(rippleTimer);
      rippleTimer = setTimeout(() => {
        if (open) return;
        ripple.classList.remove('go'); void ripple.offsetWidth; ripple.classList.add('go');
        scheduleRipple(10000);
      }, delay);
    }
    function setOpen(next) {
      open = next;
      node.classList.toggle('open', open);
      veil.classList.toggle('on', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.tabIndex = open ? -1 : 0;
      nav.inert = !open;
      buttons.forEach((b) => (b.tabIndex = open ? 0 : -1));
      highlight.style.opacity = '0';
      wake();
    }
    function close() { if (open) setOpen(false); }

    toggle.addEventListener('click', () => {
      clearTimeout(rippleTimer); // once found, no need to keep waving
      openedAt = scrollY;
      setOpen(true);
    });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { close(); toggle.focus(); } }, opts);
    ['mousemove', 'pointerdown', 'touchstart'].forEach((t) => addEventListener(t, wake, opts));
    addEventListener('scroll', () => {
      const delta = scrollY - lastY;
      lastY = scrollY;
      if (open) { if (Math.abs(scrollY - openedAt) > 8) close(); return; }
      if (!node.classList.contains('idle') && Math.abs(delta) > 0.5) {
        bob.style.transform = `translateY(${Math.max(-10, Math.min(10, delta * 0.35))}px)`;
        clearTimeout(bobTimer);
        bobTimer = setTimeout(() => (bob.style.transform = ''), 90);
      }
    }, opts);

    wake();
    scheduleRipple(15000);

    return {
      nodes: [veil, node],
      /** Called every frame with the section in view. */
      show(id, iconName, color) {
        const key = id + iconName + color;
        if (key === current) return;
        current = key;
        node.style.setProperty('--notch', color);
        iconPath.setAttribute('d', ICONS[iconName]);
        icon.classList.remove('swap'); void icon.getBoundingClientRect(); icon.classList.add('swap');
        items.forEach((item, i) => buttons[i].classList.toggle('current', item.id === id));
      },
      dispose() {
        abort.abort();
        [idleTimer, rippleTimer, bobTimer].forEach(clearTimeout);
        veil.remove(); node.remove();
      },
    };
  }

  window.Notch = { create };
})();

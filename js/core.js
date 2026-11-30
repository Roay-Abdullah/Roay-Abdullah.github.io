/* Small helpers shared by every other script: maths, easing, springs, DOM. */
(function () {
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  /** Progress of v between a and b, clamped to 0..1. */
  const span = (v, a, b) => clamp((v - a) / (b - a || 1e-6));
  /** Piecewise-linear mapping, clamped at both ends. */
  function map(v, input, output) {
    if (v <= input[0]) return output[0];
    for (let i = 1; i < input.length; i++) {
      if (v <= input[i]) return lerp(output[i - 1], output[i], (v - input[i - 1]) / (input[i] - input[i - 1] || 1e-6));
    }
    return output[output.length - 1];
  }

  const ease = {
    out: (t) => 1 - Math.pow(1 - t, 3),
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    expo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  };

  /** Damped spring that chases a target value. */
  class Spring {
    constructor(value = 0, { stiffness = 100, damping = 20, mass = 1 } = {}) {
      Object.assign(this, { value, target: value, velocity: 0, k: stiffness, c: damping, m: mass });
    }
    set(target) { this.target = target; }
    jump(value) { this.value = this.target = value; this.velocity = 0; }
    step(dt) {
      if (this.value === this.target && this.velocity === 0) return this.value;
      const n = Math.ceil(dt / (1 / 240));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        const a = (-this.k * (this.value - this.target) - this.c * this.velocity) / this.m;
        this.velocity += a * h;
        this.value += this.velocity * h;
      }
      if (Math.abs(this.value - this.target) < 1e-4 && Math.abs(this.velocity) < 1e-3) this.jump(this.target);
      return this.value;
    }
  }

  /** el('div', {class:'x', onclick}, child, 'text', [more]) */
  function el(tag, attrs, ...children) {
    const svg = tag === 'svg' || tag === 'path' || tag === 'line' || tag === 'circle' || tag === 'polyline' || tag === 'rect';
    const node = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
    for (const [key, val] of Object.entries(attrs || {})) {
      if (val === null || val === undefined || val === false) continue;
      if (key.startsWith('on')) node.addEventListener(key.slice(2), val);
      else if (key === 'style' && typeof val === 'object') {
        for (const [p, v] of Object.entries(val)) node.style.setProperty(p, v);
      } else if (key === 'html') node.innerHTML = val; // only ever fed constant strings
      else node.setAttribute(key, val === true ? '' : val);
    }
    for (const child of children.flat(Infinity)) {
      if (child === null || child === undefined || child === false) continue;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  /** Writes a style only when it changes, so the frame loop stays cheap. */
  function css(node, prop, value) {
    const cache = node._css || (node._css = {});
    if (cache[prop] === value) return;
    cache[prop] = value;
    node.style.setProperty(prop, value);
  }

  const hexToRgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (hex, other, t) => {
    const a = hexToRgb(hex), b = hexToRgb(other);
    return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;
  };

  window.Core = { clamp, lerp, span, map, ease, Spring, el, css, hexToRgb, mix };
})();

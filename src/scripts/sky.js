// Home hero: one cloud of stars that settles into a golf course, a dining room, then a web page.
// Plain canvas, no library. It stops off screen, on Pause, and shows one still frame when the
// visitor has asked for less motion.
const canvas = document.querySelector('[data-sky]');
const hero = document.querySelector('[data-hero]');
const ctx = canvas?.getContext('2d');

const MINT = '#5dffd6', GREEN = '#4fd39d', AMBER = '#ffc27a', PALE = '#dfe4ff', BLUE = '#7f9bff', DIM = '#6c76a8';
const HOLD = 6500, FLY = 1900;
const rand = Math.random;

// Each shape is a list of strokes on a 2 × 2 plane: [weight, colour, t => [x, y, z]].
const line = (x1, y1, x2, y2, c, w = 1, z = 0, z2 = z) =>
  [Math.hypot(x2 - x1, y2 - y1, z2 - z) * w, c, (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, z + (z2 - z) * t]];
const ring = (x, y, rx, ry, c, w = 1, z = 0, rot = 0) =>
  [Math.PI * (rx + ry) * w, c, (t) => {
    const a = t * Math.PI * 2, u = Math.cos(a) * rx, v = Math.sin(a) * ry;
    return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot), z];
  }];
const disc = (x, y, rx, ry, c, w = 6, z = 0, rot = 0) =>
  [Math.PI * rx * ry * w, c, () => {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()), u = Math.cos(a) * rx * r, v = Math.sin(a) * ry * r;
    return [x + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot), z];
  }];
const box = (x, y, w, h, c, k = 1, z = 0) =>
  [line(x, y, x + w, y, c, k, z), line(x + w, y, x + w, y + h, c, k, z), line(x + w, y + h, x, y + h, c, k, z), line(x, y + h, x, y, c, k, z)];
const fill = (x, y, w, h, c, k = 5, z = 0) => [w * h * k, c, () => [x + rand() * w, y + rand() * h, z]];

const hill = (x, y) => 0.09 * Math.sin(x * 2.6 + 0.6) * Math.cos(y * 2.2) + 0.05 * Math.sin(y * 4.4 + x * 2);
function onHill(stroke) {
  const f = stroke[2];
  return [stroke[0], stroke[1], (t) => { const p = f(t); return [p[0], p[1], p[2] + hill(p[0], p[1])]; }];
}
function golf() {
  const s = [];
  // The play line bends from the tee to the green.
  const path = (t) => { const u = 1 - t; return [u * u * -1.05 + 2 * u * t * -0.15 + t * t * 0.62, u * u * 0.72 + 2 * u * t * 0.55 + t * t * -0.5]; };
  const width = (t) => 0.13 + 0.1 * Math.sin(t * Math.PI * 1.1);
  for (const k of [-1, 1]) s.push([4.2, GREEN, (t) => { const p = path(t), q = path(t + 0.01), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [p[0] - dy / l * width(t) * k, p[1] + dx / l * width(t) * k, 0]; }]);
  s.push([3.4, GREEN, () => { const t = rand(), k = rand() * 2 - 1, p = path(t), q = path(t + 0.01), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [p[0] - dy / l * width(t) * k, p[1] + dx / l * width(t) * k, 0]; }]);
  s.push([2, PALE, (t) => { const d = Math.floor(t * 16) / 16 + (t * 16 % 1) / 32; return [...path(d), 0.01]; }]);
  for (const r of [1, 0.72, 0.42]) s.push(ring(0.64, -0.52, 0.25 * r, 0.19 * r, MINT, 1.5, 0.01, 0.3));
  s.push(disc(0.64, -0.52, 0.25, 0.19, MINT, 5, 0.01, 0.3));
  for (const b of [[0.3, -0.62, 0.11, 0.06, 0.6], [0.93, -0.32, 0.12, 0.06, -0.5], [0.02, 0.17, 0.1, 0.05, 0.9]]) s.push(ring(b[0], b[1], b[2], b[3], AMBER, 1.5, 0, b[4]), disc(b[0], b[1], b[2], b[3], AMBER, 12, 0, b[4]));
  s.push(ring(0.35, 0.62, 0.34, 0.16, BLUE, 1.3, 0, -0.25), ring(0.35, 0.62, 0.24, 0.1, BLUE, 1, 0, -0.25));
  // Contour lines of the land around.
  for (let i = 0; i < 9; i++) { const y0 = -1 + i * 0.25; s.push([1.5, DIM, (t) => [-1.3 + 2.6 * t, y0 + 0.07 * Math.sin(t * 7 + i), -0.02]]); }
  const g = s.map(onHill), z = hill(0.66, -0.54);
  g.push(line(0.66, -0.54, 0.66, -0.54, PALE, 3, z, z + 0.46), [0.5, AMBER, () => { const u = rand(), v = (rand() - 0.5) * (1 - u); return [0.66 + u * 0.2, -0.54, z + 0.39 + v * 0.14]; }]);
  return g;
}
function resto() {
  const s = [...box(-1.15, -0.9, 2.3, 1.8, DIM, 0.8)];
  const chair = (x, y) => s.push(ring(x, y, 0.045, 0.045, PALE, 1.4, 0.05));
  for (const [x, y, r] of [[-0.72, 0.42, 0.2], [-0.05, 0.5, 0.17], [0.66, 0.4, 0.22], [-0.78, -0.22, 0.16]]) {
    s.push(ring(x, y, r, r, GREEN, 1.7, 0.12), disc(x, y, r, r, GREEN, 5, 0.12), ring(x, y, r * 0.42, r * 0.42, AMBER, 1.4, 0.13));
    const n = r > 0.18 ? 6 : 4;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + 0.4; chair(x + Math.cos(a) * (r + 0.09), y + Math.sin(a) * (r + 0.09)); }
  }
  for (const x of [-0.3, 0.12]) { s.push(...box(x, -0.22, 0.26, 0.4, GREEN, 1.4, 0.12), fill(x, -0.22, 0.26, 0.4, GREEN, 5, 0.12)); for (const y of [-0.12, 0.08]) { chair(x - 0.07, y); chair(x + 0.33, y); } }
  // The pass, with plates waiting, then the kitchen behind it.
  s.push(...box(-0.95, -0.62, 1.5, 0.12, AMBER, 1.5, 0.2), fill(-0.95, -0.62, 1.5, 0.12, AMBER, 6, 0.2));
  for (let i = 0; i < 5; i++) s.push(ring(-0.8 + i * 0.3, -0.56, 0.042, 0.042, PALE, 2.4, 0.22));
  for (let i = 0; i < 4; i++) s.push(...box(-0.95 + i * 0.38, -0.86, 0.32, 0.12, BLUE, 0.9, 0.16));
  s.push(...box(0.72, -0.8, 0.3, 0.75, BLUE, 1, 0.16));
  return s;
}
function site() {
  const s = [...box(-1.1, -0.78, 1.95, 1.5, PALE, 1.5), line(-1.1, -0.64, 0.85, -0.64, PALE, 1)];
  for (let i = 0; i < 3; i++) s.push(disc(-1.02 + i * 0.07, -0.71, 0.018, 0.018, AMBER, 90));
  // Picture with a horizon, a title, a text, a button, three cards.
  s.push(...box(-0.05, -0.52, 0.78, 0.62, BLUE, 1.2, 0.05), ring(0.5, -0.34, 0.07, 0.07, AMBER, 2.2, 0.07), disc(0.5, -0.34, 0.07, 0.07, AMBER, 16, 0.07));
  s.push([1.9, BLUE, (t) => [-0.05 + 0.78 * t, -0.08 - 0.12 * Math.abs(Math.sin(t * 5 + 0.4)), 0.06]], [1.3, BLUE, () => { const t = rand(), y = -0.08 - 0.12 * Math.abs(Math.sin(t * 5 + 0.4)); return [-0.05 + 0.78 * t, y + rand() * (0.1 - y), 0.06]; }]);
  for (const [y, w] of [[-0.46, 0.78], [-0.32, 0.6]]) s.push(fill(-0.97, y, w, 0.075, PALE, 24, 0.04));
  for (const [y, w] of [[-0.14, 0.7], [-0.08, 0.64], [-0.02, 0.45]]) s.push(line(-0.97, y, -0.97 + w, y, DIM, 1.5));
  s.push(...box(-0.97, 0.07, 0.32, 0.1, AMBER, 1.2, 0.06), fill(-0.97, 0.07, 0.32, 0.1, AMBER, 24, 0.06));
  for (let i = 0; i < 3; i++) { const x = -0.97 + i * 0.585; s.push(...box(x, 0.28, 0.5, 0.34, GREEN, 1.1, 0.03), fill(x, 0.28, 0.5, 0.18, GREEN, 5, 0.03), line(x + 0.05, 0.53, x + 0.35, 0.53, PALE, 1.4, 0.03)); }
  // The same page on a phone, in front.
  s.push(...box(0.68, -0.14, 0.44, 0.92, MINT, 1.8, 0.3), fill(0.73, -0.06, 0.34, 0.26, MINT, 8, 0.3), line(0.73, 0.3, 1.05, 0.3, PALE, 2.4, 0.3), line(0.73, 0.38, 0.97, 0.38, PALE, 2, 0.3), fill(0.73, 0.52, 0.24, 0.08, AMBER, 22, 0.3));
  return s;
}
// tilt: how far the plane leans back; spin: its turn on itself; size: its scale.
const SHAPES = { golf: { make: golf, tilt: 0.98, spin: -0.3, size: 1.12 }, resto: { make: resto, tilt: 0.86, spin: 0.42, size: 1.02 }, site: { make: site, tilt: 0.3, spin: -0.1, size: 0.8 } };
const ORDER = Object.keys(SHAPES);

function sample(strokes, n) {
  const total = strokes.reduce((a, s) => a + s[0], 0);
  const out = [];
  let left = 0;
  for (const [w, c, f] of strokes) {
    left += (w / total) * n;
    const k = Math.floor(left);
    left -= k;
    for (let i = 0; i < k; i++) { const p = f((i + rand() * 0.5) / k); p.push(c); out.push(p); }
  }
  while (out.length < n) out.push(out[Math.floor(rand() * out.length)]);
  // Shuffled so that stars cross the sky from one shape to the next.
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out.slice(0, n);
}

if (ctx) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = [...document.querySelectorAll('[data-shape]')];
  const pauseButton = document.querySelector('[data-sky-pause]');
  let W, H, dpr, count, points, stars, from, to, cx, cy, unit;
  let clock = 0, last = 0, startedAt = 0, frame = 0, onScreen = true, paused = false, px = 0, py = 0, tx = 0, ty = 0;

  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const wide = W >= 900;
    const n = wide ? 4200 : 2300;
    cx = wide ? W * 0.72 : W * 0.5;
    cy = wide ? H * 0.47 : H * 0.27;
    unit = wide ? Math.min(W * 0.255, H * 0.46) : Math.min(W * 0.41, H * 0.24);
    if (n !== count) {
      count = n;
      points = Object.fromEntries(ORDER.map((k) => [k, sample(SHAPES[k].make(), n)]));
      stars = Array.from({ length: wide ? 420 : 200 }, () => [rand(), rand(), 0.4 + rand() * 1.1, rand() * 6.3, 0.15 + rand() * 0.5]);
      from = from || 'sky'; to = to || 'golf';
      seeds = Array.from({ length: n }, () => [rand(), (rand() - 0.5) * 2, (rand() - 0.5) * 2, rand() * 2.8 - 1.4, rand() * 2.8 - 1.4]);
    }
  }
  let seeds = [];

  function project(p, s, sway) {
    const a = s.spin + sway, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(s.tilt + ty * 0.08), st = Math.sin(s.tilt + ty * 0.08);
    const x = p[0] * ca - p[1] * sa, y = p[0] * sa + p[1] * ca;
    const depth = y * st + p[2] * ct;
    const k = 3.4 / (3.4 - depth) * s.size * unit;
    return [cx + x * k, cy + (y * ct - p[2] * st * 1.15) * k, k / unit];
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = PALE;
    for (const s of stars) {
      ctx.globalAlpha = s[4] * (0.7 + 0.3 * Math.sin(clock / 900 + s[3]));
      ctx.fillRect(((s[0] + clock / 9e5) % 1) * W - px * s[2] * 8, s[1] * H - py * s[2] * 8, s[2], s[2]);
    }
    const t = (clock - startedAt) / FLY;
    const sway = Math.sin(clock / 5200) * 0.09 + px * 0.12;
    const A = SHAPES[from], B = SHAPES[to];
    for (let i = 0; i < count; i++) {
      const q = points[to][i], e = seeds[i];
      const u = Math.min(1, Math.max(0, t * 1.55 - e[0] * 0.55));
      const k = u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
      const b = project(q, B, sway);
      let x = b[0], y = b[1], colour = q[3];
      if (k < 1) {
        const a = A ? project(points[from][i], A, sway) : [cx + e[3] * W * 0.5, cy + e[4] * H * 0.5, 1];
        const arc = Math.sin(k * Math.PI) * unit * 0.42;
        x = a[0] + (b[0] - a[0]) * k + e[1] * arc;
        y = a[1] + (b[1] - a[1]) * k + e[2] * arc;
        if (k < 0.5 && A) colour = points[from][i][3];
      }
      ctx.fillStyle = colour;
      ctx.globalAlpha = Math.min(1, 0.3 + 0.6 * b[2] ** 3 * (0.65 + e[0] * 0.5));
      const r = (1.25 + e[0] * 0.85) * b[2];
      ctx.fillRect(x, y, r, r);
    }
    ctx.globalAlpha = 1;
  }
  function mark() { buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.shape === to))); }
  function go(next) {
    if (next === to) return;
    from = to; to = next;
    startedAt = clock;
    mark();
    // Paused or calm: straight to the new shape, without the flight.
    if (paused || calm.matches) { startedAt = clock - FLY * 2; draw(); }
  }
  function tick(now) {
    frame = requestAnimationFrame(tick);
    clock += Math.min(50, now - last);
    last = now;
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    if (clock - startedAt > HOLD + FLY) go(ORDER[(ORDER.indexOf(to) + 1) % ORDER.length]);
    draw();
  }
  function run() {
    cancelAnimationFrame(frame);
    if (paused || calm.matches || !onScreen || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function settle() {
    pauseButton.hidden = calm.matches;
    if (calm.matches) { startedAt = clock - FLY * 2; draw(); }
    run();
  }

  size();
  mark();
  settle();
  hero.classList.add('live');
  buttons.forEach((b) => b.addEventListener('click', () => go(b.dataset.shape)));
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    pauseButton.setAttribute('aria-pressed', String(paused));
    run();
  });
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX / W * 2 - 1; ty = e.clientY / H * 2 - 1;
  });
  new ResizeObserver(() => { size(); draw(); }).observe(hero);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); }).observe(hero);
  document.addEventListener('visibilitychange', run);
  calm.addEventListener('change', settle);
}

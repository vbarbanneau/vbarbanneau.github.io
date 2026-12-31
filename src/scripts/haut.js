// Le haut de l'accueil et celui d'Applications. Se charge après ciel.js. Le ciel n'est pas touché : tout se dessine devant lui.
import { $, $$, root, L, narrow, still } from './commun.js';
// `html.vif` est posé dans la page quand les animations sont permises ; sans lui, la scène finale est simplement là, fixe.
const mix = (a, b, k) => a + (b - a) * k, lim = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const step = (p, a, b) => { const k = lim((p - a) / (b - a)); return k * k * (3 - 2 * k); };

// Sans carte graphique, ces mouvements saccadent : on montre la scène fixe.
const slow = (() => {
  const g = document.createElement('canvas').getContext('webgl'); if (!g) return true;
  const e = g.getExtension('WEBGL_debug_renderer_info'), name = String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext();
  return /swiftshader|basic render|llvmpipe|software/i.test(name);
})();
if (slow && root.classList.contains('vif')) root.classList.replace('vif', 'lent'); // `lent` garde le titre à la même place

/* L'idée prend forme : des étoiles, un plan, des couleurs, puis les vrais écrans. Tout suit le défilement, dans les deux sens. */
(() => {
  const zone = $('.scene'); if (!zone) return;
  const pin = $('.pin', zone), c = $('#plan'), g = c.getContext('2d'), tab = $('.tableau', zone), big = $('.ecran', zone), tel = $('.tel', zone);
  const title = $('.titre', zone), words = $$('.mot > span', zone), pass = $('.passer', zone);
  const FAR = 1500, TILT = .92; // recul de la perspective ; plan couché, en radians
  let data = null, W = 0, H = 0, now = -1, goal = 0, last = 0, run = false, ink = '#fff', shapes = [], stars = [], phone = null, seen = true, fine = 2, heavy = 0;
  const live = () => root.classList.contains('vif') && data;
  const rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(97);

  function build() {
    const r = Math.min(devicePixelRatio || 1, fine); W = pin.clientWidth; H = pin.clientHeight;
    c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); g.lineJoin = 'round';
    ink = getComputedStyle(root).getPropertyValue('--cold').trim();
    if (!data) return;
    // Tout est mesuré depuis le centre du tableau : c'est autour de lui que le plan se redresse.
    const cx = tab.offsetWidth / 2, cy = tab.offsetHeight / 2, s = narrow.matches && innerWidth < 700 ? data.tel : data.ordi;
    const bx = big.offsetLeft - cx, by = big.offsetTop - cy, bw = big.offsetWidth, bh = big.offsetHeight, k = tel.offsetWidth / 1000, tx = tel.offsetLeft - cx, ty = tel.offsetTop - cy;
    const soft = (n) => parseFloat(getComputedStyle(n).borderTopLeftRadius);
    const rect = (x, y, w, h, q) => { const o = Math.min(q, w / 2, h / 2), out = []; [[x + w - o, y + o, -1], [x + w - o, y + h - o, 0], [x + o, y + h - o, 1], [x + o, y + o, 2]].forEach(([a, b, t]) => { for (let i = 0; i < 5; i++) { const v = (t + i / 4) * Math.PI / 2; out.push(a + Math.cos(v) * o, b + Math.sin(v) * o); } }); return out; };
    const shape = (pts, fill, z, more) => { let mx = 0; for (let i = 0; i < pts.length; i += 2) mx += pts[i]; return { pts, fill: '#' + fill, z, u: lim(mix(rnd(), (mx / (pts.length / 2) - bx) / bw, .72)), ...more }; };
    shapes = [shape(rect(bx, by, bw, bh, soft(big)), s.base, 0, { u: 0, frame: 1 })];
    s.p.forEach(([col, p]) => shapes.push(shape(p.map((v, i) => (i % 2 ? by + v * bh / 1000 : bx + v * bw / 1000)), col, 0, {})));
    phone = [shape(rect(tx, ty, tel.offsetWidth, tel.offsetHeight, soft(tel)), data.app.base, 1, { u: .2, frame: 1 })];
    data.app.c.forEach(([col, rim, x, y, w, h]) => phone.push(shape(rect(tx + x * k, ty + y * k, w * k, h * k, 24 * k), col, 1, { rim: '#' + rim, u: .3 + y / 4400 })));
    data.app.t.forEach(([col, x, y, w, h]) => phone.push(shape(rect(tx + x * k, ty + (y + h * .16) * k, w * k, h * .68 * k, 6 * k), col, 1, { text: 1, u: .34 + y / 4400 })));
    // Une étoile sur quelques points du plan. Chacune part d'un endroit du ciel.
    const every = innerWidth < 700 ? 6 : 5; stars = []; let n = 0;
    shapes.concat(phone).forEach((f) => { if (f.text) return; for (let i = 0; i < f.pts.length; i += 2) if (f.frame ? i % 10 === 0 : n++ % every === 0) stars.push({ x: f.pts[i], y: f.pts[i + 1], z: f.z, u: f.u, sx: (rnd() - .5) * W * 1.25, sy: (rnd() - .5) * H * 1.25, r: .5 + rnd() ** 3 * 1.5, b: rnd(), w: (rnd() - .5) * 170 }); });
  }

  const P = [0, 0]; let ca = 1, sa = 0, zoom = 1, ox = 0, oy = 0, lift = 0;
  const project = (x, y, z) => { const z0 = z * lift, y1 = y * ca - z0 * sa, q = FAR / (FAR - (y * sa + z0 * ca)); P[0] = ox + x * q * zoom; P[1] = oy + y1 * q * zoom; return P; };
  function trace(f, part) {
    const n = f.pts.length / 2, end = Math.min(n, n * part), full = Math.floor(end); g.beginPath();
    project(f.pts[0], f.pts[1], f.z); g.moveTo(P[0], P[1]);
    for (let i = 1; i <= full && i < n; i++) { project(f.pts[i * 2], f.pts[i * 2 + 1], f.z); g.lineTo(P[0], P[1]); }
    if (part >= 1) { g.closePath(); return; }
    const a = full * 2, b = ((full + 1) % n) * 2, k = end - full; if (a < f.pts.length) { project(mix(f.pts[a], f.pts[b], k), mix(f.pts[a + 1], f.pts[b + 1], k), f.z); g.lineTo(P[0], P[1]); }
  }
  function layer(list, p, late) {
    const plain = step(p, .78, .9); g.save();
    list.forEach((f, i) => {
      const drawn = lim((p - .17 - f.u * .15) / .13), full = f.frame ? lim((p - .43) / (late ? .07 : .2)) : lim((p - .43 - late - f.u * .13) / .08); if (drawn <= 0) return;
      trace(f, drawn);
      if (late && !i && drawn >= 1) { g.globalCompositeOperation = 'destination-out'; g.globalAlpha = lim((p - .24) / .08); g.fill(); g.globalCompositeOperation = 'source-over'; } // le téléphone passe devant
      if (full > 0) { g.globalAlpha = full; g.fillStyle = f.fill; g.fill(); if (f.rim) { g.strokeStyle = f.rim; g.lineWidth = 1.2; g.stroke(); } }
      const a = (f.frame ? .85 : f.z ? .7 : .42) * (1 - full * (f.frame ? .7 : 1)) * (1 - plain);
      if (a > .01) { g.globalAlpha = a; g.strokeStyle = ink; g.lineWidth = f.frame ? 1.3 : f.z ? 1 : .8; g.stroke(); }
      if (!i && drawn >= 1) g.clip(); // rien ne dépasse du cadre
    });
    g.restore();
  }
  function paint(p) {
    const a = TILT * (1 - step(p, .42, .8)); ca = Math.cos(a); sa = Math.sin(a); lift = 90 * a / TILT; zoom = 1 - .17 * a / TILT;
    ox = tab.offsetLeft + tab.offsetWidth / 2; oy = tab.offsetTop + tab.offsetHeight / 2;
    g.clearRect(0, 0, W, H);
    if (p > .001 && p < .995) {
      layer(shapes, p, 0); layer(phone, p, .03);
      const gone = 1 - step(p, .43, .6); g.fillStyle = ink;
      if (gone > .01) stars.forEach((s) => {
        const k = lim((p - s.u * .11 - s.b * .05) / .19), e = k * k * (3 - 2 * k); project(s.x, s.y, s.z);
        const bow = Math.sin(e * 3.1416) * s.w, x = mix(W / 2 + s.sx, P[0], e) + bow, y = mix(H / 2 + s.sy, P[1], e) + bow * .4;
        g.globalAlpha = lim(p / .05) * mix(.35 + s.b * .6, .95, e) * gone;
        const r = s.r * mix(1, .85, e); g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
        if (s.b > .86 && r > .8) { g.globalAlpha *= .14; g.beginPath(); g.arc(x, y, r * 3.2, 0, 6.3); g.fill(); }
      });
      g.globalAlpha = 1;
    }
    const out = step(p, .008, .1); title.style.opacity = 1 - out; title.style.transform = out ? `translateY(${-out * 70}px) scale(${1 + out * .05})` : ''; title.style.pointerEvents = out > .5 ? 'none' : '';
    const edge = [.05, .2, .47, .685, 9];
    words.forEach((w, i) => { const v = step(p, edge[i], edge[i] + .04) * (1 - step(p, edge[i + 1] - .02, edge[i + 1] + .012)); w.style.opacity = v; w.style.transform = `translateY(${(p < edge[i] + .05 ? 1 : -1) * (1 - v) * 16}px)`; });
    tab.style.transform = a > .0005 ? `scale(${zoom}) perspective(${FAR}px) rotateX(${a}rad)` : 'none'; tel.style.transform = a > .0005 ? `translateZ(${lift}px)` : 'none';
    big.style.setProperty('--vu', (step(p, .66, .89) * 135).toFixed(1) + '%'); tel.style.setProperty('--vu', (step(p, .7, .9) * 135).toFixed(1) + '%');
    [big, tel].forEach((n, i) => { n.style.visibility = p > (i ? .7 : .66) ? 'visible' : 'hidden'; n.classList.toggle('net', p > (i ? .9 : .89)); });
    wait(p > .89 ? null : p > .2 ? 'charge' : big.dataset.attend ?? 'charge');
    pass.classList.toggle('la', p > .02 && p < .97);
  }
  const wait = (v) => { if (v === null) { if ('attend' in big.dataset) delete big.dataset.attend; } else if (big.dataset.attend !== v) big.dataset.attend = v; }; // le film de l'étang
  // Du défilement à l'animation : [défilement, animation]. Autour de chaque repère, l'image change peu : l'étape se pose, puis la suivante vient en douceur.
  const pace = [[0, 0], [.21, .155], [.46, .42], [.71, .65], [.93, .93], [1, 1]];
  function paced(v) { const i = Math.max(1, pace.findIndex(([q]) => v <= q)), [a, b] = pace[i - 1], [c2, d] = pace[i], k = lim((v - a) / (c2 - a)); return mix(b, d, i < 2 ? k * (1.75 - .75 * k) : mix(k, k * k * (3 - 2 * k), .7)); } // le premier geste répond tout de suite
  function read() { const r = zone.getBoundingClientRect(), top = parseFloat(getComputedStyle(pin).top) || 0; goal = paced(lim((top - r.top) / (r.height - pin.offsetHeight))); }
  function frame(t) {
    const dt = Math.min(60, t - last); last = t;
    if (dt > 26 && ++heavy > 14 && fine > 1) { fine = 1; build(); } // machine lente : un dessin moins fin, et la même scène
    now = Math.abs(goal - now) < .0008 ? goal : mix(now, goal, 1 - Math.exp(-dt / 210)); paint(now);
    if (now !== goal && seen) requestAnimationFrame(frame); else run = false;
  }
  function wake() { if (run || !live()) return; run = true; last = performance.now(); requestAnimationFrame(frame); }
  function reset() { if (!live()) return; build(); read(); now = goal; paint(now); }
  addEventListener('scroll', () => { if (live()) { read(); if (goal !== now) wake(); } }, { passive: true });
  new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; if (seen) wake(); else if (live()) { now = goal; paint(now); } }).observe(zone);
  let size = ''; new ResizeObserver(() => { const s = pin.clientWidth + 'x' + pin.clientHeight + 'x' + tab.offsetWidth; if (s !== size) { size = s; reset(); } }).observe(pin);
  new MutationObserver(reset).observe(root, { attributeFilter: ['data-theme'] });
  title.addEventListener('focusin', () => { if (now > .08 && live()) scrollTo({ top: 0 }); }); // au clavier, le titre redevient visible
  // Un écran trop bas (téléphone couché) montre aussi la scène fixe.
  const may = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
  may.addEventListener('change', () => { if (slow) return; root.classList.toggle('vif', may.matches); if (!may.matches) wait(null); if (!may.matches) [title, tab, big, tel, ...words].forEach((n) => n.removeAttribute('style')); else reset(); });
  fetch('/assets/plan.json').then((r) => r.json()).then((d) => { data = d; reset(); }).catch(() => { root.classList.remove('vif'); wait(null); });
  if (!root.classList.contains('vif')) wait(null);
})();

/* Applications. Les vrais écrans dans l'espace : ils arrivent du fond, puis suivent doucement la souris et le défilement. */
(() => {
  const zone = $('.espace'); if (!zone) return;
  const deep = $('.flotte', zone); let mx = 0, my = 0, x = 0, y = 0, s = 0, run = false, seen = true, last = 0;
  function frame(t) {
    if (!seen || still.matches || document.hidden) { run = false; return; }
    requestAnimationFrame(frame); const k = 1 - Math.exp(-Math.min(60, t - last) / 260); last = t;
    const r = zone.getBoundingClientRect(), go = lim(-r.top / r.height);
    x = mix(x, mx, k); y = mix(y, my, k); s = mix(s, go, 1 - (1 - k) ** 2);
    deep.style.setProperty('--x', (x + Math.sin(t / 5200) * .16).toFixed(4)); deep.style.setProperty('--y', (y + Math.cos(t / 6400) * .16).toFixed(4)); deep.style.setProperty('--s', s.toFixed(4));
  }
  const wake = () => { if (run || slow || still.matches) return; run = true; last = performance.now(); requestAnimationFrame(frame); };
  zone.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; });
  document.addEventListener('pointerleave', () => { mx = my = 0; });
  new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; if (seen) wake(); }).observe(zone);
  document.addEventListener('visibilitychange', wake); still.addEventListener('change', () => { deep.removeAttribute('style'); wake(); });
})();

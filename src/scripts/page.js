// Le message, la méthode, les films, le thème. Se charge en dernier : c'est lui qui écrit les textes une première fois. Rien n'est envoyé ni gardé, à part la langue et le thème choisis.
import { $, $$, root, draws, L, esc, address, applyLang } from './commun.js';
const still = matchMedia('(prefers-reduced-motion: reduce)');
let sky = { star() {}, paint() {} };

/* 2. Le message s'écrit avec le visiteur */
const W = { need: new Set(['site']), when: '' };
const needs = { site: ['un site', 'a website'], care: ['le suivi de mon site', 'ongoing care for my website'], app: ['une application', 'an app'], audit: ['une mesure gratuite de mon site', 'a free measurement of my website'], ask: ['un conseil pour commencer', 'advice to get started'] };
const whens = { soon: ['dès que possible', 'as soon as possible'], months: ['dans les trois mois', 'within three months'], calm: ['sans urgence', 'with no rush'] };
function drawLetter() {
  $$('[data-need]').forEach((b) => b.setAttribute('aria-pressed', String(W.need.has(b.dataset.need))));
  $$('[data-when]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.when === W.when)));
  const list = Object.keys(needs).filter((k) => W.need.has(k)).map((k) => L(needs[k])), and = L([' et ', ' and ']);
  const what = list.length > 1 ? list.slice(0, -1).join(', ') + and + list.at(-1) : list[0] || '…';
  const text = (m) => L(['Bonjour Victor,\n\nJe cherche ', 'Hello Victor,\n\nI am looking for ']) + m(what) + (W.when ? ', ' + m(L(whens[W.when])) : '') + ($('#who')?.value.trim() ? L(['.\n\nMon activité : ', '.\n\nMy business: ']) + m($('#who').value.trim()) : '') + L(['.\n\nPouvons-nous en parler ?', '.\n\nCan we talk about it?']);
  $('#letter').innerHTML = text((s) => `<mark>${esc(s)}</mark>`);
  const plain = text((s) => s);
  $('#send').href = address + '?subject=' + encodeURIComponent(L(['Mon projet', 'My project'])) + '&body=' + encodeURIComponent(plain.replace(/\n/g, '\r\n'));
  $('#copy').dataset.copy = plain;
}
if ($('#letter')) {
$('#who')?.addEventListener('input', drawLetter);
$('#letter').closest('.write').addEventListener('click', (e) => {
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.need) W.need.has(d.need) ? W.need.delete(d.need) : W.need.add(d.need);
  else if (d.when) W.when = W.when === d.when ? '' : d.when;
  else return;
  drawLetter();
});
draws.push(drawLetter);
}
if ($('#copy-mail')) $('#copy-mail').dataset.copy = address.slice(7);
const copyLabel = (b) => { b.textContent = L(b.id === 'copy' ? ['Copier le message', 'Copy the message'] : ['Copier l’adresse', 'Copy the address']); };
$$('.copy').forEach((b) => {
  draws.push(() => copyLabel(b));
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = L(['Copié', 'Copied']); } catch { b.textContent = L(['Copie impossible', 'Could not copy']); }
    setTimeout(() => copyLabel(b), 1800);
  });
});

/* 3. La méthode : les mêmes blocs, du désordre à l'outil complet. [x, y, l, h, rotation, visible] */
const blocks = [
  [[6, 14, 17, 30, -7], [31, 12, 38, 14], [4, 9, 92, 12]],
  [[27, 46, 15, 34, 5], [31, 32, 18, 34], [4, 28, 16, 62]],
  [[46, 10, 18, 26, 4], [51, 32, 18, 34], [23, 28, 34, 34]],
  [[70, 40, 16, 38, -5], [31, 72, 38, 16], [60, 28, 36, 34]],
  [[52, 56, 13, 26, -9], [44, 76, 12, 8, 0, 0], [23, 68, 22, 22]],
  [[82, 9, 12, 26, 8], [44, 76, 12, 8, 0, 0], [48, 68, 22, 22]],
  [[8, 58, 13, 28, 6], [44, 76, 12, 8, 0, 0], [73, 68, 23, 22]],
];
const grow = $('.grow'); if (grow) grow.innerHTML = blocks.map((_, i) => `<i${i === 3 ? ' class="k"' : ''}></i>`).join('');
let method = 0;
function drawMethod() {
  $$('i', grow).forEach((n, i) => { const [x, yy, w, h, r = 0, o = 1] = blocks[i][method]; Object.entries({ x, y: yy, w, h, r, o }).forEach(([k, v]) => n.style.setProperty('--' + k, v)); });
  $$('.steps li').forEach((li, i) => { li.classList.toggle('on', i <= method); $('button', li).setAttribute('aria-pressed', String(i === method)); });
}
$$('.steps button').forEach((b, i) => b.addEventListener('click', () => { method = i; drawMethod(); }));
if (grow) drawMethod();

/* 4. Le dessin du haut de page. Clair : poussière, constellation, étoile filante. Sombre : rien ici, le ciel est dans ciel.js. */
(() => {
  const c = $('#sky'); if (!c) return;
  const g = c.getContext('2d'), hero = c.parentElement;
  let w = 0, h = 0, dust = [], nodes = [], t0 = 0, last = 0, seen = true, run = 0, shoot = null, nextShoot = 6500, mouse = null, mx = 0, my = 0, ink = {};
  const rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(41);
  // Un dessin d'étoiles par page : une page web, une enveloppe, un point d'interrogation. `1` : pas de trait vers ce point.
  const shapes = {
    site: [[0, .2], [.02, 0], [.5, .02], [.98, 0], [1, .2], [.5, .19], [0, .2], [.01, .6], [0, 1], [.5, .98], [1, 1], [.99, .6], [1, .2]],
    mail: [[0, .08], [.5, .06], [1, .08], [.99, .5], [1, .94], [.5, .95], [0, .94], [.01, .5], [0, .08], [.27, .36], [.5, .58], [.73, .36], [1, .08]],
    lost: [[.24, .3], [.3, .1], [.48, .02], [.68, .1], [.75, .28], [.64, .45], [.5, .55], [.5, .72], [.5, .95, 1]],
  };
  function size() {
    const r = Math.min(devicePixelRatio || 1, 2); w = hero.clientWidth; h = hero.clientHeight;
    c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
    const n = Math.round(Math.min(170, w * h / 8200));
    dust = Array.from({ length: n }, () => ({ x: rnd() * w, y: rnd() * h, r: .45 + rnd() ** 3 * 1.15, a: .22 + rnd() * .5, p: rnd() * 6.3, d: .3 + rnd() * .7 }));
    const at = (s) => { const n2 = $(s); if (!n2) return null; const b = n2.getBoundingClientRect(), o = hero.getBoundingClientRect(); return b.width ? [b.left - o.left, b.top - o.top, b.width, b.height] : null; };
        const box = at('[data-stars]'), shape = box && shapes[$('[data-stars]').dataset.stars];
    if (shape) nodes = shape.map(([x, yy, jump]) => [box[0] + x * box[2], box[1] + yy * box[3], jump]);
    else if (at('#sort') && w > 899) {
      const t = at('.head h1'), q = at('#rangement'), [X, Y, W2] = t;
      nodes = [[X + 6, Y - 34], [X + W2 * .2, Y - 88], [X + W2 * .42, Y - 56], [X + W2 * .68, Y - 104], [X + W2 * .92, Y - 72], [q[0] - 44, Y + 4], [q[0] - 62, Y + 96], [q[0] - 34, Y + 170]];
    } else nodes = []; // accueil : de la poussière seulement, haut.js dessine le reste
  }
  const quiet = !!$('[data-stars]');
  const colours = () => { const s = getComputedStyle(root), day = root.dataset.theme === 'light'; ink = { cold: s.getPropertyValue('--cold').trim(), star: s.getPropertyValue('--star').trim(), day, k: day ? .62 : 1 }; };
  const dot = (x, yy, r, a, col) => { g.globalAlpha = Math.max(0, Math.min(1, a)); g.fillStyle = col; g.beginPath(); g.arc(x, yy, r, 0, 6.3); g.fill(); };
  const line = (a, b, al, col, wd = 1) => { g.globalAlpha = al; g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); };
  function paint(t) {
    g.clearRect(0, 0, w, h);
    const tx = mouse ? (mouse[0] / w - .5) * 10 : 0, ty = mouse ? (mouse[1] / h - .5) * 7 : 0; mx += (tx - mx) * .05; my += (ty - my) * .05;
    const near = [];
    if (ink.day) dust.forEach((s) => {
      const x = s.x + mx * s.d, yy = s.y + my * s.d, tw = still.matches ? .8 : .72 + .28 * Math.sin(t / 1500 + s.p);
      dot(x, yy, s.r, s.a * tw * ink.k, ink.cold);
      if (mouse) { const d = Math.hypot(x - mouse[0], yy - mouse[1]); if (d < 125) near.push([d, x, yy]); }
    });
    near.sort((a, b) => a[0] - b[0]).slice(0, 4).forEach(([d, x, yy]) => line([x, yy], mouse, .22 * (1 - d / 125), ink.cold));
    const grown = still.matches ? nodes.length : Math.max(0, (t - t0 - 350) / 260), P = nodes.map(([x, yy], i) => [x + mx * (.7 + (i % 3) * .25), yy + my * (.7 + (i % 3) * .25)]);
    if (ink.day || quiet) P.forEach((p, i) => {
      if (i > grown) return;
      const next = P[i + 1], part = Math.min(1, grown - i);
      if (next && !nodes[i + 1][2] && part > 0) line(p, [p[0] + (next[0] - p[0]) * part, p[1] + (next[1] - p[1]) * part], ink.day ? .34 : .3, ink.cold);
      dot(p[0], p[1], 6, .1, ink.star); dot(p[0], p[1], i % 3 ? 1.6 : 2.2, .92, i % 3 ? ink.cold : ink.star);
    });
    if (shoot) {
      const q = (t - shoot.t) / 1150;
      if (q >= 1) shoot = null;
      else {
        const e = 1 - (1 - q) ** 2, x = shoot.x + shoot.dx * e, yy = shoot.y + shoot.dy * e, len = .42 * Math.sin(q * 3.14), bx = x - shoot.dx * len, by = yy - shoot.dy * len;
        const gr = g.createLinearGradient(bx, by, x, yy); gr.addColorStop(0, 'transparent'); gr.addColorStop(1, ink.day ? ink.star : '#fff');
        line([bx, by], [x, yy], Math.sin(q * 3.14), gr, 2); dot(x, yy, 1.9, .95 * Math.sin(q * 3.14), ink.day ? ink.star : '#fff'); dot(x, yy, 6, .16 * Math.sin(q * 3.14), ink.star);
      }
    }
    g.globalAlpha = 1;
  }
  function star() { if (!ink.day) { window.ciel?.star(); return; } if (still.matches || shoot) return; const y0 = 14 + Math.random() * h * .16; shoot = { t: performance.now(), x: w * (.3 + Math.random() * .3), y: y0, dx: Math.min(420, w * .5), dy: 90 + Math.random() * 50 }; }
  function frame(t) {
    if (!run) return; requestAnimationFrame(frame);
    if (t - last < 24) return; last = t; t0 ||= t;
    if (ink.day && t - t0 > nextShoot) { star(); nextShoot = t - t0 + 9000 + Math.random() * 7000; }
    paint(t);
  }
  function go() { const on = seen && !document.hidden && !still.matches && ink.day; if (on && !run) { run = 1; requestAnimationFrame(frame); } else if (!on) run = 0; if (still.matches) paint(0); }
  colours(); size();
  let shape = '';
  new ResizeObserver(() => { const k = w + 'x' + h; if (hero.clientWidth + 'x' + hero.clientHeight === k && shape) return; shape = k; size(); paint(performance.now()); }).observe(hero);
  new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; go(); }).observe(hero);
  document.addEventListener('visibilitychange', go); still.addEventListener('change', go);
  hero.addEventListener('pointermove', (e) => { const o = hero.getBoundingClientRect(); mouse = [e.clientX - o.left, e.clientY - o.top]; });
  ['pointerleave', 'pointercancel'].forEach((n) => hero.addEventListener(n, () => { mouse = null; }));
  hero.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') setTimeout(() => { mouse = null; }, 700); });
  document.fonts?.ready.then(() => { size(); paint(performance.now()); });
  draws.push(() => { size(); if (still.matches) paint(0); });
  sky = { star, paint: () => { colours(); paint(performance.now()); go(); } };
  go();
})();

/* 5. Les films de la 3D : muets, en boucle, un seul à la fois. L'image fixe d'abord ; elle reste avec « moins d'animations » ou « économie de données ». */
(() => {
  const films = $$('[data-film]').map((box) => ({ box, part: 0 })); if (!films.length) return;
  const modest = [matchMedia('(prefers-reduced-motion: reduce)'), matchMedia('(prefers-reduced-data: reduce)')];
  const no = () => modest.some((m) => m.matches) || !!navigator.connection?.saveData;
  let stop = false; // le visiteur a mis en pause : vaut pour tous les films
  const icon = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  function name(f) {
    if (!f.b) return;
    f.b.innerHTML = icon(stop ? 'M8 5v14l11-7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z');
    f.b.setAttribute('aria-label', stop ? L(['Lire le film', 'Play the film']) : L(['Mettre le film en pause', 'Pause the film']));
  }
  function load(f) {
    if (f.v || f.bad || no() || f.box.dataset.attend === '') return;
    const v = f.v = document.createElement('video'), n = '/assets/films/' + f.box.dataset.film, small = 'tel' in f.box.dataset && innerWidth < 700;
    v.muted = v.loop = v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
    const add = (src, type) => { const s = document.createElement('source'); s.src = src; s.type = type; v.append(s); };
    if (!small && 'webm' in f.box.dataset) add(n + '.webm', 'video/webm');
    add(n + (small ? '-tel' : '') + '.mp4', 'video/mp4');
    v.addEventListener('playing', () => f.box.classList.add('joue'));
    v.lastChild.addEventListener('error', () => { f.bad = true; hide(f); choose(); }); // film illisible : l'image fixe reste
    f.b = document.createElement('button'); f.b.className = 'film-b'; f.b.type = 'button';
    f.b.addEventListener('click', () => { stop = !stop; films.forEach(name); choose(); });
    name(f); f.box.append(v, f.b);
  }
  function hide(f) { if (f.v) { f.v.pause(); f.v.hidden = f.b.hidden = true; } f.box.classList.remove('joue'); }
  function show(f) { if (f.v && !f.bad) f.v.hidden = f.b.hidden = false; }
  function choose() {
    const best = stop || document.hidden || no() ? null : films.filter((f) => f.v && !f.bad && f.part >= .35 && !('attend' in f.box.dataset)).sort((a, b) => b.part - a.part)[0];
    films.forEach((f) => { if (!f.v || f.bad) return; if (f === best) { if (f.v.paused) f.v.play().catch(() => {}); } else if (!f.v.paused) f.v.pause(); });
    const calm = !!best && !best.box.closest('.haut'); // en haut de page, le ciel continue de vivre
    if (window.ciel && ciel.calm !== calm) { ciel.calm = calm; if (!calm) ciel.wake(); }
  }
  const of = (e) => films.find((f) => f.box === e.target);
  const near = new IntersectionObserver((es) => { es.forEach((e) => { const f = of(e); f.near = e.isIntersecting; if (f.near) load(f); }); choose(); }, { rootMargin: '500px 0px' });
  const view = new IntersectionObserver((es) => { es.forEach((e) => { of(e).part = e.isIntersecting ? Math.max(e.intersectionRatio, e.intersectionRect.height / innerHeight) : 0; }); choose(); }, { threshold: [0, .2, .35, .5, .65, .8, 1] });
  films.forEach((f) => { near.observe(f.box); view.observe(f.box); });
  // `data-attend` : vide, le film n'est pas chargé ; « charge », il se prépare ; absent, il peut jouer. Posé par haut.js.
  new MutationObserver((ms) => { ms.forEach(({ target }) => { const f = films.find((x) => x.box === target); if (f?.near) load(f); }); choose(); }).observe(document.body, { subtree: true, attributeFilter: ['data-attend'] });
  document.addEventListener('visibilitychange', choose);
  modest.forEach((m) => m.addEventListener('change', () => { films.forEach((f) => { if (no()) hide(f); else { show(f); if (f.near) load(f); } }); choose(); }));
  draws.push(() => films.forEach(name));
})();

/* Thème */
const themeBtn = $('#theme');
const nameTheme = () => themeBtn.setAttribute('aria-label', root.dataset.theme === 'light' ? L(['Passer au thème sombre', 'Switch to the dark theme']) : L(['Passer au thème clair', 'Switch to the light theme']));
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* pas de stockage */ }
  nameTheme(); sky.paint();
});
draws.push(nameTheme);
applyLang();

// La base de toutes les pages : langue, contact. L'adresse et le numéro sont assemblés ici : ils ne sont pas en clair dans la page.
const $ = (s, n = document) => n.querySelector(s), $$ = (s, n = document) => [...n.querySelectorAll(s)];
const root = document.documentElement, draws = [];
let lang = root.lang === 'fr' ? 'fr' : 'en';
const L = (v) => (Array.isArray(v) ? v[lang === 'fr' ? 0 : 1] : v);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const narrow = matchMedia('(max-width: 899px)');
/* Langue et contact : comme sur le site actuel */
const address = 'mailto:' + 'vbarbanneau' + '@' + 'gmail.com';
$$('.js-whatsapp').forEach((a) => { a.href = 'https://wa.me/' + '33' + '6' + '16884061'; });
$$('.js-phone').forEach((n) => { n.textContent = '+33 6 ' + '16 88 40 61'; });
$$('.js-mail-text').forEach((a) => { a.textContent = address.slice(7); });
function applyLang() {
  root.lang = lang;
  $$('[data-href-fr]').forEach((a) => { a.href = a.getAttribute('data-href-' + lang); });
  $$('[data-alt-fr]').forEach((n) => { n.alt = n.getAttribute('data-alt-' + lang); });
  $$('.js-mail').forEach((a) => { const s = a.getAttribute('data-subject-' + lang); a.href = address + (s ? '?subject=' + encodeURIComponent(s) : ''); });
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  draws.forEach((d) => d());
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch { /* pas de stockage */ } applyLang(); }));

const still = matchMedia('(prefers-reduced-motion: reduce)');
export { $, $$, root, draws, L, esc, narrow, address, applyLang, still };

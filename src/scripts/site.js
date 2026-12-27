// Shared by all the pages: language, contact links, price tabs, product stories, private access.
const root = document.documentElement;
const all = (s, n = document) => [...n.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let lang = root.lang === 'fr' ? 'fr' : 'en';

// The address and the number are assembled here so they are not in the markup as plain text.
const address = 'mailto:' + 'vbarbanneau' + '@' + 'gmail.com';
const whatsapp = 'https://wa.me/' + '33' + '6' + '16884061';
all('.js-whatsapp').forEach((a) => { a.href = whatsapp; });
all('.js-mail-text').forEach((a) => { a.textContent = address.slice(7); });
// The legal notice shows the number as text.
all('.js-phone').forEach((n) => { n.textContent = '+33 6 ' + '16 88 40 61'; });

function applyLang() {
  root.lang = lang;
  all('[data-alt-fr]').forEach((n) => { n.alt = n.getAttribute('data-alt-' + lang); });
  all('[data-href-fr]').forEach((a) => { a.href = a.getAttribute('data-href-' + lang); });
  all('.js-mail').forEach((a) => {
    const subject = a.getAttribute('data-subject-' + lang);
    a.href = address + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  });
  // Notices: one article per language; without JavaScript both stay visible.
  all('[data-lang-block]').forEach((n) => { n.hidden = n.getAttribute('data-lang-block') !== lang; });
  all('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.dispatchEvent(new CustomEvent('langchange'));
}
all('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  try { localStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
  applyLang();
}));

// The bar gets its background once the page has moved.
const bar = document.querySelector('.bar');
const onScroll = () => bar.classList.toggle('solid', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Price lists of the home page, one at a time. Without JavaScript all three show.
const tabs = all('[data-tab]');
function showTab(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
  });
  all('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
}
tabs.forEach((t, i) => {
  t.id = 'tab-' + t.dataset.tab;
  const panel = document.querySelector(`[data-panel="${t.dataset.tab}"]`);
  panel.id = 'panel-' + t.dataset.tab;
  panel.setAttribute('aria-labelledby', t.id);
  t.setAttribute('aria-controls', panel.id);
  t.addEventListener('click', () => showTab(t));
  t.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    showTab(next);
    next.focus();
  });
});
if (tabs.length) showTab(tabs[0]);

// Blocks that rise as they enter the screen. The hidden state is only set here, so nothing stays
// invisible without JavaScript, and blocks already on screen do not blink.
if (!calm.matches && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.remove('below');
    seen.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  all('[data-reveal], .m-box, .m-row, .step, .product-head, .statement').forEach((n) => {
    if (n.getBoundingClientRect().top < innerHeight) return;
    n.classList.add('rise', 'below');
    seen.observe(n);
  });
}

// Product stories: the step in the middle of the screen decides what the sticky screen shows.
all('[data-product]').forEach((product) => {
  const steps = all('[data-step]', product);
  const media = all('[data-media].stage-media', product);
  const caps = all('[data-cap]', product);
  const play = product.querySelector('[data-play]');
  let visible = false;
  let paused = calm.matches;

  function videos() {
    all('video', product).forEach((v) => {
      const shown = v.dataset.l === lang && v.closest('.stage-media').classList.contains('on');
      if (shown && !v.poster) v.poster = v.dataset.poster;
      if (shown && visible && !paused) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    });
    if (!play) return;
    play.hidden = !product.querySelector('.stage-media.on video');
    play.setAttribute('aria-pressed', String(paused));
  }
  function show(step) {
    steps.forEach((s) => s.classList.toggle('on', s === step));
    media.forEach((m) => {
      const on = m.dataset.media === step.dataset.media;
      m.classList.toggle('on', on);
      if (on) m.style.cssText = step.style.cssText;
    });
    caps.forEach((c) => c.classList.toggle('on', c.dataset.cap === step.dataset.media));
    videos();
  }
  // On a phone the screen sits at the top, so the reading line is lower.
  const line = matchMedia('(min-width: 900px)').matches ? '-50% 0px -49% 0px' : '-68% 0px -31% 0px';
  const reading = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && show(e.target)), { rootMargin: line });
  steps.forEach((s) => reading.observe(s));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; videos(); }).observe(product.querySelector('.stage-frame'));
  play?.addEventListener('click', () => { paused = !paused; videos(); });
  document.addEventListener('langchange', videos);
});

// Private access: the name typed is the end of the preview's address. Nothing is stored or sent
// elsewhere: the page only asks this site whether that address exists.
const access = document.querySelector('[data-access]');
access?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const state = access.querySelector('[role=status]');
  const say = (fr, en) => { state.textContent = lang === 'fr' ? fr : en; };
  const slug = access.apercu.value.trim().split('/').filter(Boolean).pop()?.normalize('NFD')
    .replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return say('Tapez le nom de l’aperçu.', 'Type the name of the preview.');
  say('Recherche…', 'Looking…');
  try {
    const r = await fetch(`/${slug}/`, { method: 'HEAD' });
    if (r.ok) { location.href = `/${slug}/`; return; }
    say('Aucun aperçu à ce nom. Vérifiez l’adresse que je vous ai envoyée.', 'No preview has that name. Check the address I sent you.');
  } catch {
    say('La page n’a pas répondu. Vérifiez votre connexion et réessayez.', 'The page did not answer. Check your connection and try again.');
  }
});

applyLang();

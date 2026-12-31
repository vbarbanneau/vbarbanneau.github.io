// Les gestes propres aux pages Applications, Sites web, Contact et Accès privé. Se charge entre commun.js et page.js.
import { $, $$, draws, L, address } from './commun.js';
const euro = (n) => L([`${String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f')}\u00a0€`, `€${String(n).replace(/\B(?=(\d{3})+$)/g, ',')}`]);
const mailTo = (subject, body) => address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));

/* Sites web : on choisit dans la grille, le total et le message suivent. Les prix sont ceux de la grille affichée. */
if ($('#choix')) {
  const make = { essentiel: [['Essentiel', 'Essential'], 1900], signature: [['Signature', 'Signature'], 3500], mesure: [['Sur mesure', 'Custom'], 5000, 1] };
  const plan = { hebergement: [['Hébergement', 'Hosting'], 39], suivi: [['Suivi', 'Care'], 89], partenaire: [['Partenaire', 'Partner'], 169] };
  const C = { make: '', plan: '' };
  const draw = () => {
    ['make', 'plan'].forEach((k) => $$(`[data-${k}]`).forEach((b) => {
      const on = C[k] === b.dataset[k]; b.setAttribute('aria-pressed', String(on)); b.closest('article').classList.toggle('picked', on);
      b.textContent = on ? L(['Choisi', 'Chosen']) : L(b.dataset[k] === 'mesure' ? ['Demander un devis', 'Ask for a quote'] : ['Choisir ', 'Choose ']) + (b.dataset[k] === 'mesure' ? '' : L((k === 'make' ? make : plan)[b.dataset[k]][0]));
    }));
    const m = make[C.make], p = plan[C.plan], rows = [];
    if (m) {
      rows.push([L(['Création, ', 'Website, ']) + L(m[0]), (m[2] ? L(['dès ', 'from ']) : '') + euro(m[1])]);
      if (m[2]) rows.push([L(['Montant exact', 'Exact amount']), L(['sur devis', 'on quote'])]);
      else rows.push([L(['À la signature (30 %)', 'On signature (30%)']), euro(m[1] * .3)], [L(['À la mise en ligne', 'When the site goes live']), euro(m[1] * .7)]);
    }
    if (p) rows.push([L(['Abonnement, ', 'Monthly plan, ']) + L(p[0]), euro(p[1]) + L([' / mois', ' / month'])]);
    $('#sum').innerHTML = rows.length ? rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('') : `<li class="none">${L(['Aucune formule choisie.', 'No plan chosen.'])}</li>`;
    const names = [m && L([`la création « ${L(m[0])} »`, `the “${L(m[0])}” website`]), p && L([`l’abonnement « ${L(p[0])} »`, `the “${L(p[0])}” monthly plan`])].filter(Boolean).join(L([' et ', ' and ']));
    $('#sum-send').href = mailTo(L(['Un site', 'A website']), L([`Bonjour Victor,\n\n${names ? `Je voudrais en savoir plus sur ${names}.` : 'Je cherche un site.'}\n\nPouvons-nous en parler ?`, `Hello Victor,\n\n${names ? `I would like to know more about ${names}.` : 'I am looking for a website.'}\n\nCan we talk about it?`]));
  };
  $$('[data-make], [data-plan]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.make ? 'make' : 'plan'; C[k] = C[k] === b.dataset[k] ? '' : b.dataset[k]; draw(); }));
  draws.push(draw);
  const url = $('#url'), measure = () => {
    const v = url.value.trim();
    $('#measure').href = mailTo(L(['Mesure gratuite de mon site', 'Free measurement of my website']), L([`Bonjour Victor,\n\nPouvez-vous mesurer mon site : ${v || '…'}`, `Hello Victor,\n\nCan you measure my website: ${v || '…'}`]));
    url.placeholder = L(['www.votre-site.fr', 'www.your-site.com']);
  };
  url.addEventListener('input', measure); draws.push(measure);
}

/* Accès privé. Rien n'est gardé : la page demande seulement au site si cette adresse existe. */
$('[data-access]')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget, state = $('[role=status]', form), say = (v) => { state.textContent = L(v); };
  const slug = form.apercu.value.trim().split('/').filter(Boolean).pop()?.normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!slug) return say(['Tapez le nom de l’aperçu.', 'Type the name of the preview.']);
  say(['Recherche…', 'Looking…']);
  try {
    const r = await fetch(`/${slug}/`, { method: 'HEAD' });
    if (r.ok) { location.href = `/${slug}/`; return; }
    say(['Aucun aperçu à ce nom. Vérifiez l’adresse que je vous ai envoyée.', 'No preview has that name. Check the address I sent you.']);
  } catch { say(['La page n’a pas répondu. Vérifiez votre connexion et réessayez.', 'The page did not answer. Check your connection and try again.']); }
});

/* Applications : la fenêtre de Brigades. Les onglets changent l'écran ; l'écran et le bouton ouvrent la démo, dans un nouvel onglet. */
if ($('.fenetre')) {
  const win = $('.fenetre'), tabs = $$('[data-vue]', win);
  tabs.forEach((b) => b.addEventListener('click', () => tabs.forEach((t) => {
    const on = t === b; t.setAttribute('aria-pressed', String(on));
    const v = $('#' + t.dataset.vue); v.classList.toggle('la', on); v.setAttribute('aria-hidden', String(!on));
  })));
  $$('.f-vue:not(.la)', win).forEach((v) => v.setAttribute('aria-hidden', 'true'));
  const light = (x, y) => { win.style.setProperty('--mx', x.toFixed(3)); win.style.setProperty('--my', y.toFixed(3)); };
  win.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = win.getBoundingClientRect(); light((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
  win.addEventListener('pointerleave', () => light(.5, .5));
}

// Les gestes propres aux pages Applications, Sites web, Contact et Accès privé. Se charge entre commun.js et page.js.
import { $, $$, draws, L, address } from './commun.js';
const euro = (n) => L([`${String(n).replace(/\B(?=(\d{3})+$)/g, '\u202f')}\u00a0€`, `€${String(n).replace(/\B(?=(\d{3})+$)/g, ',')}`]);
const mailTo = (subject, body) => address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));

/* Applications : des notes éparpillées, puis un seul outil. [x %, y %, rotation] */
if ($('#sort')) {
  const box = $('#sort'), notes = [
    [['Devis à envoyer', 'Quote to send'], [2, 6, -4]],
    [['Rendez-vous, jeudi 10:00', 'Meeting, Thursday 10:00'], [47, 2, 3]],
    [['Commande à préparer', 'Order to prepare'], [22, 30, -2]],
    [['Client à rappeler', 'Customer to call back'], [50, 52, 5]],
    [['Facture à relancer', 'Invoice to follow up'], [4, 66, -5]],
  ];
  const S = { from: 'paper', tidy: false, done: new Set() };
  box.innerHTML = '<p class="s-head"><span></span><b></b></p>' + notes.map((n, i) => `<button class="slip" data-n="${i}" style="--x:${n[1][0]};--y:${n[1][1]};--r:${n[1][2]};--i:${i}"><i aria-hidden="true"></i><span></span></button>`).join('');
  const draw = () => {
    const left = notes.length - S.done.size;
    box.dataset.from = S.from; box.classList.toggle('tidy', S.tidy);
    $('.s-head span', box).textContent = L(['À faire', 'To do']); $('.s-head b', box).textContent = left;
    $$('.slip', box).forEach((b, i) => {
      $('span', b).textContent = L(notes[i][0]); b.disabled = !S.tidy;
      b.classList.toggle('done', S.done.has(i)); if (S.tidy) b.setAttribute('aria-pressed', String(S.done.has(i))); else b.removeAttribute('aria-pressed');
    });
    $$('[data-from]:not(#sort)').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.from === S.from)));
    $('#sort-guide').textContent = !S.tidy ? L(['Tout est éparpillé. Touchez « Ranger ».', 'Everything is scattered. Tap “Tidy up”.'])
      : left === notes.length ? L(['Un seul endroit. Touchez ce qui est fait.', 'One single place. Tap what is done.'])
        : left ? L([`Encore ${left}. Le compte se met à jour tout seul.`, `${left} to go. The count updates by itself.`]) : L(['Terminé. Tout le monde voit la même chose.', 'All done. Everyone sees the same thing.']);
    $('#tidy').textContent = S.tidy ? L(['Recommencer', 'Start again']) : L(['Ranger', 'Tidy up']);
  };
  $('#rangement').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'tidy') Object.assign(S, { tidy: !S.tidy, done: new Set() });
    else if (b.dataset.from) Object.assign(S, { from: b.dataset.from, tidy: false, done: new Set() });
    else if (b.dataset.n) S.done.has(+b.dataset.n) ? S.done.delete(+b.dataset.n) : S.done.add(+b.dataset.n);
    draw();
  });
  draws.push(draw);
}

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
    $('#sum').innerHTML = rows.length ? rows.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('') : `<li class="none">${L(['Touchez une formule plus haut : elle s’ajoute ici.', 'Tap an option above: it is added here.'])}</li>`;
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

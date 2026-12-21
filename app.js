// Shared by the pages (index.html, apps/, sites/, legal/, vos-donnees/): renders the content that comes from
// sites.json (see the README to add a site), runs the home page screens, the phone menu and the
// scroll reveal, and switches the page between English and French.
(function () {
  "use strict";
  // "" on the home page, "../" on apps/ and sites/: prefix for sites.json and the assets.
  var root = document.body.getAttribute("data-root") || "";
  var lists = document.querySelectorAll("[data-list]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var statut = document.getElementById("statut");
  var sites = null;

  // Page text. English is also in the markup, for visitors without JavaScript.
  var TEXT = {
    en: {
      skip: "Skip to the content",
      seeProjects: "See the projects",
      projects: "Projects",
      lineYardage: "A whole golf course on one map.",
      lineBrigades: "The restaurant, from order to margin.",
      visitYardage: "Yardage: visit the site",
      visitBrigades: "Brigades: visit the site",
      altYardage: "Home page of Yardage: a 3D flyover of a golf course",
      altBrigades: "Home page of Brigades: the margin on a 27 euro dish",
      pause: "Pause the animations",
      play: "Play the animations",
      figuresTitle: "Before and after, measured",
      figureSpeed: "Speed score",
      figureWeight: "Page weight",
      figureCookies: "Cookies",
      figuresNote: function (n) { return "Averages across " + n + " redesigns, unofficial concepts included, home page. The speed score is Lighthouse on mobile, out of 100."; },
      openPreview: "Open the preview",
      navLabel: "Pages",
      navHome: "Overview",
      navApps: "Apps",
      navSites: "Websites",
      title: "From your business to working software.",
      lede: "I work alongside the people who run the business, learn how it really works, and ship the tool they need: an app, a back office or a website, in weeks rather than quarters.",
      proofApps: function (n) { return n + (n > 1 ? " business apps" : " business app"); },
      proofSites: function (n) { return n + (n > 1 ? " websites" : " website"); },
      homeKicker: "Independent product builder · Paris",
      seeProjects: "Explore the work",
      selectedKicker: "Selected work",
      selectedTitle: "Built around real work.",
      selectedNote: "Products and websites, designed, shipped and continuously improved.",
      yardageMeta: "LIVE PRODUCT · GOLF",
      yardageName: "Yardage Club",
      yardageDesc: "A connected workspace for golf clubs, from course data to daily operations.",
      yardageTag: "Product · Web app",
      brigadesMeta: "LIVE PRODUCT · HOSPITALITY",
      brigadesName: "Brigades",
      brigadesDesc: "Restaurant operations connected from order to margin.",
      brigadesTag: "Founder · Product & code",
      yardageSiteMeta: "WEBSITE · GOLF",
      yardageSiteName: "Yardage",
      yardageSiteDesc: "A whole golf course on one map, presented through a 3D flyover.",
      yardageSiteTag: "Website · Product",
      exploreLink: "Explore ↗",
      allApps: "Explore all apps →",
      allSites: "Explore all websites →",
      entriesLabel: "Apps and websites",
      entryAppsLabel: "Proofs of concept · Yardage Club, Brigades",
      entryAppsTitle: "Business apps",
      entryAppsText: "Software built around how a business really runs: golf course management on the map of the course, order taking, kitchen and stock for restaurants.",
      entryAppsGo: "See the apps",
      entrySitesLabel: "Proofs of concept · Yardage, Brigades · Client previews",
      entrySitesTitle: "Websites",
      entrySitesText: "Fast websites with no advertising and no cookies, each delivered with a measured before and after report.",
      entrySitesGo: "See the websites",
      appsTitle: "Business apps, built from the inside.",
      appsLede: "I learn how the business really runs, then ship the app or back office it needs, in weeks rather than quarters, and keep improving it with the team.",
      sitesTitle: "Fast websites, with the figures to prove it.",
      sitesLede: "Light pages built for phones first, with no advertising and no cookies. Every site is delivered with a measured before and after report: speed, search, accessibility and privacy.",
      pocTitle: "Proofs of concept",
      pocAppsNote: "My own products, in continuous development: the proof of what I can build for you.",
      pocSitesNote: "The websites of my own products, live.",
      previewsTitle: "Private previews",
      previewsNote: "Client sites and redesign concepts, shared under a password. Figures: home page, mobile Lighthouse score, old site → new site.",
      howTitle: "How I work",
      step1Title: "Immerse",
      step1Text: "I spend time with the team, on site when it helps, to learn how the work is really done before writing a line.",
      step2Title: "Ship",
      step2Text: "A first usable version within weeks, then improvements every week, driven by what people actually use.",
      step3Title: "Keep improving",
      step3Text: "I host it, maintain it and keep shipping new features, so the tool keeps up with the business and with what technology now makes possible.",
      howNote: "I work with modern, AI-assisted engineering methods.",
      contactTitle: "Have a project in mind?",
      contactText: "From a simple website to a full business app: tell me about your business.",
      contactButton: "Email me",
      contactLinkedin: "or find me on LinkedIn",
      footNote: "Concepts and previews are unofficial redesign proposals; their photos belong to the businesses shown.",
      footGithub: "vbarbanneau on GitHub",
      footLegal: "Legal notice",
      openApp: "Open the app",
      visitSite: "Visit the site",
      protected: "Password required",
      resultsLabel: "Measured results",
      speed: "Speed",
      weight: "Weight",
      cookies: "Cookies",
      newSite: "new site",
      mb: "MB",
      kb: "KB",
      pricingLink: "Website pricing",
      offerLead: "Already have a website?",
      offerLink: "Send me its address and I will measure its speed, weight and cookies for free.",
      offerSubject: "Free measurement of my website",
      pricingTitle: "Website pricing",
      pricingFile: "website-pricing.pdf",
      pricingPdf: "Download the PDF",
      pricingAlt: "Website pricing grid. Your website: Essential €1,900, Signature €3,500, Custom from €5,000. Monthly plans: Hosting €39; Care €89, with 2 small edits a month, not carried over; Partner €169, with 6 small edits a month, not carried over. One-off: small change €40, new page €250, page translation €80, additional hour €60.",
      close: "Close",
      homeOf: "Home page of ",
      error: "The list could not be loaded. Please reload the page."
    },
    fr: {
      skip: "Aller au contenu",
      seeProjects: "Voir les projets",
      projects: "Projets",
      lineYardage: "Tout un golf sur une seule carte.",
      lineBrigades: "Le restaurant, de la commande à la marge.",
      visitYardage: "Yardage\u00a0: voir le site",
      visitBrigades: "Brigades\u00a0: voir le site",
      altYardage: "Page d’accueil de Yardage\u00a0: survol 3D d’un golf",
      altBrigades: "Page d’accueil de Brigades\u00a0: la marge sur un plat à 27 euros",
      pause: "Mettre les animations en pause",
      play: "Relancer les animations",
      figuresTitle: "Avant, après\u00a0: les mesures",
      figureSpeed: "Score de vitesse",
      figureWeight: "Poids de la page",
      figureCookies: "Cookies",
      figuresNote: function (n) { return "Moyennes sur " + n + " refontes, concepts non officiels compris, page d’accueil. Le score de vitesse est celui de Lighthouse sur mobile, sur 100."; },
      openPreview: "Ouvrir l’aperçu",
      navLabel: "Pages",
      navHome: "Accueil",
      navApps: "Apps",
      navSites: "Sites web",
      title: "De votre métier au logiciel qui tourne.",
      lede: "Je travaille aux côtés de ceux qui font tourner l’activité, j’apprends comment elle fonctionne vraiment, et je livre l’outil qu’il leur faut\u00a0: une app, un back-office ou un site, en quelques semaines plutôt qu’en quelques trimestres.",
      proofApps: function (n) { return n + (n > 1 ? " apps métier" : " app métier"); },
      proofSites: function (n) { return n + " sites"; },
      homeKicker: "Création de produits numériques · Paris",
      seeProjects: "Découvrir les projets",
      selectedKicker: "Projets sélectionnés",
      selectedTitle: "Pensés autour du travail réel.",
      selectedNote: "Des produits et des sites conçus, livrés et améliorés en continu.",
      yardageMeta: "PRODUIT EN LIGNE · GOLF",
      yardageName: "Yardage Club",
      yardageDesc: "Un espace de travail connecté, des données du parcours aux opérations quotidiennes du golf.",
      yardageTag: "Produit · Application web",
      brigadesMeta: "PRODUIT EN LIGNE · RESTAURATION",
      brigadesName: "Brigades",
      brigadesDesc: "Les opérations du restaurant reliées de la commande à la marge.",
      brigadesTag: "Fondateur · Produit & code",
      yardageSiteMeta: "SITE WEB · GOLF",
      yardageSiteName: "Yardage",
      yardageSiteDesc: "Tout un parcours de golf sur une carte, présenté en survol 3D.",
      yardageSiteTag: "Site web · Produit",
      exploreLink: "Découvrir ↗",
      allApps: "Voir toutes les applications →",
      allSites: "Voir tous les sites web →",
      entriesLabel: "Apps et sites web",
      entryAppsLabel: "Preuves de concept · Yardage Club, Brigades",
      entryAppsTitle: "Apps métier",
      entryAppsText: "Des logiciels construits autour de la façon dont l’activité fonctionne vraiment\u00a0: la gestion d’un golf sur la carte du parcours, la prise de commande, la cuisine et le stock d’un restaurant.",
      entryAppsGo: "Voir les apps",
      entrySitesLabel: "Preuves de concept · Yardage, Brigades · Aperçus clients",
      entrySitesTitle: "Sites web",
      entrySitesText: "Des sites rapides, sans publicité ni cookie, livrés chacun avec un rapport avant/après mesuré.",
      entrySitesGo: "Voir les sites",
      appsTitle: "Des apps métier, construites de l’intérieur.",
      appsLede: "J’apprends comment l’activité fonctionne vraiment, puis je livre l’app ou le back-office qu’il lui faut, en quelques semaines plutôt qu’en quelques trimestres, et je continue de l’améliorer avec l’équipe.",
      sitesTitle: "Des sites rapides, chiffres à l’appui.",
      sitesLede: "Des pages légères, pensées d’abord pour le téléphone, sans publicité ni cookie. Chaque site est livré avec un rapport avant/après mesuré\u00a0: vitesse, référencement, accessibilité et vie privée.",
      pocTitle: "Preuves de concept",
      pocAppsNote: "Mes propres produits, en développement continu\u00a0: la preuve de ce que je peux construire pour vous.",
      pocSitesNote: "Les sites de mes propres produits, en ligne.",
      previewsTitle: "Aperçus privés",
      previewsNote: "Sites clients et concepts de refonte, partagés sur mot de passe. Chiffres\u00a0: page d’accueil, score Lighthouse sur mobile, ancien site → nouveau site.",
      howTitle: "Ma méthode",
      step1Title: "S’immerger",
      step1Text: "Je passe du temps avec l’équipe, sur place quand c’est utile, pour comprendre comment le travail se fait vraiment avant d’écrire une ligne.",
      step2Title: "Livrer",
      step2Text: "Une première version utilisable en quelques semaines, puis des améliorations chaque semaine, guidées par l’usage réel.",
      step3Title: "Faire évoluer",
      step3Text: "Je l’héberge, je le maintiens et je continue d’y ajouter des fonctionnalités\u00a0: l’outil suit l’activité et ce que la technologie permet aujourd’hui.",
      howNote: "Je travaille avec des méthodes de développement modernes, assistées par l’IA.",
      contactTitle: "Un projet en tête\u00a0?",
      contactText: "Du simple site vitrine à l’app métier complète\u00a0: parlez-moi de votre activité.",
      contactButton: "M’écrire",
      contactLinkedin: "ou me retrouver sur LinkedIn",
      footNote: "Les concepts et aperçus sont des propositions de refonte non officielles\u00a0; leurs photos appartiennent aux établissements présentés.",
      footGithub: "vbarbanneau sur GitHub",
      footLegal: "Mentions légales",
      openApp: "Ouvrir l’app",
      visitSite: "Voir le site",
      protected: "Accès sur mot de passe",
      resultsLabel: "Résultats mesurés",
      speed: "Vitesse",
      weight: "Poids",
      cookies: "Cookies",
      newSite: "nouveau site",
      mb: "Mo",
      kb: "Ko",
      pricingLink: "Grille tarifaire",
      offerLead: "Vous avez déjà un site\u00a0?",
      offerLink: "Envoyez-moi son adresse\u00a0: je mesure gratuitement sa vitesse, son poids et ses cookies.",
      offerSubject: "Mesure gratuite de mon site",
      pricingTitle: "Grille tarifaire",
      pricingFile: "grille-tarifaire.pdf",
      pricingPdf: "Télécharger le PDF",
      pricingAlt: "Grille tarifaire. Création du site\u00a0: Essentiel 1 900 €, Signature 3 500 €, sur mesure à partir de 5 000 €. Abonnements\u00a0: Hébergement 39 € par mois\u00a0; Suivi 89 € par mois, avec 2 retouches par mois, non cumulables\u00a0; Partenaire 169 € par mois, avec 6 retouches par mois, non cumulables. À l’unité\u00a0: petite modification 40 €, nouvelle page 250 €, traduction d’une page 80 €, heure supplémentaire 60 €.",
      close: "Fermer",
      homeOf: "Page d’accueil de ",
      error: "La liste n’a pas pu être chargée. Rechargez la page."
    }
  };

  // The address and the number are assembled here so they are not in the markup as plain text.
  var address = "mailto:" + "vbarbanneau" + "@" + "gmail.com";
  document.querySelectorAll(".js-mail").forEach(function (a) { a.href = address; });
  var whatsapp = "https://wa.me/" + "33" + "6" + "16884061";
  document.querySelectorAll(".js-whatsapp").forEach(function (a) { a.href = whatsapp; });
  // The legal notice shows them as text.
  document.querySelectorAll(".js-mail-text").forEach(function (a) { a.textContent = address.slice(7); });
  document.querySelectorAll(".js-phone").forEach(function (n) { n.textContent = "+33 6 " + "16 88 40 61"; });

  // Chosen before the first paint by the inline script in each page's <head>:
  // the saved choice, else the browser language.
  var lang = document.documentElement.lang === "fr" ? "fr" : "en";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // A site's text in the current language, falling back to English.
  function field(site, key) {
    return (lang !== "en" && site[lang] && site[lang][key]) || site[key];
  }

  // Bytes as "14.7 MB" / "774 KB" (French: "14,7 Mo" / "774 Ko").
  function size(bytes) {
    var t = TEXT[lang];
    var locale = lang === "fr" ? "fr-FR" : "en-GB";
    if (bytes >= 1e6) return (bytes / 1e6).toLocaleString(locale, { maximumFractionDigits: 1 }) + " " + t.mb;
    return Math.round(bytes / 1e3).toLocaleString(locale) + " " + t.kb;
  }

  // Old site → new site figures from the delivery reports (copied by the reports tool, see the README).
  function results(r) {
    var t = TEXT[lang];
    var rows = [
      [t.speed, r.performance, String],
      [t.weight, r.weight, size],
      [t.cookies, r.cookies, String]
    ];
    var dl = el("dl", "results");
    dl.setAttribute("aria-label", t.resultsLabel);
    rows.forEach(function (row) {
      var pair = row[1];
      if (!pair || pair[1] === null || pair[1] === undefined) return;
      var item = el("div", "result");
      item.appendChild(el("dt", "", row[0]));
      var dd = el("dd");
      if (pair[0] !== null && pair[0] !== undefined) {
        dd.appendChild(el("span", "before", row[2](pair[0])));
        var to = el("span", "to", "→");
        to.setAttribute("aria-hidden", "true");
        dd.appendChild(to);
        dd.appendChild(el("span", "sr", " → "));
      } else {
        dd.appendChild(el("span", "new", t.newSite));
      }
      dd.appendChild(el("span", "after", row[2](pair[1])));
      item.appendChild(dd);
      dl.appendChild(item);
    });
    return dl;
  }

  function link(cls, href, text, name) {
    var a = el("a", cls, text);
    a.href = href;
    if (name) a.appendChild(el("span", "sr", ": " + name));
    return a;
  }

  // A link with an arrow; on a card with a single link it covers the whole card.
  function go(href, text, name) {
    var a = link("go", href, text);
    var arrow = el("span", "arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    a.appendChild(el("span", "sr", ": " + name));
    return a;
  }

  function shot(site, eager) {
    var fig = el("div", "shot");
    var img = document.createElement("img");
    img.width = 1200;
    img.height = 750;
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    if (eager) img.setAttribute("fetchpriority", "high");   // the first app is on the first screen
    img.alt = TEXT[lang].homeOf + site.name;
    if (site.imageSmall) {
      // sizes before srcset and src, so the browser picks the right file at once.
      img.sizes = "(min-width: 900px) 800px, 92vw";
      img.srcset = root + site.imageSmall + " 640w, " + root + site.image + " 1200w";
    }
    img.src = root + site.image;
    fig.appendChild(img);
    return fig;
  }

  // Apps page: one large section per app, the screen alternating sides (CSS).
  function appSection(site, i) {
    var t = TEXT[lang];
    var li = el("li", "app");
    li.style.setProperty("--accent", site.accent || "#888");
    var fig = shot(site, i === 0);
    fig.firstChild.alt = field(site, "caption") || site.name;

    var body = el("div", "app-body");
    body.appendChild(el("p", "label", field(site, "label")));
    body.appendChild(el("h3", "app-name", site.name));
    body.appendChild(el("p", "app-pitch", field(site, "pitch") || field(site, "description")));
    var points = el("ul", "points");
    (field(site, "points") || []).forEach(function (p) { points.appendChild(el("li", "", p)); });
    body.appendChild(points);
    var status = field(site, "status");
    if (status) body.appendChild(el("p", "status-line", status));
    var role = field(site, "role");
    if (role) body.appendChild(el("p", "role", role));
    if (site.meta) body.appendChild(el("p", "meta", site.meta));
    var actions = el("p", "card-actions");
    actions.appendChild(link("button", site.url, t.openApp, site.name));
    body.appendChild(actions);

    li.appendChild(fig);
    li.appendChild(body);
    return li;
  }

  function card(site, i) {
    var t = TEXT[lang];
    var li = el("li", "card");
    li.style.setProperty("--accent", site.accent || "#888");

    var fig = shot(site, i === 0 && !!site.poc);   // the first card is near the first screen
    if (site.protected) {
      // Decorative: the "access" line below says it in words.
      var lock = el("span", "shot-lock");
      lock.setAttribute("aria-hidden", "true");
      fig.appendChild(lock);
    }

    var body = el("div", "body");
    body.appendChild(el("p", "label", field(site, "label")));
    body.appendChild(el("h3", "name", site.name));
    body.appendChild(el("p", "desc", field(site, "description")));
    var role = field(site, "role");
    if (role) body.appendChild(el("p", "role", role));
    if (site.results) body.appendChild(results(site.results));
    if (site.meta) body.appendChild(el("p", "meta", site.meta));

    if (site.protected) {
      // Private preview: the link opens its password screen, or the page itself once the visitor
      // has asked that screen to remember the password.
      body.appendChild(el("p", "access", t.protected));
      var actions = el("p", "card-actions");
      actions.appendChild(link("button", site.url, t.openPreview, site.name));
      body.appendChild(actions);
    } else {
      body.appendChild(go(site.url, t.visitSite, site.name));
    }

    li.appendChild(fig);
    li.appendChild(body);
    return li;
  }

  // Which sites go in a list: "app", "site-poc" (my own products' sites) or "site-private".
  function belongs(site, list) {
    if (list === "app") return site.category === "app";
    if (site.category !== "site") return false;
    return list === "site-poc" ? !!site.poc : !site.poc;
  }

  function renderCards() {
    if (!sites) return;
    lists.forEach(function (ul) {
      var key = ul.getAttribute("data-list");
      ul.textContent = "";
      sites.filter(function (s) { return belongs(s, key); }).forEach(function (s, i) {
        ul.appendChild(key === "app" ? appSection(s, i) : card(s, i));
      });
      // Hide a section that has nothing in it.
      ul.closest("section").hidden = !ul.children.length;
    });
  }

  // Facts under the intro of the home page, counted from sites.json.
  function renderProof() {
    var proof = document.getElementById("proof");
    if (!sites || !proof) return;
    var t = TEXT[lang];
    var apps = sites.filter(function (s) { return s.category === "app"; }).length;
    var others = sites.length - apps;
    proof.textContent = [t.proofApps(apps), t.proofSites(others), "2026"].join(" · ");
  }

  // Home page: averages of the redesigns, computed from sites.json. Only sites with an old
  // version ("before" value) count; no client is named.
  function renderFigures() {
    var dl = document.getElementById("figure-list");
    if (!sites || !dl) return;
    var t = TEXT[lang];
    var locale = lang === "fr" ? "fr-FR" : "en-GB";
    function count(n) { return Math.round(n).toLocaleString(locale); }
    var most = 0;
    dl.textContent = "";
    [[t.figureSpeed, "performance", count], [t.figureWeight, "weight", size], [t.figureCookies, "cookies", count]].forEach(function (row) {
      var pairs = sites.map(function (s) { return s.results && s.results[row[1]]; })
        .filter(function (p) { return p && p[0] !== null && p[1] !== null; });
      if (!pairs.length) return;
      most = Math.max(most, pairs.length);
      function mean(i) { return pairs.reduce(function (sum, p) { return sum + p[i]; }, 0) / pairs.length; }
      var item = el("div", "figure");
      item.appendChild(el("dt", "", row[0]));
      var dd = el("dd");
      dd.appendChild(el("span", "before", row[2](mean(0))));
      var to = el("span", "to", "→");
      to.setAttribute("aria-hidden", "true");
      dd.appendChild(to);
      dd.appendChild(el("span", "sr", " → "));
      dd.appendChild(el("span", "after", row[2](mean(1))));
      item.appendChild(dd);
      dl.appendChild(item);
    });
    document.getElementById("figures-note").textContent = t.figuresNote(most);
    document.getElementById("figures").hidden = !most;
  }

  function applyLang() {
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t[n.getAttribute("data-i18n")];
    });
    if (stageLang) stageLang();
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) {
      n.alt = t[n.getAttribute("data-i18n-alt")];
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (n) {
      var label = t[n.getAttribute("data-i18n-label")];
      n.setAttribute("aria-label", label);
      // Tooltips only on icon buttons and links, not on landmarks.
      if (n.tagName === "A" || n.tagName === "BUTTON") n.title = label;
    });
    // The pricing brochure exists in both languages: assets/pricing-en.* and assets/pricing-fr.*
    document.querySelectorAll(".js-pricing").forEach(function (a) { a.href = root + "assets/pricing-" + lang + ".webp"; });
    document.querySelectorAll(".js-pricing-img").forEach(function (i) { i.src = root + "assets/pricing-" + lang + ".webp"; });
    document.querySelectorAll(".js-pricing-pdf").forEach(function (a) {
      a.href = root + "assets/pricing-" + lang + ".pdf";
      a.setAttribute("download", t.pricingFile);
    });
    // Free measurement offer (sites/): an email with a subject in the page language.
    document.querySelectorAll(".js-offer").forEach(function (a) {
      a.href = address + "?subject=" + encodeURIComponent(t.offerSubject);
    });
    // Legal notice: one article per language; without JavaScript both stay visible.
    document.querySelectorAll("[data-lang-block]").forEach(function (n) {
      n.hidden = n.getAttribute("data-lang-block") !== lang;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (statut && !statut.hidden) statut.textContent = t.error;
    renderCards();
    renderProof();
    renderFigures();
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
      applyLang();
    });
  });

  // Pricing brochure: opens in a dialog; without JavaScript the link shows the image itself.
  var viewer = document.getElementById("pricing");
  if (viewer && typeof viewer.showModal === "function") {
    document.querySelectorAll(".js-pricing").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        viewer.showModal();
      });
    });
    viewer.querySelector(".js-close").addEventListener("click", function () { viewer.close(); });
    // A click on the dark backdrop (the dialog box itself, outside its content) closes it.
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    // Direct link for posts and bios: sites/#pricing (or #tarifs) opens the brochure on load.
    var pricingHash = /^#(pricing|tarifs)$/;
    var openFromHash = function () {
      if (!pricingHash.test(location.hash) || viewer.open) return;
      viewer.showModal();
      // Focus the dialog itself: on load, focusing its first link would draw a focus ring on it.
      viewer.setAttribute("tabindex", "-1");
      viewer.focus();
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    // Closing it drops the hash, so a reload or a shared link does not reopen it by surprise.
    viewer.addEventListener("close", function () {
      if (pricingHash.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
    });
  }

  // Home page: one large screen alternating between the two products. The poster shows first;
  // the loop of the current language is only fetched once the page has loaded.
  var stage = document.querySelector(".stage");
  var stageLang = null;
  if (stage) (function () {
    var screens = stage.querySelectorAll(".screen"), picks = stage.querySelectorAll(".pick"),
        pause = stage.querySelector(".pause"), current = 0, paused = false, seen = true,
        loaded = false;
    var urls = {
      yardage: { en: "https://yardage.io/en/", fr: "https://yardage.io/" },
      brigades: { en: "https://www.brigades.io/en", fr: "https://www.brigades.io/" }
    };

    function video(screen, play) {
      var media = screen.querySelector(".media"), v = media.querySelector("video");
      if (!play) { if (v) v.pause(); return; }
      if (reduced || !loaded) return;
      if (!v) {
        v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.tabIndex = -1;
        v.setAttribute("aria-hidden", "true");
        v.addEventListener("playing", function () { v.classList.add("on"); });
        v.src = root + "assets/hero/" + screen.getAttribute("data-site") + "-" + lang + ".mp4";
        media.appendChild(v);
      }
      v.play().catch(function () { /* autoplay refused: the poster stays */ });
    }

    function sync() {
      var moving = !paused && seen;
      stage.classList.toggle("still", !moving);
      screens.forEach(function (s, i) { video(s, moving && i === current); });
      pause.setAttribute("aria-label", TEXT[lang][paused ? "play" : "pause"]);
    }

    // Posters, links and labels in the page language; a loop in the other language is dropped.
    stageLang = function () {
      screens.forEach(function (s, i) {
        var name = s.getAttribute("data-site");
        var key = name.charAt(0).toUpperCase() + name.slice(1);
        var img = s.querySelector("img[data-hero]"), v = s.querySelector("video");
        var src = root + "assets/hero/" + name + "-" + lang + ".webp";
        // The hidden screen's poster is only fetched once the page has settled.
        if ((i === current || loaded) && img.getAttribute("src") !== src) {
          img.src = src;
          if (v) v.remove();
        }
        img.alt = TEXT[lang]["alt" + key];
        s.href = urls[name][lang];
        s.setAttribute("aria-label", TEXT[lang]["visit" + key]);
      });
      sync();
    };

    function show(n) {
      current = n;
      var poster = screens[n].querySelector("img[data-hero]");
      poster.src = root + "assets/hero/" + screens[n].getAttribute("data-site") + "-" + lang + ".webp";
      screens.forEach(function (s, i) {
        var on = i === n;
        s.classList.toggle("on", on);
        s.tabIndex = on ? 0 : -1;
        s.setAttribute("aria-hidden", String(!on));
        picks[i].setAttribute("aria-pressed", String(on));
      });
      sync();
    }

    picks.forEach(function (p, i) {
      p.addEventListener("click", function () { show(i); });
      // The progress line is the timer: when it is full, the next screen comes.
      p.querySelector("i").addEventListener("animationend", function () { show((current + 1) % picks.length); });
    });
    pause.hidden = reduced;
    pause.addEventListener("click", function () {
      paused = !paused;
      pause.setAttribute("aria-pressed", String(paused));
      sync();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }).observe(stage);
    }
    // The loop waits for the page to settle, so it never competes with the first paint.
    function ready() { window.setTimeout(function () { loaded = true; stageLang(); }, 2000); }
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready);
  })();

  // Phone menu.
  (function () {
    var burger = document.querySelector(".burger"), menu = document.getElementById("menu");
    function set(open) {
      menu.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
    }
    burger.addEventListener("click", function () { set(menu.hidden); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { set(false); burger.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !burger.contains(e.target)) set(false);
    });
    menu.addEventListener("focusout", function (e) {
      if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== burger) set(false);
    });
  })();

  // Discreet reveal on scroll, only for blocks still below the screen. Without JavaScript, with
  // reduced motion or on paper, everything is simply there.
  if (!reduced && "IntersectionObserver" in window) (function () {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove("below");
        observer.unobserve(e.target);
      });
    });
    document.querySelectorAll(".rv").forEach(function (n) {
      if (n.getBoundingClientRect().top < window.innerHeight) return;
      n.classList.add("below");
      observer.observe(n);
    });
  })();

  applyLang();

  fetch(root + "sites.json")
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (data) {
      sites = data;
      renderCards();
      renderProof();
      renderFigures();
    })
    .catch(function () {
      if (!statut) return;
      statut.hidden = false;
      statut.textContent = TEXT[lang].error;
    });
})();

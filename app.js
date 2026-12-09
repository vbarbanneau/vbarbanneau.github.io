// Shared by the pages (index.html, apps/, sites/, legal/): renders the cards from sites.json
// (see the README to add a site) and switches the page between English and French.
(function () {
  "use strict";
  // "" on the home page, "../" on apps/ and sites/: prefix for sites.json and the assets.
  var root = document.body.getAttribute("data-root") || "";
  var lists = document.querySelectorAll("[data-list]");
  var statut = document.getElementById("statut");
  var sites = null;

  // Page text. English is also in the markup, for visitors without JavaScript.
  var TEXT = {
    en: {
      skip: "Skip to the list",
      navLabel: "Pages",
      navHome: "Overview",
      navApps: "Apps",
      navSites: "Websites",
      title: "From your business to working software.",
      lede: "I work alongside the people who run the business, learn how it really works, and ship the tool they need: an app, a back office or a website, in weeks rather than quarters.",
      proofApps: function (n) { return n + (n > 1 ? " business apps" : " business app"); },
      proofSites: function (n) { return n + (n > 1 ? " websites" : " website"); },
      entriesLabel: "Apps and websites",
      entryAppsLabel: "Proofs of concept · Yardage Club, Brigades",
      entryAppsTitle: "Business apps",
      entryAppsText: "Software built around how a business really runs: golf course management on the map of the course, till, kitchen and stock for restaurants.",
      entryAppsGo: "See the apps",
      entrySitesLabel: "Proofs of concept · Yardage, Brigades · Client previews",
      entrySitesTitle: "Websites",
      entrySitesText: "Fast websites with no trackers, each delivered with a measured before and after report.",
      entrySitesGo: "See the websites",
      appsTitle: "Business apps, built from the inside.",
      appsLede: "I learn how the business really runs, then ship the app or back office it needs, in weeks rather than quarters, and keep improving it with the team.",
      sitesTitle: "Fast websites, with the figures to prove it.",
      sitesLede: "Light pages built for phones first, with no trackers and no cookies. Every site is delivered with a measured before and after report: speed, search, accessibility and privacy.",
      pocTitle: "Proofs of concept",
      pocAppsNote: "My own products, live and in continuous development: the proof of what I can build for you.",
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
      portrait: "Portrait of Victor",
      email: "Email",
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
      pricingAlt: "Website pricing grid. Your website: Essential €1,900, Signature €3,500, Custom from €5,000. Monthly plans: Hosting €39, Care €89, Partner €169. One-off: small change €40, new page €250, page translation €80, additional hour €60.",
      close: "Close",
      homeOf: "Home page of ",
      error: "The list could not be loaded. Please reload the page."
    },
    fr: {
      skip: "Aller à la liste",
      navLabel: "Pages",
      navHome: "Accueil",
      navApps: "Apps",
      navSites: "Sites web",
      title: "De votre métier au logiciel qui tourne.",
      lede: "Je travaille aux côtés de ceux qui font tourner l’activité, j’apprends comment elle fonctionne vraiment, et je livre l’outil qu’il leur faut : une app, un back-office ou un site, en quelques semaines plutôt qu’en quelques trimestres.",
      proofApps: function (n) { return n + (n > 1 ? " apps métier" : " app métier"); },
      proofSites: function (n) { return n + " sites"; },
      entriesLabel: "Apps et sites web",
      entryAppsLabel: "Preuves de concept · Yardage Club, Brigades",
      entryAppsTitle: "Apps métier",
      entryAppsText: "Des logiciels construits autour de la façon dont l’activité fonctionne vraiment : la gestion d’un golf sur la carte du parcours, la caisse, la cuisine et le stock d’un restaurant.",
      entryAppsGo: "Voir les apps",
      entrySitesLabel: "Preuves de concept · Yardage, Brigades · Aperçus clients",
      entrySitesTitle: "Sites web",
      entrySitesText: "Des sites rapides et sans traceur, livrés chacun avec un rapport avant/après mesuré.",
      entrySitesGo: "Voir les sites",
      appsTitle: "Des apps métier, construites de l’intérieur.",
      appsLede: "J’apprends comment l’activité fonctionne vraiment, puis je livre l’app ou le back-office qu’il lui faut, en quelques semaines plutôt qu’en quelques trimestres, et je continue de l’améliorer avec l’équipe.",
      sitesTitle: "Des sites rapides, chiffres à l’appui.",
      sitesLede: "Des pages légères, pensées d’abord pour le téléphone, sans traceur ni cookie. Chaque site est livré avec un rapport avant/après mesuré : vitesse, référencement, accessibilité et vie privée.",
      pocTitle: "Preuves de concept",
      pocAppsNote: "Mes propres produits, en ligne et en développement continu : la preuve de ce que je peux construire pour vous.",
      pocSitesNote: "Les sites de mes propres produits, en ligne.",
      previewsTitle: "Aperçus privés",
      previewsNote: "Sites clients et concepts de refonte, partagés sur mot de passe. Chiffres : page d’accueil, score Lighthouse sur mobile, ancien site → nouveau site.",
      howTitle: "Ma méthode",
      step1Title: "S’immerger",
      step1Text: "Je passe du temps avec l’équipe, sur place quand c’est utile, pour comprendre comment le travail se fait vraiment avant d’écrire une ligne.",
      step2Title: "Livrer",
      step2Text: "Une première version utilisable en quelques semaines, puis des améliorations chaque semaine, guidées par l’usage réel.",
      step3Title: "Faire évoluer",
      step3Text: "Je l’héberge, je le maintiens et je continue d’y ajouter des fonctionnalités : l’outil suit l’activité et ce que la technologie permet aujourd’hui.",
      howNote: "Je travaille avec des méthodes de développement modernes, assistées par l’IA.",
      portrait: "Portrait de Victor",
      email: "E-mail",
      contactTitle: "Un projet en tête ?",
      contactText: "Du simple site vitrine à l’app métier complète : parlez-moi de votre activité.",
      contactButton: "M’écrire",
      contactLinkedin: "ou me retrouver sur LinkedIn",
      footNote: "Les concepts et aperçus sont des propositions de refonte non officielles ; leurs photos appartiennent aux établissements présentés.",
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
      offerLead: "Vous avez déjà un site ?",
      offerLink: "Envoyez-moi son adresse : je mesure gratuitement sa vitesse, son poids et ses cookies.",
      offerSubject: "Mesure gratuite de mon site",
      pricingTitle: "Grille tarifaire",
      pricingFile: "grille-tarifaire.pdf",
      pricingPdf: "Télécharger le PDF",
      pricingAlt: "Grille tarifaire. Création du site : Essentiel 1 900 €, Signature 3 500 €, sur mesure à partir de 5 000 €. Abonnements : Hébergement 39 €, Suivi 89 €, Partenaire 169 € par mois. À l’unité : petite modification 40 €, nouvelle page 250 €, traduction d’une page 80 €, heure supplémentaire 60 €.",
      close: "Fermer",
      homeOf: "Page d’accueil de ",
      error: "La liste n’a pas pu être chargée. Rechargez la page."
    }
  };

  function readLang() {
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "fr") return saved;
    } catch (e) { /* storage unavailable */ }
    return /^fr\b/i.test(navigator.language || "") ? "fr" : "en";
  }
  var lang = readLang();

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
        dd.appendChild(el("span", "sr", t.newSite + ": "));
      }
      dd.appendChild(el("span", "after", row[2](pair[1])));
      item.appendChild(dd);
      dl.appendChild(item);
    });
    return dl;
  }

  function card(site) {
    var t = TEXT[lang];
    var isApp = site.category === "app";
    var big = isApp || site.poc;
    var li = el("li", big ? "card card-app" : "card");
    li.style.setProperty("--accent", site.accent || "#888");

    var fig = el("div", "shot");
    var img = document.createElement("img");
    img.src = root + site.image;
    img.width = 1200;
    img.height = 750;
    img.loading = big ? "eager" : "lazy";
    img.decoding = "async";
    img.alt = t.homeOf + site.name;
    fig.appendChild(img);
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
    var status = field(site, "status");
    if (status) body.appendChild(el("p", "status-line", status));
    var role = field(site, "role");
    if (role) body.appendChild(el("p", "role", role));
    if (site.results) body.appendChild(results(site.results));
    if (site.meta) body.appendChild(el("p", "meta", site.meta));
    // Private preview: the site asks for a password that I send to the business.
    if (site.protected) body.appendChild(el("p", "access", t.protected));

    var a = el("a", "go");
    a.href = site.url;
    a.appendChild(document.createTextNode(isApp ? t.openApp : t.visitSite));
    var arrow = el("span", "arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    a.appendChild(el("span", "sr", ": " + site.name));
    body.appendChild(a);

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
      sites.forEach(function (s) { if (belongs(s, key)) ul.appendChild(card(s)); });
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
    proof.hidden = false;
  }

  function applyLang() {
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t[n.getAttribute("data-i18n")];
    });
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
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
      applyLang();
    });
  });

  // The address and the number are assembled here so they are not in the markup as plain text.
  var address = "mailto:" + "vbarbanneau" + "@" + "gmail.com";
  document.querySelectorAll(".js-mail").forEach(function (a) { a.href = address; });
  var whatsapp = "https://wa.me/" + "33" + "6" + "16884061";
  document.querySelectorAll(".js-whatsapp").forEach(function (a) { a.href = whatsapp; });
  // The legal notice shows them as text.
  document.querySelectorAll(".js-mail-text").forEach(function (a) { a.textContent = address.slice(7); });
  document.querySelectorAll(".js-phone").forEach(function (n) { n.textContent = "+33 6 " + "16 88 40 61"; });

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
    })
    .catch(function () {
      if (!statut) return;
      statut.hidden = false;
      statut.textContent = TEXT[lang].error;
    });
})();

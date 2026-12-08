// Renders the cards from sites.json (see the README to add a site)
// and switches the page between English and French.
(function () {
  "use strict";
  var lists = { app: document.getElementById("apps"), site: document.getElementById("sites") };
  var statut = document.getElementById("statut");
  var sites = null;

  // Page text. English is also in the markup, for visitors without JavaScript.
  var TEXT = {
    en: {
      skip: "Skip to the list",
      title: "From your business to working software.",
      lede: "I work alongside the people who run the business, learn how it really works, and ship the tool they need: an app, a back office or a website, in weeks rather than quarters.",
      proofApps: function (n) { return n + (n > 1 ? " business apps" : " business app"); },
      proofSites: function (n) { return n + (n > 1 ? " websites" : " website"); },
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
      appsNote: "Live products, in continuous development.",
      sitesNote: "Product sites, redesign concepts and previews.",
      contactTitle: "Have a project in mind?",
      contactText: "From a simple website to a full business app: tell me about your business.",
      contactButton: "Email me",
      contactLinkedin: "or find me on LinkedIn",
      footNote: "Concepts and previews are unofficial redesign proposals; their photos belong to the businesses shown.",
      footGithub: "vbarbanneau on GitHub",
      openApp: "Open the app",
      visitSite: "Visit the site",
      protected: "Password required",
      pricingLink: "Website pricing",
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
      title: "De votre métier au logiciel qui tourne.",
      lede: "Je travaille aux côtés de ceux qui font tourner l’activité, j’apprends comment elle fonctionne vraiment, et je livre l’outil qu’il leur faut : une app, un back-office ou un site, en quelques semaines plutôt qu’en quelques trimestres.",
      proofApps: function (n) { return n + (n > 1 ? " apps métier" : " app métier"); },
      proofSites: function (n) { return n + " sites"; },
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
      appsNote: "Des produits en ligne, en développement continu.",
      sitesNote: "Sites produits, concepts de refonte et aperçus.",
      contactTitle: "Un projet en tête ?",
      contactText: "Du simple site vitrine à l’app métier complète : parlez-moi de votre activité.",
      contactButton: "M’écrire",
      contactLinkedin: "ou me retrouver sur LinkedIn",
      footNote: "Les concepts et aperçus sont des propositions de refonte non officielles ; leurs photos appartiennent aux établissements présentés.",
      footGithub: "vbarbanneau sur GitHub",
      openApp: "Ouvrir l’app",
      visitSite: "Voir le site",
      protected: "Accès sur mot de passe",
      pricingLink: "Grille tarifaire",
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

  function card(site) {
    var t = TEXT[lang];
    var isApp = site.category === "app";
    var li = el("li", isApp ? "card card-app" : "card");
    li.style.setProperty("--accent", site.accent || "#888");

    var fig = el("div", "shot");
    var img = document.createElement("img");
    img.src = site.image;
    img.width = 1200;
    img.height = 750;
    img.loading = isApp ? "eager" : "lazy";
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

  function renderCards() {
    if (!sites) return;
    Object.keys(lists).forEach(function (k) { lists[k].textContent = ""; });
    sites.forEach(function (s) {
      (lists[s.category] || lists.site).appendChild(card(s));
    });
    // Hide a section that has nothing in it.
    Object.keys(lists).forEach(function (k) {
      lists[k].closest("section").hidden = !lists[k].children.length;
    });
  }

  // Facts under the intro, counted from sites.json.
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
      n.title = label;
    });
    // The pricing brochure exists in both languages: assets/pricing-en.* and assets/pricing-fr.*
    document.querySelectorAll(".js-pricing").forEach(function (a) { a.href = "assets/pricing-" + lang + ".webp"; });
    document.querySelectorAll(".js-pricing-img").forEach(function (i) { i.src = "assets/pricing-" + lang + ".webp"; });
    document.querySelectorAll(".js-pricing-pdf").forEach(function (a) {
      a.href = "assets/pricing-" + lang + ".pdf";
      a.setAttribute("download", t.pricingFile);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (!statut.hidden) statut.textContent = t.error;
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
  }

  applyLang();

  fetch("sites.json")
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
      statut.hidden = false;
      statut.textContent = TEXT[lang].error;
    });
})();

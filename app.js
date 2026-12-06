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
      lede: "I design and build web apps and websites, from product sites to full business software. Each one is live and ready to explore.",
      portrait: "Portrait of vbarbanneau",
      email: "Email",
      appsNote: "Full products, built end to end.",
      sitesNote: "Product sites, redesign concepts and previews.",
      contactTitle: "Have a project in mind?",
      contactText: "A web app, a new website or a redesign: write to me and tell me about it.",
      contactButton: "Email me",
      contactLinkedin: "or find me on LinkedIn",
      footNote: "Concepts and previews are unofficial redesign proposals; their photos belong to the businesses shown.",
      footGithub: "vbarbanneau on GitHub",
      openApp: "Open the app",
      visitSite: "Visit the site",
      homeOf: "Home page of ",
      error: "The list could not be loaded. Please reload the page."
    },
    fr: {
      skip: "Aller à la liste",
      lede: "Je conçois et développe des applications web et des sites, du site vitrine au logiciel métier complet. Chacun est en ligne, prêt à être exploré.",
      portrait: "Portrait de vbarbanneau",
      email: "E-mail",
      appsNote: "Des produits complets, conçus de bout en bout.",
      sitesNote: "Sites produits, concepts de refonte et aperçus.",
      contactTitle: "Un projet en tête ?",
      contactText: "Une application web, un nouveau site ou une refonte : écrivez-moi et parlez-m’en.",
      contactButton: "M’écrire",
      contactLinkedin: "ou me retrouver sur LinkedIn",
      footNote: "Les concepts et aperçus sont des propositions de refonte non officielles ; leurs photos appartiennent aux établissements présentés.",
      footGithub: "vbarbanneau sur GitHub",
      openApp: "Ouvrir l’app",
      visitSite: "Voir le site",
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

    var body = el("div", "body");
    body.appendChild(el("p", "label", field(site, "label")));
    body.appendChild(el("h3", "name", site.name));
    body.appendChild(el("p", "desc", field(site, "description")));
    if (site.meta) body.appendChild(el("p", "meta", site.meta));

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

  function applyLang() {
    var t = TEXT[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t[n.getAttribute("data-i18n")];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (n) {
      n.alt = t[n.getAttribute("data-i18n-alt")];
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (!statut.hidden) statut.textContent = t.error;
    renderCards();
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
      applyLang();
    });
  });

  // The address is assembled here so it is not in the markup as plain text.
  var address = "mailto:" + "vbarbanneau" + "@" + "gmail.com";
  document.querySelectorAll(".js-mail").forEach(function (a) { a.href = address; });

  applyLang();

  fetch("sites.json")
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (data) {
      sites = data;
      renderCards();
    })
    .catch(function () {
      statut.hidden = false;
      statut.textContent = TEXT[lang].error;
    });
})();

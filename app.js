// Shared by all the pages: switches between English and French, fills in the contact links, runs
// the price tabs of the home page and renders the private previews of sites/ from sites.json.
(function () {
  "use strict";
  // "" on the home page, "../" elsewhere: prefix for sites.json and the assets.
  var root = document.body.getAttribute("data-root") || "";
  var lists = document.querySelectorAll("[data-list]");
  var statut = document.getElementById("statut");
  var sites = null;

  // Page text is in the markup, in both languages. Only what this script writes is listed here.
  var TEXT = {
    en: {
      openPreview: "Open the preview",
      visitSite: "Visit the site",
      protected: "Password required",
      resultsLabel: "Measured results",
      speed: "Speed",
      weight: "Weight",
      cookies: "Cookies",
      newSite: "new site",
      mb: "MB",
      kb: "KB",
      homeOf: "Home page of ",
      error: "The list could not be loaded. Please reload the page."
    },
    fr: {
      openPreview: "Ouvrir l’aperçu",
      visitSite: "Voir le site",
      protected: "Accès sur mot de passe",
      resultsLabel: "Résultats mesurés",
      speed: "Vitesse",
      weight: "Poids",
      cookies: "Cookies",
      newSite: "nouveau site",
      mb: "Mo",
      kb: "Ko",
      homeOf: "Page d’accueil de ",
      error: "La liste n’a pas pu être chargée. Rechargez la page."
    }
  };

  // The address and the number are assembled here so they are not in the markup as plain text.
  var address = "mailto:" + "vbarbanneau" + "@" + "gmail.com";
  var whatsapp = "https://wa.me/" + "33" + "6" + "16884061";
  document.querySelectorAll(".js-whatsapp").forEach(function (a) { a.href = whatsapp; });
  document.querySelectorAll(".js-mail-text").forEach(function (a) { a.textContent = address.slice(7); });
  // The legal notice shows the number as text.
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
    if (bytes >= 1e6) return (bytes / 1e6).toLocaleString(locale, { maximumFractionDigits: 1 }) + " " + t.mb;
    return Math.round(bytes / 1e3).toLocaleString(locale) + " " + t.kb;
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

  function shot(site) {
    var fig = el("div", "shot");
    var img = document.createElement("img");
    img.width = 1200;
    img.height = 750;
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = TEXT[lang].homeOf + site.name;
    if (site.imageSmall) {
      // sizes before srcset and src, so the browser picks the right file at once.
      img.sizes = "(min-width: 900px) 400px, 92vw";
      img.srcset = root + site.imageSmall + " 640w, " + root + site.image + " 1200w";
    }
    img.src = root + site.image;
    fig.appendChild(img);
    return fig;
  }

  function card(site) {
    var t = TEXT[lang];
    var li = el("li", "card");
    li.style.setProperty("--accent", site.accent || "#888");

    var fig = shot(site);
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

  // The private previews are the sites that are not my own products; with none, the section stays hidden.
  function renderCards() {
    if (!sites) return;
    lists.forEach(function (ul) {
      ul.textContent = "";
      sites.filter(function (s) { return s.category === "site" && !s.poc; }).forEach(function (s) {
        ul.appendChild(card(s));
      });
      ul.closest("section").hidden = !ul.children.length;
    });
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-alt-fr]").forEach(function (n) { n.alt = n.getAttribute("data-alt-" + lang); });
    document.querySelectorAll("[data-href-fr]").forEach(function (a) { a.href = a.getAttribute("data-href-" + lang); });
    // Email links, with a subject in the page language when they have one.
    document.querySelectorAll(".js-mail").forEach(function (a) {
      var subject = a.getAttribute("data-subject-" + lang);
      a.href = address + (subject ? "?subject=" + encodeURIComponent(subject) : "");
    });
    // Legal notice: one article per language; without JavaScript both stay visible.
    document.querySelectorAll("[data-lang-block]").forEach(function (n) {
      n.hidden = n.getAttribute("data-lang-block") !== lang;
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    if (statut && !statut.hidden) statut.textContent = TEXT[lang].error;
    renderCards();
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem("lang", lang); } catch (e) { /* storage unavailable */ }
      applyLang();
    });
  });

  // Home page: the three price lists, one at a time. Without JavaScript all three show.
  var tabs = document.querySelectorAll("[data-tab]");
  function showTab(name) {
    tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t.getAttribute("data-tab") === name)); });
    document.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== name; });
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { showTab(t.getAttribute("data-tab")); }); });
  if (tabs.length) showTab(tabs[0].getAttribute("data-tab"));

  applyLang();

  if (lists.length) {
    fetch(root + "sites.json")
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (data) {
        sites = data;
        renderCards();
      })
      .catch(function () {
        if (!statut) return;
        statut.hidden = false;
        statut.textContent = TEXT[lang].error;
      });
  }
})();

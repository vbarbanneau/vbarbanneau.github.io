// Renders the cards from sites.json (see the README to add a site).
(function () {
  "use strict";
  var lists = { app: document.getElementById("apps"), site: document.getElementById("sites") };
  var statut = document.getElementById("statut");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function card(site) {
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
    img.alt = "Home page of " + site.name;
    fig.appendChild(img);

    var body = el("div", "body");
    body.appendChild(el("p", "label", site.label));
    body.appendChild(el("h3", "name", site.name));
    body.appendChild(el("p", "desc", site.description));

    var a = el("a", "go");
    a.href = site.url;
    a.appendChild(document.createTextNode(isApp ? "Open the app" : "Visit the site"));
    var arrow = el("span", "arrow", "\u2192");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    var sr = el("span", "sr", ": " + site.name);
    a.appendChild(sr);
    body.appendChild(a);

    li.appendChild(fig);
    li.appendChild(body);
    return li;
  }

  // The address is assembled here so it is not in the markup as plain text.
  var mail = document.getElementById("mail");
  if (mail) mail.href = "mailto:" + mail.dataset.user + "@" + mail.dataset.domain;

  fetch("sites.json")
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (sites) {
      sites.forEach(function (s) {
        (lists[s.category] || lists.site).appendChild(card(s));
      });
      // Hide a section that has nothing in it.
      Object.keys(lists).forEach(function (k) {
        if (!lists[k].children.length) lists[k].closest("section").hidden = true;
      });
    })
    .catch(function () {
      statut.hidden = false;
      statut.textContent = "The list could not be loaded. Please reload the page.";
    });
})();

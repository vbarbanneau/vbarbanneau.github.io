// Affiche les cartes à partir de sites.json (voir README pour ajouter un site).
(function () {
  "use strict";
  var list = document.getElementById("liste");
  var statut = document.getElementById("statut");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function card(site) {
    var li = el("li", "card");
    li.style.setProperty("--accent", site.accent || "#888");

    var fig = el("div", "shot");
    var img = document.createElement("img");
    img.src = site.image;
    img.width = 1200;
    img.height = 750;
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = "Page d'accueil de " + site.name;
    fig.appendChild(img);

    var body = el("div", "body");
    body.appendChild(el("p", "label", site.label));
    body.appendChild(el("h2", "name", site.name));
    body.appendChild(el("p", "desc", site.description));

    var a = el("a", "go");
    a.href = site.url;
    a.appendChild(document.createTextNode("Voir le site"));
    var arrow = el("span", "arrow", "\u2192");
    arrow.setAttribute("aria-hidden", "true");
    a.appendChild(arrow);
    var sr = el("span", "sr", " : " + site.name);
    a.appendChild(sr);
    body.appendChild(a);

    li.appendChild(fig);
    li.appendChild(body);
    return li;
  }

  fetch("sites.json")
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(function (sites) {
      sites.forEach(function (s) { list.appendChild(card(s)); });
    })
    .catch(function () {
      statut.hidden = false;
      statut.textContent = "La liste n'a pas pu être chargée. Rechargez la page.";
    });
})();

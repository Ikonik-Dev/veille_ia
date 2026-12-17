/* Veille — page #/veille et #/veille/<id>.
   Deux modes : l'arrivée (cette semaine, à voir, en bref, thèmes) et la liste (un thème, une recherche,
   toute la veille), paginée par 20. La lecture choisie (pour tous / structure / dev) vaut pour les deux. */
(function (VIA) {
  "use strict";
  var u = VIA.u, d = VIA.data, m = VIA.veille.model, fiche = VIA.veille.fiche;
  var PAGE = 20;

  function lotsEtChaines() {
    var chaines = {}, lots = [];
    d.VEILLE.forEach(function (v) {
      chaines[v.chaine] = (chaines[v.chaine] || 0) + 1;
      if (lots.indexOf(v.lot) === -1) lots.push(v.lot);
    });
    lots.sort().reverse();
    var chaineList = Object.keys(chaines).sort(function (a, b) { return chaines[b] - chaines[a] || a.localeCompare(b, "fr"); });
    return { lots: lots, chaines: chaines, chaineList: chaineList };
  }

  function plural(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }

  function lensHtml(lens) {
    return '<div class="lens" role="group" aria-label="Lecture des notes">' +
      Object.keys(m.LENS).map(function (k) {
        return '<button class="lens-btn" data-lens="' + k + '" aria-pressed="' + (k === lens) + '">' + u.esc(m.LENS[k].label) + "</button>";
      }).join("") + "</div>";
  }

  function topBarHtml(lens, q) {
    return '<div class="vbar">' +
      '<label class="vsearch"><span class="sr-only">Rechercher dans la veille</span>' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>' +
        '<input class="search" type="search" value="' + u.esc(q) + '" placeholder="Rechercher un sujet, un outil, une chaîne…"></label>' +
      lensHtml(lens) + "</div>";
  }

  // ----- Mode arrivée -----

  function carteHtml(v, lens) {
    var s = m.LENS[lens].score(v);
    return '<li><button class="vcard" data-id="' + u.esc(v.id) + '" aria-haspopup="dialog">' +
      '<span class="vc-top">' + fiche.badge(lens, s) + ' <span class="vmeta">' + u.esc(m.usageLabel((v.usages || [])[0])) + "</span></span>" +
      '<span class="vc-title">' + u.esc(v.titre) + "</span>" +
      '<span class="vc-resume">' + u.esc(v.resume) + "</span>" +
      '<span class="vmeta">' + u.esc(v.chaine) + " · " + u.esc(u.duree(v.duree)) + (m.isCourt(v) ? " · Court" : "") + "</span>" +
    "</button></li>";
  }

  function themesHtml(base, state, avecTous) {
    var chips = m.USAGES.map(function (us) {
      var n = base.filter(function (v) { return m.hasUsage(v, us.k); }).length;
      return '<li><button class="chip" data-u="' + us.k + '" aria-pressed="' + (state.u === us.k) + '" title="' + u.esc(us.sub) + '">' +
        u.esc(us.label) + ' <span class="chip-n">' + n + "</span></button></li>";
    });
    if (avecTous) chips.unshift('<li><button class="chip" data-u="" aria-pressed="' + !state.u + '">Tous les thèmes</button></li>');
    return '<ul class="chips">' + chips.join("") + "</ul>";
  }

  function syntheseHtml() {
    var S = d.SYNTHESE;
    if (!S) return "";
    var bloc = function (titre, items) { return '<details class="card"><summary><h2>' + titre + "</h2></summary>" + u.list(items) + "</details>"; };
    return '<section class="synthese" id="synthese"><h2 class="vsec-title">Synthèse</h2>' + bloc("L'essentiel", S.essentiel) + bloc("Tendances", S.tendances) + bloc("Points de vigilance", S.vigilance) + "</section>";
  }

  function accueilHtml(lens, dernier) {
    var L = m.LENS[lens], V = d.VEILLE;
    var semaine = m.trier(V.filter(function (v) { return v.lot === dernier; }), "score", lens);
    var top = m.trier(V.filter(function (v) { return L.score(v) === 3; }), "recent", lens);
    var S = d.SYNTHESE;
    var enBref = S && S.enBref && S.enBref.length ?
      '<aside class="enbref"><h2>En bref</h2><p class="vmeta">Trois réflexes, tirés de la synthèse.</p>' + u.list(S.enBref) +
      '<a href="#synthese" data-go="synthese">Lire la synthèse complète →</a></aside>' : "";

    return (semaine.length ?
      '<section class="vsec"><div class="vsec-head"><h2 class="vsec-title">Cette semaine</h2><span class="vmeta">' +
        plural(semaine.length, "vidéo") + " ajoutée" + (semaine.length > 1 ? "s" : "") + " le " + u.esc(u.formatDate(dernier)) + "</span></div>" +
        '<ul class="vcards">' + semaine.slice(0, 3).map(function (v) { return carteHtml(v, lens); }).join("") + "</ul>" +
        '<button class="vmore" data-go="semaine">Voir les ' + semaine.length + " vidéos de la semaine →</button></section>" : "") +
      '<div class="vsplit">' +
        '<section class="vsec"><div class="vsec-head"><h2 class="vsec-title">' + u.esc(L.groupes[3]) + '</h2><span class="vmeta">' +
          (top.length ? "les plus récentes des " + top.length + " fiches « " + u.esc(L.niveaux[3].toLowerCase()) + " »" : "") + "</span></div>" +
          (top.length ? '<ul class="vrows">' + top.slice(0, 5).map(function (v) { return fiche.row(v, lens, dernier); }).join("") + "</ul>" +
            '<button class="vmore" data-go="top">Voir les ' + top.length + " fiches « " + u.esc(L.niveaux[3].toLowerCase()) + " » →</button>"
            : '<p class="empty">Aucune fiche pour cette lecture.</p>') +
        "</section>" + enBref +
      "</div>" +
      '<section class="vsec"><h2 class="vsec-title">Explorer par thème</h2>' + themesHtml(V, { u: "" }, false) + "</section>" +
      '<section class="vcta"><div><h2>Toute la veille</h2><p>Recherche, filtres par chaîne et par date, tri.</p></div>' +
        '<button data-go="tout">Parcourir les ' + V.length + " fiches</button></section>" +
      syntheseHtml();
  }

  // ----- Mode liste -----

  function select(id, label, opts, val) {
    return '<label class="sel"><span>' + u.esc(label) + '</span><select id="' + id + '"><option value="">Tous</option>' +
      opts.map(function (o) { return '<option value="' + u.esc(o[0]) + '"' + (o[0] === val ? " selected" : "") + ">" + u.esc(o[1]) + "</option>"; }).join("") + "</select></label>";
  }

  function filtresHtml(meta, state) {
    var actifs = (state.ch ? 1 : 0) + (state.lot ? 1 : 0) + (state.court ? 1 : 0) + (state.tri !== "score" ? 1 : 0);
    var tri = [["score", "Par intérêt"], ["recent", "Ajouts récents"], ["duree", "Plus courtes"], ["titre", "Titre"]];
    return '<details class="vfiltres"' + (actifs ? " open" : "") + "><summary>Plus de filtres" + (actifs ? " (" + actifs + ")" : "") + "</summary>" +
      '<div class="selects">' +
        select("f-ch", "Chaîne", meta.chaineList.map(function (c) { return [c, c + " (" + meta.chaines[c] + ")"]; }), state.ch) +
        select("f-lot", "Ajout", meta.lots.map(function (l) { return [l, u.formatDate(l)]; }), state.lot) +
        '<label class="sel"><span>Tri</span><select id="f-tri">' + tri.map(function (t) { return '<option value="' + t[0] + '"' + (t[0] === state.tri ? " selected" : "") + ">" + t[1] + "</option>"; }).join("") + "</select></label>" +
        '<label class="check"><input type="checkbox" id="f-court"' + (state.court ? " checked" : "") + "> Vidéos courtes seulement</label>" +
      "</div></details>";
  }

  function titreListe(state, lens) {
    if (state.u) {
      var us = m.USAGES.filter(function (x) { return x.k === state.u; })[0];
      return { t: us ? us.label : state.u, sub: us ? us.sub : "" };
    }
    if (state.top) return { t: m.LENS[lens].groupes[3], sub: "" };
    if (state.lot && !state.q) return { t: "Ajoutées le " + u.formatDate(state.lot), sub: "" };
    if (state.q) return { t: "Résultats pour « " + state.q + " »", sub: "" };
    return { t: "Toute la veille", sub: "" };
  }

  function listeArr(state, lens) {
    var sc = m.LENS[lens].score;
    var arr = m.filtre(d.VEILLE, state, false);
    if (state.top) arr = arr.filter(function (v) { return sc(v) === 3; });
    return m.trier(arr, state.tri, lens);
  }

  function rowsHtml(items, lens, dernier) {
    return '<ul class="vrows">' + items.map(function (v) { return fiche.row(v, lens, dernier); }).join("") + "</ul>";
  }

  function listeCorps(arr, state, lens, dernier) {
    if (!arr.length) return '<p class="empty">Aucune fiche ne correspond.</p>';
    var shown = arr.slice(0, state.shown), html;
    if (state.tri === "score") {
      var tout = m.grouper(arr.slice(), lens), vu = m.grouper(shown.slice(), lens);
      html = [3, 2, 1].filter(function (k) { return vu[k].length; }).map(function (k) {
        return '<section class="vgroup g' + k + '"><h3 class="vg-title">' + u.esc(m.LENS[lens].groupes[k]) + ' <span class="vmeta">' + tout[k].length + "</span></h3>" + rowsHtml(vu[k], lens, dernier) + "</section>";
      }).join("");
    } else {
      html = rowsHtml(shown, lens, dernier);
    }
    var reste = arr.length - shown.length;
    return html + (reste > 0 ? '<button class="vmore center" data-go="plus">Afficher ' + (reste > PAGE ? "les " + PAGE + " suivantes" : (reste > 1 ? "les " + reste + " dernières" : "la dernière")) + " · " + reste + " restante" + (reste > 1 ? "s" : "") + "</button>" : "");
  }

  function listeHtml(meta, state, lens, dernier) {
    var arr = listeArr(state, lens), tt = titreListe(state, lens);
    var nTop = arr.filter(function (v) { return m.LENS[lens].score(v) === 3; }).length;
    return '<button class="vback" data-go="accueil">← Retour à la veille</button>' +
      '<div class="vlist-head"><h2 class="vlist-title">' + u.esc(tt.t) + "</h2>" +
        '<p class="vmeta" id="vcount" aria-live="polite">' + (tt.sub ? u.esc(tt.sub) + " · " : "") + plural(arr.length, "fiche") +
        (nTop && !state.top ? ", dont " + nTop + " « " + u.esc(m.LENS[lens].niveaux[3].toLowerCase()) + " »" : "") + "</p></div>" +
      themesHtml(m.filtre(d.VEILLE, state, true), state, true) +
      filtresHtml(meta, state) +
      '<div id="vlist">' + listeCorps(arr, state, lens, dernier) + "</div>";
  }

  // ----- Vue -----

  function view(args) {
    var openId = args[0];
    u.setNav("veille");
    document.title = "Veille vidéo — Veille IA";
    var meta = lotsEtChaines(), dernier = meta.lots[0] || "";
    var lens = m.LENS[u.store("veille:lens")] ? u.store("veille:lens") : "public";
    var vide = { mode: "accueil", q: "", u: "", ch: "", lot: "", court: false, tri: "score", top: false, shown: PAGE };
    var state = Object.assign({}, vide);
    var main = VIA.main;

    main.innerHTML =
      '<section class="hero vhero"><h1>Veille vidéo</h1><p>' + d.VEILLE.length + " vidéos sur l'IA, résumées à partir de leurs sous-titres et notées pour trois lectures : pour tous, pour une structure qui forme ses équipes, pour un développeur. Les affirmations des vidéos sont rapportées, pas validées.</p></section>" +
      '<div id="vtop"></div><div id="vbody"></div>' +
      VIA.veille.panel.html();

    var panel = VIA.veille.panel.create();
    var top = document.getElementById("vtop"), body = document.getElementById("vbody");
    top.innerHTML = topBarHtml(lens, "");
    var input = top.querySelector(".search");

    function render(garderScroll) {
      body.innerHTML = state.mode === "accueil" ? accueilHtml(lens, dernier) : listeHtml(meta, state, lens, dernier);
      if (!garderScroll && state.mode === "liste") top.scrollIntoView({ block: "start" });
    }
    function liste(changes) { Object.assign(state, { mode: "liste", shown: PAGE }, changes); render(); }

    body.addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]");
      var v = b && d.findFiche(b.getAttribute("data-id"));
      if (v) return panel.open(v, b);
      var t = e.target.closest("[data-u]");
      if (t) return liste({ u: t.getAttribute("data-u") });
      var g = e.target.closest("[data-go]");
      if (!g) return;
      var go = g.getAttribute("data-go");
      if (go === "synthese") {
        e.preventDefault();
        var s = document.getElementById("synthese");
        if (s) { s.querySelectorAll("details").forEach(function (x) { x.open = true; }); s.scrollIntoView({ behavior: "smooth", block: "start" }); }
      } else if (go === "semaine") liste({ lot: dernier });
      else if (go === "top") liste({ top: true });
      else if (go === "tout") liste({});
      else if (go === "plus") { state.shown += PAGE; render(true); }
      else if (go === "accueil") { state = Object.assign({}, vide); input.value = ""; render(); window.scrollTo(0, 0); }
    });
    body.addEventListener("change", function (e) {
      var id = e.target.id, map = { "f-ch": "ch", "f-lot": "lot", "f-tri": "tri" };
      if (map[id]) { state[map[id]] = e.target.value; state.shown = PAGE; render(true); }
      if (id === "f-court") { state.court = e.target.checked; state.shown = PAGE; render(true); }
    });
    input.addEventListener("input", function (e) {
      state.q = e.target.value; state.shown = PAGE;
      if (state.q && state.mode === "accueil") state.mode = "liste";
      if (!state.q && state.mode === "liste" && !state.u && !state.top && !state.lot && !state.ch && !state.court) state.mode = "accueil";
      render(true);
    });
    top.querySelectorAll("[data-lens]").forEach(function (b) {
      b.addEventListener("click", function () {
        lens = b.getAttribute("data-lens");
        u.store("veille:lens", lens);
        top.querySelectorAll("[data-lens]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        render(true);
      });
    });

    render(true);
    var initial = openId && d.findFiche(openId);
    if (initial) panel.open(initial, null);
    return false;
  }

  VIA.router.add("veille", view);
})(window.VIA = window.VIA || {});

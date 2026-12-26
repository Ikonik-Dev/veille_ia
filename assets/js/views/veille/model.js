/* Veille — règles de lecture des fiches, sans rendu HTML.
   Trois lectures d'une même fiche : pour le développeur (champ dev, lecture par défaut), pour tous (champ public) et pour la structure (champ interet). */
(function (VIA) {
  "use strict";
  var u = VIA.u;

  // Tuiles d'entrée par thème ; « k » est la valeur du champ usages des fiches
  var USAGES = [
    { k: "comprendre", label: "Comprendre l'IA", sub: "Fonctionnement, limites, vocabulaire" },
    { k: "actualite", label: "Actualité et modèles", sub: "Sorties, annonces, comparatifs" },
    { k: "quotidien", label: "Outils du quotidien", sub: "Assistants, Copilot, productivité" },
    { k: "creation", label: "Création", sub: "Image, vidéo, audio, design" },
    { k: "local", label: "IA locale et données", sub: "Modèles chez soi, RAG, souveraineté" },
    { k: "dev", label: "Développement", sub: "Agents de code, outils, techniques" },
    { k: "metiers", label: "Travail et métiers", sub: "Emploi, compétences, formation" },
    { k: "societe", label: "Société et sécurité", sub: "Arnaques, deepfakes, droit, éthique" },
    { k: "business", label: "Business et économie", sub: "Entreprises, marchés, promesses" },
    { k: "autres", label: "Autres sujets", sub: "Numérique hors IA" }
  ];

  // Trois lectures d'une même fiche, chacune avec sa note
  var LENS = {
    dev: {
      label: "Pour le dev", prefixe: "Dev : ", top: "à tester",
      score: function (v) { return v.dev || 0; },
      niveaux: { 3: "À tester", 2: "Utile", 1: "Marginal", 0: "Hors dev" },
      groupes: { 3: "À tester ou à approfondir", 2: "Bon éclairage technique", 1: "Peu ou pas technique" }
    },
    public: {
      label: "Pour tous", prefixe: "Tous : ", top: "à voir",
      score: function (v) { return v.public || 0; },
      niveaux: { 3: "À voir", 2: "Intéressant", 1: "Secondaire", 0: "Secondaire" },
      groupes: { 3: "À voir en priorité", 2: "Intéressant", 1: "Secondaire" }
    },
    structure: {
      label: "Pour la structure", prefixe: "Structure : ", top: "à voir",
      score: function (v) { return v.interet || 0; },
      niveaux: { 3: "À voir", 2: "Contexte", 1: "Faible", 0: "Faible" },
      groupes: { 3: "À voir en priorité", 2: "Bon éclairage de contexte", 1: "Moins prioritaires" }
    }
  };

  var COURT = 180; // secondes : en dessous, la vidéo est marquée « Court »

  function usageLabel(k) {
    for (var i = 0; i < USAGES.length; i++) if (USAGES[i].k === k) return USAGES[i].label;
    return k;
  }

  function hasUsage(v, k) { return (v.usages || []).indexOf(k) !== -1; }
  function isCourt(v) { return !!(v.duree && v.duree < COURT); }

  function texte(v) {
    return u.norm([v.titre, v.chaine, v.resume, v.avis, v.avisStructure || "", v.avisDev || "", (v.points || []).join(" "), (v.tags || []).join(" ")].join(" "));
  }

  // state : { q, u, ch, lot, court } ; ignoreUsage sert au calcul des compteurs des tuiles
  function filtre(fiches, state, ignoreUsage) {
    var q = u.norm(state.q || "");
    return fiches.filter(function (v) {
      if (!ignoreUsage && state.u && !hasUsage(v, state.u)) return false;
      if (state.ch && v.chaine !== state.ch) return false;
      if (state.lot && v.lot !== state.lot) return false;
      if (state.court && !isCourt(v)) return false;
      return !q || texte(v).indexOf(q) !== -1;
    });
  }

  function trier(arr, tri, lensKey) {
    var sc = LENS[lensKey].score;
    return arr.sort(function (a, b) {
      if (tri === "recent") return b.lot.localeCompare(a.lot) || sc(b) - sc(a);
      if (tri === "duree") return (a.duree || 0) - (b.duree || 0);
      if (tri === "titre") return a.titre.localeCompare(b.titre, "fr");
      return sc(b) - sc(a) || b.lot.localeCompare(a.lot) || a.titre.localeCompare(b.titre, "fr");
    });
  }

  // Regroupe par niveau 3 / 2 / 1 (le 0 rejoint le 1)
  function grouper(arr, lensKey) {
    var sc = LENS[lensKey].score, g = { 3: [], 2: [], 1: [] };
    arr.forEach(function (v) { g[Math.max(1, sc(v))].push(v); });
    return g;
  }

  VIA.veille = VIA.veille || {};
  VIA.veille.model = {
    USAGES: USAGES, LENS: LENS, usageLabel: usageLabel, hasUsage: hasUsage, isCourt: isCourt,
    filtre: filtre, trier: trier, grouper: grouper
  };
})(window.VIA = window.VIA || {});

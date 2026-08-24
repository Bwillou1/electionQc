/* ==========================================================================
   Guide des élections québécoises 2026 — application (routage + rendu)
   Site documentaire neutre : aucun classement, aucun score, aucune
   recommandation de vote.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- Utilitaires ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const esc = (s) =>
    String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));

  const NON_PRECISE = "Non précisé";
  const NON_PRECISE_SOURCES = "Information non précisée dans les sources consultées.";
  const NON_PRECISE_DOC = "Non précisé dans le document consulté";

  /* ---------- État persistant (accès sécurisé au stockage) ---------- */
  const stockage = {
    lecture(cle) {
      try { return window.localStorage.getItem(cle); } catch (e) { return null; }
    },
    ecriture(cle, valeur) {
      try { window.localStorage.setItem(cle, valeur); } catch (e) { /* stockage indisponible : préférence de session seulement */ }
    },
    lectureSession(cle) {
      try { return window.sessionStorage.getItem(cle); } catch (e) { return null; }
    },
    ecritureSession(cle, valeur) {
      try { window.sessionStorage.setItem(cle, valeur); } catch (e) { /* stockage indisponible */ }
    }
  };

  const state = {
    mode: stockage.lecture("eqc-mode") || "normal",
    theme: stockage.lecture("eqc-theme") || "auto"
  };

  function appliquerTheme() {
    const root = document.documentElement;
    if (state.theme === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", state.theme);
  }

  function appliquerMode() {
    const item = $("#nav-comparateur");
    if (item) item.hidden = state.mode !== "avance";
  }

  /* ---------- Données dérivées ---------- */
  const partiParId = {};
  PARTIS.forEach((p) => (partiParId[p.id] = p));

  function sourcesDeParti(p) {
    const ids = new Set();
    if (p.description && p.description.sourceId) ids.add(p.description.sourceId);
    (p.engagements || []).forEach((e) => e.sourceId && ids.add(e.sourceId));
    if (p.autreDocumente && p.autreDocumente.sourceId) ids.add(p.autreDocumente.sourceId);
    if (p.plateforme2026 && p.plateforme2026.sourceId) ids.add(p.plateforme2026.sourceId);
    (p.chefSources || []).forEach((s) => ids.add(s));
    ids.add("eq-partis");
    return Array.from(ids);
  }

  function statutEtiquette(statut) {
    switch (statut) {
      case "officiel":
        return '<span class="etiquette etiquette-verifie">Document officiel du parti</span>';
      case "media":
        return '<span class="etiquette etiquette-media">Source médiatique — vérification complémentaire requise</span>';
      case "declaration":
        return '<span class="etiquette etiquette-media">Déclaration rapportée — vérification complémentaire</span>';
      case "mixte":
        return '<span class="etiquette etiquette-media">Document officiel + compte rendu médiatique</span>';
      case "horsliste":
        return '<span class="etiquette etiquette-attention">' + iconeAttention() + " Source hors liste blanche — vérification requise</span>";
      case "maquette":
        return '<span class="etiquette etiquette-maquette">Exemple de maquette — contenu fictif</span>';
      default:
        return '<span class="etiquette">Statut : ' + esc(statut || NON_PRECISE) + "</span>";
    }
  }

  function iconeAttention() {
    return (
      '<svg class="icone-attention" viewBox="0 0 24 24" role="img" aria-label="Information issue d\u2019une source hors de la liste blanche : vérification requise" focusable="false">' +
      '<path d="M12 3.1 22.2 20.4H1.8Z" fill="currentColor"/>' +
      '<rect x="11" y="9.2" width="2" height="6" rx="1" fill="#fff"/>' +
      '<rect x="11" y="16.6" width="2" height="2.1" rx="1.05" fill="#fff"/>' +
      "</svg>"
    );
  }

  /* N'affiche une ligne de définition que si la valeur est réellement précisée.
     Les champs « Non précisé » et les dates complètes sont regroupés dans la
     fiche de source (bouton « Voir la fiche de source » et page Sources). */
  function estNonPrecis(v) {
    if (v === null || v === undefined) return true;
    const t = String(v).trim().toLowerCase();
    return t === "" || t.indexOf("non précisé") === 0 || t === "sans objet";
  }

  function ligne(dt, valeur) {
    if (estNonPrecis(valeur)) return "";
    return "<dt>" + dt + "</dt><dd>" + esc(valeur) + "</dd>";
  }

  function sourceFicheHTML(id, compact) {
    const s = SOURCES[id];
    if (!s) return "";
    const statutVerif =
      s.statut === "verifie"
        ? '<span class="etiquette etiquette-verifie">Consulté et retranscrit</span>'
        : '<span class="etiquette etiquette-media">Contexte médiatique</span>';
    return (
      '<article class="source-fiche" aria-label="Fiche de source">' +
      "<h3>" + esc(s.titre) + "</h3>" +
      "<p>" + statutVerif + "</p>" +
      "<dl>" +
      "<dt>Parti ou organisme</dt><dd>" + esc(s.organisme) + "</dd>" +
      "<dt>Type de source</dt><dd>" + esc(s.type) + "</dd>" +
      "<dt>Date de publication</dt><dd>" + esc(s.datePublication) + "</dd>" +
      "<dt>Date de consultation</dt><dd>" + esc(s.dateConsultation) + "</dd>" +
      '<dt>URL complète</dt><dd><a href="' + esc(s.url) + '" rel="noopener" target="_blank">' + esc(s.url) + "</a></dd>" +
      '<dt>Extrait justificatif</dt><dd><span class="extrait">' + esc(s.extrait) + "</span></dd>" +
      "<dt>Thème associé</dt><dd>" + esc(s.theme) + "</dd>" +
      "<dt>Niveau de gouvernement</dt><dd>Provincial (Québec)</dd>" +
      "<dt>Champs détaillés</dt><dd>Objectif annoncé, échéancier, coût ou financement et informations manquantes des engagements associés à cette source sont consignés ici (les dépliants n'affichent que ce qui est précisé).</dd>" +
      "</dl>" +
      "</article>"
    );
  }

  function provenanceHTML(parti, theme, engagement) {
    const s = SOURCES[engagement.sourceId] || {};
    return (
      "Information : " + esc(engagement.titre) + "\n" +
      "Parti ou organisme : " + esc(parti.nomCourt) + "\n" +
      "Thème : " + esc(theme) + "\n" +
      "Source : " + esc(s.titre || NON_PRECISE) + "\n" +
      "Date du document : " + esc(engagement.datePublication || NON_PRECISE) + "\n" +
      "Date de consultation : " + esc(s.dateConsultation || SITE.maj) + "\n" +
      "Extrait justificatif : voir la fiche de source\n" +
      "Statut : " + esc(engagement.statut === "officiel" ? "vérifié dans une source officielle" : "vérification complémentaire requise")
    );
  }

  /* ---------- Composants ---------- */

  function creditImageHTML(id, label) {
    return (
      '<button type="button" class="credit-btn" data-action="credit" data-credit="' + id +
      '" aria-label="Crédit de l\u2019image : ' + esc(label || "ouvrir les crédits") + '">ⓘ</button>'
    );
  }

  const CREDITS = {
    hero: {
      titre: "Image principale du site",
      auteur: "Image générée par intelligence artificielle pour ce site",
      plateforme: "Outil de génération d'images (usage interne)",
      url: "images/hero.jpg",
      licence: "Image créée pour ce site. Aucune scène réelle, aucune personne réelle, aucun symbole de parti.",
      consultation: "23 août 2026",
      modification: "Image originale non modifiée",
      ia: true
    },
    "fond-caq": { parti: "Coalition Avenir Québec", fichier: "images/fond-caq.jpg" },
    "fond-plq": { parti: "Parti libéral du Québec", fichier: "images/fond-plq.jpg" },
    "fond-pq": { parti: "Parti Québécois", fichier: "images/fond-pq.jpg" },
    "fond-qs": { parti: "Québec solidaire", fichier: "images/fond-qs.jpg" },
    "fond-pcq": { parti: "Parti conservateur du Québec", fichier: "images/fond-pcq.jpg" }
  };

  function creditContenu(id) {
    const c = CREDITS[id];
    if (!c) return "<p>Crédit non précisé.</p>";
    if (c.ia === undefined) {
      return (
        "<p><strong>Arrière-plan : " + esc(c.parti) + "</strong></p>" +
        "<p>Généré par intelligence artificielle.<br>Image créée pour ce site, date de génération : 23 août 2026.<br>Cette image ne représente pas une scène réelle.</p>" +
        "<dl class='source-fiche-dl'>" +
        "<dt>Fichier</dt><dd>" + esc(c.fichier) + "</dd>" +
        "<dt>Personnes représentées</dt><dd>Aucune</dd>" +
        "<dt>Modification</dt><dd>Image originale non modifiée</dd>" +
        "</dl>" +
        "<p>Aucune photographie de chef n'est reproduite : les conditions d'utilisation n'ont pas été vérifiées. Une silhouette neutre est utilisée à la place.</p>"
      );
    }
    return (
      "<p><strong>" + esc(c.titre) + "</strong></p>" +
      "<p>Généré par intelligence artificielle.<br>Image créée pour ce site, date de génération : 23 août 2026.<br>Cette image ne représente pas une scène réelle.</p>" +
      "<dl>" +
      "<dt>Auteur</dt><dd>" + esc(c.auteur) + "</dd>" +
      "<dt>Plateforme</dt><dd>" + esc(c.plateforme) + "</dd>" +
      "<dt>Fichier</dt><dd>" + esc(c.url) + "</dd>" +
      "<dt>Conditions</dt><dd>" + esc(c.licence) + "</dd>" +
      "<dt>Date de consultation</dt><dd>" + esc(c.consultation) + "</dd>" +
      "<dt>Modification</dt><dd>" + esc(c.modification) + "</dd>" +
      "</dl>"
    );
  }

  function silhouetteSVG() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<circle cx="12" cy="8" r="4" fill="currentColor"/>' +
      '<path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" fill="currentColor"/>' +
      "</svg>"
    );
  }

  /* ---------- Fenêtres modales ---------- */
  let declencheurModale = null;

  function ouvrirModale(titre, corpsHTML) {
    fermerModale();
    declencheurModale = document.activeElement;
    const racine = $("#modale-racine");
    racine.innerHTML =
      '<div class="modale-voile" data-action="fermer-modale-voile">' +
      '<div class="modale" role="dialog" aria-modal="true" aria-labelledby="modale-titre">' +
      "<h2 id='modale-titre'>" + esc(titre) + "</h2>" +
      corpsHTML +
      '<div class="modale-actions"><button type="button" class="btn btn-tonal" data-action="fermer-modale">Fermer</button></div>' +
      "</div></div>";
    const modale = $(".modale", racine);
    modale.addEventListener("keydown", piegeTab);
    $(".modale-actions .btn", racine).focus();
    document.addEventListener("keydown", escFermeModale);
  }

  function escFermeModale(e) {
    if (e.key === "Escape") fermerModale();
  }

  function fermerModale() {
    const racine = $("#modale-racine");
    if (racine) racine.innerHTML = "";
    document.removeEventListener("keydown", escFermeModale);
    if (declencheurModale && document.contains(declencheurModale)) declencheurModale.focus();
    declencheurModale = null;
  }

  function piegeTab(e) {
    if (e.key !== "Tab") return;
    const conteneur = e.currentTarget;
    const focusables = $$("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])", conteneur);
    if (!focusables.length) return;
    const premier = focusables[0];
    const dernier = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  }

  /* ---------- Menu latéral ---------- */
  function ouvrirMenu() {
    const menu = $("#menu-lateral");
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add("ouvert"));
    $("#voile").hidden = false;
    $("#bouton-menu").setAttribute("aria-expanded", "true");
    $("#fermer-menu").focus();
    menu.addEventListener("keydown", piegeTab);
  }

  function fermerMenu() {
    const menu = $("#menu-lateral");
    menu.classList.remove("ouvert");
    setTimeout(() => { menu.hidden = true; }, 220);
    $("#voile").hidden = true;
    $("#bouton-menu").setAttribute("aria-expanded", "false");
    menu.removeEventListener("keydown", piegeTab);
  }

  /* ---------- Réglages ---------- */
  function ouvrirReglages() {
    const p = $("#panneau-reglages");
    p.hidden = false;
    $$('input[name="mode"]', p).forEach((r) => (r.checked = r.value === state.mode));
    $$('input[name="theme"]', p).forEach((r) => (r.checked = r.value === state.theme));
    $("#bouton-reglages").setAttribute("aria-expanded", "true");
    $('input[name="mode"]:checked', p).focus();
    document.addEventListener("click", clicHorsReglages);
    document.addEventListener("keydown", escFermeReglages);
  }

  function fermerReglages() {
    $("#panneau-reglages").hidden = true;
    $("#bouton-reglages").setAttribute("aria-expanded", "false");
    document.removeEventListener("click", clicHorsReglages);
    document.removeEventListener("keydown", escFermeReglages);
  }

  function clicHorsReglages(e) {
    const p = $("#panneau-reglages");
    if (!p.contains(e.target) && e.target !== $("#bouton-reglages")) fermerReglages();
  }

  function escFermeReglages(e) {
    if (e.key === "Escape") fermerReglages();
  }

  /* ---------- Notification (toast) ---------- */
  function toast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.setAttribute("role", "status");
      t.style.cssText =
        "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:300;" +
        "background:var(--texte);color:var(--fond);padding:10px 18px;border-radius:999px;" +
        "font-size:.9rem;box-shadow:var(--ombre-2);max-width:90vw;text-align:center;";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    clearTimeout(t._min);
    t._min = setTimeout(() => t.remove(), 3200);
  }

  /* ======================================================================
     RENDUS DES PAGES
     ====================================================================== */

  function pageAccueil() {
    const partisFiche = PARTIS.filter((p) => p.fiche === "complete")
      .slice()
      .sort((a, b) => a.nomOfficiel.localeCompare(b.nomOfficiel, "fr"));
    const cartes = partisFiche.map((p) => carteParti(p)).join("");
    return (
      '<section class="hero" aria-labelledby="titre-accueil">' +
      '<div class="hero-texte">' +
      '<p class="surtitre">Scrutin provincial · ' + SITE.dateScrutin + "</p>" +
      '<h1 id="titre-accueil">' + esc(SITE.nom) + "</h1>" +
      "<p>Ce guide documentaire aide les citoyens à consulter les positions publiques des partis politiques québécois " +
      "de manière claire, équilibrée et factuelle. Il compile des informations provenant de sources publiques " +
      "(Élections Québec et documents officiels des partis), sans recommander aucun parti et sans indiquer pour qui voter.</p>" +
      '<p><strong>Dernière mise à jour : ' + SITE.maj + '.</strong> Projet indépendant et documentaire; la date officielle du scrutin et toute information temporelle doivent être confirmées auprès d\u2019Élections Québec.</p>' +
      '<p><a class="btn btn-tonal" href="#/methodologie">Lire la méthodologie</a> <a class="btn btn-contour" href="#/a-propos">À propos du guide</a></p>' +
      "</div>" +
      '<div class="hero-image">' +
      '<img src="images/hero.jpg" alt="Illustration abstraite et neutre évoquant la démocratie : urne stylisée, bulletins et documents, dans une palette bleu-gris. Aucune personne ni symbole de parti n\u2019est représenté.">' +
      creditImageHTML("hero", "Image principale") +
      "</div></section>" +

      '<section class="encadre encadre-info" aria-labelledby="titre-scrutin">' +
      '<h2 id="titre-scrutin" style="font-size:1.1rem">Le scrutin en bref</h2>' +
      "<ul>" +
      "<li>La prochaine élection générale québécoise est prévue le <strong>lundi 5 octobre 2026</strong>, selon Élections Québec " +
      '(<a href="' + SOURCES["eq-scrutin"].url + '" rel="noopener" target="_blank">source</a>). Une élection anticipée peut avoir lieu avant cette date.</li>' +
      "<li>Les élections générales ont lieu le premier lundi d'octobre de la quatrième année suivant la dernière élection; la période électorale dure entre 33 et 39 jours.</li>" +
      "<li>L'Assemblée nationale compte <strong>127 circonscriptions</strong>.</li>" +
      "<li>Le registre d'Élections Québec consulté le 23 août 2026 compte <strong>20 partis politiques provinciaux autorisés</strong> " +
      '(<a href="' + SOURCES["eq-partis"].url + '" rel="noopener" target="_blank">source</a>).</li>' +
      "</ul>" +
      "</section>" +

      '<section aria-labelledby="titre-partis"><h2 id="titre-partis">Les partis disposant d\u2019une fiche documentaire</h2>' +
      "<p>Ordre alphabétique des noms officiels. Les couleurs sont des accents graphiques uniquement et n'indiquent aucune préférence.</p>" +
      '<div class="grille">' + cartes + carteAutres() + "</div></section>" +

      '<section aria-labelledby="titre-fonctionnement" style="margin-top:28px"><h2 id="titre-fonctionnement">Comment fonctionne ce guide</h2>' +
      '<div class="grille">' +
      '<div class="carte"><h3>Neutralité documentaire</h3><p>Aucune note, aucun score, aucun classement. Chaque parti est présenté selon une structure identique; les partis ne sont pas classés par popularité.</p></div>' +
      '<div class="carte"><h3>Chaque fait a une source</h3><p>Les informations affichées renvoient à une fiche de source (titre, organisme, dates, URL, extrait). Ce qui n\u2019a pas été trouvé est affiché : « Information non précisée dans les sources consultées. »</p></div>' +
      '<div class="carte"><h3>Vous pouvez signaler une erreur</h3><p>Le contenu peut être incomplet ou erroné. Utilisez le bouton « Signaler une erreur ou demander une correction » pour demander une vérification.</p></div>' +
      "</div></section>"
    );
  }

  function carteParti(p) {
    const meta =
      (p.sigle ? p.sigle + " · " : "") +
      (p.deputes > 0 ? p.deputes + " député(e)·s au registre · " : "") +
      "autorisé le " + p.autorisation;
    return (
      '<a class="carte carte-parti" href="#/parti/' + p.id + '" style="--accent:' + p.accent + '">' +
      '<p class="parti-nom">' + esc(p.nomCourt) + "</p>" +
      '<p class="parti-meta">' + esc(meta) + "</p>" +
      '<p class="parti-meta">Chef : ' + esc(p.chef) + "</p>" +
      '<span class="parti-voir">Consulter la fiche →</span>' +
      "</a>"
    );
  }

  function carteAutres() {
    return (
      '<a class="carte carte-parti" href="#/autres-partis" style="--accent:#62656B">' +
      '<p class="parti-nom">Voir les autres partis politiques</p>' +
      '<p class="parti-meta">Liste complète vérifiée auprès du registre d\u2019Élections Québec (20 partis provinciaux autorisés).</p>' +
      '<span class="parti-voir">Voir la liste complète →</span>' +
      "</a>"
    );
  }

  /* ----- Page « Partis politiques » ----- */
  function pagePartis() {
    const partis = PARTIS.slice().sort((a, b) => a.nomOfficiel.localeCompare(b.nomOfficiel, "fr"));
    const cartes = partis.map(carteParti).join("");
    return (
      "<h1>Partis politiques</h1>" +
      "<p>Les 20 partis provinciaux autorisés, selon le registre d'Élections Québec consulté le 23 août 2026. " +
      "L'affichage est en ordre alphabétique; aucun classement par popularité, sondage ou nombre de sièges n'est effectué. " +
      "Les partis disposant de documents consultés ont une fiche plus détaillée; tous conservent la même structure de base.</p>" +
      '<div class="filtres"><label class="visuellement-cache" for="recherche-partis">Rechercher un parti</label>' +
      '<input type="search" id="recherche-partis" placeholder="Rechercher un parti (nom ou chef)…" aria-label="Rechercher un parti"></div>' +
      '<div class="grille" id="grille-partis">' + cartes + "</div>"
    );
  }

  /* ----- Page « Autres partis » (registre complet) ----- */
  function pageAutresPartis() {
    const partis = PARTIS.slice().sort((a, b) => a.nomOfficiel.localeCompare(b.nomOfficiel, "fr"));
    const lignes = partis.map((p) =>
      "<tr>" +
      '<td><a href="#/parti/' + p.id + '">' + esc(p.nomOfficiel) + "</a></td>" +
      "<td>" + esc(p.statutRegistre) + "</td>" +
      "<td>" + esc(p.chef) + "</td>" +
      "<td>" + esc(p.autorisation) + "</td>" +
      "<td>" + (p.deputes > 0 ? p.deputes : "0") + "</td>" +
      "<td>" + (p.siteOfficiel ? '<a href="' + esc(p.siteOfficiel) + '" rel="noopener" target="_blank">Site officiel</a>' : '<span class="non-precise">Non précisé</span>') + "</td>" +
      "<td>" + (p.fiche === "complete" ? "Fiche détaillée (documents consultés)" : (p.engagements || []).some((e) => e.statut && e.statut !== "non-precise") ? "Fiche documentée (partielle)" : "Fiche de base (registre)") + "</td>" +
      "</tr>"
    ).join("");
    const themesRef =
      '<section style="margin-top:26px"><h2>Thèmes de comparaison de référence</h2>' +
      "<p>Ces thèmes servent de cadre documentaire pour comparer les partis lorsque leurs documents sont disponibles. Ils ne produisent ni score ni classement.</p>" +
      '<div class="grille"><div class="carte"><h3>Thèmes principaux</h3><ul>' +
      THEMES_COMPARAISON_AUTRES.principaux.map((t) => "<li>" + esc(t) + "</li>").join("") +
      '</ul></div><div class="carte"><h3>Secteurs complémentaires</h3><ul>' +
      THEMES_COMPARAISON_AUTRES.complementaires.map((t) => "<li>" + esc(t) + "</li>").join("") +
      "</ul></div></div></section>";
    return (
      "<h1>Autres partis — liste du registre d'Élections Québec</h1>" +
      "<p>Liste vérifiée le <strong>23 août 2026</strong> sur la page officielle d'Élections Québec : " +
      "<strong>20 partis politiques provinciaux autorisés</strong> " +
      '(<a href="' + SOURCES["eq-partis"].url + '" rel="noopener" target="_blank">source</a>). ' +
      "Le nombre de partis n'est pas présumé : il provient du registre. Les fiches des partis moins documentés sont plus courtes, " +
      "mais conservent la même structure de base et ne sont jamais présentées comme moins légitimes.</p>" +
      '<div class="filtres"><input type="search" id="recherche-registre" placeholder="Filtrer par nom ou chef…" aria-label="Filtrer le registre des partis"></div>' +
      '<div class="tableau-defilant"><table class="tableau" id="table-registre">' +
      "<caption class='visuellement-cache'>Liste des partis politiques provinciaux autorisés selon Élections Québec</caption>" +
      "<thead><tr><th scope='col'>Nom officiel</th><th scope='col'>Statut</th><th scope='col'>Chef</th><th scope='col'>Autorisation</th><th scope='col'>Député(e)s</th><th scope='col'>Site officiel</th><th scope='col'>Niveau de détail</th></tr></thead>" +
      "<tbody>" + lignes + "</tbody></table></div>" +
      themesRef
    );
  }

  /* ----- Fiche d'un parti ----- */
  function pageParti(id) {
    const p = partiParId[id];
    if (!p) return "<h1>Parti introuvable</h1><p>Ce parti ne figure pas dans le registre consulté. <a href='#/partis'>Voir la liste des partis</a>.</p>";

    const visuel = p.fond && p.fond.endsWith(".jpg")
      ? '<img class="fond" src="' + p.fond + '" alt="Arrière-plan abstrait généré par intelligence artificielle aux tons du parti ' + esc(p.nomCourt) + '. Aucune personne réelle ni symbole de parti.">' +
        creditImageHTML("fond-" + p.id, "Arrière-plan de la fiche")
      : '<svg class="fond" aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 300" style="position:absolute;inset:0;width:100%;height:100%">' +
        '<defs><linearGradient id="g' + p.id + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="' + p.accent + '" stop-opacity="0.28"/>' +
        '<stop offset="1" stop-color="' + p.accent + '" stop-opacity="0.08"/></linearGradient></defs>' +
        '<rect width="800" height="300" fill="url(#g' + p.id + ')"/>' +
        '<circle cx="650" cy="70" r="46" fill="' + p.accent + '" opacity="0.16"/>' +
        '<circle cx="730" cy="200" r="26" fill="' + p.accent + '" opacity="0.2"/>' +
        '<rect x="60" y="200" width="120" height="14" rx="7" fill="' + p.accent + '" opacity="0.16"/>' +
        '<rect x="120" y="230" width="80" height="14" rx="7" fill="' + p.accent + '" opacity="0.12"/>' +
        "</svg>";

    const chefBloc =
      "<p><strong>" + esc(p.chefFonction || "Chef du parti") + " :</strong> " + esc(p.chef) + "</p>" +
      (p.chefDepuis ? "<p><strong>Fonction et date :</strong> " + esc(p.chefDepuis) + "</p>" : "<p><strong>Date de confirmation :</strong> <span class='non-precise'>Non précisée dans les sources consultées.</span></p>");

    const plateforme = p.plateforme2026
      ? '<section class="encadre encadre-neutre"><h2 style="font-size:1.05rem">Plateforme électorale 2026</h2><p>' +
        (p.plateforme2026.statut === "publiee" ? "Plateforme publiée : " : p.plateforme2026.statut === "partielle" ? "Éléments publiés : " : "État au 23 août 2026 : ") +
        esc(p.plateforme2026.note) + "</p></section>"
      : "";

    /* Thèmes : structure identique pour tous les partis */
    const themesHTML = THEMES_FICHE.map((t) => {
      const eng = (p.engagements || []).filter((e) => e.theme === t.id && e.statut !== "non-precise");
      const corps = eng.length
        ? eng.map((e) => engagementHTML(p, t.nom, e)).join("")
        : "<p class=\"non-precise\">Vérifié le " + SITE.maj + " (site officiel du parti et sources recensées) : le parti n'a publié aucun engagement sur ce thème à ce jour. " + NON_PRECISE_SOURCES + "</p>";
      return (
        '<details class="accordeon"><summary><span style="display:inline-flex;gap:10px;align-items:center"><span class="point-parti" style="--accent:' + p.accent + '"></span>' +
        esc(t.nom) + "</span></summary><div class='accordeon-corps'>" +
        '<p style="font-size:.8rem;color:var(--texte-3);margin:8px 0">' + esc(t.groupe) + "</p>" + corps + "</div></details>"
      );
    }).join("");

    const docsHTML = (p.documents || []).length
      ? "<h2>Documents originaux</h2><ul>" +
        p.documents.map((d) =>
          "<li><a href='" + esc(d.url) + "' rel='noopener' target='_blank'>" + esc(d.titre) + "</a> — " + esc(d.date) + "</li>"
        ).join("") + "</ul>"
      : "<h2>Documents originaux</h2><p class='non-precise'>Aucun document n'a été consulté pour cette fiche. Voir le registre d'Élections Québec.</p>";

    const sourcesHTML = sourcesDeParti(p)
      .map((sid) => (SOURCES[sid] ? sourceFicheHTML(sid) : ""))
      .join("");

    const descriptionBloc =
      typeof p.description === "string"
        ? '<p class="non-precise">' + esc(p.description) + "</p>"
        : "<p><em>" + esc(p.description.formulation) + "</em></p><blockquote style='margin:0;padding:10px 16px;border-left:4px solid " + p.accent + ";background:var(--surface-1);border-radius:8px'>" + esc(p.description.texte) + "</blockquote>";

    const autreBloc = p.autreDocumente
      ? '<section class="encadre encadre-neutre"><h2 style="font-size:1.05rem">Autres éléments documentés</h2><p>' + esc(p.autreDocumente.texte) + "</p></section>"
      : "";

    return (
      '<nav aria-label="Fil d\'Ariane"><a href="#/partis">← Tous les partis</a></nav>' +
      '<div class="fiche-parti-hero" style="--accent:' + p.accent + '">' + visuel +
      '<div class="bande">' +
      '<span class="avatar-silhouette" role="img" aria-label="Silhouette neutre représentant la direction du parti (aucune photographie utilisée)">' + silhouetteSVG() + "</span>" +
      '<div><h1>' + esc(p.nomCourt) + "</h1><p class='sous-titre'>" + esc(p.chefFonction || "Chef du parti") + " : " + esc(p.chef) + "</p></div>" +
      "</div></div>" +
      "<p style='font-size:.8rem;color:var(--texte-3)'><strong>Image :</strong> aucune photographie de chef n'est reproduite (conditions d'utilisation non vérifiées); silhouette neutre créée pour ce site. " +
      (p.fond && p.fond.endsWith(".jpg") ? "Arrière-plan : généré par intelligence artificielle, date de génération : 23 août 2026." : "Arrière-plan : illustration neutre créée pour ce site.") +
      " Voir les crédits via le bouton ⓘ.</p>" +

      '<div class="actions-fiche" style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0">' +
      '<button type="button" class="btn btn-contour btn-petit" data-action="imprimer">Imprimer la fiche</button>' +
      '<button type="button" class="btn btn-contour btn-petit" data-action="partager">Partager (sans message prérempli)</button>' +
      '<a class="btn btn-contour btn-petit" href="#/signaler">Signaler une erreur</a>' +
      "</div>" +

      '<section class="carte" style="margin-bottom:20px"><h2 style="font-size:1.1rem">Informations du registre</h2>' +
      '<div class="engagement" style="border:none;padding:0;margin:0"><dl>' +
      "<dt>Nom officiel (Élections Québec)</dt><dd>" + esc(p.nomOfficiel) + "</dd>" +
      "<dt>Statut</dt><dd>" + esc(p.statutRegistre) + "</dd>" +
      "<dt>Date d'autorisation</dt><dd>" + esc(p.autorisation) + "</dd>" +
      "<dt>Député(e)s inscrits au registre</dt><dd>" + p.deputes + "</dd>" +
      "<dt>Site officiel</dt><dd>" + (p.siteOfficiel ? '<a href="' + esc(p.siteOfficiel) + '" rel="noopener" target="_blank">' + esc(p.siteOfficiel) + "</a>" : '<span class="non-precise">Non précisé</span>') + "</dd>" +
      "<dt>Fiche mise à jour le</dt><dd>" + SITE.maj + "</dd>" +
      "</dl></div>" + chefBloc + "</section>" +

      '<section class="carte" style="margin-bottom:20px"><h2 style="font-size:1.1rem">Description officielle</h2>' + descriptionBloc + "</section>" +
      plateforme +
      "<h2>Vue globale</h2>" +
      '<p class="encadre encadre-info" style="margin:0 0 14px">Synthèse des 16 thèmes de comparaison pour ce parti. L\u2019icône ' + iconeAttention() +
      " signale une information issue d'une source hors de la liste blanche (vérification requise). Voir aussi la <a href='#/vue-globale'>vue globale de tous les partis</a>.</p>" +
      '<div class="comparateur-grille" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">' +
      vueGlobalePartiHTML(p.id) + "</div>" +
      "<h2>Thèmes</h2>" +
      '<p class="encadre encadre-info" style="margin:0 0 14px">La structure est identique pour tous les partis. Les champs non précisés ne sont pas répétés dans les dépliants : l\u2019information complète (objectif, échéancier, coût, dates, extrait, niveau de gouvernement) est regroupée dans la fiche de source de chaque engagement.</p>' +
      themesHTML +
      autreBloc +
      docsHTML +
      "<h2>Sources de cette fiche</h2>" + sourcesHTML
    );
  }

  function engagementHTML(p, themeNom, e) {
    const src = SOURCES[e.sourceId];
    const icone = src && src.horsListe ? iconeAttention() + " " : "";
    const champs =
      "<dl>" +
      "<dt>Position ou engagement déclaré</dt><dd>" + icone + esc(e.detail || e.titre) + "</dd>" +
      ligne("Objectif annoncé", e.objectif) +
      ligne("Échéancier", e.echeance) +
      ligne("Coût ou financement", e.cout) +
      "</dl>" +
      '<p class="note-champs">Objectif, échéancier, coût, dates complètes, extrait justificatif et niveau de gouvernement : regroupés dans la fiche de source (bouton ci-dessous) et la page Sources.</p>';
    const sourceLigne = e.sourceId
      ? '<p style="margin-top:10px">' + statutEtiquette(e.statut) +
        ' <button type="button" class="btn btn-texte btn-petit" data-action="voir-source" data-source="' + e.sourceId + '">Voir la fiche de source</button></p>'
      : "";
    const provenance = state.mode === "avance"
      ? '<div class="provenance">Fiche de provenance (mode avancé)\n' + esc(provenanceHTML(p, themeNom, e)) + "</div>"
      : "";
    return (
      '<div class="engagement"><p class="engagement-titre">' + esc(e.titre) + "</p>" + champs + sourceLigne + provenance + "</div>"
    );
  }

  /* ----- Vue globale (synthèse des 16 thèmes pour un parti) ----- */
  function vueGlobalePartiHTML(pid) {
    const v = (typeof VUE_GLOBALE !== "undefined" && VUE_GLOBALE[pid]) || {};
    return THEMES_COMPARATEUR.map((theme) => {
      const c = v[theme];
      const corps = c
        ? '<p style="margin:6px 0 0;font-size:.9rem">' +
          (SOURCES[c.src] && SOURCES[c.src].horsListe ? iconeAttention() + " " : "") +
          esc(c.t) +
          '<br>' + statutEtiquette(c.s) +
          (c.src ? ' <button type="button" class="btn btn-texte btn-petit" data-action="voir-source" data-source="' + c.src + '">Source</button>' : "") +
          "</p>"
        : '<p class="non-precise" style="margin:6px 0 0;font-size:.9rem">Aucun engagement publié dans les documents consultés.</p>';
      return '<div class="carte" style="padding:12px 14px"><strong style="font-size:.85rem">' + esc(theme) + "</strong>" + corps + "</div>";
    }).join("");
  }

  function pageVueGlobale() {
    const partis = PARTIS.slice().sort((a, b) => a.nomOfficiel.localeCompare(b.nomOfficiel, "fr"));
    const sections = partis.map((p) => {
      const v = VUE_GLOBALE[p.id] || {};
      const n = Object.keys(v).length;
      return (
        '<details class="accordeon"><summary><span style="display:inline-flex;gap:10px;align-items:center"><span class="point-parti" style="--accent:' + p.accent + '"></span>' +
        esc(p.nomCourt) + " — " + (n ? n + " thème(s) documenté(s)" : "aucun thème documenté pour l'instant") + "</span></summary>" +
        '<div class="accordeon-corps"><p style="font-size:.85rem;color:var(--texte-3)">Vue globale par thème (structure identique pour les 20 partis; aucune hiérarchie). ' +
        iconeAttention() + ' = source hors liste blanche, vérification requise. <a href="#/parti/' + p.id + '">Fiche complète</a>.</p>' +
        '<div class="comparateur-grille" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">' +
        vueGlobalePartiHTML(p.id) + "</div></div></details>"
      );
    }).join("");
    return (
      "<h1>Vue globale des partis</h1>" +
      '<section class="encadre encadre-avertissement" role="note"><p style="margin:0"><strong>Aucun classement, aucun score, aucune recommandation.</strong> Cette page juxtapose, pour chacun des 20 partis autorisés, les informations documentées thème par thème. Ce qui n\u2019a pas été trouvé est affiché « Non précisé ».</p></section>' +
      '<p>Légende : <span class="etiquette etiquette-verifie">Document officiel du parti</span> ' +
      '<span class="etiquette etiquette-media">Source médiatique de contexte</span> ' +
      '<span class="etiquette etiquette-attention">' + iconeAttention() + " Source hors liste blanche — vérification requise</span></p>" +
      "<p>La liste blanche du projet comprend : Élections Québec, les sites officiels des partis, les lois et organismes publics, ainsi que QC125, Radio-Canada et Le Devoir pour le contexte. Toute autre source est signalée par l'icône d'attention.</p>" +
      sections
    );
  }

  /* ----- Comparateur (mode avancé) ----- */
  function pageComparateur() {
    if (state.mode !== "avance") {
      return (
        "<h1>Comparateur avancé</h1>" +
        '<section class="encadre encadre-info"><p>Le comparateur documentaire fait partie du <strong>mode avancé</strong>. ' +
        "Activez le mode avancé depuis l'icône de réglages (en haut à droite) pour y accéder.</p>" +
        '<button type="button" class="btn btn-rempli" data-action="activer-avance">Activer le mode avancé</button></section>'
      );
    }
    const entetes = FORMATIONS_COMPARATEUR.map((fid) => {
      const p = partiParId[fid];
      return (
        '<label class="reglages-option" style="border:1px solid var(--bordure);border-radius:999px;padding:6px 14px">' +
        '<input type="checkbox" checked data-filtre-parti="' + fid + '"> ' +
        '<span class="point-parti" style="--accent:' + p.accent + '"></span> ' + esc(p.sigle || p.nomCourt) + "</label>"
      );
    }).join("");
    const sections = COMPARATEUR.map((bloc, i) => {
      const documentes = FORMATIONS_COMPARATEUR.filter((f) => bloc.cellules[f]);
      const divergence =
        documentes.length >= 2
          ? '<p class="encadre encadre-neutre" style="margin:8px 0">Les documents consultés présentent des approches différentes sur ce sujet.</p>'
          : "";
      const cartes = FORMATIONS_COMPARATEUR.map((fid) => {
        const p = partiParId[fid];
        const c = bloc.cellules[fid];
        const corps = c
          ? '<div class="engagement" style="margin:0;border:none;padding:0">' +
            "<dl>" +
            "<dt>Engagement déclaré</dt><dd>" + esc(c.engagement) + "</dd>" +
            ligne("Objectif annoncé", c.objectif) +
            ligne("Échéancier", c.echeance) +
            ligne("Coût ou financement", c.cout) +
            "</dl>" +
            '<p class="note-champs">Dates complètes, extrait et champs non précisés : regroupés dans la fiche de source.</p>' +
            '<p style="margin:6px 0 0"><button type="button" class="btn btn-texte btn-petit" data-action="voir-source" data-source="' + c.sourceId + '">Fiche de source</button></p>' +
            "</div><p class='cellule-statut'>" + statutEtiquette(c.statut) + "</p>"
          : '<p class="non-precise">' + NON_PRECISE_DOC + ".</p>";
        return (
          '<div class="carte cellule-parti" data-parti="' + fid + '" style="--accent:' + p.accent + '">' +
          "<h4><span class='point-parti' style='--accent:" + p.accent + ";display:inline-block;vertical-align:-1px'></span> " + esc(p.nomCourt) + "</h4>" +
          corps + "</div>"
        );
      }).join("");
      return (
        '<details class="accordeon comparateur-theme" data-themes="' + esc(bloc.theme.toLowerCase()) + '"' + (i === 0 ? " open" : "") + ">" +
        "<summary>" + esc(bloc.theme) + " — " +
        (documentes.length ? documentes.length + " formation(s) avec engagement documenté" : "aucun engagement documenté dans les documents consultés") +
        "</summary><div class='accordeon-corps'>" + divergence +
        '<div class="comparateur-grille">' + cartes + "</div></div></details>"
      );
    }).join("");

    const maquette =
      '<section style="margin-top:26px"><h2>Structure complète d\u2019une entrée documentée</h2>' +
      '<div class="encadre encadre-maquette"><strong>Exemple de maquette — contenu fictif, ne pas utiliser comme information électorale.</strong> ' +
      "Cet exemple montre uniquement la structure visée pour chaque engagement lorsque le document officiel complet est intégré.</div>" +
      '<div class="carte"><dl class="engagement" style="border:none;margin:0;padding:0">' +
      "<dt>Parti</dt><dd>" + esc(MAQUETTE_EXEMPLE.parti) + "</dd>" +
      "<dt>Engagement déclaré</dt><dd>" + esc(MAQUETTE_EXEMPLE.engagement) + "</dd>" +
      "<dt>Objectif annoncé</dt><dd>" + esc(MAQUETTE_EXEMPLE.objectif) + "</dd>" +
      "<dt>Échéancier</dt><dd>" + esc(MAQUETTE_EXEMPLE.echeance) + "</dd>" +
      "<dt>Coût ou financement</dt><dd>" + esc(MAQUETTE_EXEMPLE.cout) + "</dd>" +
      "<dt>Indicateurs mesurables</dt><dd>" + esc(MAQUETTE_EXEMPLE.indicateurs) + "</dd>" +
      "<dt>Source</dt><dd>" + esc(MAQUETTE_EXEMPLE.source) + "</dd>" +
      "</dl></div></section>";

    return (
      "<h1>Comparateur documentaire de programmes</h1>" +
      '<section class="encadre encadre-avertissement" role="note"><p style="margin:0"><strong>Ce comparateur ne produit aucun score, classement, recommandation, pourcentage de ressemblance ou « gagnant » par thème.</strong> ' +
      "Il juxtapose des engagements tirés des documents consultés. Les couleurs des partis sont des accents graphiques uniquement.</p></section>" +
      "<p>Formations regroupées lorsque leurs documents sont disponibles : CAQ, PLQ, Québec solidaire, PQ, PCQ. " +
      "Le comparateur n'est pas limité techniquement à ces formations : toute formation possédant des documents comparables (par exemple le Programme 2022 du Parti vert du Québec ou le Programme 2022 de Climat Québec) peut y être ajoutée après vérification.</p>" +
      '<div class="filtres" role="group" aria-label="Filtres du comparateur">' + entetes +
      '<input type="search" id="recherche-comparateur" placeholder="Filtrer les thèmes…" aria-label="Filtrer les thèmes du comparateur">' +
      "</div>" +
      "<div id='comparateur-sections'>" + sections + "</div>" + maquette
    );
  }

  /* ----- Méthodologie ----- */
  function pageMethodologie() {
    return (
      "<h1>Méthodologie et transparence</h1>" +
      "<p>Cette page explique comment le guide sélectionne ses sources, classe les engagements, gère les dates et les mises à jour, utilise l'intelligence artificielle et préserve son indépendance éditoriale.</p>" +

      "<h2>1. Sélection des sources</h2>" +
      "<p>Hiérarchie documentaire appliquée :</p>" +
      "<ol>" +
      "<li><strong>Sources institutionnelles</strong> : Élections Québec (registre des partis, calendrier électoral), lois et textes officiels, organismes publics reconnus.</li>" +
      "<li><strong>Sources officielles des partis</strong> : sites officiels, programmes, communiqués et plateformes publiées par les partis.</li>" +
      "<li><strong>Sources médiatiques de contexte</strong> (Radio-Canada, Le Devoir, QC125) : uniquement pour le contexte, la chronologie ou la vérification complémentaire; elles ne remplacent jamais les documents officiels.</li>" +
      "<li><strong>Réseaux sociaux et blogues</strong> : non utilisés comme sources principales. Une publication officielle ne peut servir que de source d'image ou de déclaration directe, avec lien, date, identification de la source et vérification du compte.</li>" +
      "</ol>" +
      '<p>Lorsqu\u2019une information provient d\u2019une source <strong>hors de la liste blanche</strong> (par exemple un média non référencé dans le cahier des charges ou une encyclopédie), elle est tout de même affichée — pour que rien ne manque — mais signalée par l\u2019icône d\u2019attention ' +
      iconeAttention() + " « Source hors liste blanche — vérification requise ». La <a href='#/vue-globale'>vue globale</a> présente cette signalétique pour chacun des 20 partis.</p>" +

      "<h2>2. Classement des engagements</h2>" +
      "<p>Chaque engagement documenté est classé dans les thèmes de la fiche (6 thèmes principaux et 10 secteurs complémentaires). Le comparateur du mode avancé utilise 16 thèmes transversaux. L'intelligence artificielle peut aider à classer, résumer et reformuler, mais elle n'est jamais présentée comme l'autorité de référence.</p>" +

      "<h2>3. Gestion des dates et mises à jour</h2>" +
      "<p>Chaque fiche indique sa date de mise à jour (dernière mise à jour du site : " + SITE.maj + "). Chaque source indique sa date de publication et sa date de consultation. La date du scrutin (" + SITE.dateScrutin + ") est celle communiquée par Élections Québec au moment de la consultation; une élection anticipée demeure possible. Aucune information n'est présentée comme actuelle sans date de mise à jour.</p>" +

      "<h2>4. Signalement des erreurs</h2>" +
      '<p>Le contenu peut être incomplet ou erroné. Le bouton <a href="#/signaler">« Signaler une erreur ou demander une correction »</a> permet de transmettre la page concernée, l\u2019information contestée, une source proposée et un commentaire. Le site ne promet jamais un contenu « sans erreur ».</p>' +

      "<h2>5. Utilisation de l'intelligence artificielle et limites</h2>" +
      "<p>L'IA est utilisée pour structurer, résumer et reformuler des documents déjà publiés. Elle ne peut ni inventer une position, ni compléter une information absente. Tout contenu généré mais non vérifié est marqué :</p>" +
      '<p><span class="etiquette etiquette-brouillon">Brouillon généré par intelligence artificielle — vérification requise</span></p>' +
      '<div class="encadre encadre-maquette"><strong>Exemple (démonstration uniquement) :</strong> « Brouillon généré par intelligence artificielle — vérification requise : résumé non validé d\u2019un document. » Les contenus provisoires ou insuffisamment vérifiés sont cachés de la version publique ou affichés avec une mention visuelle très claire.</div>' +
      "<p>Les images d'arrière-plan et l'image principale sont générées par IA et identifiées comme telles; elles ne représentent aucune scène réelle ni aucune personne réelle.</p>" +

      "<h2>6. Indépendance éditoriale</h2>" +
      "<p>Le guide ne recommande aucun parti, n'indique pas pour qui voter, n'attribue ni note, ni score, ni classement. Le langage évaluatif ou militant est interdit. Les partis sont présentés selon une structure identique et en ordre alphabétique; aucune mécanique de popularité n'est utilisée.</p>" +

      "<h2>7. Fiche de provenance</h2>" +
      "<p>Chaque élément important est accompagné d'une fiche de provenance :</p>" +
      "<pre class='provenance'>Information : [intitulé de l'engagement]\nParti ou organisme : [nom]\nThème : [thème]\nSource : [titre du document]\nDate du document : [date de publication]\nDate de consultation : [date]\nExtrait justificatif : [passage cité]\nStatut : [vérifié / vérification complémentaire requise / brouillon IA]</pre>" +
      '<p>En mode avancé, ces fiches sont affichées directement dans les engagements. Voir aussi la <a href="#/sources">page des sources</a>.</p>'
    );
  }

  /* ----- Sources ----- */
  function pageSources() {
    const fiches = Object.keys(SOURCES)
      .map((k) => '<div data-type="' + esc(SOURCES[k].type) + '" data-texte="' + esc((SOURCES[k].titre + " " + SOURCES[k].organisme + " " + SOURCES[k].extrait).toLowerCase()) + '">' + sourceFicheHTML(k) + "</div>")
      .join("");
    return (
      "<h1>Sources</h1>" +
      "<p>Toutes les informations politiques affichées sur ce site renvoient à l'une des fiches ci-dessous. Hiérarchie : sources institutionnelles, puis documents officiels des partis, puis médias de contexte. Les sondages et projections ne sont jamais utilisés pour recommander ou classer des partis.</p>" +
      '<div class="filtres">' +
      '<select id="filtre-type-source" aria-label="Filtrer par type de source">' +
      '<option value="">Tous les types</option>' +
      '<option value="institutionnelle">Sources institutionnelles</option>' +
      '<option value="officielle">Sources officielles des partis</option>' +
      '<option value="media">Sources médiatiques de contexte</option>' +
      '<option value="verification">Vérification complémentaire</option>' +
      "</select>" +
      '<input type="search" id="recherche-sources" placeholder="Rechercher dans les sources…" aria-label="Rechercher une source">' +
      "</div><div id='liste-sources'>" + fiches + "</div>"
    );
  }

  /* ----- Licences ----- */
  function pageLicences() {
    const cartes = LICENCES.map((l) =>
      '<div class="carte"><h3>' + esc(l.nom) + "</h3>" +
      "<dl class='engagement' style='border:none;margin:0;padding:0'>" +
      "<dt>Fournisseur</dt><dd>" + esc(l.fournisseur) + "</dd>" +
      "<dt>URL</dt><dd>" + (l.url.startsWith("http") ? '<a href="' + esc(l.url) + '" rel="noopener" target="_blank">' + esc(l.url) + "</a>" : esc(l.url)) + "</dd>" +
      "<dt>Version</dt><dd>" + esc(l.version) + "</dd>" +
      "<dt>Type de licence</dt><dd>" + esc(l.licence) + "</dd>" +
      "<dt>Obligations d'attribution</dt><dd>" + esc(l.attribution) + "</dd>" +
      "<dt>Restrictions éventuelles</dt><dd>" + esc(l.restrictions) + "</dd>" +
      "</dl></div>"
    ).join("");
    return (
      "<h1>Licences</h1>" +
      "<p>Cette page documente les ressources utilisées par le site et leurs conditions. Conformément au principe de précaution du projet : aucune ressource n'est déclarée libre ou réutilisable sans vérification; si les conditions ne sont pas confirmées, la ressource n'est pas utilisée dans la version publique.</p>" +
      '<div class="grille grille-large">' + cartes + "</div>" +
      "<h2>Conditions de réutilisation du contenu</h2>" +
      "<p>Le code du site est sous licence Apache 2.0 (fichier LICENSE du dépôt). Les informations documentaires demeurent attribuées à leurs sources originales; merci de citer la source primaire plutôt que ce guide. Les marques, noms et logos des partis appartiennent à leurs détenteurs respectifs et ne sont pas reproduits ici.</p>"
    );
  }

  /* ----- À propos ----- */
  function pageAPropos() {
    return (
      "<h1>À propos</h1>" +
      "<p><strong>" + esc(SITE.nom) + "</strong> (version " + esc(SITE.version) + ", dernière mise à jour : " + SITE.maj + ") est un outil d'information et de comparaison documentaire. Il aide les citoyens à consulter les positions publiques des partis politiques québécois de manière claire, équilibrée, factuelle et accessible.</p>" +
      "<h2>Avertissement général</h2>" +
      '<section class="encadre encadre-avertissement"><p style="margin:0">' + esc(SITE.avertissementComplet) + "</p></section>" +
      "<h2>Ce que ce site n'est pas</h2>" +
      "<ul>" +
      "<li>Il ne représente aucun parti politique.</li>" +
      "<li>Il ne constitue pas une publication officielle d'Élections Québec, ni un avis juridique, ni un conseil électoral.</li>" +
      "<li>Il ne recommande aucun parti, n'attribue aucune note et ne produit aucun classement.</li>" +
      "<li>Il n'utilise aucun langage militant, émotionnel ou partisan.</li>" +
      "</ul>" +
      "<h2>Engagements du projet</h2>" +
      "<ul>" +
      "<li>Navigation accessible au clavier et compatible avec les lecteurs d'écran (objectif WCAG 2.2 AA).</li>" +
      "<li>Mode sombre facultatif; interface rapide sur mobile.</li>" +
      "<li>Aucune collecte inutile de données personnelles, aucun ciblage politique, aucun suivi publicitaire, aucune notification destinée à influencer un vote.</li>" +
      "<li>Chaque image possède un crédit visible; les images générées par IA sont identifiées.</li>" +
      "</ul>" +
      "<p>Pour toute question ou correction : <a href='#/signaler'>Signaler une erreur ou demander une correction</a>.</p>"
    );
  }

  /* ----- Signaler une erreur ----- */
  function pageSignaler() {
    const pages = [
      ["#/", "Accueil"],
      ["#/partis", "Partis politiques"],
      ["#/autres-partis", "Autres partis"],
      ["#/comparateur", "Comparateur avancé"],
      ["#/methodologie", "Méthodologie"],
      ["#/sources", "Sources"],
      ["#/licences", "Licences"],
      ["#/a-propos", "À propos"]
    ];
    PARTIS.forEach((p) => pages.push(["#/parti/" + p.id, "Fiche du parti : " + p.nomCourt]));
    const courante = location.hash || "#/";
    const options = pages
      .map((pg) => '<option value="' + esc(pg[0]) + '"' + (pg[0] === courante ? " selected" : "") + ">" + esc(pg[1]) + "</option>")
      .join("");
    return (
      "<h1>Signaler une erreur ou demander une correction</h1>" +
      "<p>Ce site compile des sources publiques et peut comporter des erreurs ou des oublis. Ce formulaire n'envoie aucune donnée à un serveur : il prépare un message que vous transmettez vous-même (aucune collecte de données personnelles).</p>" +
      '<form id="form-signaler" class="carte" novalidate>' +
      '<div class="champ"><label for="sig-page">Page concernée</label><select id="sig-page">' + options + "</select></div>" +
      '<div class="champ"><label for="sig-info">Information contestée</label><textarea id="sig-info" required placeholder="Décrivez précisément l\u2019information qui vous semble inexacte ou absente."></textarea></div>' +
      '<div class="champ"><label for="sig-source">Source proposée</label><input type="text" id="sig-source" placeholder="URL ou référence du document officiel"></div>' +
      '<div class="champ"><label for="sig-commentaire">Commentaire</label><textarea id="sig-commentaire" placeholder="Facultatif"></textarea></div>' +
      '<button type="submit" class="btn btn-rempli">Préparer le signalement</button>' +
      "</form>" +
      "<div id='signaler-resultat'></div>"
    );
  }

  /* ======================================================================
     ROUTAGE
     ====================================================================== */
  const vues = {
    accueil: { titre: "Accueil", rendu: pageAccueil },
    partis: { titre: "Partis politiques", rendu: pagePartis },
    "autres-partis": { titre: "Autres partis", rendu: pageAutresPartis },
    "vue-globale": { titre: "Vue globale", rendu: pageVueGlobale },
    comparateur: { titre: "Comparateur avancé", rendu: pageComparateur },
    methodologie: { titre: "Méthodologie", rendu: pageMethodologie },
    sources: { titre: "Sources", rendu: pageSources },
    licences: { titre: "Licences", rendu: pageLicences },
    "a-propos": { titre: "À propos", rendu: pageAPropos },
    signaler: { titre: "Signaler une erreur", rendu: pageSignaler }
  };

  function router() {
    fermerMenu();
    fermerReglages();
    const hash = location.hash || "#/";
    const contenu = $("#contenu");
    let html = "";
    let navId = "";
    let titre = "";

    const mParti = hash.match(/^#\/parti\/([a-z0-9-]+)/);
    if (mParti) {
      const p = partiParId[mParti[1]];
      html = pageParti(mParti[1]);
      navId = "partis";
      titre = p ? p.nomCourt : "Parti";
    } else {
      const cle = hash.replace(/^#\//, "") || "accueil";
      const vue = vues[cle];
      html = vue ? vue.rendu() : "<h1>Page introuvable</h1><p><a href='#/'>Retour à l\u2019accueil</a></p>";
      navId = vue ? cle : "";
      titre = vue ? vue.titre : "Page introuvable";
    }

    contenu.innerHTML = html;
    document.title = titre + " — " + SITE.nom;

    $$(".menu-liste a").forEach((a) => {
      if (a.dataset.nav === navId) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    lierInteractions();
    contenu.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- Interactions par page ---------- */
  function lierInteractions() {
    const rp = $("#recherche-partis");
    if (rp) rp.addEventListener("input", () => {
      const q = rp.value.trim().toLowerCase();
      $$("#grille-partis .carte-parti").forEach((c) => {
        c.hidden = q !== "" && !c.textContent.toLowerCase().includes(q);
      });
    });

    const rr = $("#recherche-registre");
    if (rr) rr.addEventListener("input", () => {
      const q = rr.value.trim().toLowerCase();
      $$("#table-registre tbody tr").forEach((tr) => {
        tr.hidden = q !== "" && !tr.textContent.toLowerCase().includes(q);
      });
    });

    const rc = $("#recherche-comparateur");
    if (rc) rc.addEventListener("input", filtrerComparateur);
    $$("[data-filtre-parti]").forEach((cb) => cb.addEventListener("change", filtrerComparateur));

    const fs = $("#filtre-type-source");
    const rs = $("#recherche-sources");
    if (fs) fs.addEventListener("change", filtrerSources);
    if (rs) rs.addEventListener("input", filtrerSources);

    const form = $("#form-signaler");
    if (form) form.addEventListener("submit", soumettreSignalement);
  }

  function filtrerComparateur() {
    const rc = $("#recherche-comparateur");
    const q = rc ? rc.value.trim().toLowerCase() : "";
    const actifs = new Set($$("[data-filtre-parti]").filter((c) => c.checked).map((c) => c.dataset.filtreParti));
    $$("#comparateur-sections .comparateur-theme").forEach((d) => {
      const themeVisible = q === "" || d.dataset.themes.includes(q);
      d.hidden = !themeVisible;
      $$(".cellule-parti", d).forEach((cell) => {
        cell.hidden = !actifs.has(cell.dataset.parti);
      });
    });
  }

  function filtrerSources() {
    const type = ($("#filtre-type-source") || {}).value || "";
    const q = (($("#recherche-sources") || {}).value || "").trim().toLowerCase();
    const map = {
      institutionnelle: "institutionnelle",
      officielle: "officielle du parti",
      media: "médiatique",
      verification: "vérification"
    };
    $$("#liste-sources > div").forEach((bloc) => {
      const t = (bloc.dataset.type || "").toLowerCase();
      const txt = bloc.dataset.texte || "";
      const okType = type === "" || t.includes(map[type]);
      const okTexte = q === "" || txt.includes(q);
      bloc.hidden = !(okType && okTexte);
    });
  }

  function soumettreSignalement(e) {
    e.preventDefault();
    const page = $("#sig-page").value;
    const info = $("#sig-info").value.trim();
    const source = $("#sig-source").value.trim();
    const commentaire = $("#sig-commentaire").value.trim();
    if (!info) {
      toast("Veuillez décrire l'information contestée.");
      $("#sig-info").focus();
      return;
    }
    const corps =
      "Signalement — Guide des élections québécoises 2026\n\n" +
      "Page concernée : " + page + "\n" +
      "Information contestée : " + info + "\n" +
      "Source proposée : " + (source || "non fournie") + "\n" +
      "Commentaire : " + (commentaire || "aucun") + "\n";
    const mailto = "mailto:corrections@example.org?subject=" +
      encodeURIComponent("Signalement d'erreur — " + page) + "&body=" + encodeURIComponent(corps);
    $("#signaler-resultat").innerHTML =
      '<section class="encadre encadre-info" style="margin-top:18px"><h2 style="font-size:1.05rem">Signalement préparé (démonstration)</h2>' +
      "<p>Aucune donnée n'a été transmise par le site. Vous pouvez :</p>" +
      '<p><a class="btn btn-rempli" href="' + esc(mailto) + '">Ouvrir dans votre logiciel de courriel</a> ' +
      '<button type="button" class="btn btn-contour" data-action="copier-signalement">Copier le texte</button></p>' +
      "<pre class='provenance'>" + esc(corps) + "</pre></section>";
    const btnCopier = $("[data-action='copier-signalement']");
    if (btnCopier) btnCopier.addEventListener("click", () => {
      navigator.clipboard.writeText(corps).then(() => toast("Texte copié dans le presse-papiers."));
    });
  }

  /* ---------- Actions globales (délégation) ---------- */
  document.addEventListener("click", (e) => {
    const cible = e.target.closest("[data-action], [data-credit], [data-source]");
    if (!cible) return;

    const action = cible.dataset.action;
    if (action === "credit") {
      e.preventDefault();
      ouvrirModale("Crédit de l'image", creditContenu(cible.dataset.credit));
    }
    if (action === "voir-source") {
      e.preventDefault();
      ouvrirModale("Fiche de source", sourceFicheHTML(cible.dataset.source));
    }
    if (action === "fermer-modale" || action === "fermer-modale-voile") {
      if (action === "fermer-modale-voile" && e.target !== cible) return;
      e.preventDefault();
      fermerModale();
    }
    if (action === "imprimer") { e.preventDefault(); window.print(); }
    if (action === "partager") {
      e.preventDefault();
      const url = location.href;
      if (navigator.share) {
        navigator.share({ url: url }).catch(() => {});
      } else {
        navigator.clipboard.writeText(url).then(() => toast("Lien de la page copié (sans message prérempli)."));
      }
    }
    if (action === "activer-avance") {
      e.preventDefault();
      state.mode = "avance";
      stockage.ecriture("eqc-mode", "avance");
      appliquerMode();
      router();
    }
  });

  /* ---------- Initialisation ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    appliquerTheme();
    appliquerMode();

    $("#bouton-menu").addEventListener("click", ouvrirMenu);
    $("#fermer-menu").addEventListener("click", () => { fermerMenu(); $("#bouton-menu").focus(); });
    $("#voile").addEventListener("click", fermerMenu);

    $("#bouton-reglages").addEventListener("click", () => {
      const p = $("#panneau-reglages");
      if (p.hidden) ouvrirReglages(); else fermerReglages();
    });
    $("#fermer-reglages").addEventListener("click", fermerReglages);

    $$('input[name="mode"]').forEach((r) =>
      r.addEventListener("change", () => {
        state.mode = r.value;
        stockage.ecriture("eqc-mode", state.mode);
        appliquerMode();
        if (location.hash.startsWith("#/comparateur")) router();
        toast(state.mode === "avance" ? "Mode avancé activé : comparateur disponible." : "Mode normal activé.");
      })
    );
    $$('input[name="theme"]').forEach((r) =>
      r.addEventListener("change", () => {
        state.theme = r.value;
        stockage.ecriture("eqc-theme", state.theme);
        appliquerTheme();
      })
    );

    const fermerBandeau = $("#fermer-bandeau");
    if (stockage.lectureSession("eqc-bandeau") === "ferme") $("#bandeau-avertissement").hidden = true;
    fermerBandeau.addEventListener("click", () => {
      $("#bandeau-avertissement").hidden = true;
      stockage.ecritureSession("eqc-bandeau", "ferme");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { fermerMenu(); fermerReglages(); }
    });

    window.addEventListener("hashchange", router);
    router();
  });
})();

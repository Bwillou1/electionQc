/* ==========================================================================
   Guide des élections québécoises 2026 — Données
   Toutes les informations factuelles proviennent de sources consultées
   le 23 août 2026 (voir la liste SOURCES). Les éléments non trouvés
   sont explicitement marqués « non précisé ». Aucun contenu n'est inventé.
   ========================================================================== */

const SITE = {
  nom: "Guide des élections québécoises 2026",
  version: "0.9.0 (démonstration)",
  maj: "23 août 2026",
  majISO: "2026-08-23",
  dateScrutin: "5 octobre 2026",
  avertissementComplet: "Ce site est un guide documentaire indépendant. Il ne représente aucun parti politique et ne constitue pas une publication officielle d'Élections Québec. Les informations sont compilées à partir de sources publiques et peuvent être incomplètes, modifiées ou comporter des erreurs. Les programmes, positions et documents officiels des partis ainsi que les informations d'Élections Québec demeurent les sources de référence. Le contenu assisté par intelligence artificielle doit être vérifié avant d'être considéré comme définitif.",
  noteMenu: "Informations compilées à partir de sources publiques. Contenu susceptible d'être incomplet ou erroné. Aucune recommandation de vote."
};

/* ----- Thématiques des fiches de parti (structure identique pour tous) ----- */
const THEMES_FICHE = [
  { id: "education", nom: "Éducation et enseignement supérieur", groupe: "Thèmes principaux" },
  { id: "environnement", nom: "Environnement, climat et transition écologique", groupe: "Thèmes principaux" },
  { id: "sante", nom: "Santé et services sociaux", groupe: "Thèmes principaux" },
  { id: "economie-cout", nom: "Économie, coût de la vie et soutien aux ménages", groupe: "Thèmes principaux" },
  { id: "loisir", nom: "Loisir, sport et vie active", groupe: "Thèmes principaux" },
  { id: "fiscalite", nom: "Fiscalité et finances publiques", groupe: "Thèmes principaux" },
  { id: "economie-energie", nom: "Économie, innovation et énergie", groupe: "Secteurs complémentaires" },
  { id: "transports", nom: "Transports et mobilité durable", groupe: "Secteurs complémentaires" },
  { id: "immigration", nom: "Immigration, francisation et intégration", groupe: "Secteurs complémentaires" },
  { id: "langue-culture", nom: "Langue française, culture et patrimoine", groupe: "Secteurs complémentaires" },
  { id: "securite", nom: "Sécurité publique et justice", groupe: "Secteurs complémentaires" },
  { id: "habitation", nom: "Affaires municipales et habitation", groupe: "Secteurs complémentaires" },
  { id: "international", nom: "Relations internationales et commerce extérieur", groupe: "Secteurs complémentaires" },
  { id: "ressources", nom: "Ressources naturelles et forêts", groupe: "Secteurs complémentaires" },
  { id: "agriculture", nom: "Agriculture, pêcheries et alimentation", groupe: "Secteurs complémentaires" },
  { id: "travail", nom: "Emploi et travail", groupe: "Secteurs complémentaires" }
];

/* ----- Thèmes du comparateur (mode avancé) ----- */
const THEMES_COMPARATEUR = [
  "Santé et services sociaux", "Emplois et entreprises", "Économie", "Familles",
  "Aînés", "Éducation", "Transports et infrastructures", "Environnement et ressources naturelles",
  "Immigration", "Identité et langue", "Arts, culture, tourisme et numérique", "Justice",
  "Logement", "Mode de scrutin", "Régions", "Relations avec les peuples autochtones"
];

/* ----- Thèmes de comparaison de référence (page « Autres partis ») ----- */
const THEMES_COMPARAISON_AUTRES = {
  principaux: [
    "Environnement, climat et transition écologique (dont la réduction des émissions de gaz à effet de serre)",
    "Parité politique et condition féminine (dont la représentation des femmes en politique)",
    "Immigration, intégration et démographie (dont les seuils d'admission annuels)",
    "Finances publiques et gestion de la dette (dont le ratio de la dette sur le PIB)"
  ],
  complementaires: [
    "Santé et services sociaux", "Éducation et enseignement supérieur", "Économie, innovation et énergie",
    "Transports et mobilité durable", "Langue française, culture et identité", "Habitation et affaires municipales",
    "Justice et sécurité publique", "Emploi, travail et main-d'œuvre", "Agriculture, pêcheries et alimentation",
    "Relations internationales et commerce extérieur"
  ]
};

/* ==========================================================================
   SOURCES — chaque information politique renvoie à l'une de ces fiches.
   ========================================================================== */
const SOURCES = {
  "eq-partis": {
    titre: "Partis politiques — liste des partis politiques autorisés",
    organisme: "Élections Québec",
    type: "Source institutionnelle",
    datePublication: "Page tenue à jour en continu",
    dateConsultation: "23 août 2026",
    url: "https://www.electionsquebec.qc.ca/partis-et-autres-entites-politiques/partis-politiques/",
    extrait: "« Il y a 20 partis politiques provinciaux autorisés. » Le tableau officiel indique, pour chaque parti : le nom du parti, le nombre de députés, le chef du parti et la date d'autorisation.",
    theme: "Institutionnel — registre des partis",
    statut: "verifie"
  },
  "eq-scrutin": {
    titre: "Current and upcoming elections / Élections en cours et à venir",
    organisme: "Élections Québec",
    type: "Source institutionnelle",
    datePublication: "Page tenue à jour en continu",
    dateConsultation: "23 août 2026",
    url: "https://www.electionsquebec.qc.ca/en/vote/current-and-upcoming-elections/",
    extrait: "« The next Québec provincial general election is scheduled for October 5, 2026. » Élections Québec précise que les élections générales ont lieu le premier lundi d'octobre de la quatrième année suivant la dernière élection et qu'une élection générale anticipée peut avoir lieu avant cette date. 127 circonscriptions; la période électorale dure entre 33 et 39 jours.",
    theme: "Institutionnel — calendrier électoral",
    statut: "verifie"
  },
  "rc-dossier": {
    titre: "Élections Québec 2026 (dossier spécial)",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "Dossier mis à jour en continu (articles d'août 2026)",
    dateConsultation: "23 août 2026",
    url: "https://ici.radio-canada.ca/info/dossier/1013730/elections-quebec-2026",
    extrait: "« Après deux mandats majoritaires de la Coalition avenir Québec, les Québécois sont conviés aux urnes le 5 octobre 2026 pour choisir leur nouveau gouvernement. » La foire aux questions rappelle la durée de la campagne (33 à 39 jours) et les heures d'ouverture des bureaux de scrutin.",
    theme: "Contexte — calendrier électoral",
    statut: "verifie"
  },
  "devoir-pol": {
    titre: "Élections Québec 2026 — couverture politique",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "Dossier mis à jour en continu",
    dateConsultation: "23 août 2026",
    url: "https://www.ledevoir.com/elections-quebec-2026",
    extrait: "« Les prochaines élections générales québécoises auront lieu le lundi 5 octobre 2026. Ce sera l'occasion d'élire les 127 députés de l'Assemblée nationale. »",
    theme: "Contexte — calendrier électoral",
    statut: "verifie"
  },
  "qc125": {
    titre: "QC125 — projections et sondages",
    organisme: "QC125",
    type: "Source médiatique de contexte (non utilisée pour classer ou recommander)",
    datePublication: "Mise à jour en continu",
    dateConsultation: "23 août 2026",
    url: "https://qc125.com/",
    extrait: "Référencé comme source de contexte possible par le cahier des charges du site. Les sondages et projections ne sont pas utilisés pour recommander ou classer les partis.",
    theme: "Contexte",
    statut: "verifie"
  },
  "wiki-2026": {
    titre: "Élections générales québécoises de 2026",
    organisme: "Wikipédia (vérification croisée uniquement)",
    type: "Vérification complémentaire (ne remplace pas les documents officiels)",
    datePublication: "Article modifié en continu",
    dateConsultation: "23 août 2026",
    url: "https://fr.wikipedia.org/wiki/%C3%89lections_g%C3%A9n%C3%A9rales_qu%C3%A9b%C3%A9coises_de_2026",
    extrait: "Tableau récapitulatif des formations et des personnes candidates au poste de premier ministre; liste des slogans de campagne 2026 (« Rassembler. Réparer. Bâtir. » PLQ; « Le choix de la confiance » PQ; « C'est possible » QS; « Oser pour vrai » PCQ).",
    theme: "Contexte — recoupement",
    statut: "verifie"
  },
  "src-caq": {
    titre: "Site officiel de la Coalition Avenir Québec (accueil et blogue)",
    organisme: "Coalition Avenir Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté de juin-juillet 2026",
    dateConsultation: "23 août 2026",
    url: "https://coalitionavenirquebec.org/fr/",
    extrait: "La page d'accueil présente le « Bilan de fin de session parlementaire » et des annonces de candidatures, dont : « Christine Fréchette sera la candidate de la Coalition Avenir Québec dans Trois-Rivières » (2 juillet 2026). Aucune plateforme électorale 2026 n'était publiée sur la page consultée.",
    theme: "Parti — CAQ",
    statut: "verifie"
  },
  "src-plq": {
    titre: "Site officiel du Parti libéral du Québec (accueil)",
    organisme: "Parti libéral du Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté d'août 2026",
    dateConsultation: "23 août 2026",
    url: "https://plq.org/",
    extrait: "Le plan présenté sur la page d'accueil « repose sur cinq priorités claires » : Économie, Services publics, Logements, Régions, Culture. Le site indique : « fiers de notre culture [...] protéger le français et assurer une francisation efficace », et l'objectif de « permettre, à terme, la construction de 100 000 logements par année ». Citation de Charles Milliard : « Pour que le Québec fonctionne, il faut se retrousser les manches et créer de la richesse. » Le site se décrit comme « fièrement régionaliste, nationaliste et fédéraliste ».",
    theme: "Parti — PLQ",
    statut: "verifie"
  },
  "plq-jeunesse": {
    titre: "Entrepreneuriat, rémunération des stages et aide financière aux études : Charles Milliard prend des engagements envers la jeunesse québécoise",
    organisme: "Parti libéral du Québec (nouvelles du site officiel)",
    type: "Source officielle du parti",
    datePublication: "15 août 2026",
    dateConsultation: "23 août 2026",
    url: "https://plq.org/entrepreneuriat-remuneration-des-stages-et-aide-financiere-aux-etudes-charles-milliard-prend-des-engagements-envers-la-jeunesse-quebecoise/",
    extrait: "Annonce référencée depuis la page d'accueil du site officiel concernant des engagements envers la jeunesse (entrepreneuriat, rémunération des stages, aide financière aux études).",
    theme: "Parti — PLQ / Emploi et éducation",
    statut: "verifie"
  },
  "plq-pme": {
    titre: "Le Parti libéral du Québec propose de changer les règles du jeu pour ouvrir les marchés publics aux PME québécoises",
    organisme: "Parti libéral du Québec (nouvelles du site officiel)",
    type: "Source officielle du parti",
    datePublication: "22 août 2026",
    dateConsultation: "23 août 2026",
    url: "https://plq.org/le-parti-liberal-du-quebec-propose-de-changer-les-regles-du/",
    extrait: "Annonce référencée depuis la page d'accueil du site officiel : proposition d'ouvrir les marchés publics aux PME québécoises.",
    theme: "Parti — PLQ / Économie",
    statut: "verifie"
  },
  "src-pq": {
    titre: "Site officiel du Parti Québécois (accueil et nouvelles)",
    organisme: "Parti Québécois",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté d'août 2026",
    dateConsultation: "23 août 2026",
    url: "https://pq.org/",
    extrait: "La page d'accueil met de l'avant l'indépendance du Québec (« Le Québec a tout ce qu'il faut pour réussir son indépendance »). Nouvelles consultées : « Le Parti Québécois abolira Santé Québec afin de réinvestir l'argent dans des soins directs à la population » (21 août 2026); « Le choix de la confiance : le chef du Parti Québécois dévoile le slogan national de la campagne 2026 » (19 août 2026); « Le Parti Québécois s'engage à ne pas tenir de référendum tant que Donald Trump sera président » (18 août 2026).",
    theme: "Parti — PQ",
    statut: "verifie"
  },
  "src-qs": {
    titre: "Site de campagne 2026 de Québec solidaire (QS — Campagne 2026)",
    organisme: "Québec solidaire",
    type: "Source officielle du parti",
    datePublication: "Site de campagne consulté en août 2026",
    dateConsultation: "23 août 2026",
    url: "https://quebecsolidaire.net/",
    extrait: "Engagements présentés : « Contrôler le prix des loyers » (plafonner les hausses de loyer à l'inflation); « Baisser le coût de l'épicerie » (épiceries publiques, plafonnement des marges de profit, interdiction des pratiques déloyales); « Investir dans nos transports collectifs » (tramways à Québec et à Gatineau, lien structurant à l'Est de Montréal); « Taxer les grandes fortunes » (4 000 ménages dont la richesse nette dépasse 25 millions de dollars; 5 milliards de dollars par année annoncés); « Bâtir un pays pour tout le monde ». Le site indique : « Parce que rebâtir un filet social fort, faire notre pays pour réaliser la transition écologique, et redistribuer réellement la richesse, c'est possible. » La plateforme complète est annoncée « À venir ».",
    theme: "Parti — QS",
    statut: "verifie"
  },
  "src-pcq": {
    titre: "Site officiel du Parti conservateur du Québec (accueil et actualités)",
    organisme: "Parti conservateur du Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté d'août 2026",
    dateConsultation: "23 août 2026",
    url: "https://conservateur.quebec/",
    extrait: "Page d'accueil : « Un État qui taxe moins, qui simplifie la vie des entrepreneurs, qui gère l'argent public avec rigueur, et qui permet aux Québécois d'accéder plus rapidement aux soins, y compris dans le réseau privé sans frais. » Actualités consultées : « Des baisses d'impôts historiques au cœur de la plateforme conservatrice » (20 août 2026, dévoilement de la plateforme); « Éric Duhaime mise sur des politiques natalistes et un virage autonomiste dans la plateforme électorale » (20 août 2026); « Duhaime espère toujours arrêter le tramway » (21 août 2026, reprise d'un reportage de Radio-Canada); pétition « Signez pour abolir la taxe carbone! ».",
    theme: "Parti — PCQ",
    statut: "verifie"
  },
  "src-pvq": {
    titre: "Site officiel du Parti Vert du Québec (accueil)",
    organisme: "Parti Vert du Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté de 2022 à août 2026",
    dateConsultation: "23 août 2026",
    url: "https://www.pvq.qc.ca/",
    extrait: "Le site présente notamment le « Programme 2022 : Le Nouveau Plan Vert pour le Québec », les programmes historiques et les « Candidat-es 2026 ».",
    theme: "Parti — PVQ",
    statut: "verifie"
  },
  "src-climat": {
    titre: "Site officiel de Climat Québec (accueil)",
    organisme: "Climat Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté de juillet-août 2026",
    dateConsultation: "23 août 2026",
    url: "https://climat.quebec/",
    extrait: "Le site affiche la signature « Un nouveau pays pour agir véritablement » et rend disponibles : le « Dépliant de la campagne électorale 2026 » (30 juillet 2026), la « Déclaration d'urgence climatique » (version 2026), le « Programme Climat Québec 2022 » et la démarche « La République du Québec ». La section « La force de contrer les lobbys » est mise de l'avant.",
    theme: "Parti — Climat Québec",
    statut: "verifie"
  },
  "src-pacq": {
    titre: "Site officiel du Parti canadien du Québec (accueil)",
    organisme: "Parti canadien du Québec / Canadian Party of Québec",
    type: "Source officielle du parti",
    datePublication: "Contenu consulté daté de 2026",
    dateConsultation: "23 août 2026",
    url: "https://www.particanadienquebec.ca/fr",
    extrait: "Le site se présente comme « Une voix fédéraliste pour l'avenir du Québec » et défend six piliers : droits des minorités, droits des Premières Nations, droits linguistiques, liberté de religion, bilinguisme, unité nationale. Une politique publiée est intitulée : « Le Parti canadien du Québec dévoile le plus important programme de réductions d'impôts de l'histoire moderne du Québec ». Joseph Cianflone y est présenté comme « Chef et cofondateur ».",
    theme: "Parti — PaCQ",
    statut: "verifie"
  },
  "devoir-pcq47": {
    titre: "Duhaime promet de « dégraisser » les finances publiques de 47 milliards en un mandat",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "13 août 2026",
    dateConsultation: "23 août 2026",
    url: "https://www.ledevoir.com/politique/quebec/1001684/duhaime-promet-degraisser-finances-publiques-47-milliards-quatre-ans",
    extrait: "« Le PCQ abolirait notamment le Fonds vert et supprimerait 20 000 postes de fonctionnaires. » Selon l'article, ce plan permettrait des économies de 47 milliards de dollars au terme d'un premier mandat.",
    theme: "Parti — PCQ / Fiscalité",
    statut: "media-contexte"
  },
  "devoir-pcqplateforme": {
    titre: "Les conservateurs présentent une plateforme autonomiste et nataliste",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "19 août 2026",
    dateConsultation: "23 août 2026",
    url: "https://www.ledevoir.com/politique/quebec",
    extrait: "« Le parti s'engage à doter le Québec d'une constitution et d'un hymne national s'il s'empare du pouvoir. »",
    theme: "Parti — PCQ / Plateforme",
    statut: "media-contexte"
  },
  "ctv-qs": {
    titre: "Ruba Ghazal to run for premier with Québec Solidaire in 2026",
    organisme: "CTV News / La Presse Canadienne",
    type: "Source médiatique de contexte",
    datePublication: "9 novembre 2025",
    dateConsultation: "23 août 2026",
    url: "https://www.ctvnews.ca/montreal/article/ruba-ghazal-to-run-for-premier-with-quebec-solidaire-in-2026/",
    extrait: "Ruba Ghazal sera la candidate de Québec solidaire au poste de premier ministre. Sol Zanetti a été élu co-porte-parole le 8 novembre 2025 (50,4 % des voix exprimées au premier tour, devant Étienne Grandmont, 37,96 %, et Yv Bonnier Viger, 9,2 %).",
    theme: "Parti — QS / Direction",
    statut: "media-contexte"
  },
  "cp-milliard": {
    titre: "Charles Milliard acclaimed as new leader of Quebec Liberal Party",
    organisme: "CTV News / La Presse Canadienne",
    type: "Source médiatique de contexte",
    datePublication: "13 février 2026",
    dateConsultation: "23 août 2026",
    url: "https://www.ctvnews.ca/montreal/politics/article/deadline-to-apply-for-quebec-liberal-leadership-arrives-charles-milliard-favoured/",
    extrait: "« The Quebec Liberals have acclaimed 46-year-old Charles Milliard as their new leader, forgoing the need for a second leadership race in less than one year. »",
    theme: "Parti — PLQ / Direction",
    statut: "media-contexte"
  },
  "rc-milliard": {
    titre: "Charles Milliard couronné chef du PLQ",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "13 février 2026",
    dateConsultation: "23 août 2026",
    url: "https://ici.radio-canada.ca/nouvelle/2228672/charles-milliard-chef-plq-couronnement",
    extrait: "« Le Comité électoral n'a reçu qu'une déclaration de mise en candidature jugée recevable, soit celle de Charles Milliard. [...] le président du scrutin [...] a déclaré élu par acclamation Charles Milliard à titre de chef du Parti libéral du Québec. »",
    theme: "Parti — PLQ / Direction",
    statut: "media-contexte"
  },
  "plq-communique": {
    titre: "Charles Milliard Elected 17th Leader of the Quebec Liberal Party (communiqué)",
    organisme: "Parti libéral du Québec",
    type: "Source officielle du parti",
    datePublication: "17 février 2026",
    dateConsultation: "23 août 2026",
    url: "https://plq.org/en/press-release/charles-milliard-elected-17th-leader-of-the-quebec-liberal-party/",
    extrait: "« At the close of the nomination period [...] the Electoral Committee received only one admissible candidacy declaration: that of Charles Milliard. »",
    theme: "Parti — PLQ / Direction",
    statut: "verifie"
  },
  "rc-frechette": {
    titre: "Christine Fréchette remporte la chefferie de la CAQ : les faits saillants",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "12 avril 2026",
    dateConsultation: "23 août 2026",
    url: "https://ici.radio-canada.ca/info/en-direct/1013685/chef-caq-course-christine-frechette-bernard-drainville",
    extrait: "« La CAQ annonce que Christine Fréchette a remporté la course à la chefferie du parti avec 57,9 % des voix. » Elle devient la 33e première ministre désignée du Québec, succédant à François Legault.",
    theme: "Parti — CAQ / Direction",
    statut: "media-contexte"
  },
  "devoir-pspp": {
    titre: "Un appui record des partisans du PQ à Paul St-Pierre Plamondon",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "Mars 2023 (congrès de Sherbrooke)",
    dateConsultation: "23 août 2026",
    url: "https://www.ledevoir.com/politique/quebec/784991/un-appui-historique-des-partisans-du-pq-a-paul-st-pierre-plamondon",
    extrait: "« Le leader péquiste a amassé samedi 98,5 % des voix lors du vote de confiance au congrès des membres de la formation politique. » Paul St-Pierre Plamondon est chef du Parti Québécois depuis octobre 2020.",
    theme: "Parti — PQ / Direction",
    statut: "media-contexte"
  }
};

/* ==========================================================================
   PARTIS — registre vérifié auprès d'Élections Québec (20 partis autorisés),
   consulté le 23 août 2026. Ordre : alphabétique (ordre neutre).
   ========================================================================== */
const PARTIS = [
  {
    id: "bloc-pot",
    nomOfficiel: "Bloc pot",
    nomCourt: "Bloc pot",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Jean-Patrick Berthiaume",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "18 mars 1998",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "climat-quebec",
    nomOfficiel: "Climat Québec – Équipe Martine Ouellet",
    nomCourt: "Climat Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Martine Ouellet",
    chefFonction: "Cheffe inscrite au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "2 août 2021",
    siteOfficiel: "https://climat.quebec/",
    accent: "#0F8A8A",
    fond: "images/fond-climat.svg",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "Le site affiche la signature « Un nouveau pays pour agir véritablement », met de l'avant « La force de contrer les lobbys » et rend disponibles la Déclaration d'urgence climatique (version 2026), le Programme Climat Québec 2022, la démarche « La République du Québec » et le dépliant de la campagne électorale 2026.",
      sourceId: "src-climat"
    },
    documents: [
      { titre: "Dépliant de la campagne électorale 2026", date: "30 juillet 2026", url: "https://climat.quebec/2026/07/30/depliant-de-la-campagne-electorale-2026/" },
      { titre: "Déclaration d'urgence climatique (version 2026, PDF)", date: "Version 2026", url: "https://climat.quebec/wp-content/uploads/2026/07/Declaration-durgence-climatique-v2026.pdf" },
      { titre: "Programme Climat Québec 2022 (PDF)", date: "2022", url: "https://climat.quebec/wp-content/uploads/2022/05/Programme-Climat-Que%CC%81bec-2022.pdf" },
      { titre: "Démarche pour la création de la République du Québec (PDF)", date: "2022", url: "https://climat.quebec/wp-content/uploads/2022/02/De%CC%81marche-pour-la-cre%CC%81ation-de-la-Re%CC%81publique-du-Que%CC%81bec-.pdf" }
    ],
    engagements: [
      {
        theme: "environnement",
        titre: "Déclaration d'urgence climatique",
        detail: "Le parti publie une « Déclaration d'urgence climatique » (version 2026) sur son site officiel. Le contenu détaillé du document n'a pas été retranscrit sur ce site.",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-climat",
        datePublication: "Version 2026",
        statut: "officiel"
      }
    ]
  },
  {
    id: "democratie-directe",
    nomOfficiel: "Démocratie directe",
    nomCourt: "Démocratie directe",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Jean Charles Cléroux",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "15 mai 2022",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "equipe-autonomiste",
    nomOfficiel: "Équipe autonomiste",
    nomCourt: "Équipe autonomiste",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Louis Chandonnet",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "21 mars 2012",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "caq",
    idCourt: "CAQ",
    nomOfficiel: "Équipe Christine Fréchette – Coalition avenir Québec",
    nomCourt: "Coalition Avenir Québec",
    sigle: "CAQ",
    statutRegistre: "Autorisé",
    deputes: 79,
    chef: "Christine Fréchette",
    chefFonction: "Cheffe du parti et première ministre du Québec",
    chefDepuis: "Élue cheffe le 12 avril 2026 à l'issue de la course à la direction (57,9 % des voix contre Bernard Drainville); succède à François Legault.",
    chefSources: ["rc-frechette", "eq-partis"],
    autorisation: "14 février 2012",
    siteOfficiel: "https://coalitionavenirquebec.org/fr/",
    accent: "#0E85C7",
    fond: "images/fond-caq.jpg",
    fiche: "complete",
    description: {
      formulation: "Selon le registre d'Élections Québec et le site officiel du parti (consultés le 23 août 2026) :",
      texte: "La Coalition Avenir Québec forme le gouvernement sortant (79 députés inscrits au registre au moment de la consultation). Christine Fréchette en est devenue cheffe le 12 avril 2026 et est devenue première ministre du Québec. La page d'accueil consultée présente le « Bilan de fin de session parlementaire » et des annonces de candidatures; la plateforme électorale 2026 n'y était pas publiée.",
      sourceId: "src-caq"
    },
    plateforme2026: {
      statut: "non-publiee",
      note: "Aucune plateforme électorale 2026 n'était publiée sur la page consultée du site officiel le 23 août 2026.",
      sourceId: "src-caq"
    },
    documents: [
      { titre: "Annonce : Christine Fréchette sera candidate dans Trois-Rivières", date: "2 juillet 2026", url: "https://coalitionavenirquebec.org/fr/blog/2026/07/02/christine-frechette-sera-la-candidate-de-la-coalition-avenir-quebec-dans-trois-rivieres/" }
    ],
    engagements: []
  },
  {
    id: "paq-quebec-debout",
    nomOfficiel: "Parti accès propriété et équité – Équipe Québec debout",
    nomCourt: "Parti accès propriété et équité",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Shawn Lalande McLean",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "22 janvier 2025",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "pacq",
    nomOfficiel: "Parti canadien du Québec / Canadian Party of Québec",
    nomCourt: "Parti canadien du Québec",
    sigle: "PaCQ",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Joseph Cianflone",
    chefFonction: "Chef et cofondateur (selon le site officiel); chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "15 juin 2022",
    siteOfficiel: "https://www.particanadienquebec.ca/fr",
    accent: "#334155",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "« Une voix fédéraliste pour l'avenir du Québec. Le PaCQ donne une voix aux Québécoises et aux Québécois qui croient que les droits sont non négociables, que le bilinguisme est une force et que la vie publique doit reposer sur l'équité, la dignité et la responsabilité démocratique. » Le site présente six piliers : droits des minorités, droits des Premières Nations, droits linguistiques, liberté de religion, bilinguisme, unité nationale.",
      sourceId: "src-pacq"
    },
    documents: [
      { titre: "Politique : programme de réductions d'impôts 2027-2030", date: "Publiée sur le site (année 2026)", url: "https://www.particanadienquebec.ca/fr/politiques/tax-reduction-package-2027-2030" }
    ],
    engagements: [
      {
        theme: "fiscalite",
        titre: "Programme de réductions d'impôts 2027-2030",
        detail: "Le parti a publié une politique intitulée « Le Parti canadien du Québec dévoile le plus important programme de réductions d'impôts de l'histoire moderne du Québec ». Le détail chiffré du document n'a pas été retranscrit sur ce site.",
        objectif: "Non précisé",
        echeance: "Période 2027-2030 (selon le titre du document)",
        cout: "Non précisé",
        sourceId: "src-pacq",
        datePublication: "Publiée sur le site officiel (consultée le 23 août 2026)",
        statut: "officiel"
      },
      {
        theme: "economie-cout",
        titre: "Réforme fiscale visant à augmenter le revenu net des Québécois",
        detail: "Selon le site officiel : la réforme fiscale 2027-2030 vise « à augmenter le revenu net des Québécois, à récompenser le travail, à attirer les investissements et à améliorer la compétitivité économique du Québec ». Le détail chiffré n'a pas été retranscrit sur ce site.",
        objectif: "Augmenter le revenu net (formulation du parti)",
        echeance: "Période 2027-2030 (selon le titre du document)",
        cout: "Non précisé",
        sourceId: "src-pacq",
        datePublication: "Publiée sur le site officiel (consultée le 23 août 2026)",
        statut: "officiel"
      }
    ]
  },
  {
    id: "pcq-communiste",
    nomOfficiel: "Parti communiste du Québec",
    nomCourt: "Parti communiste du Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Adrien Welsh",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "3 mars 2023",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "pcq",
    nomOfficiel: "Parti conservateur du Québec",
    nomCourt: "Parti conservateur du Québec",
    sigle: "PCQ",
    statutRegistre: "Autorisé",
    deputes: 1,
    chef: "Éric Duhaime",
    chefFonction: "Chef du parti",
    chefDepuis: "En fonction depuis avril 2021 (succède à Adrien Pouliot, selon Le Devoir).",
    chefSources: ["eq-partis", "devoir-pcq47"],
    autorisation: "25 mars 2009",
    siteOfficiel: "https://conservateur.quebec/",
    accent: "#2C4A6E",
    fond: "images/fond-pcq.jpg",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "Le parti indique vouloir « un gouvernement qui redonne du pouvoir aux citoyens » et « un État qui taxe moins, qui simplifie la vie des entrepreneurs, qui gère l'argent public avec rigueur, et qui permet aux Québécois d'accéder plus rapidement aux soins, y compris dans le réseau privé sans frais ». La page d'accueil est intitulée « Se battre pour le changement ».",
      sourceId: "src-pcq"
    },
    plateforme2026: {
      statut: "publiee",
      note: "Selon le site officiel et les sources médiatiques consultées, le PCQ est la première formation à avoir dévoilé sa plateforme électorale en vue du scrutin d'octobre (19-20 août 2026).",
      sourceId: "src-pcq"
    },
    documents: [
      { titre: "Actualité : Des baisses d'impôts historiques au cœur de la plateforme conservatrice", date: "20 août 2026", url: "https://conservateur.quebec/blog/ressources/des-baisses-dimpots-historiques-au-coeur-de-la-plateforme-conservatrice/" },
      { titre: "Actualité : Éric Duhaime mise sur des politiques natalistes et un virage autonomiste", date: "20 août 2026", url: "https://conservateur.quebec/blog/ressources/eric-duhaime-mise-sur-des-politiques-natalistes-et-un-virage-autonomiste-dans-la-plateforme-electorale-du-parti-conservateur-du-quebec/" },
      { titre: "Pétition : Signez pour abolir la taxe carbone!", date: "Publiée sur le site (2026)", url: "https://conservateur.quebec/blog/project_category/petitions/" }
    ],
    engagements: [
      {
        theme: "fiscalite",
        titre: "« Baisses d'impôts historiques »",
        detail: "La plateforme dévoilée les 19 et 20 août 2026 promet « la plus grande baisse d'impôts de l'histoire du Québec » (formulation du parti et des comptes rendus consultés), financée notamment par une réduction de l'aide aux entreprises (diminution des subventions directes et des crédits d'impôt).",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq",
        datePublication: "20 août 2026",
        statut: "officiel"
      },
      {
        theme: "fiscalite",
        titre: "Plan d'économies de 47 milliards de dollars en un mandat (compte rendu médiatique)",
        detail: "Selon Le Devoir, le PCQ promet des économies de 47 milliards de dollars au terme d'un premier mandat, notamment par l'abolition du Fonds vert et la suppression de 20 000 postes de fonctionnaires. Cette information provient d'une source médiatique et doit être confirmée dans le document officiel du parti.",
        objectif: "Non précisé",
        echeance: "Au terme d'un premier mandat (selon le compte rendu)",
        cout: "47 milliards de dollars d'économies annoncées (selon le compte rendu)",
        sourceId: "devoir-pcq47",
        datePublication: "13 août 2026",
        statut: "media"
      },
      {
        theme: "sante",
        titre: "Accès aux soins dans le réseau privé « sans frais »",
        detail: "Le parti indique vouloir permettre « aux Québécois d'accéder plus rapidement aux soins, y compris dans le réseau privé sans frais » (page d'accueil du site officiel).",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-pcq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "economie-cout",
        titre: "Politiques natalistes et virage autonomiste",
        detail: "Selon le site officiel et Le Devoir, la plateforme mise sur des politiques natalistes (dont une baisse d'impôt lors de la naissance d'un enfant, selon les comptes rendus) et un « virage autonomiste ». Le Devoir rapporte aussi que le parti s'engage à doter le Québec d'une constitution et d'un hymne national. Détails à confirmer dans le document officiel.",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq",
        datePublication: "19-20 août 2026",
        statut: "officiel"
      },
      {
        theme: "environnement",
        titre: "Abolition de la taxe carbone (pétition mise de l'avant par le parti)",
        detail: "Le site officiel met de l'avant une pétition intitulée « Signez pour abolir la taxe carbone! ».",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-pcq",
        datePublication: "Publiée sur le site (consultée le 23 août 2026)",
        statut: "officiel"
      },
      {
        theme: "transports",
        titre: "Opposition au projet de tramway de Québec (déclaration)",
        detail: "Selon une actualité du site officiel reprenant un reportage de Radio-Canada (21 août 2026), Éric Duhaime souhaite « arrêter le projet de tramway de Québec » advenant une balance du pouvoir. Il s'agit d'une déclaration rapportée, pas d'un document de programme.",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-pcq",
        datePublication: "21 août 2026",
        statut: "declaration"
      }
    ]
  },
  {
    id: "parti-culinaire",
    nomOfficiel: "Parti culinaire du Québec",
    nomCourt: "Parti culinaire du Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Jean-Louis Thémistocle",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "8 juin 2018",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "plq",
    nomOfficiel: "Parti libéral du Québec / Quebec Liberal Party",
    nomCourt: "Parti libéral du Québec",
    sigle: "PLQ",
    statutRegistre: "Autorisé",
    deputes: 18,
    chef: "Charles Milliard",
    chefFonction: "Chef du parti (17e chef)",
    chefDepuis: "Élu par acclamation le 13 février 2026; succède à Pablo Rodriguez (démissionné en décembre 2025) et à l'intérim de Marc Tanguay.",
    chefSources: ["plq-communique", "rc-milliard", "cp-milliard"],
    autorisation: "22 février 1978",
    siteOfficiel: "https://plq.org/",
    accent: "#C22045",
    fond: "images/fond-plq.jpg",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "Le site se décrit comme « fièrement régionaliste, nationaliste et fédéraliste ». Il présente un plan reposant sur cinq priorités : Économie, Services publics, Logements, Régions, Culture. Le chef est cité : « Pour que le Québec fonctionne, il faut se retrousser les manches et créer de la richesse. »",
      sourceId: "src-plq"
    },
    plateforme2026: {
      statut: "partielle",
      note: "Le site officiel présente cinq priorités et des annonces thématiques; la plateforme complète n'était pas publiée sur la page consultée le 23 août 2026.",
      sourceId: "src-plq"
    },
    documents: [
      { titre: "Les cinq priorités (page d'accueil)", date: "Consulté le 23 août 2026", url: "https://plq.org/" },
      { titre: "Annonce : ouvrir les marchés publics aux PME québécoises", date: "22 août 2026", url: "https://plq.org/le-parti-liberal-du-quebec-propose-de-changer-les-regles-du/" },
      { titre: "Annonce : engagements envers la jeunesse québécoise", date: "15 août 2026", url: "https://plq.org/entrepreneuriat-remuneration-des-stages-et-aide-financiere-aux-etudes-charles-milliard-prend-des-engagements-envers-la-jeunesse-quebecoise/" }
    ],
    engagements: [
      {
        theme: "economie-cout",
        titre: "Allègement du fardeau fiscal des entrepreneurs et des PME",
        detail: "Selon la priorité « Économie » publiée sur le site officiel : « Une économie qui libère notre potentiel, en valorisant nos secteurs de base tout en simplifiant la vie des entrepreneurs et des PME. Cela débute par l'allègement de leur fardeau fiscal et l'accélération de l'investissement et de la productivité. »",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "economie-energie",
        titre: "Ouverture des marchés publics aux PME québécoises",
        detail: "Le parti « propose de changer les règles du jeu pour ouvrir les marchés publics aux PME québécoises » (annonce du site officiel).",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "plq-pme",
        datePublication: "22 août 2026",
        statut: "officiel"
      },
      {
        theme: "sante",
        titre: "Mesures annoncées en santé (priorité « Services publics »)",
        detail: "Selon le site officiel : « offrir l'accès à la télémédecine publique, former plus de professionnels ancrés dans les régions, améliorer la reconnaissance des diplômes et augmenter les soins et l'aide à domicile. »",
        objectif: "« Des services publics à la hauteur des impôts que l'on paie » (formulation du parti)",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "education",
        titre: "États généraux en éducation",
        detail: "Selon le site officiel : « Nous devons tenir des états généraux en éducation et revoir le système au complet. »",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "habitation",
        titre: "Construction de logements : objectif de 100 000 logements par année « à terme »",
        detail: "Selon la priorité « Logements » du site officiel : « Mettre en place les outils et retirer les embûches pour permettre, à terme, la construction de 100 000 logements par année. »",
        objectif: "100 000 logements par année (à terme, selon la formulation du parti)",
        echeance: "« À terme » (aucun échéancier chiffré dans le document consulté)",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "langue-culture",
        titre: "Culture, protection du français et francisation (priorité « Culture »)",
        detail: "Selon le site officiel : « soutenir nos artistes et placer la culture au cœur de notre projet de société. Nous devons également protéger le français et assurer une francisation efficace. »",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "international",
        titre: "Rayonnement dans la francophonie",
        detail: "Selon le site officiel : « nous voulons en faire un moteur de rayonnement pour le Québec à travers toute la francophonie. »",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-plq",
        datePublication: "Page consultée le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "travail",
        titre: "Engagements envers la jeunesse : entrepreneuriat, rémunération des stages, aide financière aux études",
        detail: "Annonce du site officiel : « Charles Milliard prend des engagements envers la jeunesse québécoise » en matière d'entrepreneuriat, de rémunération des stages et d'aide financière aux études. Le détail des mesures n'a pas été retranscrit sur ce site.",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "plq-jeunesse",
        datePublication: "15 août 2026",
        statut: "officiel"
      }
    ],
    autreDocumente: {
      texte: "Priorité « Régions » publiée sur le site officiel : « Revitaliser les régions et créer un nouveau partenariat avec les municipalités, leur octroyant plus de leviers, plus de prévisibilité et plus de clarté. Cela passe par une décentralisation réelle, loin du mur-à-mur, tout en revoyant leurs modes de financement. »",
      sourceId: "src-plq"
    }
  },
  {
    id: "parti-libertarien",
    nomOfficiel: "Parti libertarien du Québec",
    nomCourt: "Parti libertarien du Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Charles Olivier",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "25 juillet 2022",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "pmlq",
    nomOfficiel: "Parti marxiste-léniniste du Québec",
    nomCourt: "Parti marxiste-léniniste du Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Christine Dandenault",
    chefFonction: "Cheffe inscrite au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "5 mai 1989",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "parti-nul",
    nomOfficiel: "Parti nul",
    nomCourt: "Parti nul",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Renaud Blais",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "9 avril 2009",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "ppq",
    nomOfficiel: "Parti populaire du Québec",
    nomCourt: "Parti populaire du Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Sylvain Pariseau",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "9 janvier 2026",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "pq",
    nomOfficiel: "Parti québécois",
    nomCourt: "Parti Québécois",
    sigle: "PQ",
    statutRegistre: "Autorisé",
    deputes: 7,
    chef: "Paul St-Pierre Plamondon",
    chefFonction: "Chef du parti",
    chefDepuis: "En fonction depuis octobre 2020; vote de confiance de 98,5 % au congrès (mars 2023, selon Le Devoir).",
    chefSources: ["eq-partis", "devoir-pspp"],
    autorisation: "22 février 1978",
    siteOfficiel: "https://pq.org/",
    accent: "#1B4F9C",
    fond: "images/fond-pq.jpg",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "La page d'accueil affirme : « Le Québec a tout ce qu'il faut pour réussir son indépendance. » Le site présente le chef comme « un chef d'équipe » et invite à rejoindre « le mouvement » pour « la cause nationale ».",
      sourceId: "src-pq"
    },
    plateforme2026: {
      statut: "partielle",
      note: "Le slogan national de la campagne 2026, « Le choix de la confiance », a été dévoilé le 19 août 2026. La plateforme complète n'était pas publiée sur la page consultée le 23 août 2026.",
      sourceId: "src-pq"
    },
    documents: [
      { titre: "Nouvelle : Le Parti Québécois abolira Santé Québec afin de réinvestir l'argent dans des soins directs à la population", date: "21 août 2026", url: "https://pq.org/nouvelles/le-parti-quebecois-abolira-sante-quebec-afin-de-reinvestir-largent-dans-des-soins-directs-a-la-population/" },
      { titre: "Nouvelle : Le choix de la confiance — dévoilement du slogan national de la campagne 2026", date: "19 août 2026", url: "https://pq.org/nouvelles/le-choix-de-la-confiance-le-chef-du-parti-quebecois-devoile-le-slogan-national-de-la-campagne-2026/" },
      { titre: "Nouvelle : engagement de ne pas tenir de référendum tant que Donald Trump sera président", date: "18 août 2026", url: "https://pq.org/nouvelles/le-parti-quebecois-sengage-a-ne-pas-tenir-de-referendum-tant-que-donald-trump-sera-president/" }
    ],
    engagements: [
      {
        theme: "sante",
        titre: "Abolition de Santé Québec",
        detail: "Selon une nouvelle du site officiel : « Le Parti Québécois abolira Santé Québec afin de réinvestir l'argent dans des soins directs à la population. » Le détail de la mesure n'a pas été retranscrit sur ce site.",
        objectif: "Réinvestir l'argent dans des soins directs à la population (selon la formulation du parti)",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-pq",
        datePublication: "21 août 2026",
        statut: "officiel"
      },
      {
        theme: "environnement",
        titre: "Non précisé",
        detail: null,
        objectif: null, echeance: null, cout: null,
        sourceId: null, datePublication: null, statut: "non-precise"
      }
    ],
    autreDocumente: {
      texte: "Engagement rapporté sur le site officiel : « Le Parti Québécois s'engage à ne pas tenir de référendum tant que Donald Trump sera président » (nouvelle du 18 août 2026). Slogan national de la campagne 2026 : « Le choix de la confiance » (dévoilé le 19 août 2026).",
      sourceId: "src-pq"
    }
  },
  {
    id: "pvq",
    nomOfficiel: "Parti vert du Québec / Green Party of Québec",
    nomCourt: "Parti vert du Québec",
    sigle: "PVQ",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Alex Tyrrell",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "14 novembre 2001",
    siteOfficiel: "https://www.pvq.qc.ca/",
    accent: "#2E8B57",
    fiche: "complete",
    description: {
      formulation: "Selon le site officiel du parti (consulté le 23 août 2026) :",
      texte: "Le site rend disponibles les programmes du parti, dont le « Programme 2022 : Le Nouveau Plan Vert pour le Québec » et les programmes historiques (2018, 2014, 2008), ainsi que la liste des « Candidat-es 2026 ».",
      sourceId: "src-pvq"
    },
    documents: [
      { titre: "Programme 2022 : Le Nouveau Plan Vert pour le Québec", date: "Publié en 2022", url: "https://www.pvq.qc.ca/2022/07/14/programme-2018-le-nouveau-plan-vert-pour-le-quebec/" },
      { titre: "Candidat-es 2026", date: "Mise à jour en continu", url: "https://www.pvq.qc.ca/category/equipe/candidat-es-2026/" }
    ],
    engagements: []
  },
  {
    id: "presence-quebec",
    nomOfficiel: "Présence Québec",
    nomCourt: "Présence Québec",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Guillaume Tremblay",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "3 avril 2024",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "quebec-innovant",
    nomOfficiel: "Québec innovant",
    nomCourt: "Québec innovant",
    statutRegistre: "Autorisé",
    deputes: 0,
    chef: "Alexandre St-Pierre",
    chefFonction: "Chef inscrit au registre d'Élections Québec",
    chefDepuis: null,
    autorisation: "3 avril 2024",
    siteOfficiel: null,
    accent: "#62656B",
    fiche: "sommaire",
    description: "Information non précisée dans les sources consultées."
  },
  {
    id: "qs",
    nomOfficiel: "Québec solidaire",
    nomCourt: "Québec solidaire",
    sigle: "QS",
    statutRegistre: "Autorisé",
    deputes: 11,
    chef: "Ruba Ghazal et Sol Zanetti",
    chefFonction: "Co-porte-parole; Ruba Ghazal est la candidate du parti au poste de première ministre",
    chefDepuis: "Ruba Ghazal : co-porte-parole féminine et cheffe parlementaire depuis mars 2025, candidate au poste de première ministre choisie le 9 novembre 2025. Sol Zanetti : co-porte-parole élu le 8 novembre 2025 (50,4 % des voix). Au registre d'Élections Québec, la mention de chef indiquée lors de la consultation était « Carmen Palardy ».",
    chefSources: ["ctv-qs", "eq-partis"],
    autorisation: "1er janvier 2018",
    siteOfficiel: "https://quebecsolidaire.net/",
    accent: "#D95F18",
    fond: "images/fond-qs.jpg",
    fiche: "complete",
    description: {
      formulation: "Selon le site de campagne officiel du parti (consulté le 23 août 2026) :",
      texte: "« Parce que rebâtir un filet social fort, faire notre pays pour réaliser la transition écologique, et redistribuer réellement la richesse, c'est possible. » Le site de campagne présente cinq engagements et annonce la plateforme complète « À venir ».",
      sourceId: "src-qs"
    },
    plateforme2026: {
      statut: "partielle",
      note: "Le site de campagne présente cinq engagements thématiques; la plateforme complète est annoncée « À venir » sur la page consultée le 23 août 2026.",
      sourceId: "src-qs"
    },
    documents: [
      { titre: "Engagement : Contrôler le prix des loyers", date: "Site de campagne consulté le 23 août 2026", url: "https://quebecsolidaire.net/theme/logement" },
      { titre: "Engagement : Baisser le coût de l'épicerie", date: "Site de campagne consulté le 23 août 2026", url: "https://quebecsolidaire.net/theme/coutdelavie" },
      { titre: "Engagement : Investir dans nos transports collectifs", date: "Site de campagne consulté le 23 août 2026", url: "https://quebecsolidaire.net/theme/environnement" },
      { titre: "Engagement : Taxer les grandes fortunes", date: "Site de campagne consulté le 23 août 2026", url: "https://quebecsolidaire.net/theme/financespubliques" },
      { titre: "Engagement : Bâtir un pays pour tout le monde", date: "Site de campagne consulté le 23 août 2026", url: "https://quebecsolidaire.net/theme/independance" }
    ],
    engagements: [
      {
        theme: "habitation",
        titre: "Plafonner les hausses de loyer à l'inflation",
        detail: "Selon le site de campagne : « Dès son arrivée au pouvoir, un gouvernement de Québec solidaire imposera une mesure simple [...] : plafonner les hausses de loyer à l'inflation. »",
        objectif: "Protéger les locataires contre les hausses jugées abusives (selon la formulation du parti)",
        echeance: "« Dès son arrivée au pouvoir » (selon la formulation du parti)",
        cout: "Non précisé",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "economie-cout",
        titre: "Baisser le coût de l'épicerie",
        detail: "Mesures décrites sur le site de campagne : créer un réseau d'épiceries publiques; plafonner les marges de profit des grandes bannières; interdire les pratiques déloyales (hausses de prix abusives, faux rabais).",
        objectif: "Réduire la facture d'épicerie (selon la formulation du parti)",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "transports",
        titre: "Investir dans les transports collectifs",
        detail: "Selon le site de campagne : remettre en état les infrastructures de transport collectif; investir pour augmenter l'offre de service; « faire aboutir les projets restés trop longtemps sur la table, comme les tramways à Québec et à Gatineau, ou le lien structurant à l'Est de Montréal ».",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "fiscalite",
        titre: "Taxer les grandes fortunes",
        detail: "Selon le site de campagne : « Au Québec, 4 000 ménages possèdent une richesse nette qui dépasse 25 millions de dollars. Un gouvernement de Québec solidaire augmenterait l'impôt sur ces grandes fortunes pour aller chercher 5 milliards de dollars par année. » Les sommes sont associées par le parti au financement de l'école publique.",
        objectif: "5 milliards de dollars par année (selon la formulation du parti)",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "education",
        titre: "Financement de l'école publique (lié à la taxation des grandes fortunes)",
        detail: "Selon le site de campagne, les revenus de la taxation des grandes fortunes serviraient notamment à financer « des classes climatisées, plus de professeurs et d'orthopédagogues ».",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Voir l'engagement « Taxer les grandes fortunes »",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      },
      {
        theme: "environnement",
        titre: "Transition écologique (mention)",
        detail: "La transition écologique est mentionnée dans l'énoncé d'orientation du site de campagne : « faire notre pays pour réaliser la transition écologique ». Le détail des mesures environnementales n'était pas publié sur la page consultée.",
        objectif: "Non précisé",
        echeance: "Non précisé",
        cout: "Non précisé",
        sourceId: "src-qs",
        datePublication: "Site de campagne consulté le 23 août 2026",
        statut: "officiel"
      }
    ],
    autreDocumente: {
      texte: "Engagement « Bâtir un pays pour tout le monde » (site de campagne) : le parti y décrit un projet d'indépendance « avec les Premiers Peuples », « les nouveaux arrivants », « nos artistes et nos travailleurs », « nos régions et nos villes ». Slogan de campagne : « C'est possible ».",
      sourceId: "src-qs"
    }
  }
];

/* ==========================================================================
   COMPARATEUR (mode avancé) — cellules documentées par thème.
   Aucun score, classement ou recommandation n'est produit.
   ========================================================================== */
const FORMATIONS_COMPARATEUR = ["caq", "plq", "qs", "pq", "pcq"];

const COMPARATEUR = [
  {
    theme: "Santé et services sociaux",
    cellules: {
      caq: null,
      plq: {
        engagement: "Accès à la télémédecine publique, formation de professionnels ancrés dans les régions, reconnaissance des diplômes, soins et aide à domicile.",
        objectif: "« Des services publics à la hauteur des impôts que l'on paie » (formulation du parti)",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: null,
      pq: {
        engagement: "Abolir Santé Québec et réinvestir l'argent dans des soins directs à la population.",
        objectif: "Selon la formulation du parti",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pq", dateDoc: "21 août 2026", statut: "officiel"
      },
      pcq: {
        engagement: "Accès plus rapide aux soins, « y compris dans le réseau privé sans frais ».",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      }
    }
  },
  {
    theme: "Emplois et entreprises",
    cellules: {
      caq: null,
      plq: {
        engagement: "Ouvrir les marchés publics aux PME québécoises; engagements en entrepreneuriat pour la jeunesse.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "plq-pme", dateDoc: "22 août 2026", statut: "officiel"
      },
      qs: null,
      pq: null,
      pcq: {
        engagement: "Simplifier la vie des entrepreneurs (page d'accueil du site officiel).",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      }
    }
  },
  {
    theme: "Économie",
    cellules: {
      caq: null,
      plq: {
        engagement: "Allègement du fardeau fiscal des entrepreneurs et des PME; accélération de l'investissement et de la productivité.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: {
        engagement: "Plafonner les marges de profit des grandes bannières d'épicerie; interdire les pratiques déloyales.",
        objectif: "Réduire le coût de l'épicerie (selon la formulation du parti)",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null,
      pcq: {
        engagement: "« Baisses d'impôts historiques »; réduction des subventions directes et des crédits d'impôt aux entreprises. Selon Le Devoir : plan d'économies de 47 milliards en un mandat (Fonds vert, postes de fonctionnaires).",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "47 milliards d'économies annoncées (source médiatique; à confirmer)",
        sourceId: "src-pcq", dateDoc: "19-20 août 2026", statut: "mixte"
      }
    }
  },
  {
    theme: "Familles",
    cellules: {
      caq: null, plq: null, qs: null, pq: null,
      pcq: {
        engagement: "Politiques natalistes; selon les comptes rendus, baisse d'impôt lors de la naissance d'un enfant.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq", dateDoc: "20 août 2026", statut: "officiel"
      }
    }
  },
  { theme: "Aînés", cellules: { caq: null, plq: null, qs: null, pq: null, pcq: null } },
  {
    theme: "Éducation",
    cellules: {
      caq: null,
      plq: {
        engagement: "Tenir des états généraux en éducation et « revoir le système au complet ».",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: {
        engagement: "Financer l'école publique (classes climatisées, professeurs, orthopédagogues) à partir de la taxation des grandes fortunes.",
        objectif: "5 milliards de dollars par année (selon la formulation du parti)",
        echeance: "Non précisé dans le document consulté",
        cout: "Voir l'engagement sur les grandes fortunes",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null, pcq: null
    }
  },
  {
    theme: "Transports et infrastructures",
    cellules: {
      caq: null, plq: null,
      qs: {
        engagement: "Remettre en état les infrastructures de transport collectif, augmenter l'offre de service; tramways à Québec et à Gatineau; lien structurant à l'Est de Montréal.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null,
      pcq: {
        engagement: "Déclaration du chef : souhait d'arrêter le projet de tramway de Québec (reportage de Radio-Canada repris par le site officiel).",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq", dateDoc: "21 août 2026", statut: "declaration"
      }
    }
  },
  {
    theme: "Environnement et ressources naturelles",
    cellules: {
      caq: null, plq: null,
      qs: {
        engagement: "La transition écologique est mentionnée dans l'énoncé d'orientation : « faire notre pays pour réaliser la transition écologique ». Le détail des mesures n'était pas publié sur la page consultée.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null,
      pcq: {
        engagement: "Pétition mise de l'avant par le parti : « Signez pour abolir la taxe carbone! »",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-pcq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      }
    }
  },
  { theme: "Immigration", cellules: { caq: null, plq: null, qs: null, pq: null, pcq: null } },
  {
    theme: "Identité et langue",
    cellules: {
      caq: null,
      plq: {
        engagement: "« Protéger le français et assurer une francisation efficace. »",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: null, pq: null, pcq: null
    }
  },
  {
    theme: "Arts, culture, tourisme et numérique",
    cellules: {
      caq: null,
      plq: {
        engagement: "Soutenir les artistes et « placer la culture au cœur de notre projet de société »; rayonnement dans la francophonie.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: null, pq: null, pcq: null
    }
  },
  { theme: "Justice", cellules: { caq: null, plq: null, qs: null, pq: null, pcq: null } },
  {
    theme: "Logement",
    cellules: {
      caq: null,
      plq: {
        engagement: "Mettre en place les outils et retirer les embûches pour « permettre, à terme, la construction de 100 000 logements par année ».",
        objectif: "100 000 logements par année (à terme, selon la formulation du parti)",
        echeance: "« À terme » — aucun échéancier chiffré dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: {
        engagement: "Plafonner les hausses de loyer à l'inflation.",
        objectif: "Protéger les locataires (selon la formulation du parti)",
        echeance: "« Dès son arrivée au pouvoir » (selon la formulation du parti)",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null, pcq: null
    }
  },
  { theme: "Mode de scrutin", cellules: { caq: null, plq: null, qs: null, pq: null, pcq: null } },
  {
    theme: "Régions",
    cellules: {
      caq: null,
      plq: {
        engagement: "Revitaliser les régions; nouveau partenariat avec les municipalités; « décentralisation réelle »; revoir les modes de financement municipaux.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-plq", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      qs: null, pq: null, pcq: null
    }
  },
  {
    theme: "Relations avec les peuples autochtones",
    cellules: {
      caq: null, plq: null,
      qs: {
        engagement: "Le projet de pays décrit sur le site de campagne indique vouloir le bâtir « avec les Premiers Peuples ». Le détail des mesures n'était pas publié sur la page consultée.",
        objectif: "Non précisé dans le document consulté",
        echeance: "Non précisé dans le document consulté",
        cout: "Non précisé dans le document consulté",
        sourceId: "src-qs", dateDoc: "Consulté le 23 août 2026", statut: "officiel"
      },
      pq: null, pcq: null
    }
  }
];

/* ----- Exemple de maquette (contenu fictif, clairement identifié) ----- */
const MAQUETTE_EXEMPLE = {
  theme: "Exemple de structure (maquette)",
  parti: "Parti fictif de démonstration",
  engagement: "Exemple d'engagement fictif : mise en place d'un programme hypothétique de soutien.",
  objectif: "Objectif fictif annoncé à titre d'exemple",
  echeance: "Échéancier fictif",
  cout: "Coût fictif",
  indicateurs: "Indicateurs fictifs",
  source: "Aucune source réelle — exemple de maquette",
  dateDoc: "Sans objet",
  manquantes: "Aucune"
};

/* ==========================================================================
   LICENCES
   ========================================================================== */
const LICENCES = [
  {
    nom: "Code source du site",
    fournisseur: "Projet electionQc (ce dépôt)",
    url: "https://github.com/Bwillou1/electionQc",
    version: SITE.version,
    licence: "Apache License 2.0 (fichier LICENSE du dépôt)",
    attribution: "Aucune attribution exigée au-delà des conditions Apache 2.0",
    restrictions: "Le contenu documentaire (fiches, citations, sources) demeure attribué à ses sources originales; les marques et logos des partis ne font pas partie du code sous licence."
  },
  {
    nom: "Material 3 (principes de conception)",
    fournisseur: "Google (m3.material.io)",
    url: "https://m3.material.io/",
    version: "Sans objet",
    licence: "Documentation de référence uniquement — aucun code Material n'est copié",
    attribution: "Les principes généraux (cartes, jetons, rayons) ont inspiré une identité visuelle originale",
    restrictions: "Aucun élément de marque Material 3 n'est reproduit."
  },
  {
    nom: "Astryx Components",
    fournisseur: "Astryx (astryx.atmeta.com)",
    url: "https://astryx.atmeta.com/components",
    version: "Sans objet",
    licence: "Conditions non vérifiées",
    attribution: "Référence d'inspiration seulement; aucun composant Astryx n'est copié ni intégré",
    restrictions: "Conformément au cahier des charges : tant que les conditions d'utilisation ne sont pas confirmées, aucune ressource Astryx n'est utilisée dans la version publique."
  },
  {
    nom: "Polices de caractères",
    fournisseur: "Police système de l'appareil (pile « system-ui »)",
    url: "Sans objet",
    version: "Sans objet",
    licence: "Aucune police externe téléchargée",
    attribution: "Aucune",
    restrictions: "Aucune — aucune police tierce n'est chargée."
  },
  {
    nom: "Icônes",
    fournisseur: "Icônes SVG originales créées pour ce site",
    url: "Fichiers du site",
    version: SITE.version,
    licence: "Apache License 2.0 (avec le code du site)",
    attribution: "Aucune exigence supplémentaire",
    restrictions: "Aucune icône issue d'une bibliothèque tierce n'est utilisée."
  },
  {
    nom: "Images générées par intelligence artificielle",
    fournisseur: "Images créées pour ce site le 23 août 2026",
    url: "images/ (hero.jpg, fond-*.jpg)",
    version: "Sans objet",
    licence: "Créées pour ce site; déclarées comme générées par IA dans leurs crédits",
    attribution: "« Généré par intelligence artificielle. Image créée pour ce site, date de génération : 23 août 2026. Cette image ne représente pas une scène réelle. »",
    restrictions: "Ces images ne représentent aucune personne réelle, aucun logo de parti et aucune scène politique fictive présentée comme réelle."
  },
  {
    nom: "Images Unsplash",
    fournisseur: "Unsplash (unsplash.com/fr)",
    url: "https://unsplash.com/fr",
    version: "Sans objet",
    licence: "Aucune image Unsplash n'est actuellement utilisée",
    attribution: "Sans objet",
    restrictions: "Si des images Unsplash étaient ajoutées, leur licence Unsplash et les conditions d'attribution devront être vérifiées avant publication."
  },
  {
    nom: "Photographies et logos des partis",
    fournisseur: "Partis politiques",
    url: "Sans objet",
    version: "Sans objet",
    licence: "Non utilisées",
    attribution: "Sans objet",
    restrictions: "Aucune photographie de chef ni aucun logo de parti n'est reproduit sur ce site, les conditions d'utilisation n'ayant pas été vérifiées. Une silhouette neutre et des arrière-plans générés par IA sont utilisés à la place."
  },
  {
    nom: "Bibliothèques open source",
    fournisseur: "Sans objet",
    url: "Sans objet",
    version: "Sans objet",
    licence: "Ce site n'utilise aucune bibliothèque JavaScript ou CSS externe",
    attribution: "Sans objet",
    restrictions: "Aucune dépendance externe."
  }
];

/* ==========================================================================
   ENRICHISSEMENT — recherches complémentaires du 24 août 2026.
   Les sources « horsListe » ne font pas partie de la liste blanche du
   cahier des charges : elles sont affichées avec une icône d'attention
   « vérification requise ». Aucune information n'est inventée.
   ========================================================================== */
Object.assign(SOURCES, {
  "lp-itinerance": {
    titre: "Itinérance : ce que proposent les partis",
    organisme: "La Presse",
    type: "Source médiatique hors liste blanche",
    datePublication: "15 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.lapresse.ca/actualites/gatineau/la-ville-qui-repense-la-lutte-contre-l-itinerance/2026-08-15/itinerance/ce-que-proposent-les-partis.php",
    extrait: "CAQ : plan national de lutte contre l'itinérance à venir, 28 M$ pour trois régions, élargissement du Programme de supplément au loyer, engagement annuel d'un « minimum » de 4000 personnes sorties de la rue. PQ : bonifier les ressources en toxicomanie, moderniser la Loi sur l'aide aux personnes et aux familles, réduire la judiciarisation. PCQ : déréglementer la construction, plus de professionnels en santé.",
    theme: "Habitation / santé — plusieurs partis",
    statut: "horsliste", horsListe: true
  },
  "jdq-frechette": {
    titre: "Précampagne : Christine Fréchette met le paquet sur l'économie et le coût de la vie",
    organisme: "Le Journal de Québec",
    type: "Source médiatique hors liste blanche",
    datePublication: "10 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.journaldequebec.com/2026/08/10/en-video--precampagne-electorale-christine-frechette-met-le-paquet-sur-leconomie-et-le-cout-de-la-vie",
    extrait: "Trois publicités de précampagne axées sur le coût de la vie, la sécurité économique et l'écoute des citoyens; objectif affiché : « alléger le fardeau des Québécois pour faire avancer le Québec ».",
    theme: "Parti — CAQ / Économie",
    statut: "horsliste", horsListe: true
  },
  "tva-frechette": {
    titre: "Annonces du gouvernement Fréchette (remboursement de la taxe de bienvenue, etc.)",
    organisme: "TVA Nouvelles",
    type: "Source médiatique hors liste blanche",
    datePublication: "23 mai 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.tvanouvelles.ca/2026/05/23/frechette-mise-sur-le-ch-pour-fouetter-ses-troupes-en-view-des-elections",
    extrait: "Le gouvernement Fréchette promet de faire du coût de la vie sa « priorité numéro un »; annonce du remboursement de la « taxe de bienvenue » (environ 100 M$; environ 50 $ par ménage, selon TVA).",
    theme: "Parti — CAQ / Coût de la vie",
    statut: "horsliste", horsListe: true
  },
  "noovo-pcq": {
    titre: "En route vers les élections : que propose le PCQ de Duhaime ?",
    organisme: "Noovo Info",
    type: "Source médiatique hors liste blanche",
    datePublication: "19 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.noovo.info/nouvelles/politique/elections-quebec/article/en-route-vers-les-elections-que-propose-le-pcq-de-duhaime/",
    extrait: "Réduction significative de la taxe de consommation; retrait du marché du carbone; déficit zéro en quatre ans; gel permanent des embauches et réduction de la fonction publique de 5,6 % par année par attrition; maintien des infrastructures de 65 % à 75-80 % des investissements; PPP « bien encadrés »; recours au privé « sans frais pour le patient lorsque les délais sont déraisonnables ».",
    theme: "Parti — PCQ / Plateforme",
    statut: "horsliste", horsListe: true
  },
  "jdq-pcq": {
    titre: "Éric Duhaime mise sur la famille et un virage autonomiste",
    organisme: "Le Journal de Québec",
    type: "Source médiatique hors liste blanche",
    datePublication: "19 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.journaldequebec.com/2026/08/19/duhaime-mise-sur-la-famille-et-un-virage-autonomiste-dans-la-plateforme-electorale-du-parti-conservateur",
    extrait: "Financer directement les enfants plutôt que les services de garde subventionnés; comme le Parti québécois, le PCQ abolirait Santé Québec; accroître les soins à domicile.",
    theme: "Parti — PCQ / Familles et santé",
    statut: "horsliste", horsListe: true
  },
  "ledevoir-pcq2": {
    titre: "Les conservateurs présentent une plateforme autonomiste et nataliste",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "19 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.ledevoir.com/politique/quebec/1002515/conservateurs-presentent-plateforme-autonomiste-nataliste",
    extrait: "Constitution québécoise, hymne national, « charte pour l'autonomie » avec les autres provinces, chantier sur la citoyenneté québécoise; augmenter les redevances versées aux territoires; réviser le régime forestier dès la première année; sommet du monde municipal; faciliter regroupements municipaux et défusions; libéraliser la construction.",
    theme: "Parti — PCQ / Plateforme",
    statut: "verifie"
  },
  "src-pvq2026": {
    titre: "Priorités 2026 du Parti vert du Québec (blogue officiel)",
    organisme: "Parti Vert du Québec",
    type: "Source officielle du parti",
    datePublication: "Annonces 2026 (consultées le 24 août 2026)",
    dateConsultation: "24 août 2026",
    url: "https://www.pvq.qc.ca/en/blog-2/",
    extrait: "Priorités 2026 : baisse des loyers de 5 % par année pendant quatre ans; réseau public d'épiceries « Alimentation Québec »; soins dentaires et optométriques gratuits; décriminalisation de toutes les drogues et financement de la réduction des risques; gratuité du transport en commun (ex. : 25 M$ pour la STS de Saguenay).",
    theme: "Parti — PVQ",
    statut: "verifie"
  },
  "monthetford-pvq": {
    titre: "Le Parti Vert du Québec propose des épiceries publiques",
    organisme: "MonThetford (média local)",
    type: "Source médiatique hors liste blanche",
    datePublication: "30 mars 2026",
    dateConsultation: "24 août 2026",
    url: "https://monthetford.com/2026-03-30/le-parti-vert-du-quebec-veut-faire-entendre-sa-voix-et-propose-des-epiceries-publiques/",
    extrait: "Budget de 10 milliards de dollars; entre 150 et 250 magasins Alimentation Québec; livraison à domicile gratuite; approvisionnement auprès des producteurs locaux; cheffe adjointe : Halimatou Bah.",
    theme: "Parti — PVQ / Alimentation",
    statut: "horsliste", horsListe: true
  },
  "climat-tes": {
    titre: "Martine Ouellet choisit Champlain et s'engage contre TES Canada",
    organisme: "Climat Québec (site officiel)",
    type: "Source officielle du parti",
    datePublication: "3 avril 2026",
    dateConsultation: "24 août 2026",
    url: "https://climat.quebec/2026-04-03/martine-ouellet-choisit-champlain-lance-un-mouvement-dans-10-regions-du-quebec-et-annonce-15-candidatures/",
    extrait: "Engagement « clair et sans équivoque : utiliser toutes les tribunes et tous les moyens à sa disposition pour que le projet TES Canada ne voie pas le jour »; mouvement dans 10 régions; 15 candidatures annoncées.",
    theme: "Parti — Climat Québec / Énergie",
    statut: "verifie"
  },
  "pressegauche-climat": {
    titre: "Entrevue : Martine Ouellet en campagne pour Climat Québec",
    organisme: "Presse gauchiste (site militant)",
    type: "Source médiatique hors liste blanche",
    datePublication: "Publié en 2023 (propos repris; à revalider pour 2026)",
    dateConsultation: "24 août 2026",
    url: "https://www.pressegauche.org/Martine-Ouellet-en-campagne-electorale-pour-Climat-Quebec-dans-Jean-Talon",
    extrait: "Transport en commun local et régional gratuit; conversion des chauffages au gaz vers l'électricité ou la géothermie avec aide financière; « Constitution transitoire de la République du Québec » dès l'élection d'une majorité de députés indépendantistes.",
    theme: "Parti — Climat Québec",
    statut: "horsliste", horsListe: true
  },
  "blocpot-site": {
    titre: "Site officiel du Bloc pot",
    organisme: "Bloc pot",
    type: "Source officielle du parti",
    datePublication: "Site consulté le 24 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.blocpot.qc.ca/contact",
    extrait: "Site officiel du parti (coordonnées du chef Jean-Patrick Berthiaume).",
    theme: "Parti — Bloc pot",
    statut: "verifie"
  },
  "latribune-blocpot": {
    titre: "Le chef du Bloc pot arrive en parachute",
    organisme: "La Tribune (archives 2018)",
    type: "Source médiatique hors liste blanche",
    datePublication: "10 septembre 2018",
    dateConsultation: "24 août 2026",
    url: "https://www.latribune.ca/actualites/le-fil-groupe-capitales-medias/le-chef-du-bloc-pot-arrive-en-parachute-ed751c68a7359371fa09c3bdad7df9bb",
    extrait: "« Nous travaillons pour que toutes les charges relatives au cannabis soient enlevées du Code criminel et pour que cesse l'ostracisme envers ceux qui consomment de la marijuana. »",
    theme: "Parti — Bloc pot",
    statut: "horsliste", horsListe: true
  },
  "rc-parti-nul": {
    titre: "Le Parti nul veut faire compter les votes annulés",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "28 août 2018",
    dateConsultation: "24 août 2026",
    url: "https://ici.radio-canada.ca/ohdio/premiere/emissions/gravel-le-matin/segments/entrevue/84771/parti-nul-renaud-blais-politique-invalide-vote-annule",
    extrait: "« Son programme est simple : faire compter les bulletins de vote annulés. »",
    theme: "Parti — Parti nul",
    statut: "verifie"
  },
  "rc-libertarien": {
    titre: "Le défi de faire campagne pour les partis émergents (Parti libertarien)",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "15 septembre 2022",
    dateConsultation: "24 août 2026",
    url: "https://ici.radio-canada.ca/nouvelle/1915178/parti-libertarien-climat-quebec",
    extrait: "La formation « veut réduire au minimum la taille de l'État »; « réduire le taux d'imposition de façon maximale », selon son chef.",
    theme: "Parti — Parti libertarien",
    statut: "verifie"
  },
  "quebecinnovant-site": {
    titre: "Site officiel de Québec innovant",
    organisme: "Québec innovant",
    type: "Source officielle du parti",
    datePublication: "Site consulté le 24 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.quebecinnovant.org/",
    extrait: "« Québec Innovant est un nouveau parti politique qui propose une réelle alternative à la façon de faire de la politique »; objectifs : « La transformation du système politique pour rendre notre démocratie plus représentative, participative et saine. »",
    theme: "Parti — Québec innovant",
    statut: "verifie"
  },
  "ledevoir-qi": {
    titre: "Notre démocratie a urgemment besoin de rénovations (libre opinion, Québec innovant)",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte",
    datePublication: "28 septembre 2023",
    dateConsultation: "24 août 2026",
    url: "https://www.ledevoir.com/opinion/libre-opinion/798930/libre-opinion-notre-democratie-urgemment-besoin-renovations",
    extrait: "Le parti est né d'un constat sur la représentativité : des partis ayant recueilli 57 % des votes n'ont cumulé que 28 % des sièges; réforme du mode de scrutin visée.",
    theme: "Parti — Québec innovant / Mode de scrutin",
    statut: "verifie"
  },
  "jdq-ppq": {
    titre: "Le Parti populaire du Québec fait son entrée sur la scène politique",
    organisme: "Le Journal de Québec",
    type: "Source médiatique hors liste blanche",
    datePublication: "10 janvier 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.journaldequebec.com/2026-01-10/le-parti-populaire-du-quebec-fait-son-entree-sur-la-scene-politique-quebecoise",
    extrait: "Parti autorisé le 9 janvier 2026, dirigé par Sylvain Pariseau, ancien candidat du Parti populaire du Canada; le parti entend inscrire la lutte contre l'« immigration de masse » à sa plateforme et remet en avant des positions anti-vaccination (propos rapportés).",
    theme: "Parti — Parti populaire du Québec",
    statut: "horsliste", horsListe: true
  },
  "wiki-culinaire": {
    titre: "Parti culinaire du Québec (article encyclopédique)",
    organisme: "Wikipédia (vérification croisée)",
    type: "Vérification complémentaire (hors liste blanche)",
    datePublication: "Article modifié en continu",
    dateConsultation: "24 août 2026",
    url: "https://en.wikipedia.org/wiki/Parti_culinaire_du_Qu%C3%A9bec",
    extrait: "Idéologie : création d'une « gastronocratie »; Ministère de la Gastronomie; exemption de TVQ pour les restaurants artisanaux; amélioration des repas dans les hôpitaux et écoles; fin du commerce le dimanche.",
    theme: "Parti — Parti culinaire",
    statut: "horsliste", horsListe: true
  },
  "communiste-site": {
    titre: "Site officiel du Parti communiste du Québec",
    organisme: "Parti communiste du Québec",
    type: "Source officielle du parti",
    datePublication: "Site consulté le 24 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://particommunisteduquebec.ca/a-propos/",
    extrait: "Le parti défend que « la lutte des classes demeure l'élément central de la politique québécoise » et vise une société socialiste.",
    theme: "Parti — Parti communiste du Québec",
    statut: "verifie"
  },
  "communiste-ca": {
    titre: "Conférence de presse : les communistes exigent la fin de l'économie de guerre",
    organisme: "Parti communiste du Canada (organisation sœur)",
    type: "Source officielle d'une organisation sœur",
    datePublication: "31 juillet 2026",
    dateConsultation: "24 août 2026",
    url: "https://communist-party.ca/statements/",
    extrait: "Adrien Welsh, secrétaire national du Parti communiste du Québec, a tenu une conférence de presse contre « l'économie de guerre » et le budget militaire fédéral.",
    theme: "Parti — Parti communiste du Québec",
    statut: "verifie"
  },
  "rc-pape": {
    titre: "Parti cherche candidat pour éviter disparition (PAPE)",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte",
    datePublication: "10 juillet 2026",
    dateConsultation: "24 août 2026",
    url: "https://ici.radio-canada.ca/nouvelle/2267908/parti-acces-propriete-equite-candidats",
    extrait: "Le PAPE (créé en 2021) n'a jamais présenté d'autres candidats que son chef; il doit présenter au moins deux candidats pour conserver son autorisation.",
    theme: "Parti — Parti accès propriété et équité",
    statut: "verifie"
  },
  "courrierdusud-pape": {
    titre: "Marie-Victorin : Shawn Lalande McLean prône un modèle pour la mixité de propriétaires",
    organisme: "Le Courrier du Sud",
    type: "Source médiatique hors liste blanche",
    datePublication: "17 janvier 2026",
    dateConsultation: "24 août 2026",
    url: "https://lecourrierdusud.ca/marie-victorin-shawn-lalande-mcclean-prone-un-modele-pour-la-mixite-de-proprietaires/",
    extrait: "Le chef du PAPE prône « un investissement pour la construction massive de maisons en rangée », avec un « effet domino certain sur l'accessibilité aux logements ».",
    theme: "Parti — PAPE / Habitation",
    statut: "horsliste", horsListe: true
  },
  "metro-pmlq": {
    titre: "Christine Dandenault pour le Parti marxiste-léniniste",
    organisme: "Journal Métro (archives 2014)",
    type: "Source médiatique hors liste blanche",
    datePublication: "28 mars 2014",
    dateConsultation: "24 août 2026",
    url: "http://journalmetro.com/local/hochelaga-maisonneuve/actualites/668253/christine-dandenault-pour-le-parti-marxiste-leniniste/",
    extrait: "Programme cité : « pour un État indépendant et souverain du Québec, pour une constitution moderne et le renouveau démocratique, pour une nouvelle direction de l'économie afin de garantir le bien-être du peuple ».",
    theme: "Parti — PMLQ",
    statut: "horsliste", horsListe: true
  },
  "monthetford-umq": {
    titre: "Guillaume Tremblay réélu président de l'UMQ",
    organisme: "MonThetford (média local)",
    type: "Source médiatique hors liste blanche",
    datePublication: "14 mai 2026",
    dateConsultation: "24 août 2026",
    url: "https://monthetford.com/2026-05-14/guillaume-tremblay-reelu-president-de-lumq-et-le-maire-marc-alexandre-brousseau-a-l-executif/",
    excerptHack: true,
    extrait: "Le chef de Présence Québec, Guillaume Tremblay, est maire de Mascouche et président de l'Union des municipalités du Québec.",
    theme: "Parti — Présence Québec",
    statut: "horsliste", horsListe: true
  },
  "ctv-savard": {
    titre: "Bloc Québécois MP Simon-Pierre Savard-Tremblay confirms switch to Parti Québécois",
    organisme: "CTV News / La Presse Canadienne",
    type: "Source médiatique hors liste blanche",
    datePublication: "29 mai 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.ctvnews.ca/montreal/article/bloc-quebecois-mp-simon-pierre-savard-tremblay-confirms-switch-to-parti-quebecois/",
    extrait: "Le député fédéral Simon-Pierre Savard-Tremblay quitte le Bloc québécois pour être candidat du Parti québécois aux élections provinciales.",
    theme: "Parti — PQ / Candidatures",
    statut: "horsliste", horsListe: true
  }
});

/* ----- Sites officiels découverts pour des partis mineurs ----- */
(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));

  parId["bloc-pot"].siteOfficiel = "https://www.blocpot.qc.ca/";
  parId["pmlq"].siteOfficiel = "http://www.pmlq.qc.ca/";
  parId["pcq-communiste"].siteOfficiel = "https://particommunisteduquebec.ca/";
  parId["quebec-innovant"].siteOfficiel = "https://www.quebecinnovant.org/";

  /* ----- Descriptions documentées (structure identique) ----- */
  parId["bloc-pot"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti monotématique fondé en 1998 autour de la légalisation et de la décriminalisation du cannabis : « Nous travaillons pour que toutes les charges relatives au cannabis soient enlevées du Code criminel et pour que cesse l'ostracisme envers ceux qui consomment de la marijuana » (propos du chef rapportés en 2018).",
    sourceId: "latribune-blocpot"
  };
  parId["parti-nul"].description = {
    formulation: "Selon Radio-Canada :",
    texte: "« Son programme est simple : faire compter les bulletins de vote annulés. » Le parti encourage les électeurs qui ne se reconnaissent dans aucun parti à exprimer un vote nul comptabilisé.",
    sourceId: "rc-parti-nul"
  };
  parId["parti-libertarien"].description = {
    formulation: "Selon Radio-Canada :",
    texte: "Formation qui « veut réduire au minimum la taille de l'État » et « réduire le taux d'imposition de façon maximale », selon les propos de son chef rapportés par Radio-Canada.",
    sourceId: "rc-libertarien"
  };
  parId["presence-quebec"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti dirigé par Guillaume Tremblay, maire de Mascouche et président de l'Union des municipalités du Québec. Le programme détaillé n'a pas été trouvé dans les sources consultées.",
    sourceId: "monthetford-umq"
  };
  parId["quebec-innovant"].description = {
    formulation: "Selon le site officiel du parti :",
    texte: "« Un nouveau parti politique qui propose une réelle alternative à la façon de faire de la politique », visant « la transformation du système politique pour rendre notre démocratie plus représentative, participative et saine ».",
    sourceId: "quebecinnovant-site"
  };
  parId["ppq"].description = {
    formulation: "Selon les sources consultées (propos rapportés) :",
    texte: "Parti créé en janvier 2026 par Sylvain Pariseau, ancien candidat du Parti populaire du Canada; il entend inscrire à sa plateforme la lutte contre l'« immigration de masse » et remet en avant des positions anti-vaccination. Ces positions sont rapportées par des sources hors liste blanche : vérification requise.",
    sourceId: "jdq-ppq"
  };
  parId["parti-culinaire"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti fondé en 2018 par le chef Jean-Louis Thémis, visant une « gastronocratie » : créer un Ministère de la Gastronomie, exempter de TVQ les restaurants artisanaux, améliorer les repas dans les hôpitaux et les écoles.",
    sourceId: "wiki-culinaire"
  };
  parId["pcq-communiste"].description = {
    formulation: "Selon le site officiel du parti :",
    texte: "Le parti défend que « la lutte des classes demeure l'élément central de la politique québécoise »; en juillet 2026, son secrétaire national Adrien Welsh a exigé « la fin de l'économie de guerre » (conférence de presse avec le Parti communiste du Canada).",
    sourceId: "communiste-site"
  };
  parId["paq-quebec-debout"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Le Parti accès propriété et équité prône « un investissement pour la construction massive de maisons en rangée » afin d'améliorer l'accès à la propriété (propos du chef rapportés en janvier 2026).",
    sourceId: "courrierdusud-pape"
  };
  parId["pmlq"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti d'orientation marxiste-léniniste; programme cité : « pour un État indépendant et souverain du Québec, pour une constitution moderne et le renouveau démocratique, pour une nouvelle direction de l'économie afin de garantir le bien-être du peuple ».",
    sourceId: "metro-pmlq"
  };
  parId["democratie-directe"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti dont l'orientation déclarée est la démocratie directe (références encyclopédiques; hors liste blanche : vérification requise).",
    sourceId: "wiki-liste-2026"
  };
  parId["equipe-autonomiste"].description = {
    formulation: "Selon les sources consultées :",
    texte: "Parti dont l'orientation déclarée est l'autonomisme québécois (références encyclopédiques; hors liste blanche : vérification requise).",
    sourceId: "wiki-liste-2026"
  };

  /* ----- Engagements documentés supplémentaires ----- */
  const E = (theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut) => ({
    theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut
  });

  parId["caq"].engagements = (parId["caq"].engagements || []).concat([
    E("economie-cout", "Coût de la vie : « priorité numéro un »",
      "En précampagne, la CAQ axe ses messages sur le coût de la vie, la sécurité économique et l'écoute des citoyens; objectif affiché : « alléger le fardeau des Québécois ». Annonce gouvernementale du remboursement de la « taxe de bienvenue » (environ 100 M$; environ 50 $ par ménage selon TVA). Sources hors liste blanche : vérification requise.",
      "« Alléger le fardeau des Québécois » (formulation rapportée)", "Non précisé", "Environ 100 M$ (selon TVA, à confirmer)", "jdq-frechette", "10 août 2026", "horsliste"),
    E("habitation", "Plan national de lutte contre l'itinérance",
      "La CAQ s'engage à élaborer un plan national de lutte contre l'itinérance; 28 M$ annoncés pour trois régions (Outaouais, Capitale-Nationale, Montréal); élargissement du Programme de supplément au loyer; engagement annuel d'un « minimum » de 4000 personnes sorties de la rue. Source hors liste blanche : vérification requise.",
      "Non précisé", "Engagements de campagne annoncés", "28 M$ (selon La Presse, à confirmer)", "lp-itinerance", "15 août 2026", "horsliste")
  ]);

  parId["pq"].engagements = (parId["pq"].engagements || []).concat([
    E("sante", "Abolition de Santé Québec : économies de 40 à 100 M$ par année",
      "Premier volet du plan santé (21 août 2026) : abolir Santé Québec et réinvestir les sommes économisées (au moins 40 M$, voire jusqu'à 100 M$ par année selon La Presse) dans les soins directs, dont le renforcement de la première ligne via les CLSC.",
      "Réinvestir dans les soins directs à la population", "Non précisé", "40 à 100 M$/an d'économies (chiffre rapporté par La Presse; communiqué officiel pour l'abolition)", "src-pq", "21 août 2026", "officiel"),
    E("securite", "Itinérance : moderniser la Loi sur l'aide aux personnes et aux familles",
      "Selon La Presse (hors liste blanche) : améliorer l'accès et bonifier les ressources en toxicomanie, moderniser la Loi sur l'aide aux personnes et aux familles, encourager la cohabitation sociale et réduire la judiciarisation des personnes en situation d'itinérance.",
      "Non précisé", "Non précisé", "Non précisé", "lp-itinerance", "15 août 2026", "horsliste")
  ]);
  parId["pq"].autreDocumente = {
    texte: "Candidature : le député fédéral Simon-Pierre Savard-Tremblay a annoncé le 29 mai 2026 qu'il briguerait l'investiture du PQ (source hors liste blanche). Slogan national : « Le choix de la confiance ». Engagement : ne pas tenir de référendum tant que Donald Trump sera président.",
    sourceId: "ctv-savard"
  };

  parId["pcq"].engagements = (parId["pcq"].engagements || []).concat([
    E("fiscalite", "Déficit zéro en quatre ans; gel des embauches; fonction publique réduite de 5,6 %/an par attrition",
      "Selon Noovo (hors liste blanche) : les mesures fiscales ne seront enclenchées qu'une fois le déficit zéro atteint en quatre ans; gel permanent des embauches et réduction de la fonction publique par attrition.",
      "Déficit zéro en quatre ans (selon le compte rendu)", "Quatre ans", "Non précisé", "noovo-pcq", "19 août 2026", "horsliste"),
    E("economie-energie", "Infrastructures : 75-80 % des investissements au maintien; PPP; retrait du marché du carbone",
      "Selon Noovo (hors liste blanche) : faire passer la part des investissements de maintien d'actifs de 65 % à 75-80 %; seules les infrastructures « à fort impact économique » verraient le jour; exploration de PPP « bien encadrés »; retrait du marché du carbone.",
      "Résorber le déficit de maintien des actifs (40 G$ selon le compte rendu)", "Non précisé", "Non précisé", "noovo-pcq", "19 août 2026", "horsliste"),
    E("habitation", "Libéraliser la construction; bonifier l'aide aux locataires à revenus modestes",
      "Selon Noovo et Le Devoir : faciliter l'accès à la propriété en libéralisant la construction; réviser la « surréglementation »; bonifier l'aide existante pour les locataires à revenus modestes.",
      "Non précisé", "Non précisé", "Non précisé", "ledevoir-pcq2", "19 août 2026", "officiel"),
    E("economie-cout", "Financer directement les enfants plutôt que les services de garde subventionnés",
      "Selon Le Journal de Québec (hors liste blanche) : le PCQ propose de financer directement les enfants plutôt que les services de garde subventionnés.",
      "Non précisé", "Non précisé", "Non précisé", "jdq-pcq", "19 août 2026", "horsliste"),
    E("sante", "Abolir Santé Québec (comme le PQ, selon le compte rendu)",
      "Selon Le Journal de Québec (hors liste blanche) : « Comme le Parti québécois, le PCQ abolirait Santé Québec afin de réduire la bureaucratie »; accroître les soins à domicile.",
      "Réduire la bureaucratie (formulation rapportée)", "Non précisé", "Non précisé", "jdq-pcq", "19 août 2026", "horsliste"),
    E("ressources", "Régime forestier révisé dès la première année; redevances accrues aux territoires",
      "Selon Le Devoir : réviser le régime forestier dès la première année d'un éventuel mandat; augmenter les redevances versées aux territoires qui exploitent les ressources; sommet du monde municipal; faciliter regroupements et défusions.",
      "Non précisé", "Première année d'un éventuel mandat (régime forestier)", "Non précisé", "ledevoir-pcq2", "19 août 2026", "officiel")
  ]);

  parId["pvq"].engagements = (parId["pvq"].engagements || []).concat([
    E("habitation", "Baisse des loyers de 5 % par année pendant quatre ans",
      "Première priorité 2026 annoncée sur le site officiel du parti.",
      "Non précisé", "Quatre ans", "Non précisé", "src-pvq2026", "Annonces 2026", "officiel"),
    E("economie-cout", "Réseau public d'épiceries « Alimentation Québec »",
      "Deuxième priorité 2026 : entre 150 et 250 magasins publics, budget de 10 G$ (selon MonThetford, hors liste blanche), livraison gratuite, approvisionnement local, mêmes prix dans les régions nordiques.",
      "Réduire le prix du panier d'épicerie de 25 à 30 % (formulation du parti)", "Non précisé", "10 G$ (selon MonThetford, à confirmer)", "src-pvq2026", "Annonces 2026", "officiel"),
    E("sante", "Soins dentaires et optométriques gratuits",
      "Proposition présentée par le chef et une candidate, selon le blogue officiel.",
      "Non précisé", "Non précisé", "Non précisé", "src-pvq2026", "Annonces 2026", "officiel"),
    E("securite", "Décriminalisation de toutes les drogues et réduction des risques",
      "Proposition présentée devant un site d'injection supervisée, selon le blogue officiel.",
      "Non précisé", "Non précisé", "Non précisé", "src-pvq2026", "Annonces 2026", "officiel"),
    E("transports", "Gratuité du transport en commun",
      "Proposition présentée à Saguenay (25 M$ pour la STS, selon le blogue officiel).",
      "Non précisé", "Non précisé", "Non précisé", "src-pvq2026", "Annonces 2026", "officiel")
  ]);

  parId["climat-quebec"].engagements = (parId["climat-quebec"].engagements || []).concat([
    E("economie-energie", "S'opposer au projet TES Canada",
      "Engagement officiel du 3 avril 2026 : « utiliser toutes les tribunes et tous les moyens à sa disposition pour que le projet TES Canada ne voie pas le jour ».",
      "Protéger le territoire, la mission d'Hydro-Québec et l'intérêt collectif (formulation du parti)", "Non précisé", "Non précisé", "climat-tes", "3 avril 2026", "officiel"),
    E("transports", "Transport en commun local et régional gratuit",
      "Proposition attribuée à la cheffe (source hors liste blanche, propos de 2023 : à revalider pour 2026).",
      "Réduire les GES et l'utilisation de l'automobile (formulation rapportée)", "Non précisé", "Non précisé", "pressegauche-climat", "2023 (à revalider)", "horsliste"),
    E("environnement", "Conversion des chauffages au gaz vers l'électricité ou la géothermie",
      "Proposition attribuée à la cheffe (source hors liste blanche, propos de 2023 : à revalider pour 2026), avec aide financière gouvernementale facile d'accès.",
      "Réduire les GES des secteurs résidentiels, commerciaux et industriels (formulation rapportée)", "Non précisé", "Non précisé", "pressegauche-climat", "2023 (à revalider)", "horsliste")
  ]);

  parId["bloc-pot"].engagements = [
    E("securite", "Retirer du Code criminel les charges relatives au cannabis",
      "« Nous travaillons pour que toutes les charges relatives au cannabis soient enlevées du Code criminel et pour que cesse l'ostracisme envers ceux qui consomment de la marijuana » (propos du chef rapportés en 2018; hors liste blanche).",
      "Non précisé", "Non précisé", "Non précisé", "latribune-blocpot", "2018", "horsliste")
  ];
  /* Parti nul : engagement documenté (Radio-Canada) */
  parId["parti-nul"].engagements = [
    E("securite", "Faire compter les bulletins de vote annulés",
      "« Son programme est simple : faire compter les bulletins de vote annulés » (Radio-Canada, 2018).",
      "Comptabiliser les votes annulés", "Non précisé", "Non précisé", "rc-parti-nul", "28 août 2018", "media")
  ];
  parId["parti-libertarien"].engagements = [
    E("fiscalite", "Réduire au minimum la taille de l'État et le taux d'imposition",
      "« Est-ce que ça vous tente [...] de réduire cette patente-là qu'est devenu l'État québécois? De réduire la bureaucratie, réduire le taux d'imposition de façon maximale » (propos du chef, Radio-Canada 2022).",
      "Non précisé", "Non précisé", "Non précisé", "rc-libertarien", "15 septembre 2022", "media")
  ];
  parId["quebec-innovant"].engagements = [
    E("securite", "Transformer le système politique (démocratie plus représentative et participative)",
      "Selon le site officiel : « La transformation du système politique pour rendre notre démocratie plus représentative, participative et saine »; le parti est né d'un constat de sous-représentation (Le Devoir 2023).",
      "Non précisé", "Non précisé", "Non précisé", "quebecinnovant-site", "Consulté le 24 août 2026", "officiel")
  ];
  parId["ppq"].engagements = [
    E("immigration", "Inscrire la lutte contre l'« immigration de masse » à la plateforme (propos rapportés)",
      "Selon Le Journal de Québec (hors liste blanche) : « Les Québécois se font envahir. Il y a beaucoup trop de monde qui rentre. » Le parti remet aussi en avant des positions anti-vaccination. Vérification requise.",
      "Non précisé", "Non précisé", "Non précisé", "jdq-ppq", "10 janvier 2026", "horsliste")
  ];
  parId["parti-culinaire"].engagements = [
    E("agriculture", "« Gastronocratie » : Ministère de la Gastronomie, TVQ artisanale, repas améliorés",
      "Selon les références encyclopédiques (hors liste blanche) : créer un Ministère de la Gastronomie; exempter de TVQ les restaurants artisanaux; améliorer les repas dans les hôpitaux, écoles et maisons de retraite; fin du commerce le dimanche.",
      "Non précisé", "Non précisé", "Non précisé", "wiki-culinaire", "Consulté le 24 août 2026", "horsliste")
  ];
  parId["pcq-communiste"].engagements = [
    E("economie", "Fin de l'« économie de guerre »; contre l'austérité",
      "Conférence de presse du 29 juillet 2026 (organisation sœur fédérale) contre le budget militaire fédéral; le site officiel défend une société socialiste.",
      "Non précisé", "Non précisé", "Non précisé", "communiste-ca", "31 juillet 2026", "officiel")
  ];
  parId["paq-quebec-debout"].engagements = [
    E("habitation", "Construction massive de maisons en rangée",
      "Le chef prône « un investissement pour la construction massive de maisons en rangée », avec un « effet domino certain sur l'accessibilité aux logements » (Le Courrier du Sud, hors liste blanche).",
      "Améliorer l'accès à la propriété (formulation rapportée)", "Non précisé", "Non précisé", "courrierdusud-pape", "17 janvier 2026", "horsliste")
  ];
  parId["pmlq"].engagements = [
    E("economie", "« Nouvelle direction de l'économie »; État souverain; constitution moderne",
      "Programme cité par Journal Métro (archives 2014, hors liste blanche) : État indépendant et souverain, constitution moderne, renouveau démocratique, nouvelle direction de l'économie.",
      "Non précisé", "Non précisé", "Non précisé", "metro-pmlq", "2014 (archives)", "horsliste")
  ];
})();

/* ----- Source encyclopédique de recoupement pour les partis mineurs ----- */
SOURCES["wiki-liste-2026"] = {
  titre: "Liste des partis politiques du Québec (article encyclopédique)",
  organisme: "Wikipédia (vérification croisée uniquement)",
  type: "Vérification complémentaire (hors liste blanche)",
  datePublication: "Article modifié en continu (consulté le 24 août 2026)",
  dateConsultation: "24 août 2026",
  url: "https://en.wikipedia.org/wiki/List_of_political_parties_in_Quebec",
  extrait: "Tableau des partis enregistrés avec orientation idéologique déclarée : Bloc pot (légalisation du cannabis), Démocratie directe (démocratie directe), Équipe autonomiste (autonomisme), Parti culinaire (« gastronocratie »), Parti nul (abstentionnisme), PMLQ (marxisme-léninisme), etc.",
  theme: "Recoupement — partis mineurs",
  statut: "horsliste", horsListe: true
};

/* ==========================================================================
   VUE GLOBALE — pour chaque parti, synthèse des 16 thèmes du comparateur.
   null = « Non précisé dans les sources consultées ».
   ========================================================================== */
const VUE_GLOBALE = {
  caq: {
    "Économie": { t: "Coût de la vie « priorité numéro un »; remboursement de la taxe de bienvenue (≈100 M$ selon TVA, à confirmer)", s: "horsliste", src: "jdq-frechette" },
    "Logement": { t: "Plan national de lutte contre l'itinérance; 28 M$ pour 3 régions; élargissement du PSL", s: "horsliste", src: "lp-itinerance" }
  },
  plq: {
    "Santé et services sociaux": { t: "Télémédecine publique; professionnels en régions; reconnaissance des diplômes; soins à domicile", s: "officiel", src: "src-plq" },
    "Éducation": { t: "États généraux en éducation; « revoir le système au complet »", s: "officiel", src: "src-plq" },
    "Économie": { t: "Allègement fiscal des PME; marchés publics ouverts aux PME; accord de réciprocité avec l'Ontario (La Presse, à confirmer)", s: "officiel", src: "src-plq" },
    "Emplois et entreprises": { t: "Entrepreneuriat, rémunération des stages, aide financière aux études (jeunesse)", s: "officiel", src: "plq-jeunesse" },
    "Logement": { t: "100 000 logements par année « à terme »", s: "officiel", src: "src-plq" },
    "Régions": { t: "Décentralisation réelle; nouveau partenariat municipal", s: "officiel", src: "src-plq" },
    "Identité et langue": { t: "Protéger le français; francisation efficace", s: "officiel", src: "src-plq" },
    "Arts, culture, tourisme et numérique": { t: "Culture au cœur du projet de société; rayonnement dans la francophonie", s: "officiel", src: "src-plq" }
  },
  qs: {
    "Logement": { t: "Plafonner les hausses de loyer à l'inflation", s: "officiel", src: "src-qs" },
    "Économie": { t: "Épiceries publiques; plafonnement des marges; taxation des grandes fortunes (5 G$/an)", s: "officiel", src: "src-qs" },
    "Éducation": { t: "Financement de l'école publique via la taxation des grandes fortunes", s: "officiel", src: "src-qs" },
    "Transports et infrastructures": { t: "Tramways Québec/Gatineau; lien structurant Est de Montréal", s: "officiel", src: "src-qs" },
    "Environnement et ressources naturelles": { t: "Transition écologique (mention dans l'énoncé d'orientation)", s: "officiel", src: "src-qs" },
    "Relations avec les peuples autochtones": { t: "Pays à bâtir « avec les Premiers Peuples » (mention)", s: "officiel", src: "src-qs" }
  },
  pq: {
    "Santé et services sociaux": { t: "Abolir Santé Québec; 40 à 100 M$ réinvestis en soins directs; première ligne via CLSC", s: "officiel", src: "src-pq" },
    "Justice": { t: "Réduire la judiciarisation des personnes en itinérance; moderniser la Loi sur l'aide aux personnes et aux familles (à confirmer)", s: "horsliste", src: "lp-itinerance" }
  },
  pcq: {
    "Économie": { t: "Baisses d'impôt « historiques »; déficit zéro en 4 ans; fonction publique −5,6 %/an; taxe de consommation réduite", s: "mixte", src: "noovo-pcq" },
    "Santé et services sociaux": { t: "Abolir Santé Québec; privé « sans frais » si délais déraisonnables; soins à domicile", s: "mixte", src: "jdq-pcq" },
    "Familles": { t: "Politiques natalistes; financer directement les enfants plutôt que les CPE", s: "mixte", src: "jdq-pcq" },
    "Transports et infrastructures": { t: "Maintien d'actifs 75-80 %; infrastructures à fort impact économique; PPP; tramway de Québec opposé", s: "mixte", src: "noovo-pcq" },
    "Environnement et ressources naturelles": { t: "Retrait du marché du carbone; régime forestier révisé en 1re année", s: "mixte", src: "ledevoir-pcq2" },
    "Logement": { t: "Libéraliser la construction; aide bonifiée aux locataires à revenus modestes", s: "mixte", src: "ledevoir-pcq2" },
    "Régions": { t: "Redevances accrues aux territoires; sommet municipal; défusions facilitées", s: "officiel", src: "ledevoir-pcq2" }
  },
  pvq: {
    "Logement": { t: "Baisse des loyers de 5 %/an pendant 4 ans", s: "officiel", src: "src-pvq2026" },
    "Économie": { t: "Épiceries publiques « Alimentation Québec » (10 G$ selon MonThetford, à confirmer)", s: "officiel", src: "src-pvq2026" },
    "Santé et services sociaux": { t: "Soins dentaires et optométriques gratuits", s: "officiel", src: "src-pvq2026" },
    "Transports et infrastructures": { t: "Gratuité du transport en commun", s: "officiel", src: "src-pvq2026" },
    "Justice": { t: "Décriminalisation de toutes les drogues; réduction des risques", s: "officiel", src: "src-pvq2026" }
  },
  "climat-quebec": {
    "Transports et infrastructures": { t: "Transport en commun local et régional gratuit (propos 2023, à revalider)", s: "horsliste", src: "pressegauche-climat" },
    "Environnement et ressources naturelles": { t: "Urgence climatique; conversion gaz → électricité/géothermie (à revalider); opposition à TES Canada", s: "mixte", src: "climat-tes" }
  },
  pacq: {
    "Économie": { t: "Programme de réductions d'impôts 2027-2030", s: "officiel", src: "src-pacq" },
    "Identité et langue": { t: "Bilinguisme; égalité des langues officielles (position déclarée)", s: "officiel", src: "src-pacq" },
    "Relations avec les peuples autochtones": { t: "Droits des Premières Nations; réconciliation (position déclarée)", s: "officiel", src: "src-pacq" }
  },
  "bloc-pot": { "Justice": { t: "Retirer du Code criminel les charges liées au cannabis", s: "horsliste", src: "latribune-blocpot" } },
  "parti-nul": { "Mode de scrutin": { t: "Faire compter les bulletins annulés", s: "media", src: "rc-parti-nul" } },
  "parti-libertarien": { "Économie": { t: "État minimal; imposition réduite « au maximum »", s: "media", src: "rc-libertarien" } },
  "quebec-innovant": { "Mode de scrutin": { t: "Démocratie plus représentative et participative", s: "officiel", src: "quebecinnovant-site" } },
  ppq: { "Immigration": { t: "Opposition à l'« immigration de masse » (propos rapportés, à vérifier)", s: "horsliste", src: "jdq-ppq" } },
  "parti-culinaire": { "Agriculture, pêcheries et alimentation": { t: "« Gastronocratie »; Ministère de la Gastronomie; TVQ artisanale", s: "horsliste", src: "wiki-culinaire" } },
  "pcq-communiste": { "Économie": { t: "Fin de l'« économie de guerre »; société socialiste", s: "officiel", src: "communiste-ca" } },
  "paq-quebec-debout": { "Logement": { t: "Construction massive de maisons en rangée", s: "horsliste", src: "courrierdusud-pape" } },
  pmlq: { "Économie": { t: "« Nouvelle direction de l'économie »; État souverain (archives 2014)", s: "horsliste", src: "metro-pmlq" } },
  "democratie-directe": { "Mode de scrutin": { t: "Démocratie directe (orientation déclarée, à vérifier)", s: "horsliste", src: "wiki-liste-2026" } },
  "equipe-autonomiste": {},
  "presence-quebec": {}
};

/* ----- Cellules du comparateur ajoutées pour la CAQ (sources hors liste blanche) ----- */
(function () {
  const set = (theme, fid, cell) => {
    const b = COMPARATEUR.find((x) => x.theme === theme);
    if (b) b.cellules[fid] = cell;
  };
  set("Économie", "caq", {
    engagement: "Coût de la vie « priorité numéro un »; remboursement de la « taxe de bienvenue » annoncé (environ 100 M$ selon TVA, à confirmer).",
    objectif: "« Alléger le fardeau des Québécois » (formulation rapportée)",
    echeance: "Non précisé dans le document consulté",
    cout: "Environ 100 M$ selon TVA (à confirmer)",
    sourceId: "jdq-frechette", dateDoc: "10 août 2026", statut: "horsliste"
  });
  set("Logement", "caq", {
    engagement: "Plan national de lutte contre l'itinérance; 28 M$ pour trois régions; élargissement du Programme de supplément au loyer.",
    objectif: "Non précisé dans le document consulté",
    echeance: "Engagements de campagne annoncés",
    cout: "28 M$ selon La Presse (à confirmer)",
    sourceId: "lp-itinerance", dateDoc: "15 août 2026", statut: "horsliste"
  });
})();

/* ==========================================================================
   ENRICHISSEMENT no 2 — recherches des 24-25 août 2026 :
   objectif « aucun thème principal vide pour les 8 partis vedettes ».
   ========================================================================== */
Object.assign(SOURCES, {
  "lp-promesses-frechette": {
    titre: "Quelles sont les promesses de Christine Fréchette ?",
    organisme: "La Presse",
    type: "Source médiatique hors liste blanche",
    datePublication: "12 avril 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.lapresse.ca/actualites/politique/2026-04-12/quelles-sont-les-promesses-de-christine-frechette.php",
    extrait: "Finances : détaxer des produits de consommation courante (épicerie); rembourser une part significative des droits de mutation pour premiers acheteurs; réduction du coût des immatriculations; remboursement permanent de la taxe carbone aux producteurs agricoles. Santé : salles d'attente virtuelles, téléconsultation, 1 million d'heures de soins à domicile. Éducation : indexation des budgets au rythme de l'inflation, écoles construites par le privé, extension de la loi 101 à la formation générale aux adultes et à la formation professionnelle. Économie : approvisionnement de l'État auprès d'entreprises québécoises, avantages fiscaux au repreneuriat, analyse du gaz de schiste, abolition temporaire des quotas de véhicules électriques. Autres : rouvrir le PEQ pour deux ans; troisième lien abandonné, nouveau tracé à l'est, privé et péage.",
    theme: "Parti — CAQ / Promesses de la chefferie",
    statut: "horsliste", horsListe: true
  },
  "lactualite-salles": {
    titre: "Des salles d'attente virtuelles pour moderniser l'accès aux soins, annonce Fréchette",
    organisme: "L'actualité",
    type: "Source médiatique hors liste blanche",
    datePublication: "19 juin 2026",
    dateConsultation: "24 août 2026",
    url: "https://lactualite.com/actualites/des-salles-dattente-virtuelles-pour-moderniser-lacces-aux-soins-annonce-frechette/",
    extrait: "Appels d'offres pour des projets pilotes de salles d'attente virtuelles et de téléconsultation (Lanaudière, Capitale-Nationale); mise en service visée d'ici la fin de 2026; engagement pris pendant la course à la chefferie.",
    theme: "Parti — CAQ / Santé",
    statut: "horsliste", horsListe: true
  },
  "pq-plan-enviro": {
    titre: "Le plan environnement du Parti Québécois 2026-2034",
    organisme: "Parti Québécois (site officiel)",
    type: "Source officielle du parti",
    datePublication: "12 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://pq.org/nouvelles/le-plan-environnement-du-parti-quebecois-2026-2034-prendre-ses-responsabilites-senrichir-et-ameliorer-notre-qualite-de-vie/",
    extrait: "« Passe mobilité » à 95 $/mois pour tous les réseaux; rabais VE de 2000 $ reconduit un an puis diminution graduelle sur quatre ans; cible « flexible » de GES de 42,5 % d'ici 2034; budgets carbone quinquennaux; recentrage du Fonds d'électrification; circularité de l'économie à 5 % en un premier mandat; économies d'énergie « prochaine Baie-James » (thermopompes, isolation); économies de 3000 à 4000 $ par année par ménage.",
    theme: "Parti — PQ / Plan environnement",
    statut: "verifie"
  },
  "lp-pq-environnement": {
    titre: "Engagements environnementaux : le PQ mise sur les transports abordables",
    organisme: "La Presse",
    type: "Source médiatique hors liste blanche",
    datePublication: "12 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.lapresse.ca/actualites/politique/2026-08-12/engagements-environnementaux/le-pq-mise-sur-les-transports-abordables.php",
    extrait: "Plan environnement de 50 pages étalé sur huit ans, non chiffré; entretien des infrastructures routières avant d'en ajouter; lutte contre la fraude à l'étiquetage et achat local.",
    theme: "Parti — PQ / Plan environnement",
    statut: "horsliste", horsListe: true
  },
  "ledroit-milliard": {
    titre: "Charles Milliard se présente comme un chef nationaliste, fédéraliste et régionaliste",
    organisme: "Le Droit / Le Nouvelliste",
    type: "Source médiatique hors liste blanche",
    datePublication: "15-16 février 2026",
    dateConsultation: "24 août 2026",
    url: "https://www.ledroit.com/actualites/2026-02-15/le-plq-accueille-avec-engouement-son-nouveau-chef-charles-milliard-HGNO3LW2G5HLREPKIGX24ZZNDM/",
    extrait: "Télémédecine accessible « sept jours sur sept »; « faire de la santé mentale une priorité nationale »; « mettre l'économie au service de la transition environnementale, en faisant de l'innovation verte et de la mobilité durable un levier du développement ».",
    theme: "Parti — PLQ / Santé et environnement",
    statut: "horsliste", horsListe: true
  },
  "lactualite-pcq": {
    titre: "Le PCQ propose de « renouer avec une culture pro-famille »",
    organisme: "L'actualité",
    type: "Source médiatique hors liste blanche",
    datePublication: "19 août 2026",
    dateConsultation: "24 août 2026",
    url: "https://lactualite.com/actualites/le-parti-conservateur-du-quebec-propose-de-renouer-avec-une-culture-pro-famille/",
    extrait: "Quatre priorités : accroître la richesse, augmenter l'offre de soins en santé, redonner de l'oxygène aux familles, renforcer l'autonomie. Soutenir les locataires à revenus modiques via l'Allocation-logement « plutôt que de subventionner du béton » (HLM). La réduction de la fonction publique exclut les réseaux de la santé et de l'éducation.",
    theme: "Parti — PCQ / Plateforme",
    statut: "horsliste", horsListe: true
  },
  "lactualite-qs-loi2": {
    titre: "« Retirez la loi 2 » sur les médecins, somme Ghazal",
    organisme: "L'actualité",
    type: "Source médiatique hors liste blanche",
    datePublication: "8 novembre 2025",
    dateConsultation: "24 août 2026",
    url: "https://lactualite.com/actualites/quebec-solidaire-somme-le-gouvernement-de-la-caq-de-retirer-sa-loi-2-sur-les-medecins/",
    extrait: "Ruba Ghazal exige le retrait de la loi 2 qui change la rémunération des médecins, leur impose des cibles de performance et les menace de sanctions.",
    theme: "Parti — QS / Santé",
    statut: "horsliste", horsListe: true
  },
  "pvq-economie2022": {
    titre: "Programme du PVQ — volet économie et fiscalité (page officielle)",
    organisme: "Parti Vert du Québec",
    type: "Source officielle du parti",
    datePublication: "Programme 2022",
    dateConsultation: "24 août 2026",
    url: "https://www.pvq.qc.ca/2022-05-04/economie-2/",
    extrait: "Paliers d'impôts par tranches de 10 000 $ au-dessus de 120 000 $ (taux combiné maximal 75 %); tripler les impôts provinciaux des grandes entreprises (pas les PME); taxe de 1,5 % sur le capital des institutions financières (500 M$/an) pour financer la gratuité scolaire de la garderie à l'université; taxer le carbone des grandes industries; nationalisation des transports collectifs et de la foresterie sur terres publiques.",
    theme: "Parti — PVQ / Fiscalité et éducation",
    statut: "verifie"
  },
  "climat-programme2022": {
    titre: "Programme de Climat Québec (adopté au congrès de fondation, 23 avril 2022, PDF officiel)",
    organisme: "Climat Québec",
    type: "Source officielle du parti",
    datePublication: "23 avril 2022",
    dateConsultation: "24 août 2026",
    url: "https://climat.quebec/wp-content/uploads/2022/05/Programme-Climat-Que%CC%81bec-2022.pdf",
    extrait: "Mesures contraignantes de réduction des GES industriels (électrification des procédés, fin du mazout résidentiel); « La forêt à la rescousse du climat »; « Mieux d'État » : santé (décentralisation, virage prévention, cliniques d'infirmières style SABSA 24-7 dans tous les CLSC, contrôle public des CHSLD et des cliniques familiales, maintien à domicile), éducation (connaissance de la crise climatique intégrée du primaire au postdoctorat), immigration (réfugiés climatiques, francisation obligatoire style COFI), habitation (logements sociaux selon les besoins régionaux).",
    theme: "Parti — Climat Québec / Programme",
    statut: "verifie"
  }
});

(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));
  const E = (theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut) => ({
    theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut
  });

  /* ----- CAQ ----- */
  parId["caq"].engagements = parId["caq"].engagements.concat([
    E("education", "Éducation : budgets indexés à l'inflation, écoles via le privé, loi 101 étendue",
      "Promesses de la course à la chefferie (La Presse, hors liste blanche) : garantir une croissance des budgets de l'éducation « au minimum au rythme de l'inflation » via un projet de loi; confier au privé la construction, la propriété et l'entretien de nouvelles écoles dont l'État serait locataire; étendre la loi 101 à la formation générale aux adultes et à la formation professionnelle.",
      "Protéger les services aux élèves (formulation rapportée)", "Non précisé", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste"),
    E("sante", "Salles d'attente virtuelles, téléconsultation, +1 M d'heures de soins à domicile",
      "Promesses de la chefferie mises en œuvre par le gouvernement : projets pilotes de salles d'attente virtuelles aux urgences (appels d'offres annoncés en juin 2026, mise en service visée fin 2026), accès accru à la téléconsultation, 1 million d'heures supplémentaires de soins à domicile.",
      "Non précisé", "Projets pilotes d'ici la fin de 2026 (selon L'actualité)", "Non précisé", "lactualite-salles", "19 juin 2026", "horsliste"),
    E("environnement", "Quotas de véhicules électriques abolis temporairement; gaz de schiste à l'étude; taxe carbone remboursée aux agriculteurs",
      "Promesses de la chefferie (La Presse, hors liste blanche) : abolir temporairement les quotas de vente de véhicules électriques imposés aux constructeurs; analyser la possibilité de relancer l'exploration et l'exploitation du gaz de schiste; rembourser en totalité et de façon permanente la taxe carbone payée par les producteurs agricoles.",
      "Non précisé", "Non précisé", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste"),
    E("economie-cout", "Détaxer l'épicerie; taxe de bienvenue pour premiers acheteurs; immatriculations réduites",
      "Promesses de la chefferie (La Presse, hors liste blanche) : détaxer des produits de consommation courante pour réduire la facture d'épicerie; rembourser une part significative des droits de mutation pour les premiers acheteurs et bonifier le Programme d'habitation abordable; retourner aux automobilistes, par une réduction du coût des immatriculations, les revenus supplémentaires de l'essence liés à la guerre en Iran.",
      "Non précisé", "Non précisé", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste"),
    E("fiscalite", "Avantages fiscaux au repreneuriat; carbone remboursé aux agriculteurs",
      "Promesses de la chefferie (La Presse, hors liste blanche) : instaurer des avantages fiscaux pour faciliter le transfert d'entreprises et le repreneuriat; remboursement permanent de la taxe carbone agricole.",
      "Non précisé", "Non précisé", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste"),
    E("transports", "Troisième lien : abandon du tracé actuel, nouveau tracé à l'est, privé et péage",
      "Promesse de la chefferie (La Presse, hors liste blanche) : abandonner l'actuel projet de troisième lien Québec-Lévis, présenter un nouveau tracé à l'est, confier le projet au privé et instaurer un péage.",
      "Non précisé", "Non précisé", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste"),
    E("immigration", "Rouvrir le PEQ pour deux ans avec clause de droits acquis",
      "Promesse de la chefferie (La Presse, hors liste blanche) : rouvrir le Programme de l'expérience québécoise pour deux ans afin d'accorder une clause de droits acquis aux immigrants présents au moment de la fermeture.",
      "Non précisé", "Deux ans", "Non précisé", "lp-promesses-frechette", "12 avril 2026", "horsliste")
  ]);

  /* ----- PLQ ----- */
  parId["plq"].engagements = parId["plq"].engagements.concat([
    E("sante", "Télémédecine 7 jours sur 7; santé mentale « priorité nationale »",
      "Selon Le Droit/Le Nouvelliste (hors liste blanche) : service de télémédecine accessible « sept jours sur sept »; « faire de la santé mentale une priorité nationale ».",
      "Non précisé", "Non précisé", "Non précisé", "ledroit-milliard", "15 février 2026", "horsliste"),
    E("environnement", "Innovation verte et mobilité durable comme leviers de développement",
      "Selon Le Droit/Le Nouvelliste (hors liste blanche) : « mettre l'économie au service de la transition environnementale, en faisant de l'innovation verte et de la mobilité durable un levier du développement ».",
      "Non précisé", "Non précisé", "Non précisé", "ledroit-milliard", "15 février 2026", "horsliste")
  ]);

  /* ----- PQ ----- */
  parId["pq"].engagements = parId["pq"].engagements.concat([
    E("environnement", "Plan environnement 2026-2034 : cible GES 42,5 % d'ici 2034, budgets carbone, circularité 5 %",
      "Selon le site officiel (12 août 2026) : cible « flexible » de réduction des GES de 42,5 % d'ici 2034; budgets carbone quinquennaux; recentrage du Fonds d'électrification et de changements climatiques; indice de circularité de l'économie porté à 5 % en un premier mandat; protection du territoire agricole.",
      "Non précisé", "2026-2034 (mesures étalées sur huit ans)", "Non chiffré dans le document consulté", "pq-plan-enviro", "12 août 2026", "officiel"),
    E("economie-cout", "Économies d'énergie « prochaine Baie-James » : 3000 à 4000 $ par ménage par année",
      "Selon le site officiel : bonification des programmes de rénovation (isolation, thermopompes), récupération de chaleur industrielle, mécanismes de financement innovants; économies directes de 3000 à 4000 $ par année par ménage; achat local et lutte contre la fraude à l'étiquetage.",
      "3000 à 4000 $ d'économies par ménage par année (formulation du parti)", "Non précisé", "Non précisé", "pq-plan-enviro", "12 août 2026", "officiel"),
    E("transports", "« Passe mobilité » à 95 $/mois pour tous les réseaux; rabais VE reconduit",
      "Selon le site officiel : « passe mobilité » donnant accès à tous les réseaux de transport en commun du Québec pour 95 $ par mois; rabais de 2000 $ à l'achat d'un véhicule électrique reconduit un an puis diminution graduelle sur quatre ans; entretien des infrastructures routières existantes priorisé.",
      "Non précisé", "Rabais VE : un an puis quatre ans de diminution", "Non chiffré dans le document consulté", "pq-plan-enviro", "12 août 2026", "officiel")
  ]);

  /* ----- QS ----- */
  parId["qs"].engagements = parId["qs"].engagements.concat([
    E("sante", "Retrait de la loi 2 sur les médecins; réinvestissement en santé mentale et services sociaux",
      "Ruba Ghazal a exigé le retrait de la loi 2 (rémunération des médecins, cibles de performance, sanctions) selon L'actualité (hors liste blanche); le parti propose aussi un réinvestissement dans les services sociaux et la santé mentale (La Presse, hors liste blanche).",
      "Non précisé", "Non précisé", "Non précisé", "lactualite-qs-loi2", "8 novembre 2025", "horsliste")
  ]);

  /* ----- PCQ ----- */
  parId["pcq"].engagements = parId["pcq"].engagements.concat([
    E("habitation", "Allocation-logement bonifiée plutôt que de « subventionner du béton » (HLM)",
      "Selon L'actualité (hors liste blanche) : soutenir les locataires à revenus modiques en investissant dans des programmes existants comme l'Allocation-logement plutôt que de construire des HLM.",
      "Non précisé", "Non précisé", "Non précisé", "lactualite-pcq", "19 août 2026", "horsliste"),
    E("education", "La réduction de la fonction publique exclurait le réseau de l'éducation",
      "Selon L'actualité et La Presse (hors liste blanche) : la cible de réduction de personnel « exclut les réseaux de la santé et de l'éducation » et ne vise que les employés administratifs.",
      "Non précisé", "Non précisé", "Non précisé", "lactualite-pcq", "19 août 2026", "horsliste")
  ]);

  /* ----- PVQ ----- */
  parId["pvq"].engagements = parId["pvq"].engagements.concat([
    E("fiscalite", "Paliers d'impôt resserrés au-dessus de 120 000 $; tripler l'impôt des grandes entreprises",
      "Programme officiel (2022) : paliers d'impôts par tranches de 10 000 $ au-dessus de 120 000 $ (taux combiné maximal 75 %); tripler les impôts provinciaux des grandes entreprises sans hausser ceux des PME; taxe de 1,5 % par année sur le capital des institutions financières.",
      "Plus de 500 M$/an pour financer la gratuité scolaire (formulation du parti)", "Non précisé", "Non précisé", "pvq-economie2022", "Programme 2022", "officiel"),
    E("education", "Gratuité scolaire de la garderie à l'université",
      "Programme officiel (2022) : la taxe sur le capital des institutions financières financerait « la gratuité scolaire, de la garderie jusqu'à l'université ».",
      "Gratuité scolaire (formulation du parti)", "Non précisé", "Voir fiscalité", "pvq-economie2022", "Programme 2022", "officiel"),
    E("environnement", "Taxer le carbone des grandes industries; rationnement des combustibles fossiles; nationalisation de la foresterie publique",
      "Programme officiel (2022) : taxer le carbone émis par les grandes industries, augmentation du prix du carbone et système de rationnement des combustibles fossiles; nationalisation de la foresterie sur les terres publiques.",
      "Non précisé", "Non précisé", "Non précisé", "pvq-economie2022", "Programme 2022", "officiel"),
    E("transports", "Nationalisation de l'ensemble des services de transport en commun",
      "Programme officiel (2022) : « Nationalisation de l'ensemble des services de transport en commun. »",
      "Non précisé", "Non précisé", "Non précisé", "pvq-economie2022", "Programme 2022", "officiel")
  ]);

  /* ----- Climat Québec ----- */
  parId["climat-quebec"].engagements = parId["climat-quebec"].engagements.concat([
    E("environnement", "Mesures contraignantes : électrification industrielle, fin du mazout résidentiel, forêt",
      "Programme officiel (2022) : obliger les industries à réduire drastiquement leurs GES (bilan par usine, efficacité énergétique, remplacement du pétrole et du gaz par l'électricité verte); mettre fin à l'utilisation du mazout pour le chauffage résidentiel; chapitre « La forêt à la rescousse du climat ».",
      "Non précisé", "Premier mandat (formulation du programme)", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel"),
    E("sante", "Décentraliser le réseau; virage prévention; cliniques d'infirmières 24-7 dans tous les CLSC",
      "Programme officiel (2022) : décentraliser le réseau de la santé; cliniques d'infirmières de style « SABSA » 24-7 dans tous les CLSC; reprise du contrôle public des CHSLD et des cliniques familiales; services complets de maintien à domicile; reconnaissance des diplômes des immigrants du secteur de la santé.",
      "Non précisé", "Non précisé", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel"),
    E("education", "Connaissance de la crise climatique intégrée du primaire au postdoctorat",
      "Programme officiel (2022), mesure 5.15 : intégrer à tous les niveaux, du primaire au postdoctorat, une connaissance de la crise climatique.",
      "Non précisé", "Non précisé", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel"),
    E("habitation", "Logements sociaux développés selon les besoins de chaque région",
      "Programme officiel (2022), mesure 5.11 : assurer l'accès à un logement abordable en développant de nouveaux logements sociaux selon les besoins régionaux (Grand Nord, pergélisol, chaleur extrême à Montréal).",
      "Non précisé", "Non précisé", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel"),
    E("immigration", "Statut de réfugiés climatiques; francisation obligatoire « style COFI »",
      "Programme officiel (2022), mesure 5.14 : nouveau système d'accueil; définition internationale de réfugiés climatiques; cours de francisation et d'orientation obligatoires et financés; reconnaissance des diplômes accélérée.",
      "Non précisé", "Non précisé", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel")
  ]);

  /* ----- Vues globales : compléments ----- */
  Object.assign(VUE_GLOBALE.caq, {
    "Éducation": { t: "Budgets indexés à l'inflation (loi); écoles construites par le privé; loi 101 étendue à la FGA et à la FP", s: "horsliste", src: "lp-promesses-frechette" },
    "Santé et services sociaux": { t: "Salles d'attente virtuelles; téléconsultation; +1 M d'heures de soins à domicile", s: "horsliste", src: "lactualite-salles" },
    "Environnement et ressources naturelles": { t: "Quotas VE abolis temporairement; gaz de schiste à l'étude; carbone remboursé aux agriculteurs", s: "horsliste", src: "lp-promesses-frechette" },
    "Transports et infrastructures": { t: "3e lien : abandon du tracé actuel, tracé à l'est, privé, péage", s: "horsliste", src: "lp-promesses-frechette" },
    "Immigration": { t: "PEQ rouvert 2 ans avec clause de droits acquis", s: "horsliste", src: "lp-promesses-frechette" },
    "Familles": { t: "Détaxe de produits courants (épicerie); taxe de bienvenue pour premiers acheteurs", s: "horsliste", src: "lp-promesses-frechette" }
  });
  Object.assign(VUE_GLOBALE.plq, {
    "Environnement et ressources naturelles": { t: "Innovation verte et mobilité durable comme leviers (formulation du chef)", s: "horsliste", src: "ledroit-milliard" }
  });
  Object.assign(VUE_GLOBALE.plq["Santé et services sociaux"] ? {} : VUE_GLOBALE.plq, {});
  VUE_GLOBALE.plq["Santé et services sociaux"] = { t: "Télémédecine 7/7; santé mentale priorité nationale; états généraux en éducation", s: "mixte", src: "ledroit-milliard" };
  Object.assign(VUE_GLOBALE.pq, {
    "Environnement et ressources naturelles": { t: "Plan 2026-2034 : cible GES 42,5 % d'ici 2034; budgets carbone; circularité 5 %", s: "officiel", src: "pq-plan-enviro" },
    "Économie": { t: "Efficacité énergétique « prochaine Baie-James »; 3000-4000 $/an d'économies par ménage", s: "officiel", src: "pq-plan-enviro" },
    "Transports et infrastructures": { t: "Passe mobilité 95 $/mois; rabais VE reconduit 1 an puis 4 ans de diminution", s: "officiel", src: "pq-plan-enviro" }
  });
  Object.assign(VUE_GLOBALE.qs, {
    "Santé et services sociaux": { t: "Retrait de la loi 2 sur les médecins; réinvestissement en santé mentale", s: "horsliste", src: "lactualite-qs-loi2" }
  });
  Object.assign(VUE_GLOBALE.pcq, {
    "Éducation": { t: "Les coupes de fonctionnaires excluraient le réseau de l'éducation (comptes rendus)", s: "horsliste", src: "lactualite-pcq" }
  });
  VUE_GLOBALE.pcq["Logement"] = { t: "Libéraliser la construction; Allocation-logement plutôt que HLM", s: "mixte", src: "lactualite-pcq" };
  Object.assign(VUE_GLOBALE.pvq, {
    "Éducation": { t: "Gratuité scolaire de la garderie à l'université (taxe de 1,5 % sur le capital des banques)", s: "officiel", src: "pvq-economie2022" },
    "Économie": { t: "Paliers d'impôt resserrés >120 k$; tripler l'impôt des grandes entreprises; épiceries publiques", s: "officiel", src: "pvq-economie2022" },
    "Environnement et ressources naturelles": { t: "Carbone industriel taxé; rationnement des fossiles; foresterie publique nationalisée", s: "officiel", src: "pvq-economie2022" },
    "Transports et infrastructures": { t: "Nationalisation de tous les services de transport en commun; gratuité", s: "officiel", src: "pvq-economie2022" }
  });
  Object.assign(VUE_GLOBALE["climat-quebec"], {
    "Santé et services sociaux": { t: "Décentralisation; virage prévention; cliniques d'infirmières 24-7; CHSLD publics", s: "officiel", src: "climat-programme2022" },
    "Éducation": { t: "Crise climatique enseignée du primaire au postdoctorat", s: "officiel", src: "climat-programme2022" },
    "Logement": { t: "Logements sociaux selon les besoins régionaux", s: "officiel", src: "climat-programme2022" },
    "Immigration": { t: "Réfugiés climatiques; francisation obligatoire financée", s: "officiel", src: "climat-programme2022" }
  });
})();

/* ==========================================================================
   ENRICHISSEMENT no 3 — fiscalité et derniers thèmes principaux (24-25 août 2026)
   ========================================================================== */
Object.assign(SOURCES, {
  "jdq-frechette-fiscalite": {
    titre: "Pas de nouvelles baisses de taxes et d'impôt, dit Fréchette",
    organisme: "Le Journal de Québec",
    type: "Source médiatique hors liste blanche",
    datePublication: "7 août 2026",
    dateConsultation: "25 août 2026",
    url: "https://www.journaldequebec.com/2026-08-07/pas-de-baisses-de-taxes-et-impots-dit-frechette",
    extrait: "« Ce n'est pas prévu qu'il y en ait », déclare Christine Fréchette au sujet de nouvelles baisses de taxes et d'impôt durant la campagne; l'article rappelle aussi que le PQ a annoncé en janvier une baisse d'impôt « historique » pour les PME.",
    theme: "Partis — CAQ et PQ / Fiscalité",
    statut: "horsliste", horsListe: true
  },
  "infolanaudiere-pq-erable": {
    titre: "Fardeau fiscal : le Parti Québécois défend les producteurs d'érable du Québec",
    organisme: "Infolaurentides/Infolanaudière (média local)",
    type: "Source médiatique hors liste blanche",
    datePublication: "7 avril 2026",
    dateConsultation: "25 août 2026",
    url: "https://infolanaudiere.ca/fardeau-fiscal-le-parti-quebecois-defend-les-producteurs-derable-du-quebec/",
    extrait: "Le PQ légiférerait pour interdire l'inclusion du contingent acéricole dans la valeur foncière d'une érablière; la proposition s'inscrit dans une série de mesures d'allègement du fardeau fiscal des PME.",
    theme: "Parti — PQ / Fiscalité",
    statut: "horsliste", horsListe: true
  },
  "ledevoir-education-2022": {
    titre: "La priorité égarée (éditorial sur les plateformes 2022)",
    organisme: "Le Devoir",
    type: "Source médiatique de contexte (document 2022 — non confirmé pour 2026)",
    datePublication: "26 septembre 2022",
    dateConsultation: "25 août 2026",
    url: "https://www.ledevoir.com/opinion/editoriaux/758815/engagements-electoraux-la-priorite-egaree",
    extrait: "En 2022, « le Parti québécois et Québec solidaire [ont inscrit] noir sur blanc dans leurs plateformes le grand tabou du réseau scolaire québécois, soit le financement public des écoles privées et la ségrégation causée par les pratiques sélectives ». (Document 2022 : à revalider pour 2026.)",
    theme: "Partis — PQ et QS / Éducation",
    statut: "verifie"
  }
});

(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));
  const E = (theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut) => ({
    theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut
  });

  parId["caq"].engagements.push(
    E("fiscalite", "Pas de nouvelles baisses de taxes ou d'impôt promises pour la campagne",
      "Déclaration du 7 août 2026 (Le Journal de Québec, hors liste blanche) : « Ce n'est pas prévu qu'il y en ait. » Le parti rappelle les baisses d'impôt déjà accordées aux particuliers et aux entreprises.",
      "Préserver les services offerts par l'État (motif rapporté)", "Non précisé", "Non précisé", "jdq-frechette-fiscalite", "7 août 2026", "horsliste")
  );
  parId["plq"].engagements.push(
    E("fiscalite", "Allègement du fardeau fiscal (priorité « Économie » du site officiel)",
      "Selon le site officiel : la priorité Économie « débute par l'allègement de leur fardeau fiscal » (entrepreneurs et PME). Une « révision des taux d'imposition » est aussi évoquée par des commentateurs (source hors liste blanche, à confirmer).",
      "Non précisé", "Non précisé", "Non précisé", "src-plq", "Consulté le 23 août 2026", "officiel")
  );
  parId["pq"].engagements.push(
    E("fiscalite", "Baisse d'impôt « historique » pour les PME (janvier 2026); contingent acéricole exclu de la valeur foncière",
      "Selon Le Journal de Québec (hors liste blanche) : le PQ a annoncé en janvier 2026 une baisse d'impôt « historique » pour les PME. En avril 2026, le PQ propose aussi d'interdire l'inclusion du contingent acéricole dans la valeur foncière des érablières.",
      "Alléger le fardeau fiscal des PME (formulation du parti)", "Non précisé", "Non précisé", "jdq-frechette-fiscalite", "7 août 2026", "horsliste"),
    E("education", "Financement public des écoles privées et pratiques sélectives (position 2022, à revalider pour 2026)",
      "Selon un éditorial du Devoir (2022), la plateforme péquiste de 2022 inscrivait la question du financement public des écoles privées et des pratiques sélectives. Aucun document 2026 équivalent n'a été trouvé dans les sources consultées à ce jour.",
      "Non précisé", "Non précisé", "Non précisé", "ledevoir-education-2022", "26 septembre 2022", "media")
  );
  parId["climat-quebec"].engagements.push(
    E("economie-cout", "Fin du mazout avec aide financière; transport en commun gratuit (mesures réduisant les dépenses des ménages)",
      "Programme officiel (2022) : mettre fin à l'utilisation du mazout pour le chauffage résidentiel (avec soutien) et offrir le transport en commun gratuit; ces mesures réduisent les dépenses des ménages. Voir aussi les propos de 2023 sur la conversion des chauffages (hors liste blanche).",
      "Réduire les dépenses des ménages et les GES (formulation du programme)", "Premier mandat (formulation du programme)", "Non précisé", "climat-programme2022", "23 avril 2022", "officiel")
  );

  Object.assign(VUE_GLOBALE.caq, { "Mode de scrutin": null });
  VUE_GLOBALE.caq["Économie"] = { t: "Coût de la vie priorité no 1; détaxe épicerie; pas de nouvelle baisse d'impôt promise", s: "horsliste", src: "jdq-frechette-fiscalite" };
  Object.assign(VUE_GLOBALE.plq, { "Économie": { t: "Allègement fiscal PME; marchés publics; révision des taux évoquée (à confirmer)", s: "mixte", src: "src-plq" } });
  Object.assign(VUE_GLOBALE.pq, {
    "Éducation": { t: "Question du financement des écoles privées (plateforme 2022, à revalider)", s: "media", src: "ledevoir-education-2022" },
    "Économie": { t: "Efficacité énergétique « Baie-James »; baisse d'impôt PME (janv. 2026)", s: "mixte", src: "jdq-frechette-fiscalite" }
  });
  VUE_GLOBALE["climat-quebec"]["Économie"] = { t: "Fin du mazout avec aide; transport collectif gratuit (dépenses des ménages)", s: "officiel", src: "climat-programme2022" };
})();

/* ==========================================================================
   ENRICHISSEMENT no 4 — Loisir, sport et vie active (plates-formes 2022
   datées + actions gouvernementales 2026) — 25 août 2026.
   ========================================================================== */
Object.assign(SOURCES, {
  "rc-sport-2022": {
    titre: "Sports et loisirs : les besoins en Outaouais cadrent-ils avec les promesses électorales ?",
    organisme: "Radio-Canada",
    type: "Source médiatique de contexte (engagements 2022 — dossier daté)",
    datePublication: "22 septembre 2022",
    dateConsultation: "25 août 2026",
    url: "https://ici.radio-canada.ca/nouvelle/1915092/elections-quebec-2022-sports-loisirs-offres-promesses-partis-politiques",
    extrait: "CAQ : investir 1,5 milliard de dollars pour la rénovation et la construction d'installations sportives et récréatives. PLQ : crédit d'impôt pour activités physiques, artistiques, culturelles ou récréatives porté de 500 $ à 1000 $ par enfant; création d'un ministère du Sport et des Loisirs. PQ : minimum de 30 minutes d'activité physique, motrice ou de loisir par jour du CPE au secondaire; appui aux installations sportives, récréatives et de plein air. PCQ : crédit d'impôt de 500 $ pour les abonnements au gymnase; 30 minutes d'activité par jour.",
    theme: "Loisir et sport — plateformes 2022",
    statut: "verifie"
  },
  "bulletinsportif-2022": {
    titre: "Le sport, qui en fera un enjeu politique ? (relevé des plateformes 2022)",
    organisme: "Le Bulletin sportif (média spécialisé)",
    type: "Source médiatique hors liste blanche (engagements 2022 — dossier daté)",
    datePublication: "15 septembre 2022",
    dateConsultation: "25 août 2026",
    url: "https://bulletinsportif.ca/2022-09-15/le-sport-qui-en-fera-un-enjeu-politique/",
    extrait: "PLQ : gymnase dans toutes les écoles qui le demanderont; accès gratuit à un projet pédagogique particulier (concentration, sport-études) jusqu'à 5000 $; une heure d'activité par jour au primaire. QS : rendre les infrastructures accessibles aux personnes en situation de handicap; reconnaître le travail non rémunéré des bénévoles du sport; programmes particuliers de sport à l'école.",
    theme: "Loisir et sport — plateformes 2022",
    statut: "horsliste", horsListe: true
  },
  "tva-benevolat-2026": {
    titre: "Québec investit 1 M$ pour soutenir le bénévolat en loisir et en sport",
    organisme: "TVA Nouvelles",
    type: "Source médiatique hors liste blanche (action gouvernementale 2026)",
    datePublication: "19 juillet 2026",
    dateConsultation: "25 août 2026",
    url: "https://www.tvanouvelles.ca/2026-07-19/quebec-investit-1-m-pour-soutenir-le-benevolat-en-loisir-et-en-sport",
    extrait: "Investissement d'un million de dollars pour un cadre d'orientation visant à stimuler le bénévolat dans les secteurs du loisir et du sport; 17 projets; soutien aux unités régionales de loisir et de sport (gouvernement CAQ, précampagne).",
    theme: "Loisir et sport — actions 2026",
    statut: "horsliste", horsListe: true
  },
  "monfric-loisirs-2026": {
    titre: "22 millions $ pour les loisirs communautaires",
    organisme: "MonFric",
    type: "Source médiatique hors liste blanche (action gouvernementale 2026)",
    datePublication: "16 juillet 2026",
    dateConsultation: "25 août 2026",
    url: "https://www.monfric.ca/nouvelles/22-millions-pour-les-loisirs-communautaires-voici-ce-que-ca-change-pour-les-quebecois",
    extrait: "Plus de 22 millions de dollars sur trois ans pour 63 centres communautaires de loisir, patros et organismes (annonce de la ministre Kariane Bourassa, gouvernement CAQ, précampagne).",
    theme: "Loisir et sport — actions 2026",
    statut: "horsliste", horsListe: true
  },
  "umq-pafirspa-2026": {
    titre: "Programme d'aide financière aux infrastructures récréatives, sportives et de plein air (PAFIRSPA) — 300 M$",
    organisme: "UMQ (relais d'une annonce gouvernementale)",
    type: "Source médiatique hors liste blanche (action gouvernementale 2026)",
    datePublication: "Annonce du 23 février 2026",
    dateConsultation: "25 août 2026",
    url: "https://umq.qc.ca/publication/appel-a-projets-programme-daide-financiere-aux-infrastructures-recreatives-sportives-et-de-plein-air-pafirspa/",
    extrait: "Enveloppe de 300 millions de dollars pour la construction, la rénovation ou l'amélioration d'infrastructures récréatives, sportives et de plein air; jusqu'à 66 % des dépenses, maximum 20 M$ par projet (gouvernement CAQ).",
    theme: "Loisir et sport — actions 2026",
    statut: "horsliste", horsListe: true
  }
});

(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));
  const E = (theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut) => ({
    theme, titre, detail, objectif, echeance, cout, sourceId, datePublication, statut
  });

  parId["caq"].engagements.push(
    E("loisir", "2026 (actions du gouvernement sortant) : 300 M$ d'infrastructures sportives (PAFIRSPA), 22 M$ pour les loisirs communautaires, 1 M$ pour le bénévolat",
      "Actions annoncées en 2026 par le gouvernement dirigé par la CAQ : PAFIRSPA (300 M$ pour la construction/rénovation d'infrastructures récréatives, sportives et de plein air); 22 M$ sur trois ans pour 63 centres communautaires de loisir; 1 M$ pour le bénévolat en loisir et sport. Sources hors liste blanche : vérification requise.",
      "Non précisé", "2026", "300 M$ + 22 M$ + 1 M$ (selon les comptes rendus)", "umq-pafirspa-2026", "Février-juillet 2026", "horsliste"),
    E("loisir", "Engagement 2022 consigné : 1,5 G$ pour les installations sportives et récréatives",
      "Plateforme 2022 (Radio-Canada, dossier daté du 22 septembre 2022) : investir 1,5 milliard de dollars pour la rénovation et la construction d'installations sportives et récréatives (arénas, terrains de soccer, piscines). Engagement 2022 : non reconfirmé pour 2026 dans les sources consultées.",
      "Non précisé", "Engagement 2022", "1,5 G$ (selon le dossier)", "rc-sport-2022", "22 septembre 2022", "media")
  );
  parId["plq"].engagements.push(
    E("loisir", "Engagements 2022 consignés : ministère du Sport et des Loisirs, crédit d'impôt 1000 $, gymnases scolaires",
      "Plateforme 2022 (Radio-Canada et Le Bulletin sportif, dossiers datés de septembre 2022) : créer un vrai ministère des Sports et des Loisirs; crédit d'impôt pour activités physiques, artistiques, culturelles ou récréatives porté de 500 $ à 1000 $ par enfant; gymnase dans toutes les écoles qui le demanderont; une heure d'activité par jour au primaire; accès gratuit à un projet sport-études jusqu'à 5000 $. Engagements 2022 : non reconfirmés pour 2026 dans les sources consultées.",
      "Non précisé", "Engagements 2022", "Non précisé", "rc-sport-2022", "22 septembre 2022", "media")
  );
  parId["pq"].engagements.push(
    E("loisir", "Engagement 2022 consigné : 30 minutes d'activité physique par jour du CPE au secondaire",
      "Plateforme 2022 (Radio-Canada, dossier daté du 22 septembre 2022) : intégrer un minimum de 30 minutes d'activité physique, motrice ou de loisir par jour du CPE au secondaire; appuyer le développement d'installations sportives, récréatives et de plein air; faciliter l'accès au parascolaire. Engagement 2022 : non reconfirmé pour 2026 dans les sources consultées.",
      "Non précisé", "Engagement 2022", "Non précisé", "rc-sport-2022", "22 septembre 2022", "media")
  );
  parId["pcq"].engagements.push(
    E("loisir", "Engagement 2022 consigné : crédit d'impôt de 500 $ pour les abonnements au gymnase",
      "Plateforme 2022 (Radio-Canada, dossier daté du 22 septembre 2022) : crédit d'impôt de 500 $ pour les abonnements au gymnase; 30 minutes d'activité physique par jour pour les jeunes. Engagement 2022 : non reconfirmé pour 2026 dans les sources consultées.",
      "Non précisé", "Engagement 2022", "Non précisé", "rc-sport-2022", "22 septembre 2022", "media")
  );
  parId["qs"].engagements.push(
    E("loisir", "Engagements 2022 consignés : infrastructures accessibles aux personnes handicapées; reconnaissance des bénévoles du sport",
      "Plateforme 2022 (Le Bulletin sportif, dossier daté du 15 septembre 2022, hors liste blanche) : rendre les infrastructures accessibles aux personnes en situation de handicap; reconnaître le travail non rémunéré des bénévoles du sport; programmes particuliers de sport à l'école. Engagements 2022 : non reconfirmés pour 2026 dans les sources consultées.",
      "Non précisé", "Engagements 2022", "Non précisé", "bulletinsportif-2022", "15 septembre 2022", "horsliste")
  );

  Object.assign(VUE_GLOBALE.caq, { "Loisir, sport et vie active": { t: "2026 : PAFIRSPA 300 M$, 22 M$ loisirs communautaires, 1 M$ bénévolat; 2022 : 1,5 G$ infrastructures", s: "horsliste", src: "umq-pafirspa-2026" } });
  Object.assign(VUE_GLOBALE.plq, { "Loisir, sport et vie active": { t: "2022 : ministère du Sport et des Loisirs; crédit 1000 $; gymnases scolaires", s: "media", src: "rc-sport-2022" } });
  Object.assign(VUE_GLOBALE.pq, { "Loisir, sport et vie active": { t: "2022 : 30 min d'activité physique/jour du CPE au secondaire", s: "media", src: "rc-sport-2022" } });
  Object.assign(VUE_GLOBALE.pcq, { "Loisir, sport et vie active": { t: "2022 : crédit d'impôt 500 $ (gymnase)", s: "media", src: "rc-sport-2022" } });
  Object.assign(VUE_GLOBALE.qs, { "Loisir, sport et vie active": { t: "2022 : infrastructures accessibles; reconnaissance des bénévoles", s: "horsliste", src: "bulletinsportif-2022" } });
})();

/* ==========================================================================
   ENRICHISSEMENT no 5 — Climat Québec : vie active et fiscalité (programme
   officiel 2022, mesures 2.10 et 2.12) — 25 août 2026.
   ========================================================================== */
(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));
  parId["climat-quebec"].engagements.push({
    theme: "loisir",
    titre: "Encourager le transport actif à vélo et à pied (mesure 2.10)",
    detail: "Programme officiel (2022), mesure 2.10 : « Mettra en place un maximum de mesures pour encourager le transport actif à vélo et à pied. »",
    objectif: "Réduire l'utilisation de l'automobile (formulation du programme)",
    echeance: "Premier mandat (formulation du programme)",
    cout: "Non précisé",
    sourceId: "climat-programme2022",
    datePublication: "23 avril 2022",
    statut: "officiel"
  });
  parId["climat-quebec"].engagements.push({
    theme: "fiscalite",
    titre: "Taxe de vente sur les véhicules modulée selon les GES émis (mesure 2.12)",
    detail: "Programme officiel (2022), mesure 2.12 : « Révisera la taxe de vente sur les véhicules afin de la moduler en fonction des GES émis tout en gardant la même assiette fiscale. »",
    objectif: "Assiette fiscale inchangée (formulation du programme)",
    echeance: "Premier mandat (formulation du programme)",
    cout: "Assiette fiscale constante",
    sourceId: "climat-programme2022",
    datePublication: "23 avril 2022",
    statut: "officiel"
  });
  Object.assign(VUE_GLOBALE["climat-quebec"], {
    "Loisir, sport et vie active": { t: "Transport actif à vélo et à pied encouragé (mesure 2.10)", s: "officiel", src: "climat-programme2022" },
    "Finances publiques et gestion de la dette": null
  });
  VUE_GLOBALE["climat-quebec"]["Mode de scrutin"] = null;
})();

/* ==========================================================================
   ENRICHISSEMENT no 6 — PaCQ : éducation (position documentée sur la
   loi 96/loi 14 et les établissements d'enseignement anglophones).
   ========================================================================== */
Object.assign(SOURCES, {
  "wiki-pacq": {
    titre: "Canadian Party of Quebec (article encyclopédique)",
    organisme: "Wikipédia (vérification croisée)",
    type: "Vérification complémentaire (hors liste blanche)",
    datePublication: "Article modifié en continu (consulté le 25 août 2026)",
    dateConsultation: "25 août 2026",
    url: "https://en.wikipedia.org/wiki/Canadian_Party_of_Quebec",
    extrait: "Le parti défend le « Canadian exceptionalism », l'abolition du nationalisme politique et la protection des droits individuels; il a appelé à limiter le recours à la clause dérogatoire (CPAC). 21 candidats annoncés au congrès du 21 juin 2026.",
    theme: "Parti — PaCQ",
    statut: "horsliste", horsListe: true
  }
});
(function () {
  const parId = {};
  PARTIS.forEach((p) => (parId[p.id] = p));
  parId["pacq"].engagements.push({
    theme: "education",
    titre: "Défense des droits linguistiques en éducation : rejet des « politiques linguistiques coercitives » (loi 96 / loi 14)",
    detail: "Selon le site officiel (pilier « Droits linguistiques ») : « Défendre l'égalité des langues officielles et rejeter les politiques linguistiques coercitives. » La loi 96 (devenue loi 14) plafonne notamment les effectifs des cégeps anglophones et impose des exigences de français; le parti s'oppose à ces mesures qui touchent les établissements d'enseignement anglophones (position du parti; contexte vérifié par recoupement, hors liste blanche).",
    objectif: "Égalité des langues officielles (formulation du parti)",
    echeance: "Non précisé",
    cout: "Non précisé",
    sourceId: "src-pacq",
    datePublication: "Site consulté le 23 août 2026",
    statut: "officiel"
  });
  parId["pacq"].autreDocumente = {
    texte: "Le parti demande de limiter le recours à la clause dérogatoire (conférence à la tribune de presse parlementaire, reprise par CPAC et Wikipédia, hors liste blanche) et affirme avoir présenté 21 candidats au congrès du 21 juin 2026.",
    sourceId: "wiki-pacq"
  };
  Object.assign(VUE_GLOBALE.pacq, {
    "Éducation": { t: "Rejet des politiques linguistiques coercitives (loi 96/14) touchant les établissements anglophones", s: "officiel", src: "src-pacq" },
    "Identité et langue": { t: "Bilinguisme officiel; égalité des langues; limites à la clause dérogatoire", s: "mixte", src: "wiki-pacq" }
  });
})();

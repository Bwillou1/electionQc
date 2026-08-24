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
    url: "site/images/ (hero.jpg, fond-*.jpg)",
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

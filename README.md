# electionQc — Guide des élections québécoises 2026

Site web francophone, documentaire et strictement neutre, destiné à aider les citoyens à consulter les positions publiques des partis politiques québécois en vue de l'élection générale du **5 octobre 2026** (date communiquée par Élections Québec; une élection anticipée demeure possible).

## Principes

- Aucune recommandation de vote, aucun score, aucun classement, aucun langage partisan.
- Chaque information politique renvoie à une fiche de source (titre, organisme, type, dates de publication et de consultation, URL, extrait justificatif, statut de vérification).
- Ce qui n'est pas trouvé est affiché tel quel : « Information non précisée dans les sources consultées. »
- Les partis sont présentés selon une structure identique, en ordre alphabétique (aucun ordre fondé sur la popularité).
- Les images sont créditées; les images générées par IA sont identifiées; aucune photographie de chef ni logo de parti n'est reproduit (conditions d'utilisation non vérifiées).

## Contenu

Le site statique (HTML/CSS/JS, sans dépendance externe) est à la racine du dépôt et publié sur GitHub Pages :

- **Adresse publique : https://bwillou1.github.io/electionQc/**
- `index.html` — coquille de l'application (menu latéral, réglages, avertissement général, pied de page).
- `css/styles.css` — design system inspiré des principes Material 3 (identité visuelle originale), thème clair/sombre, styles d'impression.
- `js/data.js` — données : registre des 20 partis provinciaux autorisés (Élections Québec, consulté le 23 août 2026), sources, engagements documentés, comparateur, licences.
- `js/app.js` — routeur, rendu, mode normal/avancé, accessibilité (clavier, lecteurs d'écran), modales de crédits et de sources, signalement d'erreur.
- `images/` — image principale et arrière-plans générés par IA (crédités comme tels).
- `.nojekyll` — désactive Jekyll pour que GitHub Pages serve le site tel quel.

GitHub Pages est configuré pour déployer la racine de la branche `arena/01a03104-electionqc` à chaque poussée.

## Fonctionnalités

- Mode normal / mode avancé (comparateur documentaire de programmes), conservé dans le stockage local.
- Pages : Accueil, Partis politiques, Autres partis (registre complet), Vue globale (synthèse des 16 thèmes pour chacun des 20 partis), Comparateur avancé, Méthodologie, Sources, Signaler une erreur, Licences, À propos.
- Chaque information issue d'une source hors de la liste blanche (médias non référencés, encyclopédies) est affichée avec une icône d'attention « vérification requise » plutôt que d'être omise.
- Recherche et filtres par parti, thème et type de source; impression de fiche; partage sans message prérempli.
- Objectif d'accessibilité : WCAG 2.2 AA.

## Vérification des faits

Les informations factuelles ont été vérifiées le 23 août 2026 auprès d'Élections Québec (registre des partis, calendrier électoral) et des sites officiels des partis. Les sources médiatiques (Radio-Canada, Le Devoir, CTV/La Presse canadienne) ne sont utilisées que pour le contexte et la vérification complémentaire, et sont identifiées comme telles.

## Licence

Code sous licence Apache 2.0 (voir `LICENSE`). Voir la page « Licences » du site pour le détail des ressources.

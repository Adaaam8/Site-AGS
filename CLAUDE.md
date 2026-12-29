# AGS Concept : refonte du site

Site vitrine d'Adam, qui crée des sites pour les **artisans, commerçants et petites entreprises autour de Reims**.
Le site doit : présenter les services, prouver qu'il sait faire un beau site, et faire **réserver un appel de 30 min**.

Réponds en français, de façon directe. Adam apprend le développement : explique chaque choix important en une ou deux phrases simples.

## Sources à lire
- `PLAN.md` : les étapes. **Une seule étape à la fois**, puis arrêt et validation d'Adam.
- `maquette/` : le style validé le 29/12/2026.
  - `accueil.html`, `rendez-vous.html` : structure, textes et styles exacts. Ce sont des références à lire, pas des pages à ouvrir ni du code à copier tel quel.
  - `apercu-*.png` : le rendu attendu, ordinateur et téléphone.

En cas de doute sur le visuel, la maquette fait foi.

## Règles de travail
- Travaille sur la branche `refonte`. Ne pousse jamais sur `main` et ne fusionne pas sans accord explicite d'Adam.
- Avant de modifier : annonce les fichiers touchés. Après : lance `npm run build` et dis ce qui a été testé.
- Un commit par sujet, message en français. Regroupe les réglages visuels au lieu d'un commit par marge.
- Ne change que ce qui est demandé. Si tu vois un autre problème, signale-le.
- N'affiche jamais le contenu de `.env*`. Aucune clé dans le code ni dans Git.
- N'invente ni client, ni avis, ni chiffre, ni résultat. Garde `[À COMPLÉTER]` si une information manque.
- N'ajoute pas de dépendance sans dire pourquoi.

## Technique
- Angular 21 (composants standalone, signals, sans zone.js), TypeScript, Tailwind 3. Entrée : `index.tsx`. Port local : 3000 (`npm run dev`).
- Syntaxe `@if` / `@for`, `ChangeDetectionStrategy.OnPush`.
- Vraies adresses avec Angular Router. L'ancien système `activeView` doit disparaître.
- Pages générées au build (`@angular/ssr`, `RenderMode.Prerender`, `outputMode: "static"`). Donc aucun accès direct à `window`, `document` ou `localStorage` au rendu : utiliser `afterNextRender`.
- Couleurs et polices dans `tailwind.config.cjs`, une seule fois. Pas de `!important`, pas de `ViewEncapsulation.None`, pas de code couleur répété dans les composants.
- `tailwind.config.js` et `tailwind.config.cjs` font doublon : garder le `.cjs`.

## Pages
| Adresse | Contenu |
|---|---|
| `/` | Accueil (maquette) |
| `/services` | Les 4 offres en détail |
| `/realisations` | Projets : besoin, site, résultat |
| `/a-propos` | Adam, sa méthode |
| `/rendez-vous` | Agenda Cal.com et contact (maquette) |
| `/mentions-legales`, `/confidentialite` | Pages légales |

Bouton principal partout : prendre rendez-vous, vers `/rendez-vous`.

## Design
| Rôle | Valeur |
|---|---|
| Fond sombre, texte principal | `#0F1923` |
| Orange (fonds, boutons, traits) | `#E06732` |
| Orange pour texte sur fond clair | `#A9441A` |
| Orange pour texte sur fond sombre | `#F08A5B` |
| Fond clair | `#F7F4EF` |
| Fond clair secondaire | `#EBE5DB` |
| Traits sur clair / sur sombre | `#CFC7BA` / `#2C3A48` |
| Texte secondaire sur clair / sur sombre | `#4A4640` / `#D3D8DC` |

- Titres `h1`, `h2` et prix : Cormorant Garamond 500 ou 600. Tout le reste : Syne 400 à 600.
- Texte des boutons orange : `#0F1923`, jamais blanc (contraste insuffisant).
- Largeur maximale 1240 px, marges latérales 24 px, arrondis 6 px (boutons) et 8 px (blocs).
- Chiffres alignés : `font-variant-numeric: lining-nums`.
- Pas d'emoji, de dégradé décoratif, de bandeau défilant ni de carrousel automatique.
- Animations discrètes, coupées avec `prefers-reduced-motion`.

## Ton
« Je », jamais « nous ». Vouvoiement. Phrases courtes, mots de tous les jours. Pas de jargon ni de superlatif (« convertir », « scaler », « premium », « excellence »).

## Offres
Site vitrine dès 650 €, boutique en ligne dès 1 000 €, logo et identité dès 400 €, visibilité Google dès 150 € par mois.
Ne promets aucun délai de résultat en référencement.

## Qualité attendue
- Textes et navigation lisibles sans JavaScript.
- Images en WebP ou AVIF, 200 Ko maximum, avec `width`, `height` et `alt`.
- Contrôle à 390 px et 1440 px, sans défilement horizontal. Zones cliquables d'au moins 44 px.
- Un seul `h1`, un titre et une description propres à chaque page.
- Domaine officiel : `https://ags-concept.com`. Toute mention de `agsconcept.fr` est une erreur.
- Google Tag Manager ne se charge qu'après « Accepter ».

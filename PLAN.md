# Plan de construction

Pour chaque étape : copie le message dans Claude Code, regarde le résultat, puis passe à la suivante.
Le site en ligne ne change pas avant l'étape 7.

Voir le site pendant le travail : `npm run dev`, puis http://localhost:3000

---

## Étape 1 : repartir sur une base propre

> Lis CLAUDE.md et PLAN.md, puis fais uniquement l'étape 1.
> 1. Crée la branche `refonte` à partir de `main` et ajoute CLAUDE.md, PLAN.md et maquette/ dans un premier commit.
> 2. Retire le chatbot : `src/chatbot`, `api/chat.js`, `src/services/firebase.service.ts`, `src/environments`, `CHATBOT_SETUP.md`, les dépendances `firebase` et `@google/generative-ai`, et dans `vercel.json` les blocs `functions` et `env`.
> 3. Sors de Git, sans les effacer du disque, `.angular/` et `.claude/worktrees/`, et ajoute-les à `.gitignore`.
> 4. Supprime `tailwind.config.js` (doublon du `.cjs`).
> 5. Lance `npm install` puis `npm run build` et montre-moi le résultat. Ne pousse rien.

**Validé quand :** la compilation réussit et le site local s'affiche sans chatbot.

## Étape 2 : la structure

> Fais uniquement l'étape 2 du PLAN.
> 1. Mets les couleurs et polices de CLAUDE.md dans `tailwind.config.cjs`.
> 2. Installe Angular Router et crée les 7 adresses du tableau « Pages », avec un en-tête et un pied de page communs tirés de la maquette (menu mobile compris). Les pages pas encore faites affichent seulement leur titre.
> 3. Ajoute `@angular/ssr` et génère toutes les pages au build en mode statique.
> 4. Vérifie que chaque page a son propre fichier HTML dans `dist`, avec son texte lisible sans JavaScript. Adapte `vercel.json` en conséquence.
> 5. Donne à chaque page son titre, sa description et son adresse canonique en `https://ags-concept.com`.

**Validé quand :** `/services` ouvert directement affiche bien Services, et plus l'accueil.

## Étape 3 : l'accueil

> Fais uniquement l'étape 3 : construis l'accueil d'après `maquette/accueil.html` et les aperçus. Découpe-le en composants simples. Reprends le dessin de la boutique en SVG. Compare ton résultat aux aperçus à 390 px et à 1440 px et corrige les écarts.

**Validé quand :** la page ressemble à la maquette sur ordinateur et téléphone, et chaque bouton mène au bon endroit.

## Étape 4 : le rendez-vous

*Avant :* crée un compte Cal.com, relie ton agenda, crée un rendez-vous « Appel découverte » de 15 min avec le téléphone obligatoire, et note son lien.

> Fais uniquement l'étape 4 : construis `/rendez-vous` d'après `maquette/rendez-vous.html`. L'agenda dessiné est une démonstration : à sa place, intègre mon agenda Cal.com ([COLLE TON LIEN]) aux couleurs du site, chargé seulement sur cette page, avec un lien direct s'il ne se charge pas.
> Ajoute dessous un formulaire court pour ceux qui préfèrent écrire : nom, e-mail, besoin, message. Il utilise `api/contact.js`, que tu simplifies pour ces champs : plus de société, code postal ni pays obligatoires, plus de PDF. Échappe les textes saisis avant de les mettre dans les e-mails et ajoute un champ piège contre les robots.

**Validé quand :** un vrai rendez-vous de test arrive dans ton agenda.

## Étape 5 : les autres pages

*Avant :* rassemble les éléments de la liste « À fournir ».

> Fais uniquement l'étape 5 : construis `/services`, `/realisations` et `/a-propos` dans le style de la maquette, avec les contenus que je te donne. Laisse `[À COMPLÉTER]` là où il manque quelque chose et donne-moi la liste.

**Validé quand :** il ne reste aucun `[À COMPLÉTER]` sur ces pages.

## Étape 6 : la conformité et les tests

> Fais uniquement l'étape 6.
> 1. Mets à jour les pages légales : domaine, e-mail, hébergeur, Cal.com et Brevo. Liste-moi ce qui manque.
> 2. Tag Manager ne se charge qu'après « Accepter », et le choix peut être modifié depuis le pied de page.
> 3. Compresse les images selon CLAUDE.md et supprime celles qui ne servent plus.
> 4. Refais `sitemap.xml` avec les vraies adresses et ajoute `robots.txt`.
> 5. Teste tous les liens, le formulaire, le clavier, l'affichage à 390 et 1440 px. Donne-moi un tableau : test, résultat.

**Validé quand :** tout est vert et les mentions légales sont complètes.

## Étape 7 : la mise en ligne

L'offre gratuite de Vercel est réservée à un usage non commercial. Le site passe donc sur Cloudflare Pages.

> Fais uniquement l'étape 7. Consulte la documentation actuelle de Cloudflare Pages.
> 1. Convertis `api/contact.js` en `functions/api/contact.js` : réponse `Response`, variables lues dans `context.env` au lieu de `process.env`.
> 2. Teste en local avec Wrangler.
> 3. Guide-moi pas à pas : création du projet Cloudflare, variables (`BREVO_API_KEY`, `AGS_SENDER_EMAIL`, `AGS_SENDER_NAME`, `AGS_INTERNAL_EMAIL`), test sur l'adresse provisoire.
> 4. Ensuite seulement, explique-moi le changement de domaine chez OVH, sans toucher aux enregistrements MX, SPF et DKIM de ma boîte mail. Attends mon accord avant la fusion dans `main`.

**Validé quand :** ags-concept.com affiche le nouveau site, et contact@ags-concept.com envoie et reçoit toujours.

---

## À fournir par Adam

- [ ] SIRET, nom et adresse de l'entreprise (mentions légales)
- [ ] Portrait
- [ ] Projet 1 : client, métier, besoin, résultat, capture
- [ ] Projet 2 : site offert à une association ou un commerçant
- [ ] Projet 3 : démonstration, présentée comme fictive
- [ ] Confirmer : livraison sous 3 semaines, 3 séries de modifications, 1 mois d'assistance
- [ ] Texte « À propos » relu
- [ ] Lien Cal.com

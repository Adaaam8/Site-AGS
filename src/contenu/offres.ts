/** Une offre. Les prix et les textes sont écrits ici une seule fois, pour l'accueil et la page Services. */
export interface Offre {
  /** Sert d'adresse directe : /services#site-vitrine */
  ancre: string;
  nom: string;
  /** Sans « dès » ni « à partir de », ajoutés à l'affichage. \u00a0 est une espace insécable : le prix reste sur une ligne. */
  prix: string;
  /** Une phrase, pour l'accueil. */
  resume: string;
  /** Deux ou trois phrases, pour la page Services. */
  detail: string;
  inclus: string[];
  /** Ce qui fait varier le prix, ou ce qu'il faut savoir avant de choisir. */
  aSavoir: string;
}

export const SITE_VITRINE: Offre = {
  ancre: 'site-vitrine',
  nom: 'Site vitrine',
  prix: '650\u00a0€',
  resume: 'Un site clair pour présenter votre activité et recevoir des demandes.',
  detail:
    'Vos clients voient ce que vous faites, où vous êtes et comment vous joindre. C’est le bon choix pour un artisan, un commerce ou une petite entreprise qui veut être trouvé et contacté.',
  inclus: [
    'Maquette validée avec vous avant de construire',
    'Site adapté au téléphone, à la tablette et à l’ordinateur',
    'Trois séries de modifications incluses',
    'Mise en ligne et un mois d’assistance',
    'Livraison sous 3 semaines',
  ],
  aSavoir: 'Le prix dépend du nombre de pages et de ce que le site doit permettre de faire.',
};

export const AUTRES_OFFRES: Offre[] = [
  {
    ancre: 'boutique-en-ligne',
    nom: 'Boutique en ligne',
    prix: '1\u00a0000\u00a0€',
    resume: 'Catalogue, paiement sécurisé, livraison ou retrait, et une formation pour gérer vos produits.',
    detail:
      'Vos clients commandent et paient sur votre site, même quand votre commerce est fermé. Je vous montre ensuite comment ajouter un produit, changer un prix et suivre une commande.',
    inclus: [
      'Boutique faite avec Shopify ou WooCommerce, selon votre besoin',
      'Fiches produits et paiement sécurisé',
      'Livraison ou retrait sur place',
      'Formation pour gérer vos produits et vos commandes',
      'Mise en ligne et un mois d’assistance',
      'Livraison sous 4 semaines',
    ],
    aSavoir: 'Le prix dépend du nombre de produits et des modes de livraison.',
  },
  {
    ancre: 'logo-identite',
    nom: 'Logo et identité',
    prix: '400\u00a0€',
    resume: 'Logo, couleurs et typographies, avec un guide simple pour vos cartes, votre enseigne et vos réseaux.',
    detail:
      'On vous reconnaît sur votre enseigne, votre véhicule, vos cartes et votre site. Je vous présente trois propositions, puis je termine celle que vous choisissez.',
    inclus: [
      'Trois propositions de logo au départ',
      'Logo final pour l’impression et pour les écrans',
      'Couleurs et typographies',
      'Guide simple pour vos cartes, votre enseigne et vos réseaux',
      'Fichiers d’origine remis à la fin',
      'Livraison sous 2 semaines',
    ],
    aSavoir: 'Le prix dépend du nombre de supports à préparer.',
  },
  {
    ancre: 'visibilite-google',
    nom: 'Visibilité sur Google',
    prix: '150\u00a0€ par mois',
    resume: 'Fiche Google, textes et réglages techniques, avec un bilan mensuel. Sans engagement.',
    detail:
      'J’aide Google à comprendre ce que vous faites et où vous travaillez, pour que vos clients vous trouvent plus facilement. Chaque mois, vous savez ce que j’ai fait et ce qui a changé.',
    inclus: [
      'Fiche Google complétée et tenue à jour',
      'Textes de vos pages revus avec vous',
      'Réglages techniques du site',
      'Bilan chaque mois, expliqué simplement',
      'Sans engagement : vous arrêtez quand vous voulez',
    ],
    aSavoir: 'Google décide seul de son classement. Je ne vous promets donc ni une position, ni une date.',
  },
];

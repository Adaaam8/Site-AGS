/** Un projet. Les textes sont écrits ici une seule fois, pour l'accueil et la page Réalisations. */
export interface Projet {
  nom: string;
  /** « Boulangerie, Reims » */
  metier: string;
  /** Mention affichée près du titre, par exemple « Projet fictif ». */
  mention?: string;
  besoin: string;
  site: string;
  /** Un fait vérifiable. Absent pour un projet fictif, qui n'a pas de résultat. */
  resultat?: string;
  /** Une phrase, pour l'accueil. */
  resume: string;
  /** Adresse complète du site, avec https:// */
  adresse?: string;
  /** Image WebP ou AVIF de 200 Ko maximum, au format 16/10. À ranger dans src/assets, puis écrire 'assets/nom.webp'. */
  capture?: { fichier: string; largeur: number; hauteur: number; description: string };
}

/** Tout ce qui est entre crochets reste à compléter avec de vraies informations. */
export const PROJETS: [Projet, Projet, Projet] = [
  {
    nom: '[À COMPLÉTER : nom du client]',
    metier: '[À COMPLÉTER : métier, ville]',
    besoin: '[À COMPLÉTER : une phrase]',
    site: '[À COMPLÉTER : une phrase]',
    resultat: '[À COMPLÉTER : un fait vérifiable]',
    resume: '[À COMPLÉTER : le besoin et le résultat, en une phrase]',
  },
  {
    nom: '[À COMPLÉTER : association ou commerce]',
    metier: '[À COMPLÉTER : activité, ville]',
    mention: 'Site offert',
    besoin: '[À COMPLÉTER : une phrase]',
    site: '[À COMPLÉTER : une phrase]',
    resultat: '[À COMPLÉTER : un fait vérifiable]',
    resume: '[À COMPLÉTER : le besoin et le résultat, en une phrase]',
  },
  {
    nom: '[À COMPLÉTER : démonstration pour un artisan]',
    metier: '[À COMPLÉTER : métier choisi]',
    mention: 'Projet fictif',
    besoin: '[À COMPLÉTER : le besoin imaginé, en une phrase]',
    site: '[À COMPLÉTER : une phrase]',
    resume: 'Projet fictif, réalisé pour montrer un exemple de site.',
  },
];

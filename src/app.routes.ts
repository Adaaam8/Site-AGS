import { Route, Routes } from '@angular/router';
import { AProposComponent } from './pages/a-propos/a-propos.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { ConfidentialiteComponent } from './pages/confidentialite/confidentialite.component';
import { IntrouvableComponent } from './pages/introuvable/introuvable.component';
import { MentionsLegalesComponent } from './pages/mentions-legales/mentions-legales.component';
import { RealisationsComponent } from './pages/realisations/realisations.component';
import { ServicesComponent } from './pages/services/services.component';

const pageIntrouvable: Omit<Route, 'path'> = {
  component: IntrouvableComponent,
  title: 'Page introuvable | AGS Concept',
  data: { description: 'Cette page n’existe pas sur le site AGS Concept.', introuvable: true },
};

/**
 * Les adresses du site. « title » et « description » sont ce que Google affiche
 * dans ses résultats ; ils sont écrits dans la page par SeoStrategy.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    component: AccueilComponent,
    title: 'AGS Concept : création de sites internet à Reims',
    data: {
      description:
        'Je crée des sites clairs et rapides pour les artisans, commerçants et petites entreprises autour de Reims. Site vitrine à partir de 650 €.',
    },
  },
  {
    path: 'services',
    component: ServicesComponent,
    title: 'Services et prix | AGS Concept',
    data: {
      description:
        'Site vitrine dès 650 €, boutique en ligne dès 1 000 €, logo et identité dès 400 €, visibilité Google dès 150 € par mois.',
    },
  },
  {
    path: 'realisations',
    component: RealisationsComponent,
    title: 'Réalisations | AGS Concept',
    data: {
      description:
        'Pour chaque projet : le besoin de départ, le site que j’ai construit et ce que cela a changé.',
    },
  },
  {
    path: 'a-propos',
    component: AProposComponent,
    title: 'À propos d’Adam | AGS Concept',
    data: {
      description:
        'Je m’appelle Adam et je crée des sites à Reims. Vous avez un seul interlocuteur, du premier appel à la mise en ligne.',
    },
  },
  {
    path: 'rendez-vous',
    // Chargée seulement quand on l'ouvre : le formulaire et l'agenda n'alourdissent pas les autres pages.
    loadComponent: () => import('./pages/rendez-vous/rendez-vous.component').then((page) => page.RendezVousComponent),
    title: 'Prendre rendez-vous | AGS Concept',
    data: {
      description:
        'Réservez un appel de 30 minutes pour parler de votre site. C’est gratuit et cela ne vous engage à rien.',
    },
  },
  {
    path: 'mentions-legales',
    component: MentionsLegalesComponent,
    title: 'Mentions légales | AGS Concept',
    data: {
      description: 'Qui édite et qui héberge le site AGS Concept, et comment me contacter.',
    },
  },
  {
    path: 'confidentialite',
    component: ConfidentialiteComponent,
    title: 'Confidentialité | AGS Concept',
    data: {
      description:
        'Quelles données le site AGS Concept collecte, à quoi elles servent et comment exercer vos droits.',
    },
  },
  // « 404 » sert à écrire le fichier au build, « ** » attrape toutes les adresses inconnues.
  { path: '404', ...pageIntrouvable },
  { path: '**', ...pageIntrouvable },
];

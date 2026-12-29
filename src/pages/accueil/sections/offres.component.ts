import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Offre {
  nom: string;
  prix: string;
  description: string;
}

@Component({
  selector: 'app-offres',
  templateUrl: './offres.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class OffresComponent {
  /** Ce que comprend le site vitrine. */
  readonly inclus: string[] = [
    'Maquette validée avec vous avant de construire',
    'Site adapté au téléphone, à la tablette et à l’ordinateur',
    'Trois séries de modifications incluses',
    'Mise en ligne et un mois d’assistance',
    'Livraison sous 3 semaines',
  ];

  // \u00a0 est une espace insécable : le prix n'est jamais coupé en deux lignes.
  readonly autresOffres: Offre[] = [
    {
      nom: 'Boutique en ligne',
      prix: 'dès 1\u00a0000\u00a0€',
      description: 'Catalogue, paiement sécurisé, livraison ou retrait, et une formation pour gérer vos produits.',
    },
    {
      nom: 'Logo et identité',
      prix: 'dès 400\u00a0€',
      description:
        'Logo, couleurs et typographies, avec un guide simple pour vos cartes, votre enseigne et vos réseaux.',
    },
    {
      nom: 'Visibilité sur Google',
      prix: 'dès 150\u00a0€ par mois',
      description: 'Fiche Google, textes et réglages techniques, avec un bilan mensuel. Sans engagement.',
    },
  ];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-apercu-realisations',
  templateUrl: './apercu-realisations.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApercuRealisationsComponent {
  /** Adresse du site du projet 1. Tant qu'elle est vide, le lien « Visiter le site » n'est pas cliquable. */
  readonly adresseProjet1: string = '';
}

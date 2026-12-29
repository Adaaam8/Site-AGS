import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTRES_OFFRES, SITE_VITRINE } from '../../../contenu/offres';

@Component({
  selector: 'app-offres',
  templateUrl: './offres.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class OffresComponent {
  readonly vitrine = SITE_VITRINE;
  readonly autresOffres = AUTRES_OFFRES;
}

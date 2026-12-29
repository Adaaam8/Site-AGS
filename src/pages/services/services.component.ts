import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTRES_OFFRES, SITE_VITRINE } from '../../contenu/offres';
import { BandeauRendezVousComponent } from '../../layout/bandeau-rendez-vous.component';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BandeauRendezVousComponent],
})
export class ServicesComponent {
  readonly vitrine = SITE_VITRINE;
  readonly autresOffres = AUTRES_OFFRES;
  readonly offres = [SITE_VITRINE, ...AUTRES_OFFRES];
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJETS } from '../../contenu/projets';
import { BandeauRendezVousComponent } from '../../layout/bandeau-rendez-vous.component';
import { CaptureComponent } from '../../layout/capture.component';

@Component({
  selector: 'app-realisations',
  templateUrl: './realisations.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaptureComponent, BandeauRendezVousComponent],
})
export class RealisationsComponent {
  readonly projets = PROJETS;
}

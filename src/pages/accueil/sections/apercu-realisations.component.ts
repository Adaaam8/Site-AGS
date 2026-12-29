import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJETS } from '../../../contenu/projets';
import { CaptureComponent } from '../../../layout/capture.component';

@Component({
  selector: 'app-apercu-realisations',
  templateUrl: './apercu-realisations.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CaptureComponent],
})
export class ApercuRealisationsComponent {
  readonly principal = PROJETS[0];
  readonly autresProjets = PROJETS.slice(1);
}

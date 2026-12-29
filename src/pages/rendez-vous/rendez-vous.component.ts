import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-rendez-vous',
  templateUrl: './rendez-vous.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RendezVousComponent {}

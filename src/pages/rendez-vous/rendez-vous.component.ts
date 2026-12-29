import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AgendaComponent } from './agenda.component';
import { FormulaireComponent } from './formulaire.component';

@Component({
  selector: 'app-rendez-vous',
  templateUrl: './rendez-vous.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AgendaComponent, FormulaireComponent],
})
export class RendezVousComponent {}

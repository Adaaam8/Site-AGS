import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BandeauRendezVousComponent } from '../../layout/bandeau-rendez-vous.component';
import { MethodeComponent } from '../accueil/sections/methode.component';

@Component({
  selector: 'app-a-propos',
  templateUrl: './a-propos.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MethodeComponent, BandeauRendezVousComponent],
})
export class AProposComponent {}

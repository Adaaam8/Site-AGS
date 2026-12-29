import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccueilComponent {}

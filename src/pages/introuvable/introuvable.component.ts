import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Page 404 : affichée quand l'adresse demandée n'existe pas. */
@Component({
  selector: 'app-introuvable',
  templateUrl: './introuvable.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class IntrouvableComponent {}

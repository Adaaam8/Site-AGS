import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class FooterComponent {
  /** Version allégée : sans l'e-mail ni le téléphone, déjà présents dans la page. */
  readonly allege = input(false);
  readonly annee = new Date().getFullYear();
}

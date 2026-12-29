import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsentementService } from '../consentement/consentement.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class FooterComponent {
  readonly consentement = inject(ConsentementService);

  /** Version allégée : sans l'e-mail ni le téléphone, déjà présents dans la page. */
  readonly allege = input(false);
  readonly annee = new Date().getFullYear();
}

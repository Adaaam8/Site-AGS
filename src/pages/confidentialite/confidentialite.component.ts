import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsentementService } from '../../consentement/consentement.service';

@Component({
  selector: 'app-confidentialite',
  templateUrl: './confidentialite.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class ConfidentialiteComponent {
  readonly consentement = inject(ConsentementService);
}

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BoutiqueComponent } from './boutique.component';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BoutiqueComponent],
})
export class IntroComponent {}

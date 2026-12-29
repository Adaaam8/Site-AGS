import { ChangeDetectionStrategy, Component, ElementRef, afterRenderEffect, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConsentementService } from './consentement.service';

@Component({
  selector: 'app-bandeau-cookies',
  templateUrl: './bandeau-cookies.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class BandeauCookiesComponent {
  readonly consentement = inject(ConsentementService);
  private readonly bandeau = viewChild<ElementRef<HTMLElement>>('bandeau');

  constructor() {
    // Rouvert avec un bouton : le clavier et les lecteurs d'écran vont directement au bandeau.
    afterRenderEffect(() => {
      const bandeau = this.bandeau();
      if (bandeau && this.consentement.rouvert) bandeau.nativeElement.focus();
    });
  }
}

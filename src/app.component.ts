import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { BandeauCookiesComponent } from './consentement/bandeau-cookies.component';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';

/** Cadre commun à toutes les pages : le routeur affiche la page demandée dans <router-outlet>. */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, BandeauCookiesComponent],
})
export class AppComponent {
  /** Sur la page rendez-vous, l'en-tête et le pied de page sont allégés pour ne pas distraire. */
  readonly allege = signal(estPageRendezVous(inject(Location).path()));

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((evenement) => {
        if (evenement instanceof NavigationEnd) this.allege.set(estPageRendezVous(evenement.urlAfterRedirects));
      });
  }
}

function estPageRendezVous(adresse: string): boolean {
  return /^\/rendez-vous(?:[/?#]|$)/.test(adresse);
}

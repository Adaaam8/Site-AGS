import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  IsActiveMatchOptions,
  NavigationEnd,
  NavigationSkipped,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';

interface LienMenu {
  texte: string;
  adresse: string;
  /** Partie de la page à atteindre, par exemple « methode » pour /#methode. */
  ancre?: string;
}

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive],
})
export class HeaderComponent {
  /** Version allégée : le logo et un lien « Accueil », sans menu. */
  readonly allege = input(false);

  readonly liens: LienMenu[] = [
    { texte: 'Réalisations', adresse: '/realisations' },
    { texte: 'Offres et prix', adresse: '/services' },
    { texte: 'Méthode', adresse: '/', ancre: 'methode' },
    { texte: 'À propos', adresse: '/a-propos' },
  ];

  /** Un lien n'est signalé « page actuelle » que si l'adresse et l'ancre sont identiques. */
  readonly correspondanceExacte: IsActiveMatchOptions = {
    paths: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
    fragment: 'exact',
  };

  /** Menu du téléphone : ouvert ou fermé. */
  readonly menuOuvert = signal(false);

  constructor() {
    // Ferme le menu dès qu'on suit un lien, même vers la page déjà affichée (NavigationSkipped).
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((evenement) => {
        if (evenement instanceof NavigationEnd || evenement instanceof NavigationSkipped) {
          this.menuOuvert.set(false);
        }
      });
  }

  basculerMenu(): void {
    this.menuOuvert.update((ouvert) => !ouvert);
  }
}

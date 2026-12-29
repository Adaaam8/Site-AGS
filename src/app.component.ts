import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CookieBannerComponent } from './cookie-banner/cookie-banner.component';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';

/** Cadre commun à toutes les pages : le routeur affiche la page demandée dans <router-outlet>. */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CookieBannerComponent],
})
export class AppComponent {}

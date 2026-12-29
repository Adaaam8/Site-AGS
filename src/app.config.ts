import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { SeoStrategy } from './seo.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    // Nouvelle page : on repart du haut. Lien avec ancre (/#methode) : on descend à la bonne partie.
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    // Réutilise le HTML créé au build au lieu de le redessiner, et rejoue les clics faits trop tôt.
    provideClientHydration(withEventReplay()),
    { provide: TitleStrategy, useExisting: SeoStrategy },
  ],
};

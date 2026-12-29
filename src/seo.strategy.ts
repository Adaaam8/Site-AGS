import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const DOMAINE = 'https://ags-concept.com';

/**
 * À chaque changement de page, écrit le titre, la description et l'adresse canonique
 * définis dans app.routes.ts. L'adresse canonique dit à Google quelle est la version officielle.
 */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(etat: RouterStateSnapshot): void {
    const titre = this.buildTitle(etat) ?? 'AGS Concept';
    const { description = '', introuvable = false } = this.pageActive(etat.root).data;
    const adresse = DOMAINE + etat.url.split(/[?#]/)[0];

    this.title.setTitle(titre);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: titre });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: adresse });

    // La page 404 n'a pas d'adresse officielle, et Google ne doit pas l'enregistrer.
    this.meta.updateTag({ name: 'robots', content: introuvable ? 'noindex' : 'index, follow' });
    if (introuvable) this.document.querySelector('link[rel="canonical"]')?.remove();
    else this.lienCanonique().href = adresse;
  }

  private pageActive(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    return route.firstChild ? this.pageActive(route.firstChild) : route;
  }

  private lienCanonique(): HTMLLinkElement {
    let lien = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!lien) {
      lien = this.document.createElement('link');
      lien.rel = 'canonical';
      this.document.head.appendChild(lien);
    }
    return lien;
  }
}

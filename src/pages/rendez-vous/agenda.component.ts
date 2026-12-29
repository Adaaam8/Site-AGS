import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LIEN_AGENDA } from '../../config';
import { chargerCal, cheminCal } from './cal';

/** Au-delà de ce délai, on met en avant le lien direct vers l'agenda. */
const DELAI_MAX = 12_000;

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgendaComponent {
  readonly lien = LIEN_AGENDA;
  readonly etat = signal<'chargement' | 'pret' | 'echec'>('chargement');

  private readonly zone = viewChild<ElementRef<HTMLElement>>('zone');
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // afterNextRender ne s'exécute que dans le navigateur, jamais pendant le build.
    afterNextRender(() => this.afficherAgenda());
  }

  private afficherAgenda(): void {
    const zone = this.zone()?.nativeElement;
    if (!zone) return;

    const calLink = cheminCal(this.lien);
    if (!calLink) {
      this.etat.set('echec');
      return;
    }

    const enEchec = () => this.etat.set('echec');
    const pret = { action: 'linkReady', callback: () => this.etat.set('pret') };
    const rate = { action: 'linkFailed', callback: enEchec };
    const minuteur = setTimeout(() => this.etat() === 'chargement' && enEchec(), DELAI_MAX);

    const cal = chargerCal(enEchec);
    cal('on', pret);
    cal('on', rate);
    cal('inline', { elementOrSelector: zone, calLink, config: { layout: 'month_view', theme: 'light' } });
    cal('ui', {
      theme: 'light',
      layout: 'month_view',
      cssVarsPerTheme: {
        light: {
          'cal-brand': couleur('--nuit'),
          'cal-brand-emphasis': couleur('--nuit'),
          'cal-brand-text': couleur('--creme'),
          'cal-bg-emphasis': couleur('--jour-libre'),
          'cal-text': couleur('--nuit'),
          'cal-text-emphasis': couleur('--nuit'),
        },
      },
    });

    this.destroyRef.onDestroy(() => {
      clearTimeout(minuteur);
      cal('off', pret);
      cal('off', rate);
    });
  }
}

/** Lit une couleur du site : elles restent définies une seule fois, dans tailwind.config.cjs. */
function couleur(nom: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(nom).trim();
}

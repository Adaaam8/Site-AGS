import { Injectable, afterNextRender, signal } from '@angular/core';
import { arreterTagManager, chargerTagManager } from './tag-manager';

type Choix = 'accepte' | 'refuse';

const CLE = 'ags-cookies';
/** La CNIL conseille de reposer la question au bout de six mois. */
const DUREE = 182 * 24 * 60 * 60 * 1000;

/** Retient le choix du visiteur. Sans réponse, ou après un refus, rien n'est chargé. */
@Injectable({ providedIn: 'root' })
export class ConsentementService {
  readonly bandeauOuvert = signal(false);
  /** Le bouton qui a rouvert le bandeau : le clavier y revient après le choix. */
  private origine: HTMLElement | null = null;

  constructor() {
    afterNextRender(() => {
      const choix = lireChoix();
      if (choix === 'accepte') chargerTagManager();
      this.bandeauOuvert.set(choix === null);
    });
  }

  get rouvert(): boolean {
    return this.origine !== null;
  }

  ouvrir(bouton: EventTarget | null): void {
    this.origine = bouton as HTMLElement | null;
    this.bandeauOuvert.set(true);
  }

  choisir(choix: Choix): void {
    enregistrerChoix(choix);
    this.bandeauOuvert.set(false);
    this.origine?.focus();
    this.origine = null;
    if (choix === 'accepte') chargerTagManager();
    else arreterTagManager();
  }
}

function lireChoix(): Choix | null {
  try {
    const { choix, date } = JSON.parse(localStorage.getItem(CLE) ?? '{}');
    const valide = (choix === 'accepte' || choix === 'refuse') && Date.now() - date < DUREE;
    return valide ? choix : null;
  } catch {
    return null; // stockage bloqué ou illisible : on repose la question
  }
}

function enregistrerChoix(choix: Choix): void {
  try {
    localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
  } catch {
    // Stockage bloqué : le choix vaut pour cette visite seulement.
  }
}

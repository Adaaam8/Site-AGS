import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

type NomChamp = 'nom' | 'email' | 'besoin' | 'message';

@Component({
  selector: 'app-formulaire',
  templateUrl: './formulaire.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
})
export class FormulaireComponent {
  /** La même liste est vérifiée par functions/api/contact.js : modifier les deux ensemble. */
  readonly besoins = [
    'Un site vitrine',
    'Une boutique en ligne',
    'Un logo, une identité',
    'Être visible sur Google',
    'Je ne sais pas encore',
  ];

  readonly formulaire = inject(NonNullableFormBuilder).group({
    nom: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(70)]],
    email: ['', [Validators.required, Validators.pattern(/^\s*[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+\s*$/)]],
    besoin: [this.besoins[0]],
    message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(5000)]],
    complement: [''], // champ piège, caché aux visiteurs
  });

  /** « attente » : la page n'est pas encore active, le bouton ne répondrait pas. */
  readonly etat = signal<'attente' | 'pret' | 'envoi' | 'envoye' | 'echec'>('attente');
  readonly verifie = signal(false);
  readonly emailEnvoye = signal('');

  private readonly page = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly confirmation = viewChild<ElementRef<HTMLElement>>('confirmation');

  constructor() {
    afterNextRender(() => this.etat.set('pret'));
  }

  enErreur(champ: NomChamp): boolean {
    return this.verifie() && this.formulaire.controls[champ].invalid;
  }

  async envoyer(): Promise<void> {
    if (this.etat() === 'envoi') return;
    this.verifie.set(true);
    if (this.formulaire.invalid) {
      const premier = (['nom', 'email', 'message'] as const).find((champ) => this.enErreur(champ));
      this.page.nativeElement.querySelector<HTMLElement>(`#${premier}`)?.focus();
      return;
    }

    this.etat.set('envoi');
    const demande = this.formulaire.getRawValue();
    try {
      const reponse = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(demande),
      });
      const resultat = await reponse.json();
      if (!reponse.ok || !resultat.success) throw new Error('refus');
    } catch {
      // Le texte saisi reste dans le formulaire : rien n'est à retaper.
      this.etat.set('echec');
      return;
    }

    this.emailEnvoye.set(demande.email.trim());
    this.etat.set('envoye');
    afterNextRender(() => this.confirmation()?.nativeElement.focus(), { injector: this.injector });
  }
}

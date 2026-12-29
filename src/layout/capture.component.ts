import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Projet } from '../contenu/projets';

/** Capture d'écran d'un projet, ou un emplacement gris tant qu'elle n'est pas fournie. */
@Component({
  selector: 'app-capture',
  template: `
    @if (projet().capture; as capture) {
      <img
        [src]="capture.fichier"
        [alt]="capture.description"
        [width]="capture.largeur"
        [height]="capture.hauteur"
        loading="lazy"
        class="aspect-[16/10] h-auto w-full object-cover object-top"
      >
    } @else {
      <div class="image-attente aspect-[16/10]">[À COMPLÉTER : capture du projet {{ numero() }}]</div>
    }
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaptureComponent {
  readonly projet = input.required<Projet>();
  readonly numero = input.required<number>();
}

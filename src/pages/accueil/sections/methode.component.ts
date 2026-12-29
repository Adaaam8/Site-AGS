import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Etape {
  titre: string;
  texte: string;
}

@Component({
  selector: 'app-methode',
  templateUrl: './methode.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MethodeComponent {
  readonly etapes: Etape[] = [
    { titre: 'On se parle', texte: '30 minutes pour comprendre votre activité et vos clients.' },
    { titre: 'Vous voyez la maquette', texte: 'Je dessine les pages. Vous les validez avant que je construise.' },
    { titre: 'Je construis', texte: 'Vous suivez l’avancement sur un lien privé et vous me faites vos retours.' },
    { titre: 'Votre site ouvre', texte: 'Je le mets en ligne et je reste disponible pendant un mois.' },
  ];
}

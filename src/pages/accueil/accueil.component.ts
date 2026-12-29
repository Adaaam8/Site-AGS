import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BandeauRendezVousComponent } from '../../layout/bandeau-rendez-vous.component';
import { ApercuRealisationsComponent } from './sections/apercu-realisations.component';
import { IntroComponent } from './sections/intro.component';
import { MethodeComponent } from './sections/methode.component';
import { OffresComponent } from './sections/offres.component';
import { PresentationComponent } from './sections/presentation.component';
import { PublicsComponent } from './sections/publics.component';

/** L'accueil assemble ses parties, dans l'ordre de la maquette. */
@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IntroComponent,
    PublicsComponent,
    ApercuRealisationsComponent,
    OffresComponent,
    MethodeComponent,
    PresentationComponent,
    BandeauRendezVousComponent,
  ],
})
export class AccueilComponent {}

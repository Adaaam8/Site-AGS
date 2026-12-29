import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-publics',
  templateUrl: './publics.component.html',
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublicsComponent {}

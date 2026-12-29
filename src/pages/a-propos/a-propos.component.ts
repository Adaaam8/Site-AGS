import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-a-propos',
  templateUrl: './a-propos.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AProposComponent {}

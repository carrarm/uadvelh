import { Component, ChangeDetectionStrategy } from '@angular/core';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';

@Component({
  selector: 'uav-weapon-editor',
  imports: [WeaponListComponent],
  templateUrl: './weapon-editor.component.html',
  styleUrls: ['./weapon-editor.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeaponEditorComponent {}

import { Component } from '@angular/core';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';

@Component({
  selector: 'uav-weapon-editor',
  imports: [WeaponListComponent],
  templateUrl: './weapon-editor.component.html',
  styleUrl: './weapon-editor.component.scss',
})
export class WeaponEditorComponent {}

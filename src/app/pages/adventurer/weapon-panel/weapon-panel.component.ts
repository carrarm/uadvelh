import { Component, inject } from '@angular/core';
import { CardComponent } from '@components/common/card/card.component';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';

import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';

import { WeaponEditorComponent } from './weapon-editor/weapon-editor.component';

@Component({
  imports: [CardComponent, MatIcon, MatButton, WeaponListComponent],
  selector: 'uav-weapon-panel',
  styleUrl: './weapon-panel.component.scss',
  templateUrl: './weapon-panel.component.html',
})
export class WeaponPanelComponent {
  private readonly dialog = inject(MatDialog);

  protected openEditor(): void {
    this.dialog.open(WeaponEditorComponent);
  }
}

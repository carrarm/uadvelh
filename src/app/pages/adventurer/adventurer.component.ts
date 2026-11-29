import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { DialogComponent } from '@components/common/dialog/dialog.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { CardComponent } from '@components/common/card/card.component';
import { DisciplinePanelComponent } from '@pages/adventurer/discipline-panel/discipline-panel.component';

import { AdventurerStatsComponent } from './adventurer-stats/adventurer-stats.component';
import { WeaponEditorComponent } from './weapon-editor/weapon-editor.component';
import { ObjectEditorComponent } from './object-editor/object-editor.component';

@Component({
  selector: 'uav-adventurer',
  imports: [
    AdventurerStatsComponent,
    DialogComponent,
    ObjectEditorComponent,
    ObjectListComponent,
    WeaponEditorComponent,
    WeaponListComponent,
    CardComponent,
    MatButton,
    MatIcon,
    DisciplinePanelComponent,
  ],
  templateUrl: './adventurer.component.html',
  styleUrl: './adventurer.component.scss',
})
export class AdventurerComponent {
  protected readonly weaponEditorOpen = signal(false);
  protected readonly specialItemEditorOpen = signal(false);
  protected readonly itemEditorOpen = signal(false);

  protected toggleWeaponEditor(): void {
    this.weaponEditorOpen.update((value) => !value);
  }

  protected toggleSpecialItemEditor(): void {
    this.specialItemEditorOpen.update((value) => !value);
  }

  protected toggleItemEditor(): void {
    this.itemEditorOpen.update((value) => !value);
  }
}

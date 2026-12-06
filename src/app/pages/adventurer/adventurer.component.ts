import { Component, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

import { DialogComponent } from '@components/common/dialog/dialog.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { CardComponent } from '@components/common/card/card.component';
import { DisciplinePanelComponent } from '@pages/adventurer/discipline-panel/discipline-panel.component';

import { AdventurerStatsComponent } from './adventurer-stats/adventurer-stats.component';
import { ObjectEditorComponent } from './object-editor/object-editor.component';
import { WeaponPanelComponent } from '@pages/adventurer/weapon-panel/weapon-panel.component';

@Component({
  selector: 'uav-adventurer',
  imports: [
    AdventurerStatsComponent,
    DialogComponent,
    ObjectEditorComponent,
    ObjectListComponent,
    CardComponent,
    MatButton,
    MatIcon,
    DisciplinePanelComponent,
    WeaponPanelComponent,
  ],
  templateUrl: './adventurer.component.html',
  styleUrl: './adventurer.component.scss',
})
export class AdventurerComponent {
  protected readonly specialItemEditorOpen = signal(false);
  protected readonly itemEditorOpen = signal(false);

  protected toggleSpecialItemEditor(): void {
    this.specialItemEditorOpen.update((value) => !value);
  }

  protected toggleItemEditor(): void {
    this.itemEditorOpen.update((value) => !value);
  }
}

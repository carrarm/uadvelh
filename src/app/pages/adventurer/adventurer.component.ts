import { Component, signal } from '@angular/core';

import { ButtonComponent } from '@components/common/button/button.component';
import { DialogComponent } from '@components/common/dialog/dialog.component';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';

import { AdventurerStatsComponent } from './adventurer-stats/adventurer-stats.component';
import { DisciplineEditorComponent } from './discipline-editor/discipline-editor.component';
import { WeaponEditorComponent } from './weapon-editor/weapon-editor.component';
import { ObjectEditorComponent } from './object-editor/object-editor.component';
import { CardComponent } from '@components/common/card/card.component';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'uav-adventurer',
  imports: [
    AdventurerStatsComponent,
    ButtonComponent,
    DialogComponent,
    DisciplineEditorComponent,
    DisciplineListComponent,
    ObjectEditorComponent,
    ObjectListComponent,
    WeaponEditorComponent,
    WeaponListComponent,
    CardComponent,
    MatButton,
    MatIcon,
  ],
  templateUrl: './adventurer.component.html',
  styleUrl: './adventurer.component.scss',
})
export class AdventurerComponent {
  protected readonly disciplineEditorOpen = signal(false);
  protected readonly weaponEditorOpen = signal(false);
  protected readonly specialItemEditorOpen = signal(false);
  protected readonly itemEditorOpen = signal(false);

  protected toggleDisciplineEditor(): void {
    this.disciplineEditorOpen.update((value) => !value);
  }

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

import { Component, inject, signal } from '@angular/core';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { AdventurerService } from '@core/services/adventurer.service';
import { AdventurerStatsComponent } from './adventurer-stats/adventurer-stats.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { ButtonComponent } from '@components/button/button.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { DialogComponent } from '@components/dialog/dialog.component';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { DisciplineEditorComponent } from './discipline-editor/discipline-editor.component';
import { WeaponEditorComponent } from './weapon-editor/weapon-editor.component';
import { ObjectEditorComponent } from './object-editor/object-editor.component';

@Component({
  selector: 'uav-adventurer',
  imports: [
    NumberInputComponent,
    AdventurerStatsComponent,
    WeaponListComponent,
    ButtonComponent,
    ObjectListComponent,
    DialogComponent,
    DisciplineListComponent,
    DisciplineEditorComponent,
    WeaponEditorComponent,
    ObjectEditorComponent,
  ],
  templateUrl: './adventurer.component.html',
  styleUrl: './adventurer.component.scss',
})
export class AdventurerComponent {
  private adventurerService = inject(AdventurerService);

  protected readonly disciplineEditorOpen = signal(false);
  protected readonly weaponEditorOpen = signal(false);
  protected readonly specialItemEditorOpen = signal(false);
  protected readonly itemEditorOpen = signal(false);
  protected readonly currentChapter = signal(
    this.adventurerService.currentChapter.getValue()
  );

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

  protected changeChapter(chapter: number): void {
    this.adventurerService.currentChapter.setValue(chapter);
    this.currentChapter.set(chapter);
  }
}

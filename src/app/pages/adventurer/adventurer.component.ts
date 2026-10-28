import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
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
  styleUrls: ['./adventurer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdventurerComponent {
  private adventurerService = inject(AdventurerService);

  public disciplineEditorOpen = false;
  public weaponEditorOpen = false;
  public specialItemEditorOpen = false;
  public itemEditorOpen = false;
  public currentChapter = this.adventurerService.currentChapter.getValue();

  public toggleDisciplineEditor(): void {
    this.disciplineEditorOpen = !this.disciplineEditorOpen;
  }

  public toggleWeaponEditor(): void {
    this.weaponEditorOpen = !this.weaponEditorOpen;
  }

  public toggleSpecialItemEditor(): void {
    this.specialItemEditorOpen = !this.specialItemEditorOpen;
  }

  public toggleItemEditor(): void {
    this.itemEditorOpen = !this.itemEditorOpen;
  }

  public changeChapter(chapter: number): void {
    this.adventurerService.currentChapter.setValue(chapter);
    this.currentChapter = chapter;
  }
}

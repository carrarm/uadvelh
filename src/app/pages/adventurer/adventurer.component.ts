import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  selector: 'uav-adventurer',
  templateUrl: './adventurer.component.html',
  styleUrls: ['./adventurer.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AdventurerComponent {
  private adventurerService = inject(AdventurerService);

  public disciplineEditorOpen = false;
  public weaponEditorOpen = false;
  public specialItemEditorOpen = false;
  public itemEditorOpen = false;
  public currentChapter = this.adventurerService.currentChapter();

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
    this.adventurerService.currentChapter.update(() => chapter);
    this.currentChapter = chapter;
  }
}

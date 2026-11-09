import { Component, inject, signal } from '@angular/core';

import { NumberInputComponent } from '@components/common/number-input/number-input.component';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  imports: [NumberInputComponent],
  selector: 'uav-adventure-sheet',
  styleUrl: './adventure-sheet.component.scss',
  templateUrl: './adventure-sheet.component.html',
})
export class AdventureSheetComponent {
  private readonly adventurerService = inject(AdventurerService);

  protected readonly currentChapter = signal(
    this.adventurerService.currentChapter.getValue()
  );

  protected changeChapter(chapter: number): void {
    this.adventurerService.currentChapter.setValue(chapter);
    this.currentChapter.set(chapter);
  }
}

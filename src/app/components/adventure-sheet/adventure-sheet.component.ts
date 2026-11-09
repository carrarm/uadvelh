import { Component, inject, signal } from '@angular/core';
import { AdventurerService } from '@core/services/adventurer.service';
import { NumberInputComponent } from '@components/number-input/number-input.component';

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

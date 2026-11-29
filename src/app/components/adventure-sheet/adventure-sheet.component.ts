import { Component, inject, signal } from '@angular/core';

import { CounterComponent } from '@components/common/counter/counter.component';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  imports: [CounterComponent],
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

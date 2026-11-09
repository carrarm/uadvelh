import { Component, effect, inject, signal } from '@angular/core';

import { NumberInputComponent } from '@components/common/number-input/number-input.component';
import { Adventurer } from '@core/data/adventurer';
import { getAdventurerTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  selector: 'uav-adventurer-stats',
  imports: [NumberInputComponent],
  templateUrl: './adventurer-stats.component.html',
  styleUrl: './adventurer-stats.component.scss',
})
export class AdventurerStatsComponent {
  private readonly adventurerService = inject(AdventurerService);

  protected readonly adventurerTitle = signal('');
  protected adventurer: Adventurer;

  constructor() {
    effect(() => {
      const disciplines = this.adventurerService.disciplines.getValue();
      this.adventurerTitle.set(getAdventurerTitle(disciplines.length, 0));
    });

    this.adventurer = this.adventurerService.adventurer();
  }
}

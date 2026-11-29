import { Component, effect, inject, signal } from '@angular/core';

import { CounterComponent } from '@components/common/counter/counter.component';
import { Adventurer } from '@core/data/adventurer';
import { getAdventurerTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { CardComponent } from '@components/common/card/card.component';
import { MatIcon } from '@angular/material/icon';
import { StatCardComponent } from '@components/stat-card/stat-card.component';

@Component({
  selector: 'uav-adventurer-stats',
  imports: [CounterComponent, CardComponent, MatIcon, StatCardComponent],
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

import { Component, OnDestroy, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Adventurer } from '@core/data/adventurer';
import { getAdventurerTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  selector: 'uav-adventurer-stats',
  templateUrl: './adventurer-stats.component.html',
  styleUrls: ['./adventurer-stats.component.scss'],
  standalone: false,
})
export class AdventurerStatsComponent {
  private readonly adventurerService = inject(AdventurerService);
  public adventurerTitle = '';
  public adventurer: Adventurer;

  constructor() {
    this.adventurerService.disciplines
      .getStream()
      .pipe(takeUntilDestroyed())
      .subscribe(
        (disciplines) => (this.adventurerTitle = getAdventurerTitle(disciplines.length, 0))
      );
    this.adventurer = this.adventurerService.adventurer;
  }
}

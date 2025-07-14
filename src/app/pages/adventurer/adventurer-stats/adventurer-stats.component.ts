import { Component, OnDestroy } from '@angular/core';
import { Adventurer } from '@core/data/adventurer';
import { getAdventurerTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'uav-adventurer-stats',
    templateUrl: './adventurer-stats.component.html',
    styleUrls: ['./adventurer-stats.component.scss'],
    standalone: false
})
export class AdventurerStatsComponent implements OnDestroy {
  public adventurerTitle = '';
  public adventurer: Adventurer;

  private subscriptions = new Subscription();

  constructor(adventurerService: AdventurerService) {
    this.subscriptions.add(
      adventurerService.disciplines
        .getStream()
        .subscribe(
          (disciplines) => (this.adventurerTitle = getAdventurerTitle(disciplines.length))
        )
    );
    this.adventurer = adventurerService.adventurer;
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}

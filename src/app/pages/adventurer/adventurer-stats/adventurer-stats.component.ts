import {
  Component,
  OnDestroy,
  effect,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { Adventurer } from '@core/data/adventurer';
import { getAdventurerTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';

@Component({
  selector: 'uav-adventurer-stats',
  imports: [NumberInputComponent],
  templateUrl: './adventurer-stats.component.html',
  styleUrls: ['./adventurer-stats.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdventurerStatsComponent {
  private readonly adventurerService = inject(AdventurerService);
  public adventurerTitle = '';
  public adventurer: Adventurer;

  constructor() {
    effect(() => {
      const disciplines = this.adventurerService.disciplines.getValue();
      this.adventurerTitle = getAdventurerTitle(disciplines.length, 0);
    });

    this.adventurer = this.adventurerService.adventurer();
  }
}

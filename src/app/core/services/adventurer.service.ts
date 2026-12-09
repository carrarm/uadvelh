import { computed, inject, Service } from '@angular/core';

import { HERO_ORDERS } from '@core/data/disciplines/hero-titles';
import { AdventurerStateService } from '@core/services/adventurer-state.service';
import { AdventureStateService } from '@core/services/adventure-state.service';

@Service()
export class AdventurerService {
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly adventureState = inject(AdventureStateService);

  public readonly heroOrder = computed(
    () => HERO_ORDERS[this.adventurerState.heroOrder()].order
  );

  public readonly heroTitle = computed(() => {
    const titles = HERO_ORDERS[this.adventurerState.heroOrder()].titles;
    const totalDisciplines = this.adventureState.knownDisciplines().size;
    const currentTitleIndex =
      totalDisciplines > titles.length ? titles.length - 1 : totalDisciplines;
    return titles[currentTitleIndex];
  });
}

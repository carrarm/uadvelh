import { computed, inject, Service } from '@angular/core';

import { Weapon, areSameWeapons } from '@core/data/objects';

import { ContextArrayItem } from '../context-item';
import { StorageService } from './storage.service';
import { HERO_ORDERS } from '@core/data/disciplines/hero-titles';
import { AdventurerStateService } from '@core/services/adventurer-state.service';
import { AdventureStateService } from '@core/services/adventure-state.service';

@Service()
export class AdventurerService {
  private readonly storage = inject(StorageService);
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly adventureState = inject(AdventureStateService);

  public readonly weapons = new ContextArrayItem<Weapon>(
    'weapons',
    [],
    (w1: Weapon, w2: Weapon) => areSameWeapons(w1, w2),
    this.storage
  );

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

  public updateWeapon(weapon: Weapon, newHabValue: number): void {
    const weapons = this.weapons.getValue();

    this.weapons.setValue(
      weapons.map((currentWeapon) =>
        areSameWeapons(currentWeapon, weapon)
          ? { ...currentWeapon, habModifier: newHabValue }
          : currentWeapon
      )
    );
  }
}

import { computed, inject, Service } from '@angular/core';
import { Weapon, WEAPONS } from '@core/data/weapons';
import { AdventureStateService } from '@core/services/adventure-state.service';

@Service()
export class WeaponService {
  private readonly adventureState = inject(AdventureStateService);

  public readonly ownedWeapons = computed<Weapon[]>(() =>
    WEAPONS.filter((weapon) => this.adventureState.ownedWeapons().has(weapon.key))
  );

  public readonly availableWeapons = computed<Weapon[]>(() =>
    WEAPONS.filter((weapon) => !this.adventureState.ownedWeapons().has(weapon.key))
  );

  public readonly masteredWeaponKey = this.adventureState.masteredWeapon;
  public readonly masteredWeapon = computed(() => {
    const key = this.masteredWeaponKey();
    return key ? WEAPONS.find((weapon) => weapon.key === key) : undefined;
  });

  public obtainWeapon(weaponKey: string): void {
    this.adventureState.ownedWeapons.update((owned) => {
      owned.add(weaponKey);
      return new Set(owned);
    });
  }

  public releaseWeapon(weaponKey: string): void {
    this.adventureState.ownedWeapons.update((owned) => {
      owned.delete(weaponKey);
      return new Set(owned);
    });
  }
}

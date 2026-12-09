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

  public readonly masteredWeapon = this.adventureState.masteredWeapon;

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

  public masterWeapon(weaponKey: string | undefined): void {
    this.adventureState.masteredWeapon.set(weaponKey);
  }
}

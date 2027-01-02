import { computed, inject, Service } from "@angular/core";
import { Weapon, WEAPON_TYPES } from "@core/data/weapons";
import { AdventureStateService } from "@core/state/adventure-state.service";
import { generateKey } from "@core/utils/storage.utils";

@Service()
export class WeaponService {
  private readonly adventureState = inject(AdventureStateService);

  public readonly ownedWeapons = this.adventureState.ownedWeapons.asReadonly();

  public readonly masteredWeaponKey = this.adventureState.masteredWeapon;
  public readonly masteredWeaponType = computed(() => {
    const key = this.masteredWeaponKey();
    return key ? WEAPON_TYPES.find((weapon) => weapon.key === key) : undefined;
  });

  public isMasteredWeapon(weapon: Weapon): boolean {
    return weapon.type === this.masteredWeaponKey();
  }

  public updateWeapons(weapons: Weapon[]): void {
    this.adventureState.ownedWeapons.set(
      weapons.map((w, idx) => ({ ...w, key: w.key ?? generateKey(idx) }))
    );
  }

  public releaseWeapon(weaponKey: string): void {
    this.adventureState.ownedWeapons.update((owned) =>
      owned.filter((weapon) => weapon.key !== weaponKey)
    );
  }
}

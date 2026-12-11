import {
  Component,
  input,
  output,
  inject,
  booleanAttribute,
  computed,
  signal,
} from '@angular/core';

import { MatIcon } from '@angular/material/icon';
import { MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { WeaponService } from '@core/services/weapon.service';
import { Weapon, WEAPONS } from '@core/data/weapons';

@Component({
  selector: 'uav-weapon-list',
  imports: [MatIcon, MatMiniFabButton, MatIconButton],
  templateUrl: './weapon-list.component.html',
  styleUrl: './weapon-list.component.scss',
})
export class WeaponListComponent {
  private readonly weaponService = inject(WeaponService);

  public readonly list = input<'owned' | 'available' | 'all'>('all');
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });
  public readonly canSelect = input(false, { transform: booleanAttribute });
  public readonly hasModifiers = input(false, { transform: booleanAttribute });

  public readonly selected = output<Weapon>();

  protected readonly masteredWeapon = this.weaponService.masteredWeaponKey;

  protected readonly weapons = computed(() => {
    const listByType = {
      owned: this.weaponService.ownedWeapons(),
      available: this.weaponService.availableWeapons(),
      all: [...WEAPONS],
    };
    return listByType[this.list()];
  });

  protected readonly isEditing = computed(() => this.canAdd() || this.canDelete());

  protected addToAdventurer(weapon: Weapon): void {
    this.weaponService.obtainWeapon(weapon.key);
  }

  protected removeFromAdventurer(weapon: Weapon): void {
    this.weaponService.releaseWeapon(weapon.key);
  }

  protected toggleMasteredWeapon(weapon: Weapon): void {
    this.weaponService.masteredWeaponKey.set(
      weapon.key === this.masteredWeapon() ? undefined : weapon.key
    );
  }
}

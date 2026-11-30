import {
  Component,
  input,
  output,
  inject,
  booleanAttribute,
  computed,
  signal,
} from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faAdd,
  faArrowRight,
  faCircleCheck,
  faMinus,
} from '@fortawesome/free-solid-svg-icons';

import { ButtonComponent } from '@components/common/button/button.component';
import { CounterComponent } from '@components/common/counter/counter.component';
import { WEAPONS, Weapon } from '@core/data/objects';
import { AdventurerService } from '@core/services/adventurer.service';
import { MatIcon } from '@angular/material/icon';
import { MatMiniFabButton } from '@angular/material/button';

@Component({
  selector: 'uav-weapon-list',
  imports: [
    ButtonComponent,
    FontAwesomeModule,
    CounterComponent,
    MatIcon,
    MatMiniFabButton,
  ],
  templateUrl: './weapon-list.component.html',
  styleUrl: './weapon-list.component.scss',
})
export class WeaponListComponent {
  private adventurerService = inject(AdventurerService);

  public readonly fromAdventurer = input(false, { transform: booleanAttribute });
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });
  public readonly canSelect = input(false, { transform: booleanAttribute });
  public readonly hasModifiers = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });

  public readonly selected = output<Weapon>();

  protected readonly icons = {
    add: faAdd,
    remove: faMinus,
    select: faArrowRight,
    selected: faCircleCheck,
  };
  protected readonly selectedWeapon = signal<Weapon | undefined>(undefined);

  protected readonly weapons = computed(() =>
    this.fromAdventurer() ? this.adventurerService.weapons.getValue() : WEAPONS
  );

  protected addToAdventurer(weapon: Weapon): void {
    this.adventurerService.weapons.addValue(weapon);
  }

  protected removeFromAdventurer(weapon: Weapon): void {
    this.adventurerService.weapons.removeValue(weapon);
  }

  protected modifyStat(weapon: Weapon, habValue: number): void {
    this.adventurerService.updateWeapon(weapon, habValue);
  }

  protected selectWeapon(weapon: Weapon): void {
    this.selected.emit(weapon);
    this.selectedWeapon.set(weapon);
  }
}

import {
  Component,
  input,
  output,
  inject,
  booleanAttribute,
  computed,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { WEAPONS, Weapon } from '@core/data/objects';
import { AdventurerService } from '@core/services/adventurer.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faAdd,
  faArrowRight,
  faCircleCheck,
  faMinus,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-weapon-list',
  imports: [ButtonComponent, FontAwesomeModule, NumberInputComponent],
  templateUrl: './weapon-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./weapon-list.component.scss'],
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

  public readonly weapons = computed(() =>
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

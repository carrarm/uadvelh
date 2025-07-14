import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { CoercedProperties, coerceAll } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';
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
  standalone: true,
  imports: [ButtonComponent, CommonModule, FontAwesomeModule, NumberInputComponent],
  templateUrl: './weapon-list.component.html',
  styleUrls: ['./weapon-list.component.scss'],
})
export class WeaponListComponent implements OnInit {
  @Input() fromAdventurer?: CoercedBoolean;
  @Input() canAdd?: CoercedBoolean;
  @Input() canDelete?: CoercedBoolean;
  @Input() canSelect?: CoercedBoolean;
  @Input() hasModifiers?: CoercedBoolean;
  @Input() readonly?: CoercedBoolean;

  @Output() selected = new EventEmitter<Weapon>();

  public componentOptions: CoercedProperties = {};
  public weapons: Weapon[] = [...WEAPONS];
  public icons = {
    add: faAdd,
    remove: faMinus,
    select: faArrowRight,
    selected: faCircleCheck,
  };
  public selectedWeapon?: Weapon;

  constructor(private adventurerService: AdventurerService) {}

  ngOnInit(): void {
    this.componentOptions = coerceAll(this, [
      'fromAdventurer',
      'canAdd',
      'canDelete',
      'canSelect',
      'hasModifiers',
      'readonly',
    ]);

    if (this.componentOptions['fromAdventurer']) {
      this.adventurerService.weapons.getStream().subscribe((ownedWeapons) => {
        this.weapons = ownedWeapons;
      });
    }
  }

  public addToAdventurer(weapon: Weapon): void {
    this.adventurerService.weapons.addValue(weapon);
  }

  public removeFromAdventurer(weapon: Weapon): void {
    this.adventurerService.weapons.removeValue(weapon);
  }

  public modifyStat(weapon: Weapon, habValue: number): void {
    this.adventurerService.updateWeapon(weapon, habValue);
  }

  public selectWeapon(weapon: Weapon): void {
    this.selected.emit(weapon);
    this.selectedWeapon = weapon;
  }
}

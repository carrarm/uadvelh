import { Injectable, signal } from '@angular/core';
import { Adventurer } from '@core/data/adventurer';
import { Weapon, areSameWeapons } from '@core/data/objects';
import { ContextArrayItem, ContextItem } from '../context-item';
import { Discipline } from '../data/disciplines';

@Injectable({
  providedIn: 'root',
})
export class AdventurerService {
  public readonly disciplines = signal<Discipline[]>([]);
  public readonly weapons = signal<Weapon[]>([]);
  public readonly currentChapter = signal(0);

  public readonly adventurer = signal(new Adventurer());

  public addDiscipline(discipline: Discipline): void {
    this.disciplines.update((disciplines) => {
      const alreadyExists = disciplines.some((d) => d.name === discipline.name);

      if (alreadyExists) {
        return disciplines;
      }

      return [...disciplines, discipline].sort((d1, d2) =>
        d1.name.localeCompare(d2.name, 'fr', { sensitivity: 'base' })
      );
    });
  }

  public updateWeapon(weapon: Weapon, newHabValue: number): void {
    this.weapons.update((weapons) =>
      weapons.map((currentWeapon) =>
        areSameWeapons(currentWeapon, weapon)
          ? {
              ...currentWeapon,
              habModifier: newHabValue,
            }
          : currentWeapon
      )
    );
  }

  public removeDiscipline(discipline: Discipline): void {
    this.disciplines.update((disciplines) =>
      disciplines.filter((current) => current.name !== discipline.name)
    );
  }

  public addWeapon(weapon: Weapon): void {
    this.weapons.update((weapons) => {
      if (weapons.some((currentWeapon) => areSameWeapons(currentWeapon, weapon))) {
        return weapons;
      }

      return [...weapons, weapon];
    });
  }

  public removeWeapon(weapon: Weapon): void {
    this.weapons.update((weapons) =>
      weapons.filter((currentWeapon) => !areSameWeapons(currentWeapon, weapon))
    );
  }
}

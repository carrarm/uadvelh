import { inject, Injectable, signal } from '@angular/core';
import { Adventurer } from '@core/data/adventurer';
import { Weapon, areSameWeapons } from '@core/data/objects';
import { ContextArrayItem, ContextItem } from '../context-item';
import { Discipline } from '../data/disciplines';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class AdventurerService {
  private readonly storage = inject(StorageService);

  public readonly disciplines = new ContextArrayItem<Discipline>(
    'discipline',
    [],
    (d1: Discipline, d2: Discipline) => d1.name === d2.name,
    this.storage
  );
  public readonly weapons = new ContextArrayItem<Weapon>(
    'weapons',
    [],
    (w1: Weapon, w2: Weapon) => areSameWeapons(w1, w2),
    this.storage
  );
  public readonly currentChapter = new ContextItem('chapter', 0, this.storage);

  public readonly adventurer = signal(new Adventurer());

  public addDiscipline(discipline: Discipline): void {
    const currentDisciplines = this.disciplines.getValue().map((d) => d.name);
    if (!currentDisciplines.includes(discipline.name)) {
      const disciplines = [...this.disciplines.getValue(), discipline].sort((d1, d2) =>
        d1.name.toLowerCase().localeCompare(d2.name.toLowerCase())
      );
      this.disciplines.setValue(disciplines);
    }
  }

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

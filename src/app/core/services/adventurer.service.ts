import { Injectable } from '@angular/core';
import { Adventurer } from '@core/data/adventurer';
import { Weapon, areSameWeapons } from '@core/data/objects';
import { ContextArrayItem, ContextItem } from '../context-item';
import { Discipline } from '../data/disciplines';

@Injectable({
  providedIn: 'root',
})
export class AdventurerService {
  public readonly disciplines = new ContextArrayItem<Discipline>(
    'discipline',
    [],
    (d1, d2) => d1.name === d2.name
  );
  public readonly weapons = new ContextArrayItem<Weapon>('weapons', [], (w1, w2) =>
    areSameWeapons(w1, w2)
  );
  public readonly currentChapter = new ContextItem<number>('chapter', 0);

  public readonly adventurer = new Adventurer();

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
    weapons.forEach((w) => {
      if (areSameWeapons(w, weapon)) {
        w.habModifier = newHabValue;
      }
    });
    this.weapons.setValue(weapons);
  }
}

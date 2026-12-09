import { computed, inject, Service } from '@angular/core';
import { AdventurerStateService } from '@core/services/adventurer-state.service';
import { DISCIPLINES_KAI } from '@core/data/disciplines/disciplines-kai';
import { AdventureStateService } from '@core/services/adventure-state.service';
import { Discipline } from '@core/data/disciplines/discipline.model';

const disciplineComparator = (d1: Discipline, d2: Discipline) =>
  d1.name.localeCompare(d2.name);

@Service()
export class DisciplinesService {
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly adventureState = inject(AdventureStateService);

  public readonly knownDisciplines = computed<Discipline[]>(() =>
    [...this.adventureState.knownDisciplines()]
      .map((key) => DISCIPLINES_KAI[key])
      .sort(disciplineComparator)
  );

  public readonly unknownDisciplines = computed<Discipline[]>(() =>
    Object.values(DISCIPLINES_KAI)
      .filter((discipline) => !this.adventureState.knownDisciplines().has(discipline.key))
      .sort(disciplineComparator)
  );

  public readonly allDisciplines =
    Object.values(DISCIPLINES_KAI).sort(disciplineComparator);

  public learnDiscipline(disciplineKey: string): void {
    const discipline = DISCIPLINES_KAI[disciplineKey];
    if (!discipline) {
      throw new Error(`Discipline with key ${disciplineKey} not found`);
    }
    this.adventureState.knownDisciplines.update((knownDisciplines) => {
      knownDisciplines.add(disciplineKey);
      return new Set(knownDisciplines);
    });
  }

  public forgetDiscipline(disciplineKey: string): void {
    this.adventureState.knownDisciplines.update((knownDisciplines) => {
      knownDisciplines.delete(disciplineKey);
      return new Set(knownDisciplines);
    });
  }
}

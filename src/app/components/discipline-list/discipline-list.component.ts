import {
  Component,
  input,
  inject,
  computed,
  booleanAttribute,
  signal,
} from '@angular/core';

import { MatButton, MatIconButton, MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Discipline } from '@core/data/disciplines/discipline.model';
import { DisciplinesService } from '@core/services/disciplines.service';

@Component({
  selector: 'uav-discipline-list',
  imports: [MatMiniFabButton, MatIcon, MatButton, MatIconButton],
  templateUrl: './discipline-list.component.html',
  styleUrl: './discipline-list.component.scss',
})
export class DisciplineListComponent {
  private readonly disciplineService = inject(DisciplinesService);

  public readonly list = input<'known' | 'unknown' | 'all'>('all');
  public readonly text = input<'full' | 'summary'>('full');
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });

  protected readonly disciplines = computed<Discipline[]>(() => {
    const listByType = {
      known: this.disciplineService.knownDisciplines(),
      unknown: this.disciplineService.unknownDisciplines(),
      all: this.disciplineService.allDisciplines,
    };
    return listByType[this.list()];
  });

  protected readonly withDescription = computed(() => this.text() === 'full');

  protected readonly expandedDiscipline = signal<string | undefined>(undefined);

  protected addToAdventurer(discipline: Discipline): void {
    this.disciplineService.learnDiscipline(discipline.key);
  }

  protected removeFromAdventurer(discipline: Discipline): void {
    this.disciplineService.forgetDiscipline(discipline.key);
  }

  protected seeMore(discipline: Discipline): void {
    this.expandedDiscipline.set(discipline.key);
  }

  protected seeLess(): void {
    this.expandedDiscipline.set(undefined);
  }
}

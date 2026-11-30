import { Component, input, inject, computed, booleanAttribute } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAdd, faMinus } from '@fortawesome/free-solid-svg-icons';

import { ButtonComponent } from '@components/common/button/button.component';
import { DISCIPLINES, Discipline } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { MatMiniFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'uav-discipline-list',
  imports: [ButtonComponent, FontAwesomeModule, MatMiniFabButton, MatIcon],
  templateUrl: './discipline-list.component.html',
  styleUrl: './discipline-list.component.scss',
})
export class DisciplineListComponent {
  private readonly adventurerService = inject(AdventurerService);

  public readonly fromAdventurer = input(false, { transform: booleanAttribute });
  public readonly hideAdventurer = input(false, { transform: booleanAttribute });
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });

  protected readonly icons = {
    add: faAdd,
    remove: faMinus,
  };

  protected readonly disciplines = computed(() => {
    const activeDisciplines = this.adventurerService.disciplines.getValue();

    if (this.fromAdventurer()) {
      return activeDisciplines;
    }

    if (this.hideAdventurer()) {
      const disciplineNames = activeDisciplines.map((d) => d.name);
      return DISCIPLINES.filter(
        (discipline) => !disciplineNames.includes(discipline.name)
      );
    }

    return DISCIPLINES;
  });

  protected addToAdventurer(discipline: Discipline): void {
    this.adventurerService.addDiscipline(discipline);
  }

  protected removeFromAdventurer(discipline: Discipline): void {
    this.adventurerService.disciplines.removeValue(discipline);
  }
}

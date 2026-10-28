import {
  Component,
  input,
  inject,
  computed,
  booleanAttribute,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { DISCIPLINES, Discipline } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAdd, faMinus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-discipline-list',
  imports: [ButtonComponent, FontAwesomeModule],
  templateUrl: './discipline-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./discipline-list.component.scss'],
})
export class DisciplineListComponent {
  private adventurerService = inject(AdventurerService);

  public readonly fromAdventurer = input(false, { transform: booleanAttribute });
  public readonly hideAdventurer = input(false, { transform: booleanAttribute });
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });

  public icons = {
    add: faAdd,
    remove: faMinus,
  };

  public readonly disciplines = computed(() => {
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

  public addToAdventurer(discipline: Discipline): void {
    this.adventurerService.addDiscipline(discipline);
  }

  public removeFromAdventurer(discipline: Discipline): void {
    this.adventurerService.disciplines.removeValue(discipline);
  }
}

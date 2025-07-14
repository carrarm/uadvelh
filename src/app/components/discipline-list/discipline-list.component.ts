import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { CheckboxComponent } from '@components/checkbox/checkbox.component';
import { CoercedProperties, coerceAll } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';
import { DISCIPLINES, Discipline } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAdd, faMinus } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-discipline-list',
  standalone: true,
  imports: [CommonModule, CheckboxComponent, ButtonComponent, FontAwesomeModule],
  templateUrl: './discipline-list.component.html',
  styleUrls: ['./discipline-list.component.scss'],
})
export class DisciplineListComponent implements OnInit {
  @Input() fromAdventurer?: CoercedBoolean;
  @Input() hideAdventurer?: CoercedBoolean;
  @Input() canAdd?: CoercedBoolean;
  @Input() canDelete?: CoercedBoolean;

  public componentOptions: CoercedProperties = {};
  public disciplines: Discipline[] = [...DISCIPLINES];
  public icons = {
    add: faAdd,
    remove: faMinus,
  };

  constructor(private adventurerService: AdventurerService) {}

  ngOnInit(): void {
    this.componentOptions = coerceAll(this, [
      'fromAdventurer',
      'hideAdventurer',
      'canAdd',
      'canDelete',
    ]);

    if (this.componentOptions['fromAdventurer']) {
      this.adventurerService.disciplines.getStream().subscribe((activeDisciplines) => {
        this.disciplines = activeDisciplines;
      });
    }

    if (this.componentOptions['hideAdventurer']) {
      this.adventurerService.disciplines.getStream().subscribe((activeDisciplines) => {
        const disciplineNames = activeDisciplines.map((d) => d.name);
        this.disciplines = DISCIPLINES.filter(
          (discipline) => !disciplineNames.includes(discipline.name)
        );
      });
    }
  }

  public addToAdventurer(discipline: Discipline): void {
    this.adventurerService.addDiscipline(discipline);
  }

  public removeFromAdventurer(discipline: Discipline): void {
    this.adventurerService.disciplines.removeValue(discipline);
  }
}

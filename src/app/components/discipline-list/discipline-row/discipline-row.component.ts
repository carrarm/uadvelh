import { Component, input, model } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Discipline } from '@core/data/disciplines/discipline.model';

@Component({
  imports: [MatIcon, MatButton, MatIconButton],
  selector: 'uav-discipline-row',
  styleUrl: './discipline-row.component.scss',
  templateUrl: './discipline-row.component.html',
})
export class DisciplineRowComponent {
  public readonly discipline = input.required<Discipline>();
  public readonly expanded = model(false);
  public readonly expandable = input(true);
}

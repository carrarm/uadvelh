import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';

@Component({
  selector: 'uav-discipline-editor',
  imports: [DisciplineListComponent],
  templateUrl: './discipline-editor.component.html',
  styleUrls: ['./discipline-editor.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DisciplineEditorComponent {}

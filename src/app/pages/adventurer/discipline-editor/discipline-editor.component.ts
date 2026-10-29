import { Component } from '@angular/core';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';

@Component({
  selector: 'uav-discipline-editor',
  imports: [DisciplineListComponent],
  templateUrl: './discipline-editor.component.html',
  styleUrl: './discipline-editor.component.scss',
})
export class DisciplineEditorComponent {}

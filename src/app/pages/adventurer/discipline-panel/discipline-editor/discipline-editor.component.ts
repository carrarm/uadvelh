import { Component } from '@angular/core';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { MatDialogContent } from '@angular/material/dialog';
import { DialogTitleComponent } from '@components/common/dialog-title/dialog-title.component';

@Component({
  selector: 'uav-discipline-editor',
  imports: [DisciplineListComponent, MatDialogContent, DialogTitleComponent],
  templateUrl: './discipline-editor.component.html',
  styleUrl: './discipline-editor.component.scss',
})
export class DisciplineEditorComponent {}

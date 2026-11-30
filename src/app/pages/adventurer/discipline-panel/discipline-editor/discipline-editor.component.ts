import { Component } from '@angular/core';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { MatDialogContent } from '@angular/material/dialog';
import { DialogTitleComponent } from '@components/common/dialog-title/dialog-title.component';
import { CroppedFrameComponent } from '@components/layout/cropped-frame/cropped-frame.component';

@Component({
  selector: 'uav-discipline-editor',
  imports: [
    DisciplineListComponent,
    MatDialogContent,
    DialogTitleComponent,
    CroppedFrameComponent,
  ],
  templateUrl: './discipline-editor.component.html',
  styleUrl: './discipline-editor.component.scss',
})
export class DisciplineEditorComponent {}

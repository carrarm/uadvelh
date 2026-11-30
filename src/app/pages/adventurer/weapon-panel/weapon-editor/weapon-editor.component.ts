import { Component } from '@angular/core';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { DialogTitleComponent } from '@components/common/dialog-title/dialog-title.component';
import { MatDialogContent } from '@angular/material/dialog';
import { CroppedFrameComponent } from '@components/layout/cropped-frame/cropped-frame.component';

@Component({
  selector: 'uav-weapon-editor',
  imports: [
    WeaponListComponent,
    DialogTitleComponent,
    MatDialogContent,
    CroppedFrameComponent,
  ],
  templateUrl: './weapon-editor.component.html',
  styleUrl: './weapon-editor.component.scss',
})
export class WeaponEditorComponent {}

import { Component, input } from '@angular/core';
import { MatDialogClose, MatDialogTitle } from '@angular/material/dialog';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatDialogTitle, MatIconButton, MatDialogClose, MatIcon],
  selector: 'uav-dialog-title',
  styleUrl: './dialog-title.component.scss',
  templateUrl: './dialog-title.component.html',
})
export class DialogTitleComponent {
  public readonly label = input.required<string>();
}

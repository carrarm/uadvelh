import { Component, input } from "@angular/core";
import { MatDialogClose, MatDialogTitle } from "@angular/material/dialog";
import { MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { DividerComponent } from "@components/common/divider/divider.component";

@Component({
  imports: [MatDialogTitle, MatIconButton, MatDialogClose, MatIcon, DividerComponent],
  selector: "ls-dialog-title",
  styleUrl: "./dialog-title.component.scss",
  templateUrl: "./dialog-title.component.html",
})
export class DialogTitleComponent {
  public readonly label = input.required<string>();
}

import { Component } from "@angular/core";
import { D10FieldComponent } from "@components/common/d10-field/d10-field.component";

@Component({
  imports: [D10FieldComponent],
  selector: "ls-header",
  styleUrl: "./header.component.scss",
  templateUrl: "./header.component.html",
})
export class HeaderComponent {}

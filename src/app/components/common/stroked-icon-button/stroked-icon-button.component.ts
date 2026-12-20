import { Component, input } from "@angular/core";
import { MatRipple } from "@angular/material/core";

@Component({
  imports: [MatRipple],
  selector: "ls-stroked-icon-button",
  styleUrl: "./stroked-icon-button.component.scss",
  templateUrl: "./stroked-icon-button.component.html",
})
export class StrokedIconButtonComponent {
  public readonly shape = input<"squared" | "rounded">("squared");
  public readonly color = input<"accent" | "danger" | "neutral">("neutral");
}

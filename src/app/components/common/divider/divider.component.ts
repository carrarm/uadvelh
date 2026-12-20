import { Component, input } from "@angular/core";

@Component({
  imports: [],
  selector: "ls-divider",
  styleUrl: "./divider.component.scss",
  templateUrl: "./divider.component.html",
  host: {
    "[class]": `'divider--' + display()`,
  },
})
export class DividerComponent {
  public readonly display = input<"bright" | "neutral">("neutral");
}

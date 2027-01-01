import { Component, input } from "@angular/core";

@Component({
  imports: [],
  selector: "ls-badge",
  styleUrl: "./badge.component.scss",
  templateUrl: "./badge.component.html",
})
export class BadgeComponent {
  public readonly color = input<"error" | "info" | "accent" | "neutral">("neutral");
}

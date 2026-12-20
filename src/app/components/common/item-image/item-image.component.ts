import { Component, input } from "@angular/core";

@Component({
  imports: [],
  selector: "ls-item-image",
  styleUrl: "./item-image.component.scss",
  templateUrl: "./item-image.component.html",
})
export class ItemImageComponent {
  public readonly imageName = input.required<string>();
}

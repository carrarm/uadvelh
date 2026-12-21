import { Component, computed, input } from "@angular/core";

@Component({
  imports: [],
  selector: "ls-item-image",
  styleUrl: "./item-image.component.scss",
  templateUrl: "./item-image.component.html",
})
export class ItemImageComponent {
  public readonly imageName = input.required<string>();
  public readonly imageType = input.required<"item" | "weapon">();

  protected readonly imageSrc = computed(
    () => `assets/images/${this.imageType()}/${this.imageName()}.webp`
  );
}

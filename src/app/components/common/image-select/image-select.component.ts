import { Component, computed, input, model, signal } from "@angular/core";
import { FormValueControl } from "@angular/forms/signals";
import { ITEM_IMAGES } from "@core/data/items/item.model";
import { ItemImageComponent } from "@components/common/item-image/item-image.component";
import {
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  ConnectedPosition,
} from "@angular/cdk/overlay";

@Component({
  imports: [ItemImageComponent, CdkConnectedOverlay, CdkOverlayOrigin],
  selector: "ls-image-select",
  styleUrl: "./image-select.component.scss",
  templateUrl: "./image-select.component.html",
})
export class ImageSelectComponent implements FormValueControl<string> {
  public readonly value = model("");
  public readonly imageType = input.required<"item" | "weapon">();

  protected readonly images = computed(() =>
    this.imageType() === "item" ? ITEM_IMAGES : []
  );

  protected readonly actionLabel = computed(() =>
    this.imageType() === "item" ? "Choisir un objet" : "Choisir une arme"
  );

  protected readonly popoverOpen = signal(false);

  protected readonly overlayPosition: ConnectedPosition[] = [
    {
      originX: "center",
      originY: "bottom",
      overlayX: "center",
      overlayY: "top",
    },
  ];
}

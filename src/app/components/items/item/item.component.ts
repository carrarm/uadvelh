import { Component, computed, input, model, output } from "@angular/core";
import { BackpackItem } from "@core/data/items/item.model";
import { CounterComponent } from "@components/common/counter/counter.component";
import { MatIcon } from "@angular/material/icon";
import { StrokedIconButtonComponent } from "@components/common/stroked-icon-button/stroked-icon-button.component";
import { FormsModule } from "@angular/forms";
import { MatTooltip } from "@angular/material/tooltip";
import { ItemImageComponent } from "@components/common/item-image/item-image.component";

@Component({
  imports: [
    CounterComponent,
    MatIcon,
    StrokedIconButtonComponent,
    FormsModule,
    MatTooltip,
    ItemImageComponent,
  ],
  selector: "ls-item",
  styleUrl: "./item.component.scss",
  templateUrl: "./item.component.html",
})
export class ItemComponent {
  public readonly item = model.required<BackpackItem>();
  public readonly mode = input<"view" | "edit">("view");
  public readonly edit = output<void>();
  public readonly remove = output<void>();

  protected readonly itemImage = computed(() => {
    switch (this.item().image) {
      case "potion":
        return "potion.webp";
      default:
        return "custom-object.webp";
    }
  });

  protected changeAmount(newAmount: number) {
    this.item.update((i) => ({ ...i, owned: newAmount }));
  }
}

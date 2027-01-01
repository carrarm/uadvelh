import { Component, computed, input, model, output } from "@angular/core";
import { MatIcon } from "@angular/material/icon";
import { StrokedIconButtonComponent } from "@components/common/stroked-icon-button/stroked-icon-button.component";
import { FormsModule } from "@angular/forms";
import { MatTooltip } from "@angular/material/tooltip";
import { ItemImageComponent } from "@components/common/item-image/item-image.component";
import { ListItem } from "@components/items/list-item.model";

@Component({
  imports: [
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
export class ItemComponent<B> {
  public readonly item = model.required<ListItem<B>>();
  public readonly mode = input<"view" | "edit">("view");
  public readonly removeItemTooltip = input("Retirer");
  public readonly edit = output<void>();
  public readonly remove = output<void>();

  protected readonly itemImage = computed(() => this.item().image || "default");
}

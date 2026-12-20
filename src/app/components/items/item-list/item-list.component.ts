import { Component, inject, input, output } from "@angular/core";
import { BackpackService } from "@core/services/backpack.service";
import { ItemComponent } from "@components/items/item/item.component";
import { DividerComponent } from "@components/common/divider/divider.component";
import { BackpackItem } from "@core/data/items/item.model";

@Component({
  imports: [ItemComponent, DividerComponent],
  selector: "ls-item-list",
  styleUrl: "./item-list.component.scss",
  templateUrl: "./item-list.component.html",
})
export class ItemListComponent {
  public readonly type = input.required<"backpack" | "special">();
  public readonly mode = input<"view" | "edit">("view");
  /** The key of the item being edited */
  public readonly edit = output<string>();

  private readonly backpackService = inject(BackpackService);

  protected readonly items = this.backpackService.ownedBackpackItems;

  protected removeItem(key: string): void {
    if (this.type() === "backpack") {
      this.backpackService.removeBackpackItem(key);
    } else {
      // TODO: remove from special objects
    }
  }

  protected saveItem(item: BackpackItem): void {
    this.backpackService.saveBackpackItem(item);
  }
}

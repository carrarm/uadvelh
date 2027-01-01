import { Component, computed, inject, input, output } from "@angular/core";
import { BackpackService } from "@core/services/backpack.service";
import { ListItem } from "@components/items/list-item.model";
import { ItemListComponent } from "@components/items/item-list/item-list.component";
import { ItemComponent } from "@components/items/item/item.component";
import { CounterComponent } from "@components/common/counter/counter.component";
import { BackpackItem } from "@core/data/items/item.model";

@Component({
  imports: [ItemListComponent, ItemComponent, CounterComponent],
  selector: "ls-backpack-item-list",
  templateUrl: "./backpack-item-list.component.html",
})
export class BackpackItemListComponent {
  public readonly mode = input<"view" | "edit">("view");
  public readonly edit = output<string>();
  public readonly remove = output<string>();

  private readonly backpackService = inject(BackpackService);

  protected readonly items = computed<ListItem<BackpackItem>[]>(() =>
    this.backpackService.ownedBackpackItems().map((item) => ({
      key: item.key,
      name: `${item.name} (x${item.owned})`,
      description: item.description,
      image: item.image,
      baseItem: item,
    }))
  );

  protected changeAmount(itemKey: string, newAmount: number): void {
    const item = this.backpackService.ownedBackpackItems().find((i) => i.key === itemKey);
    if (item) {
      this.backpackService.saveBackpackItem({ ...item, owned: newAmount });
    }
  }
}

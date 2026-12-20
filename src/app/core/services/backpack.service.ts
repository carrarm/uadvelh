import { computed, inject, Service } from "@angular/core";
import { BackpackStateService } from "@core/state/backpack-state.service";
import { BackpackItem } from "@core/data/items/item.model";
import { generateKey } from "@core/utils/storage.utils";

@Service()
export class BackpackService {
  private readonly backpackState = inject(BackpackStateService);

  public readonly ownedBackpackItems = computed<BackpackItem[]>(() =>
    this.backpackState.sortedBackpackItems().filter((item) => item.owned > 0)
  );

  public readonly allBackpackItems = this.backpackState.sortedBackpackItems;

  public addBackpackItem(key: string): void {
    this.backpackState.backpackItems.update((items) =>
      items.map((i) => (i.key === key ? { ...i, owned: 1 } : i))
    );
  }

  public saveBackpackItem(item: BackpackItem): void {
    this.backpackState.backpackItems.update((items) => [
      ...items.filter((i) => i.key !== item.key),
      { ...item, key: item.key || generateKey() },
    ]);
  }

  /**
   * Set the owned quantity of an item to 0. The item is not removed from the game and
   * will still appear in the list of available items.
   */
  public removeBackpackItem(key: string): void {
    this.backpackState.backpackItems.update((items) =>
      items.map((i) => (i.key === key ? { ...i, owned: 0 } : i))
    );
  }

  /**
   * Remove an item from the game. It will no longer appear in the list of available
   * items and must be re-added to the game to be used again.
   */
  public deleteBackpackItem(key: string): void {
    this.backpackState.backpackItems.update((items) =>
      items.filter((i) => i.key !== key)
    );
  }
}

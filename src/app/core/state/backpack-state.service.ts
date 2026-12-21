import { computed, effect, Service, signal } from "@angular/core";
import { getFromStorage } from "@core/utils/storage.utils";
import { BackpackItem } from "@core/data/items/item.model";
import { BOOK_1_ITEMS } from "@core/data/items/predefined-items";

interface BackpackStorage {
  backpackItems: BackpackItem[];
  specialItems: BackpackItem[];
}

const defaultState: BackpackStorage = {
  backpackItems: [...BOOK_1_ITEMS],
  specialItems: [],
};

const BACKPACK_STORAGE_KEY = "backpack";
const initialState = getFromStorage<BackpackStorage>(BACKPACK_STORAGE_KEY, defaultState);

@Service()
export class BackpackStateService {
  public readonly backpackItems = signal(initialState.backpackItems);
  public readonly specialItems = signal(initialState.specialItems);

  public readonly sortedBackpackItems = computed(() =>
    [...this.backpackItems()].sort(itemComparator)
  );

  public readonly sortedSpecialItems = computed(() =>
    [...this.specialItems()].sort(itemComparator)
  );

  constructor() {
    effect(() => {
      const updatedStorage: BackpackStorage = {
        backpackItems: this.backpackItems(),
        specialItems: this.specialItems(),
      };
      localStorage.setItem(BACKPACK_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }

  public resetAll(): void {
    this.backpackItems.set(defaultState.backpackItems);
    this.specialItems.set(defaultState.specialItems);
  }
}

function itemComparator(item1: BackpackItem, item2: BackpackItem): number {
  return item1.name.localeCompare(item2.name);
}

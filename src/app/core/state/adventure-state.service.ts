import { computed, effect, Service, signal } from "@angular/core";
import { Note } from "@core/data/note";
import { getFromStorage } from "@core/utils/storage.utils";
import { BackpackItem } from "@core/data/items/item.model";

interface AdventureStorage {
  paragraph: number;
  notes: Note[];
  disciplines: string[];
  weapons: string[];
  weaponMastery?: string;
  backpackItems: BackpackItem[];
}

const ADVENTURE_STORAGE_KEY = "adventure";
const initialState = getFromStorage<AdventureStorage>(ADVENTURE_STORAGE_KEY, {
  paragraph: 0,
  notes: [{ title: "Note du héros" }],
  disciplines: [],
  weapons: [],
  backpackItems: [],
});

@Service()
export class AdventureStateService {
  public readonly paragraph = signal(initialState.paragraph);
  public readonly notes = signal(initialState.notes);
  public readonly knownDisciplines = signal(new Set(initialState.disciplines));
  public readonly ownedWeapons = signal(new Set(initialState.weapons));
  public readonly masteredWeapon = signal(initialState.weaponMastery);
  public readonly backpackItems = signal(initialState.backpackItems);

  public readonly pinnedNote = computed(
    () => this.notes().find((note) => note.pinned) ?? this.notes()[0]
  );

  constructor() {
    effect(() => {
      const updatedStorage: AdventureStorage = {
        paragraph: this.paragraph(),
        notes: this.notes(),
        disciplines: [...this.knownDisciplines()],
        weapons: [...this.ownedWeapons()],
        weaponMastery: this.masteredWeapon(),
        backpackItems: this.backpackItems(),
      };
      localStorage.setItem(ADVENTURE_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }
}

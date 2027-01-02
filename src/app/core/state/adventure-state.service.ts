import { computed, effect, Service, signal } from "@angular/core";
import { Note } from "@core/data/note";
import { getFromStorage } from "@core/utils/storage.utils";
import { Weapon } from "@core/data/weapons";

interface AdventureStorage {
  paragraph: number;
  notes: Note[];
  disciplines: string[];
  weapons: Weapon[];
  weaponMastery?: string;
}

const defaultState: AdventureStorage = {
  paragraph: 0,
  notes: [{ title: "Note du héros" }],
  disciplines: [],
  weapons: [],
};

const ADVENTURE_STORAGE_KEY = "adventure";
const initialState = getFromStorage<AdventureStorage>(
  ADVENTURE_STORAGE_KEY,
  defaultState
);

@Service()
export class AdventureStateService {
  public readonly paragraph = signal(initialState.paragraph);
  public readonly notes = signal(initialState.notes);
  public readonly knownDisciplines = signal(new Set(initialState.disciplines));
  public readonly ownedWeapons = signal(initialState.weapons);
  public readonly masteredWeapon = signal(initialState.weaponMastery);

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
      };
      localStorage.setItem(ADVENTURE_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }

  public resetAll(): void {
    this.paragraph.set(defaultState.paragraph);
    this.notes.set([...defaultState.notes]);
    this.knownDisciplines.set(new Set(defaultState.disciplines));
    this.ownedWeapons.set([...defaultState.weapons]);
    this.masteredWeapon.set(undefined);
  }
}

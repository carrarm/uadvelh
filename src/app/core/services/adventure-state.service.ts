import { computed, effect, Service, signal } from '@angular/core';
import { Note } from '@core/data/note';
import { getFromStorage } from '@core/utils/storage.utils';

interface AdventureStorage {
  paragraph: number;
  notes: Note[];
}

const ADVENTURE_STORAGE_KEY = 'adventure';
const initialState = getFromStorage<AdventureStorage>(ADVENTURE_STORAGE_KEY, {
  paragraph: 0,
  notes: [{ title: 'Note du héros' }],
});

@Service()
export class AdventureStateService {
  public readonly paragraph = signal(initialState.paragraph);
  public readonly notes = signal(initialState.notes);

  public readonly pinnedNote = computed(
    () => this.notes().find((note) => note.pinned) ?? this.notes()[0]
  );

  constructor() {
    effect(() => {
      const updatedStorage: AdventureStorage = {
        paragraph: this.paragraph(),
        notes: this.notes(),
      };
      localStorage.setItem(ADVENTURE_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }
}

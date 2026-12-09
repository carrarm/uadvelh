import { effect, Service, signal } from '@angular/core';
import { getFromStorage } from '@core/utils/storage.utils';

interface AdventurerStorage {
  hab: number;
  end: number;
  gold: number;
  maxEnd: number;
}

const ADVENTURER_STORAGE_KEY = 'adventurer';
const initialState = getFromStorage<AdventurerStorage>(ADVENTURER_STORAGE_KEY, {
  end: 0,
  gold: 0,
  hab: 0,
  maxEnd: 0,
});

@Service()
export class AdventurerStateService {
  public readonly dexterity = signal(initialState.hab);
  public readonly endurance = signal(initialState.end);
  public readonly gold = signal(initialState.gold);
  public readonly maxEndurance = signal(initialState.maxEnd);

  constructor() {
    effect(() => {
      const updatedStorage: AdventurerStorage = {
        hab: this.dexterity(),
        end: this.endurance(),
        gold: this.gold(),
        maxEnd: this.maxEndurance(),
      };
      localStorage.setItem(ADVENTURER_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }
}

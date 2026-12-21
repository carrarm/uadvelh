import { effect, Service, signal } from "@angular/core";
import { getFromStorage } from "@core/utils/storage.utils";
import { HeroOrderKey } from "@core/data/disciplines/hero-titles";

interface AdventurerStorage {
  hab: number;
  end: number;
  gold: number;
  maxEnd: number;
  heroOrder: HeroOrderKey;
}

const defaultState: AdventurerStorage = {
  end: 10,
  gold: 0,
  hab: 0,
  maxEnd: 10,
  heroOrder: "KAI",
};

const ADVENTURER_STORAGE_KEY = "adventurer";
const initialState = getFromStorage<AdventurerStorage>(
  ADVENTURER_STORAGE_KEY,
  defaultState
);

@Service()
export class AdventurerStateService {
  public readonly dexterity = signal(initialState.hab);
  public readonly endurance = signal(initialState.end);
  public readonly gold = signal(initialState.gold);
  public readonly maxEndurance = signal(initialState.maxEnd);
  public readonly heroOrder = signal(initialState.heroOrder);

  constructor() {
    effect(() => {
      const updatedStorage: AdventurerStorage = {
        hab: this.dexterity(),
        end: this.endurance(),
        gold: this.gold(),
        maxEnd: this.maxEndurance(),
        heroOrder: this.heroOrder(),
      };
      localStorage.setItem(ADVENTURER_STORAGE_KEY, JSON.stringify(updatedStorage));
    });
  }

  public resetAll(): void {
    this.dexterity.set(defaultState.hab);
    this.endurance.set(defaultState.end);
    this.gold.set(defaultState.gold);
    this.maxEndurance.set(defaultState.maxEnd);
    this.heroOrder.set(defaultState.heroOrder);
  }
}

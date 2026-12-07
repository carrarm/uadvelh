import { effect, Service, signal } from '@angular/core';

interface AdventurerStorage {
  hab: number;
  end: number;
  gold: number;
  maxEnd: number;
  maxGold: number;
}

const ADVENTURER_STORAGE_KEY = 'adventurer';
const stored = localStorage.getItem(ADVENTURER_STORAGE_KEY);
const initialState: AdventurerStorage | undefined = stored
  ? JSON.parse(stored)
  : undefined;

@Service()
export class AdventurerStateService {
  public readonly dexterity = signal(initialState?.hab ?? 0);
  public readonly endurance = signal(initialState?.end ?? 0);
  public readonly gold = signal(initialState?.gold ?? 0);
  public readonly maxEndurance = signal(initialState?.maxEnd ?? 10);
  public readonly maxGold = signal(initialState?.maxGold ?? 50);

  constructor() {
    effect(() => {
      const hab = this.dexterity();
      const end = this.endurance();
      const gold = this.gold();
      const maxEnd = this.maxEndurance();
      const maxGold = this.maxGold();
      localStorage.setItem(
        ADVENTURER_STORAGE_KEY,
        JSON.stringify({ hab, end, gold, maxEnd, maxGold })
      );
    });
  }
}

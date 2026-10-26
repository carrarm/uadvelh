import { effect, inject, Injectable, signal } from '@angular/core';
import { ContextItem } from '@core/context-item';
import { Battle } from '@core/data/battle';
import { getBlow } from '@core/data/blow-table';
import { Observable } from 'rxjs';
import { AdventurerService } from './adventurer.service';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root',
})
export class BattleService {
  private readonly adventurerService = inject(AdventurerService);
  private readonly storage = inject(StorageService);

  private readonly activeBattle = signal<Battle | undefined>(this.loadBattle());

  public readonly battle = this.activeBattle.asReadonly();

  constructor() {
    effect(() => {
      const battle = this.activeBattle();
      this.storage.set('active-battle', battle);
    });
  }

  public startBattle(battle: Battle): void {
    this.activeBattle.set(battle);
  }

  public cancelBattle(): void {
    this.activeBattle.set(undefined);
  }

  public attack(dice: number): void {
    this.activeBattle.update((battle) => {
      if (!battle) {
        return battle;
      }

      const blow = getBlow(battle.quotient, dice);

      return {
        ...battle,
        history: [
          ...battle.history,
          {
            foeLostEnd: blow.foe,
            adventurerLostEnd: blow.adventurer,
          },
        ],
        adventurerEnd:
          blow.adventurer === 'T'
            ? 0
            : Math.max(battle.adventurerEnd - blow.adventurer, 0),
        foeEnd: blow.foe === 'T' ? 0 : Math.max(battle.foeEnd - blow.foe, 0),
      };
    });
  }

  public endBattle(): void {
    const battle = this.activeBattle();
    if (battle) {
      this.adventurerService.adventurer().updateEnd(battle.adventurerEnd);
      this.cancelBattle();
    }
  }

  public updateBattleEnd(adventurerEnd: number, foeEnd: number): void {
    this.activeBattle.update((battle) => {
      if (!battle) {
        return battle;
      }

      return {
        ...battle,
        adventurerEnd,
        foeEnd,
      };
    });
  }

  private loadBattle(): Battle | undefined {
    const storedBattle = this.storage.get('active-battle', undefined);

    if (!storedBattle) {
      return undefined;
    }

    return JSON.parse(storedBattle) as Battle;
  }
}

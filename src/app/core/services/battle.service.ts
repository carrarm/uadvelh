import { effect, inject, Injectable, Signal, signal } from '@angular/core';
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

  private readonly activeBattle = new ContextItem<Battle | undefined>(
    'active-battle',
    undefined,
    this.storage
  );

  public startBattle(battle: Battle): void {
    this.activeBattle.setValue(battle);
  }

  public getActiveBattle(): Signal<Battle | undefined> {
    return this.activeBattle.value;
  }

  public cancelBattle(): void {
    this.activeBattle.setValue(undefined);
  }

  public attack(dice: number): void {
    const battle = this.activeBattle.getValue();

    if (!battle) {
      return;
    }

    const blow = getBlow(battle.quotient, dice);

    const updatedBattle: Battle = {
      ...battle,
      history: [
        ...battle.history,
        {
          foeLostEnd: blow.foe,
          adventurerLostEnd: blow.adventurer,
        },
      ],
      adventurerEnd:
        blow.adventurer === 'T' ? 0 : Math.max(battle.adventurerEnd - blow.adventurer, 0),
      foeEnd: blow.foe === 'T' ? 0 : Math.max(battle.foeEnd - blow.foe, 0),
    };

    this.activeBattle.setValue(updatedBattle);
    this.activeBattle.persist();
  }

  public endBattle(): void {
    const battle = this.activeBattle.getValue();

    if (!battle) {
      return;
    }
    this.adventurerService.adventurer().updateEnd(battle.adventurerEnd);
    this.cancelBattle();
  }

  public updateBattleEnd(adventurerEnd: number, foeEnd: number): void {
    const battle = this.activeBattle.getValue();

    if (!battle) {
      return;
    }
    this.activeBattle.setValue({
      ...battle,
      adventurerEnd,
      foeEnd,
    });
    this.activeBattle.persist();
  }
}

import { inject, Injectable } from '@angular/core';
import { ContextItem } from '@core/context-item';
import { Battle } from '@core/data/battle';
import { getBlow } from '@core/data/blow-table';
import { Observable } from 'rxjs';
import { AdventurerService } from './adventurer.service';

@Injectable({
  providedIn: 'root',
})
export class BattleService {
  private readonly adventurerService = inject(AdventurerService);
  
  private activeBattle = new ContextItem<Battle | undefined>('active-battle', undefined);


  public startBattle(battle: Battle): void {
    this.activeBattle.setValue(battle);
  }

  public getActiveBattle(): Observable<Battle | undefined> {
    return this.activeBattle.getStream();
  }

  public cancelBattle(): void {
    this.activeBattle.setValue(undefined);
  }

  public attack(dice: number): void {
    const battle = this.activeBattle.getValue();
    if (battle) {
      const blow = getBlow(battle.quotient, dice);
      battle.history.push({ foeLostEnd: blow.foe, adventurerLostEnd: blow.adventurer });
      battle.adventurerEnd =
        blow.adventurer === 'T' ? 0 : Math.max(battle.adventurerEnd - blow.adventurer, 0);
      battle.foeEnd = blow.foe === 'T' ? 0 : Math.max(battle.foeEnd - blow.foe, 0);
      this.activeBattle.persist();
    }
  }

  public endBattle(): void {
    const battle = this.activeBattle.getValue();
    if (battle) {
      this.adventurerService.adventurer.updateEnd(battle.adventurerEnd);
      this.cancelBattle();
    }
  }

  public updateBattleEnd(adventurerEnd: number, foeEnd: number): void {
    const battle = this.activeBattle.getValue();
    if (battle) {
      battle.adventurerEnd = adventurerEnd;
      battle.foeEnd = foeEnd;
      this.activeBattle.persist();
    }
  }
}

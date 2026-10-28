import {
  Component,
  inject,
  ChangeDetectionStrategy,
  computed,
  signal,
} from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { BattleBlow, BattleConfiguration } from '@core/data/battle';
import { AdventurerService } from '@core/services/adventurer.service';
import { BattleService } from '@core/services/battle.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faDiceThree, faHandFist } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-battle',
  imports: [
    ButtonComponent,
    FontAwesomeModule,
    NumberInputComponent,
    WeaponListComponent,
  ],
  templateUrl: './battle.component.html',
  styleUrls: ['./battle.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BattleComponent {
  private readonly adventurerService = inject(AdventurerService);
  private readonly battleService = inject(BattleService);

  public adventurer = this.adventurerService.adventurer();
  public config: BattleConfiguration = {
    startingHab: this.adventurer.hab,
    foeHab: 0,
    habModifier: 0,
    weaponHab: 0,
  };
  public adventurerEnd = this.adventurer.end;
  public foeEnd = 0;
  public battleOngoing = false;
  public icons = {
    randomThrow: faDiceThree,
    fight: faHandFist,
  };
  public blowStrength = 0;
  public blowHistory: BattleBlow[] = [];
  public battleDone = false;

  constructor() {
    const battle = this.battleService.battle();

    if (battle) {
      this.battleOngoing = true;
      this.foeEnd = battle.foeEnd;
      this.adventurerEnd = battle.adventurerEnd;
      this.config = battle.configuration;
      this.blowHistory = battle.history;
      this.battleDone = battle.foeEnd === 0 || battle.adventurerEnd === 0;
    }
  }

  public computeQuotient(): number {
    const totalAdventurerHab =
      this.config.startingHab + this.config.habModifier + this.config.weaponHab;
    return totalAdventurerHab - this.config.foeHab;
  }

  public startBattle(): void {
    this.battleService.startBattle({
      foeEnd: this.foeEnd,
      adventurerEnd: this.adventurerEnd,
      configuration: this.config,
      quotient: this.computeQuotient(),
      history: [],
    });
    this.battleOngoing = true;
  }

  public cancelBattle(): void {
    this.battleOngoing = false;
    this.battleService.cancelBattle();
  }

  public randomAttack(): void {
    this.blowStrength = Math.round(Math.random() * 10);
  }

  public attack(): void {
    this.battleService.attack(this.blowStrength);
    this.blowStrength = 0;
  }

  public battleCompleted(): void {
    this.battleService.endBattle();
    this.battleOngoing = false;
  }

  public manualBlow(): void {
    this.battleService.updateBattleEnd(this.adventurerEnd, this.foeEnd);
  }
}

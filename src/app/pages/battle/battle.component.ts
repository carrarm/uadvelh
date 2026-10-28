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

  private readonly adventurer = this.adventurerService.adventurer();

  protected readonly activeBattle = this.battleService.getActiveBattle();

  public readonly battleOngoing = computed(() => !!this.activeBattle());

  public readonly adventurerEnd = computed(
    () => this.activeBattle()?.adventurerEnd ?? this.adventurer.end
  );

  public readonly foeEnd = computed(() => this.activeBattle()?.foeEnd ?? 0);

  public readonly blowHistory = computed(() => this.activeBattle()?.history ?? []);

  public readonly battleDone = computed(() => {
    const battle = this.activeBattle();

    return !!battle && (battle.foeEnd === 0 || battle.adventurerEnd === 0);
  });

  protected config: BattleConfiguration = {
    startingHab: this.adventurer.hab,
    foeHab: 0,
    habModifier: 0,
    weaponHab: 0,
  };

  protected readonly foeEndDraft = signal(0);
  protected icons = {
    randomThrow: faDiceThree,
    fight: faHandFist,
  };
  protected blowStrength = 0;

  constructor() {
    const battle = this.battleService.getActiveBattle()();

    if (battle) {
      this.config = { ...battle.configuration };
    }
  }

  public computeQuotient(): number {
    const totalAdventurerHab =
      this.config.startingHab + this.config.habModifier + this.config.weaponHab;
    return totalAdventurerHab - this.config.foeHab;
  }

  public startBattle(): void {
    this.battleService.startBattle({
      foeEnd: this.foeEndDraft(),
      adventurerEnd: this.adventurer.end,
      configuration: { ...this.config },
      quotient: this.computeQuotient(),
      history: [],
    });
  }

  public cancelBattle(): void {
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
  }

  public manualBlow(adventurerEnd: number, foeEnd: number): void {
    this.battleService.updateBattleEnd(adventurerEnd, foeEnd);
  }
}

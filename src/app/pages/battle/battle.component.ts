import { Component, inject, computed, signal } from '@angular/core';
import { ButtonComponent } from '@components/common/button/button.component';
import { CounterComponent } from '@components/common/counter/counter.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { BattleConfiguration } from '@core/data/battle';
import { AdventurerService } from '@core/services/adventurer.service';
import { BattleService } from '@core/services/battle.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faDiceThree, faHandFist } from '@fortawesome/free-solid-svg-icons';
import { AdventurerStateService } from '@core/services/adventurer-state.service';

@Component({
  selector: 'uav-battle',
  imports: [ButtonComponent, FontAwesomeModule, CounterComponent, WeaponListComponent],
  templateUrl: './battle.component.html',
  styleUrl: './battle.component.scss',
})
export class BattleComponent {
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly battleService = inject(BattleService);

  protected readonly activeBattle = this.battleService.getActiveBattle();
  protected readonly battleOngoing = computed(() => !!this.activeBattle());
  protected readonly adventurerEnd = computed(
    () => this.activeBattle()?.adventurerEnd ?? this.adventurerState.endurance()
  );
  protected readonly foeEnd = computed(() => this.activeBattle()?.foeEnd ?? 0);
  protected readonly blowHistory = computed(() => this.activeBattle()?.history ?? []);
  protected readonly battleDone = computed(() => {
    const battle = this.activeBattle();

    return !!battle && (battle.foeEnd === 0 || battle.adventurerEnd === 0);
  });
  protected config: BattleConfiguration = {
    startingHab: this.adventurerState.dexterity(),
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
    const battle = this.activeBattle();

    if (battle) {
      this.config = { ...battle.configuration };
    }
  }

  protected computeQuotient(): number {
    const totalAdventurerHab =
      this.config.startingHab + this.config.habModifier + this.config.weaponHab;
    return totalAdventurerHab - this.config.foeHab;
  }

  protected startBattle(): void {
    this.battleService.startBattle({
      foeEnd: this.foeEndDraft(),
      adventurerEnd: this.adventurerState.endurance(),
      configuration: { ...this.config },
      quotient: this.computeQuotient(),
      history: [],
    });
  }

  protected cancelBattle(): void {
    this.battleService.cancelBattle();
  }

  protected randomAttack(): void {
    this.blowStrength = Math.round(Math.random() * 10);
  }

  protected attack(): void {
    this.battleService.attack(this.blowStrength);
    this.blowStrength = 0;
  }

  protected battleCompleted(): void {
    this.battleService.endBattle();
  }

  protected manualBlow(adventurerEnd: number, foeEnd: number): void {
    this.battleService.updateBattleEnd(adventurerEnd, foeEnd);
  }
}

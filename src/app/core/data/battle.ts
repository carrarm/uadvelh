import { Blow } from './blow-table';

export interface BattleConfiguration {
  startingHab: number;
  habModifier: number;
  weaponHab: number;
  foeHab: number;
}

export interface Battle {
  quotient: number;
  adventurerEnd: number;
  foeEnd: number;
  configuration: BattleConfiguration;
  history: BattleBlow[];
}

export interface BattleBlow {
  adventurerLostEnd: Blow;
  foeLostEnd: Blow;
}

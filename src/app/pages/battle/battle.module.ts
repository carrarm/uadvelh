import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { BattleComponent } from './battle.component';

@NgModule({
  declarations: [BattleComponent],
  imports: [
    ButtonComponent,
    CommonModule,
    FontAwesomeModule,
    NumberInputComponent,
    WeaponListComponent,
  ],
})
export class BattleModule {}

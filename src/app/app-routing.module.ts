import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdventurerComponent } from './pages/adventurer/adventurer.component';
import { BattleComponent } from './pages/battle/battle.component';
import { HistoryComponent } from './pages/history/history.component';

const routes: Routes = [
  {
    path: 'aventurier',
    component: AdventurerComponent,
  },
  {
    path: 'combat',
    component: BattleComponent,
  },
  {
    path: 'historique',
    component: HistoryComponent,
  },
  { path: '**', redirectTo: '/aventurier' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

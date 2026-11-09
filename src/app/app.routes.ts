import { Routes } from '@angular/router';
import { AdventurerComponent } from './pages/adventurer/adventurer.component';
import { BattleComponent } from './pages/battle/battle.component';
import { HistoryComponent } from './pages/history/history.component';

export const routes: Routes = [
  {
    path: 'aventurier',
    loadComponent: () =>
      import('./pages/adventurer/adventurer.component').then(
        (c) => c.AdventurerComponent
      ),
  },
  {
    path: 'combat',
    loadComponent: () =>
      import('./pages/battle/battle.component').then((c) => c.BattleComponent),
  },
  {
    path: 'historique',
    loadComponent: () =>
      import('./pages/history/history.component').then((c) => c.HistoryComponent),
  },
  { path: '**', redirectTo: '/aventurier' },
];

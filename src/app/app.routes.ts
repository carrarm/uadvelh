import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "aventurier",
    loadComponent: () =>
      import("./pages/adventurer/adventurer.component").then(
        (c) => c.AdventurerComponent
      ),
  },
  {
    path: "combat",
    loadComponent: () =>
      import("./pages/battle/battle.component").then((c) => c.BattleComponent),
  },
  {
    path: "historique",
    loadComponent: () =>
      import("./pages/history/history.component").then((c) => c.HistoryComponent),
  },
  {
    path: "parametres",
    loadComponent: () =>
      import("./pages/settings/settings.component").then((c) => c.SettingsComponent),
  },
  { path: "**", redirectTo: "/aventurier" },
];

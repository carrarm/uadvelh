import { Component } from "@angular/core";
import { MatButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { ObjectListComponent } from "@components/object-list/object-list.component";
import { CardComponent } from "@components/common/card/card.component";
import { DisciplinePanelComponent } from "@pages/adventurer/discipline-panel/discipline-panel.component";

import { AdventurerStatsComponent } from "./adventurer-stats/adventurer-stats.component";
import { WeaponPanelComponent } from "@pages/adventurer/weapon-panel/weapon-panel.component";
import { BackpackPanelComponent } from "@pages/adventurer/backpack-panel/backpack-panel.component";

@Component({
  selector: "ls-adventurer",
  imports: [
    AdventurerStatsComponent,
    ObjectListComponent,
    CardComponent,
    MatButton,
    MatIcon,
    DisciplinePanelComponent,
    WeaponPanelComponent,
    BackpackPanelComponent,
  ],
  templateUrl: "./adventurer.component.html",
  styleUrl: "./adventurer.component.scss",
})
export class AdventurerComponent {}

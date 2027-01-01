import { Component, computed, inject } from "@angular/core";
import { CardComponent } from "@components/common/card/card.component";
import { MatIcon } from "@angular/material/icon";
import { MatButton } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";

import { WeaponListComponent } from "@components/weapon-list/weapon-list.component";

import { WeaponEditorComponent } from "./weapon-editor/weapon-editor.component";
import { WeaponService } from "@core/services/weapon.service";
import { BadgeComponent } from "@components/common/badge/badge.component";

const MAX_WEAPONS = 2;

@Component({
  imports: [CardComponent, MatIcon, MatButton, WeaponListComponent, BadgeComponent],
  selector: "ls-weapon-panel",
  styleUrl: "./weapon-panel.component.scss",
  templateUrl: "./weapon-panel.component.html",
})
export class WeaponPanelComponent {
  private readonly dialog = inject(MatDialog);
  private readonly weaponService = inject(WeaponService);

  protected readonly totalWeapons = computed(
    () => this.weaponService.ownedWeapons().length
  );

  protected readonly hasTooManyWeapons = computed(
    () => this.totalWeapons() > MAX_WEAPONS
  );

  protected readonly ownedWeaponsText = computed(
    () => `${this.totalWeapons()}/${MAX_WEAPONS} arme(s)`
  );

  protected openEditor(): void {
    this.dialog.open(WeaponEditorComponent);
  }
}

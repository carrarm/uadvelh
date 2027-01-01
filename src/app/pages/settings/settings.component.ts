import { Component, inject } from "@angular/core";
import { MatButton } from "@angular/material/button";
import { BackpackStateService } from "@core/state/backpack-state.service";
import { AdventureStateService } from "@core/state/adventure-state.service";
import { AdventurerStateService } from "@core/state/adventurer-state.service";
import { CardComponent } from "@components/common/card/card.component";
import { VersionUpdateService } from "@core/services/version-update.service";
import { BadgeComponent } from "@components/common/badge/badge.component";

@Component({
  imports: [MatButton, CardComponent, BadgeComponent],
  selector: "ls-settings",
  styleUrl: "./settings.component.scss",
  templateUrl: "./settings.component.html",
})
export class SettingsComponent {
  private readonly adventureState = inject(AdventureStateService);
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly backpackState = inject(BackpackStateService);
  private readonly versionUpdate = inject(VersionUpdateService);

  protected readonly hasAppUpdate = this.versionUpdate.newVersionReady;

  protected resetAdventure(): void {
    this.backpackState.resetAll();
    this.adventureState.resetAll();
    this.adventurerState.resetAll();
  }

  protected updateApp(): void {
    this.versionUpdate.installUpdate();
  }
}

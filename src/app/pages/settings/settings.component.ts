import { Component, inject } from "@angular/core";
import { MatButton } from "@angular/material/button";
import { BackpackStateService } from "@core/state/backpack-state.service";
import { AdventureStateService } from "@core/state/adventure-state.service";
import { AdventurerStateService } from "@core/state/adventurer-state.service";

@Component({
  imports: [MatButton],
  selector: "ls-settings",
  styleUrl: "./settings.component.scss",
  templateUrl: "./settings.component.html",
})
export class SettingsComponent {
  private readonly adventureState = inject(AdventureStateService);
  private readonly adventurerState = inject(AdventurerStateService);
  private readonly backpackState = inject(BackpackStateService);

  protected resetAdventure(): void {
    this.backpackState.resetAll();
    this.adventureState.resetAll();
    this.adventurerState.resetAll();
  }
}

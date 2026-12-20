import { Component, inject, output } from "@angular/core";
import { BackpackService } from "@core/services/backpack.service";
import { MatButton } from "@angular/material/button";
import { MatTooltip } from "@angular/material/tooltip";
import { BackpackItem } from "@core/data/items/item.model";
import { MatIcon } from "@angular/material/icon";
import { StrokedIconButtonComponent } from "@components/common/stroked-icon-button/stroked-icon-button.component";

@Component({
  imports: [MatButton, MatTooltip, MatIcon, StrokedIconButtonComponent],
  selector: "ls-backpack-object-selector",
  styleUrl: "./backpack-object-selector.component.scss",
  templateUrl: "./backpack-object-selector.component.html",
})
export class BackpackObjectSelectorComponent {
  public readonly selected = output<BackpackItem>();

  private readonly backpackService = inject(BackpackService);

  protected readonly allItems = this.backpackService.allBackpackItems;

  protected deleteObject(item: BackpackItem): void {
    this.backpackService.deleteBackpackItem(item.key);
  }
}

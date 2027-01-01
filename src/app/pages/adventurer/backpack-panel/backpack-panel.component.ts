import { Component, computed, inject } from "@angular/core";
import { CardComponent } from "@components/common/card/card.component";
import { MatIcon } from "@angular/material/icon";
import { MatButton } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";
import { BackpackEditorComponent } from "@pages/adventurer/backpack-panel/backpack-editor/backpack-editor.component";
import { ItemListComponent } from "@components/items/item-list/item-list.component";
import { BackpackService } from "@core/services/backpack.service";
import { MessageComponent } from "@components/common/message/message.component";
import { BadgeComponent } from "@components/common/badge/badge.component";
import { BackpackItemListComponent } from "@components/items/backpack-item-list/backpack-item-list.component";

const MAX_ITEMS = 8;

@Component({
  imports: [
    CardComponent,
    MatIcon,
    MatButton,
    MessageComponent,
    BadgeComponent,
    BackpackItemListComponent,
  ],
  selector: "ls-backpack-panel",
  styleUrl: "./backpack-panel.component.scss",
  templateUrl: "./backpack-panel.component.html",
})
export class BackpackPanelComponent {
  private readonly backpackService = inject(BackpackService);
  private readonly dialog = inject(MatDialog);

  protected readonly totalOwned = computed(() =>
    this.backpackService
      .ownedBackpackItems()
      .reduce((total, item) => total + item.owned, 0)
  );

  protected readonly hasTooManyItems = computed(() => this.totalOwned() > MAX_ITEMS);

  protected readonly ownedItemsText = computed(
    () => `${this.totalOwned()}/${MAX_ITEMS} objet(s)`
  );

  protected openEditor(): void {
    this.dialog.open(BackpackEditorComponent, { width: "400px", minHeight: "200px" });
  }
}

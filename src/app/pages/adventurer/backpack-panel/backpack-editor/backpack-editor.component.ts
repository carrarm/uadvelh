import { Component, inject, signal } from "@angular/core";
import { DialogTitleComponent } from "@components/common/dialog-title/dialog-title.component";
import { MatDialogActions, MatDialogContent } from "@angular/material/dialog";
import { MatButton } from "@angular/material/button";
import { MatMenu, MatMenuTrigger } from "@angular/material/menu";
import { BackpackObjectSelectorComponent } from "@pages/adventurer/backpack-panel/backpack-editor/backpack-object-selector/backpack-object-selector.component";
import { BackpackItem } from "@core/data/items/item.model";
import { BackpackService } from "@core/services/backpack.service";
import { DividerComponent } from "@components/common/divider/divider.component";
import { MatIcon } from "@angular/material/icon";
import { ItemEditorComponent } from "@pages/adventurer/backpack-panel/backpack-editor/item-editor/item-editor.component";
import { BackpackItemListComponent } from "@components/items/backpack-item-list/backpack-item-list.component";

@Component({
  imports: [
    DialogTitleComponent,
    MatButton,
    MatDialogContent,
    MatMenu,
    MatMenuTrigger,
    BackpackObjectSelectorComponent,
    MatDialogActions,
    DividerComponent,
    MatIcon,
    ItemEditorComponent,
    BackpackItemListComponent,
  ],
  selector: "ls-backpack-editor",
  styleUrl: "./backpack-editor.component.scss",
  templateUrl: "./backpack-editor.component.html",
})
export class BackpackEditorComponent {
  private readonly backpackService = inject(BackpackService);

  protected readonly items = this.backpackService.ownedBackpackItems;
  protected readonly editedItem = signal<string | undefined>(undefined);
  protected readonly itemEditorActive = signal(false);

  protected addExistingToBackpack(item: BackpackItem): void {
    this.backpackService.addBackpackItem(item.key);
  }

  protected editItem(itemKey: string): void {
    this.editedItem.set(itemKey);
    this.itemEditorActive.set(true);
  }

  protected removeItem(itemKey: string): void {
    this.backpackService.removeBackpackItem(itemKey);
  }

  protected closeItemEditor(): void {
    this.editedItem.set(undefined);
    this.itemEditorActive.set(false);
  }
}

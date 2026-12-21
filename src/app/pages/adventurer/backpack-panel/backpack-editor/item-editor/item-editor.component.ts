import { Component, inject, input, OnInit, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatFormField, MatInput, MatLabel } from "@angular/material/input";
import { form, FormField } from "@angular/forms/signals";
import { BackpackItem } from "@core/data/items/item.model";
import { BackpackService } from "@core/services/backpack.service";
import { MatButton } from "@angular/material/button";
import { ImageSelectComponent } from "@components/common/image-select/image-select.component";
import { MatTooltip } from "@angular/material/tooltip";

type ItemFormModel = Required<Omit<BackpackItem, "owned" | "key">>;

@Component({
  imports: [
    FormsModule,
    MatFormField,
    MatLabel,
    FormField,
    MatInput,
    MatButton,
    ImageSelectComponent,
    MatTooltip,
  ],
  selector: "ls-item-editor",
  styleUrl: "./item-editor.component.scss",
  templateUrl: "./item-editor.component.html",
})
export class ItemEditorComponent implements OnInit {
  public readonly itemKey = input<string>();
  public readonly editorClosed = output<void>();

  private readonly backpackService = inject(BackpackService);

  private readonly itemModel = signal<ItemFormModel>({
    name: "",
    description: "",
    image: "",
  });
  protected readonly itemForm = form(this.itemModel);

  private editedItem?: BackpackItem;

  public ngOnInit() {
    const key = this.itemKey();
    if (!key) {
      return;
    }
    this.editedItem = this.backpackService
      .allBackpackItems()
      .find((item) => item.key === key);
    if (this.editedItem) {
      this.itemModel.set({ ...this.editedItem, image: this.editedItem.image ?? "" });
    }
  }

  protected deleteItem(): void {
    if (!this.editedItem) {
      return;
    }
    this.backpackService.deleteBackpackItem(this.editedItem.key);
    this.editorClosed.emit();
  }

  protected saveItem(): void {
    const formValue = this.itemForm().value();
    const { key, owned } = this.editedItem ?? { key: "", owned: 1 };
    const image = formValue.image || undefined;
    this.backpackService.saveBackpackItem({ ...formValue, key, owned, image });
    this.editorClosed.emit();
  }
}

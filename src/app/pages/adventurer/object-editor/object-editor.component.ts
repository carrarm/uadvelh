import { Component, input, inject, booleanAttribute } from '@angular/core';

import { ButtonComponent } from '@components/common/button/button.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { InventoryService } from '@core/services/inventory.service';

@Component({
  selector: 'uav-object-editor',
  imports: [ButtonComponent, ObjectListComponent],
  templateUrl: './object-editor.component.html',
  styleUrl: './object-editor.component.scss',
})
export class ObjectEditorComponent {
  private readonly inventoryService = inject(InventoryService);

  public readonly special = input(false, { transform: booleanAttribute });

  protected clearHistory(): void {
    this.inventoryService.clearObjectHistory(this.special());
  }
}

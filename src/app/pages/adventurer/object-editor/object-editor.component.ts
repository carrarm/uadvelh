import { Component, input, inject, booleanAttribute } from '@angular/core';
import { InventoryService } from '@core/services/inventory.service';

@Component({
  selector: 'uav-object-editor',
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.scss'],
  standalone: false,
})
export class ObjectEditorComponent {
  private readonly inventoryService = inject(InventoryService);

  public readonly special = input(false, { transform: booleanAttribute });

  public clearHistory(): void {
    this.inventoryService.clearObjectHistory(this.special());
  }
}

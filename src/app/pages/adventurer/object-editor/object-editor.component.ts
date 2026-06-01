import { Component, input, inject } from '@angular/core';
import { coerceBoolean } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';
import { InventoryService } from '@core/services/inventory.service';

@Component({
  selector: 'uav-object-editor',
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.scss'],
  standalone: false,
})
export class ObjectEditorComponent {
  private readonly inventoryService = inject(InventoryService);

  public readonly special = input<CoercedBoolean>();

  public clearHistory(): void {
    this.inventoryService.clearObjectHistory(coerceBoolean(this.special()));
  }
}

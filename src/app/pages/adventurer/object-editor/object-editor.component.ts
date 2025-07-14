import { Component, Input } from '@angular/core';
import { coerceBoolean } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';
import { InventoryService } from '@core/services/inventory.service';

@Component({
    selector: 'uav-object-editor',
    templateUrl: './object-editor.component.html',
    styleUrls: ['./object-editor.component.scss'],
    standalone: false
})
export class ObjectEditorComponent {
  @Input() special?: CoercedBoolean;

  constructor(private inventoryService: InventoryService) {}

  public clearHistory(): void {
    this.inventoryService.clearObjectHistory(coerceBoolean(this.special));
  }
}

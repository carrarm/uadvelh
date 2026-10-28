import {
  Component,
  input,
  inject,
  booleanAttribute,
  ChangeDetectionStrategy,
} from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { InventoryService } from '@core/services/inventory.service';

@Component({
  selector: 'uav-object-editor',
  imports: [ButtonComponent, ObjectListComponent],
  templateUrl: './object-editor.component.html',
  styleUrls: ['./object-editor.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ObjectEditorComponent {
  private readonly inventoryService = inject(InventoryService);

  public readonly special = input(false, { transform: booleanAttribute });

  public clearHistory(): void {
    this.inventoryService.clearObjectHistory(this.special());
  }
}

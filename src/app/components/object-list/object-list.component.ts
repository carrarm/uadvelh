import {
  Component,
  input,
  inject,
  booleanAttribute,
  signal,
  computed,
  effect,
} from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAdd, faMinus } from '@fortawesome/free-solid-svg-icons';

import { ButtonComponent } from '@components/common/button/button.component';
import { NumberInputComponent } from '@components/common/number-input/number-input.component';
import { TextInputComponent } from '@components/common/text-input/text-input.component';
import { InventoryObject } from '@core/data/objects';
import { InventoryService } from '@core/services/inventory.service';

@Component({
  selector: 'uav-object-list',
  imports: [
    ButtonComponent,
    FontAwesomeModule,
    FormField,
    NumberInputComponent,
    TextInputComponent,
  ],
  templateUrl: './object-list.component.html',
  styleUrl: './object-list.component.scss',
})
export class ObjectListComponent {
  private readonly inventoryService = inject(InventoryService);

  public readonly history = input(false, { transform: booleanAttribute });
  public readonly special = input(false, { transform: booleanAttribute });
  public readonly canCreate = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });
  public readonly hasQuantity = input(false, { transform: booleanAttribute });

  protected readonly objects = signal<InventoryObject[]>([]);
  protected readonly newObject = signal<InventoryObject>({
    ...ObjectListComponent.DEFAULT_NEW_OBJECT,
  });
  protected readonly objectForm = form(this.newObject, (path) => {
    required(path.name, {
      message: 'Le nom est obligatoire.',
    });
  });
  protected readonly hasReachedMaxLimit = computed(
    () => this.objects().reduce((total, obj) => total + obj.quantity, 0) > 8
  );
  protected readonly icons = {
    delete: faMinus,
    add: faAdd,
  };

  private static readonly DEFAULT_NEW_OBJECT: InventoryObject = {
    name: '',
    endModifier: 0,
    habModifier: 0,
    quantity: 1,
  };

  constructor() {
    effect(() => {
      const history = this.history();
      const special = this.special();

      const objects = history
        ? this.inventoryService.getObjectHistory(special)
        : this.inventoryService.getObjects(special);

      this.objects.set(objects);
    });
  }

  protected addObject(): void {
    if (this.objectForm().invalid()) {
      return;
    }

    const object = { ...this.newObject() };

    this.inventoryService.addObject(object, this.special());
    this.newObject.set({ ...ObjectListComponent.DEFAULT_NEW_OBJECT });
  }

  protected removeObject(obj: InventoryObject): void {
    this.inventoryService.removeObject(obj, this.special());
  }

  protected addFromHistory(obj: InventoryObject): void {
    this.inventoryService.addObject(obj, this.special());
  }

  protected updateObjectQuantity(obj: InventoryObject, quantity: number): void {
    if (quantity <= 0) {
      this.removeObject(obj);
    } else {
      this.inventoryService.updateObjectQuantity(obj, quantity, this.special());
    }
  }
}

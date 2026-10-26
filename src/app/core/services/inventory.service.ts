import { inject, Injectable, Signal } from '@angular/core';
import { ContextArrayItem } from '@core/context-item';
import { InventoryObject } from '@core/data/objects';
import { Observable } from 'rxjs';
import { StorageService } from './storage.service';

const objectComparator = (o1: InventoryObject, o2: InventoryObject) =>
  o1.name === o2.name;

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private readonly storage = inject(StorageService);

  private readonly objects = new ContextArrayItem<InventoryObject>(
    'objects',
    [],
    objectComparator,
    this.storage
  );
  private readonly objectsHistory = new ContextArrayItem<InventoryObject>(
    'objects-history',
    [],
    objectComparator,
    this.storage
  );
  private readonly specialObjects = new ContextArrayItem<InventoryObject>(
    'special-objects',
    [],
    objectComparator,
    this.storage
  );
  private readonly specialObjectsHistory = new ContextArrayItem<InventoryObject>(
    'special-objects-history',
    [],
    objectComparator,
    this.storage
  );

  public getObjects(special = false): InventoryObject[] {
    return special ? this.specialObjects.value() : this.objects.value();
  }

  public getObjectHistory(special = false): InventoryObject[] {
    return special ? this.specialObjectsHistory.value() : this.objectsHistory.value();
  }

  public addObject(obj: InventoryObject, special = false): void {
    const objects = special ? this.specialObjects : this.objects;
    const history = special ? this.specialObjectsHistory : this.objectsHistory;

    objects.addValue(obj);
    history.removeValue(obj);
  }

  public removeObject(obj: InventoryObject, special = false): void {
    const objects = special ? this.specialObjects : this.objects;
    const history = special ? this.specialObjectsHistory : this.objectsHistory;

    objects.removeValue(obj);
    history.addValue(obj);
  }

  public clearObjectHistory(special = false): void {
    const history = special ? this.specialObjectsHistory : this.objectsHistory;

    history.setValue([]);
  }

  public persistObjectCollection(special = false): void {
    const objects = special ? this.specialObjects : this.objects;

    objects.persist();
  }

  public updateObjectQuantity(
    obj: InventoryObject,
    quantity: number,
    special = false
  ): void {
    const objects = special ? this.specialObjects : this.objects;

    objects.updateValue(obj, (current) => ({ ...current, quantity }));
  }
}

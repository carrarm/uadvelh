import { Injectable } from '@angular/core';
import { ContextArrayItem } from '@core/context-item';
import { InventoryObject } from '@core/data/objects';
import { Observable } from 'rxjs';

const objectComparator = (o1: InventoryObject, o2: InventoryObject) =>
  o1.name === o2.name;

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  private readonly objects = new ContextArrayItem<InventoryObject>(
    'objects',
    [],
    objectComparator
  );
  private readonly objectsHistory = new ContextArrayItem<InventoryObject>(
    'objects-history',
    [],
    objectComparator
  );
  private readonly specialObjects = new ContextArrayItem<InventoryObject>(
    'special-objects',
    [],
    objectComparator
  );
  private readonly specialObjectsHistory = new ContextArrayItem<InventoryObject>(
    'special-objects-history',
    [],
    objectComparator
  );

  constructor() {}

  public getObjects(special = false): Observable<InventoryObject[]> {
    return special ? this.specialObjects.getStream() : this.objects.getStream();
  }

  public getObjectHistory(special = false): Observable<InventoryObject[]> {
    return special
      ? this.specialObjectsHistory.getStream()
      : this.objectsHistory.getStream();
  }

  public addObject(obj: InventoryObject, special = false): void {
    if (special) {
      this.specialObjects.addValue(obj);
      this.specialObjectsHistory.removeValue(obj);
    } else {
      this.objects.addValue(obj);
      this.objectsHistory.removeValue(obj);
    }
  }

  public removeObject(obj: InventoryObject, special = false): void {
    if (special) {
      this.specialObjects.removeValue(obj);
      this.specialObjectsHistory.addValue(obj);
    } else {
      this.objects.removeValue(obj);
      this.objectsHistory.addValue(obj);
    }
  }

  public clearObjectHistory(special = false): void {
    if (special) {
      this.specialObjectsHistory.setValue([]);
    } else {
      this.objectsHistory.setValue([]);
    }
  }

  public persistObjectCollection(special = false): void {
    if (special) {
      this.specialObjects.persist();
    } else {
      this.objects.persist();
    }
  }
}

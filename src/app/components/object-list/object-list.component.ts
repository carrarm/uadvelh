import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { TextInputComponent } from '@components/text-input/text-input.component';
import { CoercedProperties, coerceAll } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';
import { InventoryObject } from '@core/data/objects';
import { InventoryService } from '@core/services/inventory.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faAdd, faMinus } from '@fortawesome/free-solid-svg-icons';
import { Subscription } from 'rxjs';

@Component({
    selector: 'uav-object-list',
    imports: [
        ButtonComponent,
        CommonModule,
        FontAwesomeModule,
        NumberInputComponent,
        TextInputComponent,
    ],
    templateUrl: './object-list.component.html',
    styleUrls: ['./object-list.component.scss']
})
export class ObjectListComponent implements OnInit, OnDestroy {
  @Input() history?: CoercedBoolean;
  @Input() special?: CoercedBoolean;
  @Input() canCreate?: CoercedBoolean;
  @Input() canDelete?: CoercedBoolean;
  @Input() hasQuantity?: CoercedBoolean;

  public objects: InventoryObject[] = [];
  public componentOptions: CoercedProperties = {};
  public newObject: InventoryObject = { ...ObjectListComponent.DEFAULT_NEW_OBJECT };
  public hasReachedMaxLimit = false;
  public icons = {
    delete: faMinus,
    add: faAdd,
  };

  private static readonly DEFAULT_NEW_OBJECT: InventoryObject = {
    name: '',
    endModifier: 0,
    habModifier: 0,
    quantity: 1,
  };
  private subscription = new Subscription();

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.componentOptions = coerceAll(this, [
      'owned',
      'history',
      'special',
      'canCreate',
      'canDelete',
      'hasQuantity',
    ]);
    const objects$ = this.componentOptions['history']
      ? this.inventoryService.getObjectHistory(this.componentOptions['special'])
      : this.inventoryService.getObjects(this.componentOptions['special']);
    this.subscription = objects$.subscribe((objects) => {
      this.objects = objects;
      this.hasReachedMaxLimit =
        this.objects.reduce((acc, obj) => acc + obj.quantity, 0) > 8;
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  public addObject(): void {
    if (this.newObject.name) {
      this.inventoryService.addObject(this.newObject, this.componentOptions['special']);
      this.newObject = { ...ObjectListComponent.DEFAULT_NEW_OBJECT };
    }
  }

  public removeObject(obj: InventoryObject): void {
    this.inventoryService.removeObject(obj, this.componentOptions['special']);
  }

  public addFromHistory(obj: InventoryObject): void {
    this.inventoryService.addObject(obj, this.componentOptions['special']);
  }

  public updateObjectQuantity(obj: InventoryObject, quantity: number): void {
    if (quantity <= 0) {
      this.removeObject(obj);
    } else {
      obj.quantity = quantity;
      this.inventoryService.persistObjectCollection(this.componentOptions['special']);
    }
  }
}

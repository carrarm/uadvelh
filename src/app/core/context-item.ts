import { signal, Signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { StorageService } from './services/storage.service';

export class ContextItem<T> {
  protected readonly data: WritableSignal<T>;
  public readonly value: Signal<T>;

  constructor(
    private readonly storageKey: string,
    initialValue: T,
    private readonly storage: StorageService
  ) {
    this.data = signal(this.storage.get(storageKey, initialValue));
    this.value = this.data.asReadonly();
  }

  public getValue(): T {
    return this.data();
  }

  public setValue(value: T): void {
    this.data.set(value);
    this.storage.set(this.storageKey, value);
  }

  public persist(): void {
    this.storage.set(this.storageKey, this.data());
  }
}

export class ContextArrayItem<T> extends ContextItem<T[]> {
  constructor(
    storageKey: string,
    initialValue: T[],
    private readonly comparatorPredicate: (a: T, b: T) => boolean,
    storage: StorageService
  ) {
    super(storageKey, initialValue, storage);
  }

  /**
   * Adds a value to the collection.
   *
   * @param newValue Value to add
   */
  public addValue(newValue: T): void {
    this.setValue([...this.getValue(), newValue]);
  }

  /**
   * Removes a value from the collection.
   *
   * @param value Value to remove. Will be used against the comparatorPredicate.
   */
  public removeValue(value: T): void {
    this.setValue(this.getValue().filter((v) => !this.comparatorPredicate(v, value)));
  }

  public updateValue(value: T, updateFn: (current: T) => T): void {
    const updatedValue = this.getValue().map((current) =>
      this.comparatorPredicate(current, value) ? updateFn(current) : current
    );

    this.setValue(updatedValue);
  }
}

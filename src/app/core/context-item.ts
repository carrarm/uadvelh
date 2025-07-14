import { BehaviorSubject, Observable } from 'rxjs';

export class ContextItem<T> {
  private readonly storageKey: string;
  private readonly data: BehaviorSubject<T>;

  constructor(storageKey: string, initialValue: T) {
    this.data = new BehaviorSubject<T>(initialValue);
    this.storageKey = storageKey;
    this.loadFromStorage();
  }

  public getStream(): Observable<T> {
    return this.data.asObservable();
  }

  public getValue(): T {
    return this.data.getValue();
  }

  public setValue(value: T): void {
    this.data.next(value);
    localStorage.setItem(this.storageKey, JSON.stringify(value));
  }

  public persist(): void {
    this.setValue(this.getValue());
  }

  private loadFromStorage(): void {
    const storedValue = localStorage.getItem(this.storageKey);
    if (storedValue !== null) {
      this.data.next(JSON.parse(storedValue));
    }
  }
}

export class ContextArrayItem<T> extends ContextItem<T[]> {
  constructor(
    storageKey: string,
    initialValue: T[],
    private comparatorPredicate: (a: T, b: T) => boolean
  ) {
    super(storageKey, initialValue);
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
}

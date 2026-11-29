import {
  booleanAttribute,
  Component,
  computed,
  input,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'uav-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss',
})
export class CounterComponent {
  public readonly value = model<number>(0);
  public readonly min = input<number>(0);
  public readonly max = input<number>();
  public readonly withInput = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly size = input<'small' | 'medium' | 'large'>('medium');

  protected sizeClass = computed(() => `uav-input-field--${this.size()}`);

  protected addValue(value: number): void {
    this.value.update((current) => (current ?? 0) + value);
  }
}

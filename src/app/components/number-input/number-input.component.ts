import {
  booleanAttribute,
  Component,
  Input,
  input,
  model,
  output,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'uav-number-input',
  imports: [],
  templateUrl: './number-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./number-input.component.scss'],
})
export class NumberInputComponent implements FormValueControl<number> {
  public readonly unit = input<string>();
  public readonly label = input<string>();
  public readonly value = model<number>(0);
  public readonly max = input<number | undefined>();
  public readonly hideButtons = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });

  protected onChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      const input = event.target;
      const value = input.valueAsNumber;

      if (!Number.isNaN(value)) {
        const clampedValue = this.clampedValue(value);

        this.value.set(clampedValue);
        input.value = String(clampedValue);
      }
    }
  }

  protected addValue(value: number): void {
    this.value.update((current) => (current ?? 0) + value);
  }

  private clampedValue(value: number): number {
    const min = 0;
    const max = this.max();

    return Math.max(min, max ? Math.min(value, max) : value);
  }
}

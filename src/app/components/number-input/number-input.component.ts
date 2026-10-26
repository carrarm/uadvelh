import {
  booleanAttribute,
  Component,
  Input,
  input,
  model,
  output,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'uav-number-input',
  imports: [],
  templateUrl: './number-input.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./number-input.component.scss'],
})
export class NumberInputComponent {
  public readonly unit = input<string>();
  public readonly label = input<string>();
  public readonly value = model<number>(0);
  public readonly hideButtons = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });

  public onChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      const value = event.target.valueAsNumber;

      if (!Number.isNaN(value)) {
        this.value.set(value);
      }
    }
  }

  public addValue(value: number): void {
    this.value.update((current) => (current ?? 0) + value);
  }
}

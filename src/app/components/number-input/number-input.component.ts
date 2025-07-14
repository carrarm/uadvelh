import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { coerceBoolean } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';

@Component({
  selector: 'uav-number-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
})
export class NumberInputComponent {
  @Input() unit?: string;
  @Input() label?: string;
  @Input() value?: number = 0;
  @Input()
  set hideButtons(hidden: CoercedBoolean) {
    this.hasModifierButtons = !coerceBoolean(hidden);
  }
  @Input()
  set readonly(isReadonly: CoercedBoolean) {
    this.isReadOnly = !coerceBoolean(isReadonly);
  }

  public hasModifierButtons = true;
  public isReadOnly = false;

  @Output() valueChange = new EventEmitter<number>();

  public onChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.valueChange.emit(event.target.valueAsNumber);
    }
  }

  public addValue(value: number): void {
    this.valueChange.emit((this.value ?? 0) + value);
  }
}

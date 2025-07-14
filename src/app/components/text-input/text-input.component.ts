import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'uav-text-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-input.component.html',
  styleUrls: ['./text-input.component.scss'],
})
export class TextInputComponent {
  @Input() label?: string;
  @Input() value?: string;
  @Output() valueChange = new EventEmitter<string>();

  public onChange(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.valueChange.emit(event.target.value);
    }
  }
}

import { Component, Input, input, model, output } from '@angular/core';

@Component({
  selector: 'uav-text-input',
  imports: [],
  templateUrl: './text-input.component.html',
  styleUrls: ['./text-input.component.scss'],
})
export class TextInputComponent {
  public readonly label = input<string>();
  public readonly value = model<string>();
}

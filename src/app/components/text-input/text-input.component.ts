import {
  Component,
  Input,
  input,
  model,
  output,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'uav-text-input',
  imports: [],
  templateUrl: './text-input.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./text-input.component.scss'],
})
export class TextInputComponent {
  public readonly label = input<string>();
  public readonly value = model<string>();
}

import {
  Component,
  Input,
  input,
  model,
  output,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'uav-text-input',
  imports: [],
  templateUrl: './text-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./text-input.component.scss'],
})
export class TextInputComponent implements FormValueControl<string> {
  public readonly label = input<string>();
  public readonly value = model<string>('');
}

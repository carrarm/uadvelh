import {
  booleanAttribute,
  Component,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CounterComponent } from '@components/common/counter/counter.component';
import { LifeBarComponent } from '@components/common/life-bar/life-bar.component';

@Component({
  imports: [MatIcon, CounterComponent, LifeBarComponent],
  selector: 'uav-stat-card',
  styleUrl: './stat-card.component.scss',
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  public readonly svgIcon = input.required<string>();
  public readonly label = input.required<string>();
  public readonly value = model.required<number>();
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly type = input<'value' | 'progress'>('value');
  public readonly maxValue = input<number>(undefined, { transform: numberAttribute });
}

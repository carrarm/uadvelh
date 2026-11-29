import { booleanAttribute, Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { CounterComponent } from '@components/common/counter/counter.component';
import { ProgressBarComponent } from '@components/common/progress-bar/progress-bar.component';

@Component({
  imports: [MatIcon, CounterComponent, ProgressBarComponent],
  selector: 'uav-stat-card',
  styleUrl: './stat-card.component.scss',
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  public readonly svgIcon = input.required<string>();
  public readonly label = input.required<string>();
  public readonly value = input.required<number>();
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly type = input<'value' | 'progress'>('value');
  public readonly maxValue = input<number>();
}

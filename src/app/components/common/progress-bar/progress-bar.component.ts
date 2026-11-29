import { Component, computed, input, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'uav-progress-bar',
  styleUrl: './progress-bar.component.scss',
  templateUrl: './progress-bar.component.html',
})
export class ProgressBarComponent {
  public readonly currentValue = input.required<number>();
  public readonly maxValue = input.required<number>();

  protected readonly progressWidth = computed(() => {
    const valuePercent = (this.currentValue() * 100) / this.maxValue();
    return Math.round(valuePercent) + '%';
  });
}

import { Component, computed, input, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'uav-life-bar',
  styleUrl: './life-bar.component.scss',
  templateUrl: './life-bar.component.html',
})
export class LifeBarComponent {
  public readonly currentValue = input.required<number>();
  public readonly maxValue = input.required<number>();

  protected readonly progressWidth = computed(() => {
    const valuePercent = (this.currentValue() * 100) / this.maxValue();
    return Math.round(valuePercent) + '%';
  });
}

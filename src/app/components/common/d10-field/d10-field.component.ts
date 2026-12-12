import { Component, computed, input, model, signal } from "@angular/core";
import { MatIcon } from "@angular/material/icon";
import { MatRipple } from "@angular/material/core";

@Component({
  imports: [MatIcon, MatRipple],
  selector: "uav-d10-field",
  styleUrl: "./d10-field.component.scss",
  templateUrl: "./d10-field.component.html",
})
export class D10FieldComponent {
  public readonly value = model<number>();

  /**
   * Text displayed instead of the value. It must contain 10 strings, one for each possible roll result.
   * If no label is provided or the array is not long enough, the value will be displayed instead.
   */
  public readonly valueLabel = input<string[]>();

  protected isRolling = signal(false);

  protected readonly displayedValue = computed(() => {
    const value = this.value();
    if (!value) {
      return "";
    }
    return this.valueLabel()?.at(value - 1) ?? value.toString();
  });

  protected rollDie(): void {
    this.value.set((Math.floor(Math.random() * 10) % 100) + 1);
    this.isRolling.set(true);
    setTimeout(() => this.isRolling.set(false), 500);
  }
}

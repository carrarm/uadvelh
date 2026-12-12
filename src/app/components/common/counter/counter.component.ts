import {
  booleanAttribute,
  Component,
  computed,
  input,
  model,
  output,
} from "@angular/core";
import { FormValueControl } from "@angular/forms/signals";
import { MatFormField, MatInput } from "@angular/material/input";
import { FormsModule } from "@angular/forms";
import { MatRipple } from "@angular/material/core";

@Component({
  selector: "uav-counter",
  imports: [MatFormField, MatInput, FormsModule, MatRipple],
  templateUrl: "./counter.component.html",
  styleUrl: "./counter.component.scss",
})
export class CounterComponent {
  public readonly value = model<number>(0);
  public readonly min = input<number>(0);
  public readonly max = input<number>();
  public readonly withInput = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly size = input<"small" | "medium" | "large">("medium");

  protected addValue(value: number): void {
    const max = this.max();
    const min = this.min();
    const updatedValue = (this.value() ?? 0) + value;
    if ((max && updatedValue > max) || updatedValue < min) {
      return;
    }
    this.value.set(updatedValue);
  }
}

import {
  booleanAttribute,
  Component,
  input,
  model,
  numberAttribute,
} from "@angular/core";
import { MatFormField, MatInput } from "@angular/material/input";
import { FormsModule } from "@angular/forms";
import { StrokedIconButtonComponent } from "@components/common/stroked-icon-button/stroked-icon-button.component";
import { MatIcon } from "@angular/material/icon";
import { FormValueControl } from "@angular/forms/signals";
import { isNil } from "lodash-es";

@Component({
  selector: "ls-counter",
  imports: [MatFormField, MatInput, FormsModule, StrokedIconButtonComponent, MatIcon],
  templateUrl: "./counter.component.html",
  styleUrl: "./counter.component.scss",
})
export class CounterComponent implements FormValueControl<number> {
  public readonly value = model<number>(0);
  public readonly minValue = input<number | undefined>(0, { transform: numberAttribute });
  public readonly maxValue = input<number>(undefined, { transform: numberAttribute });
  public readonly withInput = input(false, { transform: booleanAttribute });
  public readonly showValue = input(false, { transform: booleanAttribute });
  public readonly readonly = input(false, { transform: booleanAttribute });
  public readonly size = input<"small" | "medium" | "large">("medium");

  protected addValue(value: number): void {
    const max = this.maxValue();
    const min = this.minValue();
    const updatedValue = (this.value() ?? 0) + value;
    if ((!isNil(max) && updatedValue > max) || (!isNil(min) && updatedValue < min)) {
      return;
    }
    this.value.set(updatedValue);
  }
}

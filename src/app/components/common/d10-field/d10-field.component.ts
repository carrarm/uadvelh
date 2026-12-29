import {
  booleanAttribute,
  Component,
  computed,
  inject,
  input,
  model,
  signal,
} from "@angular/core";
import { MatIcon } from "@angular/material/icon";
import { MatRipple } from "@angular/material/core";
import { isNil } from "lodash-es";
import { MatSnackBar } from "@angular/material/snack-bar";
import { SnackbarConfig } from "@core/config";

@Component({
  imports: [MatIcon, MatRipple],
  selector: "ls-d10-field",
  styleUrl: "./d10-field.component.scss",
  templateUrl: "./d10-field.component.html",
})
export class D10FieldComponent {
  public readonly value = model<number>();
  public readonly allowCopy = input(false, { transform: booleanAttribute });

  /**
   * Text displayed instead of the value. It must contain 10 strings, one for each possible roll result.
   * If no label is provided or the array is not long enough, the value will be displayed instead.
   */
  public readonly valueLabel = input<string[]>();

  private readonly snackbar = inject(MatSnackBar);

  protected isRolling = signal(false);

  protected readonly displayedValue = computed(() => {
    if (this.isRolling()) {
      return "...";
    }
    const value = this.value();
    if (!value) {
      return "";
    }
    return this.valueLabel()?.at(value - 1) ?? value.toString();
  });

  protected copyToClipboard() {
    const value = this.displayedValue();
    if (this.allowCopy() && value && !this.isRolling()) {
      navigator.clipboard.writeText(value).then(
        () =>
          this.snackbar.open("Copié dans le presse-papier", SnackbarConfig.closeText, {
            duration: SnackbarConfig.durationShort,
          }),
        (error) => console.error("Could not copy to clipboard", error)
      );
    }
  }

  protected rollDie(): void {
    this.isRolling.set(true);
    setTimeout(() => {
      this.isRolling.set(false);
      this.value.set((Math.floor(Math.random() * 10) % 100) + 1);
    }, 500);
  }
}

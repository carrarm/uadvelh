import { Component, input } from "@angular/core";
import { MatIcon } from "@angular/material/icon";

/**
 * Message block, optionally announced by screen readers if combined with a `role`
 * attribute (`status`, or `alert` for urgent messages only).
 *
 * With a `role`, use the `visible` input instead of wrapping the component in an `@if`
 * as screen readers require the live region to already exist in the DOM for reliable
 * announcements.
 * Without a `role`, this is a plain static message, and you can safely use `@if`.
 *
 * Usage example for a warning or error message:
 * @example
 * ```html
 * <ls-message role="status" [visible]="someCondition()">
 *   This is a warning message.
 * </ls-message>
 * ```
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role
 * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role
 */

@Component({
  imports: [MatIcon],
  selector: "ls-message",
  styleUrl: "./message.component.scss",
  templateUrl: "./message.component.html",
})
export class MessageComponent {
  public readonly color = input<"neutral" | "primary" | "danger">("neutral");
  public readonly icon = input<string>();

  /**
   * Prefer this property over an `@if` when the `role` attribute is set: the live region
   * must already exist in the DOM for screen readers to announce the message.
   */
  public readonly visible = input(true);
}

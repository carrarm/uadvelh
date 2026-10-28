import {
  booleanAttribute,
  Component,
  Input,
  input,
  ChangeDetectionStrategy,
} from '@angular/core';

@Component({
  selector: 'uav-button',
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  public readonly type = input<'primary' | 'default'>('default');

  public readonly isIconButton = input(false, {
    alias: 'icon-button',
    transform: booleanAttribute,
  });

  public readonly hideBackground = input(false, {
    alias: 'no-background',
    transform: booleanAttribute,
  });

  public readonly hasShadow = input(false, {
    alias: 'elevated',
    transform: booleanAttribute,
  });
}

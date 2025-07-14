import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { coerceBoolean } from '@core/coercion';
import { CoercedBoolean } from '@core/common-types';

@Component({
  selector: 'uav-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() type: 'primary' | 'default' = 'default';

  @Input('icon-button')
  set iconButton(value: CoercedBoolean) {
    this.isIconButton = coerceBoolean(value);
  }

  @Input('no-background')
  set noBackground(value: CoercedBoolean) {
    this.hideBackground = coerceBoolean(value);
  }

  @Input()
  set elevated(value: CoercedBoolean) {
    this.hasShadow = coerceBoolean(value);
  }

  public isIconButton = false;
  public hideBackground = false;
  public hasShadow = false;
}

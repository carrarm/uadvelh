import { Component, output, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';

import { ButtonComponent } from '@components/common/button/button.component';

@Component({
  selector: 'uav-dialog',
  imports: [ButtonComponent, FontAwesomeModule],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
})
export class DialogComponent {
  public readonly title = input.required<string>();
  public readonly closed = output<void>();

  protected readonly icons = {
    close: faClose,
  };
}

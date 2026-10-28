import { Component, output, input, ChangeDetectionStrategy } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faClose } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-dialog',
  imports: [ButtonComponent, FontAwesomeModule],
  templateUrl: './dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrls: ['./dialog.component.scss'],
})
export class DialogComponent {
  public readonly title = input.required<string>();
  public readonly closed = output<void>();

  public icons = {
    close: faClose,
  };
}

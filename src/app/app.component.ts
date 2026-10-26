import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  faClipboardList,
  faHandBackFist,
  faUserNinja,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  public icones = {
    aventurier: faUserNinja,
    combat: faHandBackFist,
    historique: faClipboardList,
  };
}

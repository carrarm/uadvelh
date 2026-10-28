import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faClipboardList,
  faHandBackFist,
  faUserNinja,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'uav-root',
  imports: [FontAwesomeModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  public icones = {
    aventurier: faUserNinja,
    combat: faHandBackFist,
    historique: faClipboardList,
  };
}

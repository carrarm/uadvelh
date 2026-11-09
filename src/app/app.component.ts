import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faClipboardList,
  faHandBackFist,
  faUserNinja,
} from '@fortawesome/free-solid-svg-icons';
import { HeaderComponent } from '@components/layout/header/header.component';
import { NavigationComponent } from '@components/layout/navigation/navigation.component';
import { AdventureSheetComponent } from '@components/adventure-sheet/adventure-sheet.component';

@Component({
  selector: 'uav-root',
  imports: [
    FontAwesomeModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    HeaderComponent,
    NavigationComponent,
    AdventureSheetComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  protected readonly icons = {
    aventurier: faUserNinja,
    combat: faHandBackFist,
    historique: faClipboardList,
  };
}

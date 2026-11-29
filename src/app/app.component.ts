import { Component, inject } from '@angular/core';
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
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'uav-root',
  imports: [
    AdventureSheetComponent,
    FontAwesomeModule,
    HeaderComponent,
    NavigationComponent,
    RouterOutlet,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly icons = {
    aventurier: faUserNinja,
    combat: faHandBackFist,
    historique: faClipboardList,
  };

  constructor() {
    this.registerIcons();
  }

  private registerIcons(): void {
    const customIcons = [
      'bag',
      'fire',
      'heart',
      'map',
      'money',
      'monster',
      'notes',
      'settings',
      'swords',
      'target',
      'wolf',
    ];
    customIcons.forEach((icon) => {
      this.iconRegistry.addSvgIcon(
        icon,
        this.sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${icon}.svg`)
      );
    });
  }
}

import { Component, inject, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import {
  faClipboardList,
  faHandBackFist,
  faUserNinja,
} from "@fortawesome/free-solid-svg-icons";
import { HeaderComponent } from "@components/layout/header/header.component";
import { NavigationComponent } from "@components/layout/navigation/navigation.component";
import { AdventureSheetComponent } from "@components/adventure-sheet/adventure-sheet.component";
import { MatIconRegistry } from "@angular/material/icon";
import { DomSanitizer } from "@angular/platform-browser";
import { ConfigStateService } from "@core/services/config-state.service";

@Component({
  selector: "uav-root",
  imports: [AdventureSheetComponent, HeaderComponent, NavigationComponent, RouterOutlet],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.scss",
})
export class AppComponent {
  private readonly iconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly configState = inject(ConfigStateService);

  protected readonly smallScreen = this.configState.mobileDisplay;

  constructor() {
    this.registerIcons();
    this.observeScreen();
  }

  private registerIcons(): void {
    const customIcons = [
      "bag",
      "d10",
      "fire",
      "heart",
      "map",
      "money",
      "monster",
      "notes",
      "settings",
      "swords",
      "target",
      "wolf",
    ];
    customIcons.forEach((icon) => {
      this.iconRegistry.addSvgIcon(
        icon,
        this.sanitizer.bypassSecurityTrustResourceUrl(`assets/icons/${icon}.svg`)
      );
    });
  }

  private observeScreen(): void {
    const resizeObserver = new ResizeObserver((entries) => {
      const body = entries.at(0);
      if (!body) {
        return;
      }
      this.configState.screenSize.set(body.contentRect.width);
    });
    resizeObserver.observe(document.body);
  }
}

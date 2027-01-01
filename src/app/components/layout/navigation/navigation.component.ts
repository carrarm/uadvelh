import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { MatIcon } from "@angular/material/icon";
import { ConfigStateService } from "@core/services/config-state.service";
import { VersionUpdateService } from "@core/services/version-update.service";
import { MatBadge } from "@angular/material/badge";

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, MatIcon, MatBadge],
  selector: "ls-navigation",
  styleUrl: "./navigation.component.scss",
  templateUrl: "./navigation.component.html",
})
export class NavigationComponent {
  private readonly configState = inject(ConfigStateService);
  private readonly versionUpdateService = inject(VersionUpdateService);

  protected readonly navItems: NavItem[] = [
    { label: "Personnage", route: "/aventurier", icon: "wolf" },
    { label: "Combat", route: "/combat", icon: "monster" },
    { label: "Notes", route: "/notes", icon: "notes" },
    { label: "Carte", route: "/carte", icon: "map" },
    { label: "Aide mémoire", route: "/help", icon: "notes" },
  ];

  protected readonly horizontalLayout = this.configState.mobileDisplay;

  protected readonly hasUpdate = this.versionUpdateService.newVersionReady;
}

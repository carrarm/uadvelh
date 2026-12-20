import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { MatIcon } from "@angular/material/icon";
import { ConfigStateService } from "@core/services/config-state.service";

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, MatIcon],
  selector: "ls-navigation",
  styleUrl: "./navigation.component.scss",
  templateUrl: "./navigation.component.html",
})
export class NavigationComponent {
  private readonly configState = inject(ConfigStateService);

  protected readonly navItems: NavItem[] = [
    { label: "Personnage", route: "/aventurier", icon: "wolf" },
    { label: "Combat", route: "/combat", icon: "monster" },
    { label: "Notes", route: "/notes", icon: "notes" },
    { label: "Carte", route: "/carte", icon: "map" },
    { label: "Aide mémoire", route: "/help", icon: "notes" },
    { label: "Paramètres", route: "/parametres", icon: "settings" },
  ];

  protected readonly horizontalLayout = this.configState.mobileDisplay;
}

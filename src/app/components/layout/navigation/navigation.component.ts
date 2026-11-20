import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive, MatIcon],
  selector: 'uav-navigation',
  styleUrl: './navigation.component.scss',
  templateUrl: './navigation.component.html',
})
export class NavigationComponent {
  protected readonly navItems: NavItem[] = [
    { label: 'Personnage', route: '/aventurier', icon: 'wolf' },
    { label: 'Combat', route: '/combat', icon: 'monster' },
    { label: 'Notes', route: '/notes', icon: 'notes' },
    { label: 'Carte', route: '/carte', icon: 'map' },
    { label: 'Paramètres', route: '/parametres', icon: 'settings' },
  ];
}

import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'uav-navigation',
  styleUrl: './navigation.component.scss',
  templateUrl: './navigation.component.html',
})
export class NavigationComponent {
  protected readonly navItems: NavItem[] = [
    { label: 'Personnage', route: '/aventurier', icon: 'wolf' },
    { label: 'Combat', route: '/combat', icon: 'enemy' },
    { label: 'Notes', route: '/notes', icon: 'note' },
    { label: 'Carte', route: '/carte', icon: 'map' },
    { label: 'Paramètres', route: '/parametres', icon: 'settings' },
  ];
}

export interface Weapon {
  key: string;
  name: string;
}

export const WEAPONS: Weapon[] = [
  { key: 'DAGGER', name: 'Poignard' },
  { key: 'SPEAR', name: 'Lance' },
  { key: 'MACE', name: "Masse d'armes" },
  { key: 'SHORTSWORD', name: 'Épée courte' },
  { key: 'WARHAMMER', name: 'Marteau de guerre' },
  { key: 'SWORD', name: 'Épée' },
  { key: 'AXE', name: 'Hache' },
  { key: 'STAFF', name: 'Bâton' },
  { key: 'GLAIVE', name: 'Glaive' },
].sort((w1, w2) => w1.name.localeCompare(w2.name));

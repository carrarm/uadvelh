export interface Weapon {
  key: string;
  name: string;
}

/**
 * Official weapon order for the mastery discipline.
 */
export const MASTERY_WEAPONS: Weapon[] = [
  { key: "DAGGER", name: "Poignard" },
  { key: "SPEAR", name: "Lance" },
  { key: "MACE", name: "Masse d'armes" },
  { key: "SHORTSWORD", name: "Épée courte" },
  { key: "WARHAMMER", name: "Marteau de guerre" },
  { key: "SWORD", name: "Épée" },
  { key: "AXE", name: "Hache" },
  // Duplicated in the book to increase the chances of mastering a sword
  { key: "SWORD", name: "Épée" },
  { key: "STAFF", name: "Bâton" },
  { key: "GLAIVE", name: "Glaive" },
];

export const WEAPONS = MASTERY_WEAPONS
  // Manual filter of the first sword to avoid having two swords in the list
  .filter((_, idx) => idx !== 5)
  .sort((w1, w2) => w1.name.localeCompare(w2.name));

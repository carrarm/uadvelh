export interface Weapon {
  name: string;
  habModifier: number;
}

const WEAPONS_NAMES = Object.freeze([
  'Poignard',
  'Lance',
  "Masse d'armes",
  'Épée courte',
  'Marteau de guerre',
  'Épée',
  'Hache',
  'Bâton',
  'Glaive',
]);

export const WEAPONS = Object.freeze(
  WEAPONS_NAMES.map((weapon) => ({ name: weapon, habModifier: 0 }))
);

/**
 * Obtient une arme au hasard.
 *
 * @param chance Valeur du jet de dé
 * @returns Nom de l'arme
 */
export const getWeapon = (chance: number): Weapon => {
  const weapons = [...WEAPONS_NAMES];
  weapons.splice(6, 0, 'Épée');
  return { name: weapons[chance - 1], habModifier: 0 };
};

export const areSameWeapons = (weapon1: Weapon, weapon2: Weapon): boolean =>
  weapon1.name === weapon2.name && weapon1.habModifier === weapon2.habModifier;

export interface InventoryObject {
  name: string;
  quantity: number;
  habModifier?: number;
  endModifier?: number;
}

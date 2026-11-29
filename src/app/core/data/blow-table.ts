// Chaque colonne contient 10 chiffres qui correspondent aux coups
// portés selon la valeur du dé ou de la table de hasard

/* Nombre de END perdu, ou T si tué sur le coup */
export type Blow = number | 'T';

// Quotients négatifs
// 6 colonnes : -1/-2, -3/-4, ..., -11 ou inférieur
const NEGATIVE_1_FOE: Blow[] = [11, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const NEGATIVE_1_ADVENTURER: Blow[] = [0, 5, 5, 4, 4, 3, 2, 2, 1, 0];
const NEGATIVE_2_FOE: Blow[] = [10, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const NEGATIVE_2_ADVENTURER: Blow[] = [0, 6, 5, 5, 4, 4, 3, 2, 1, 0];
const NEGATIVE_3_FOE: Blow[] = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const NEGATIVE_3_ADVENTURER: Blow[] = [0, 6, 6, 5, 5, 4, 4, 3, 2, 0];
const NEGATIVE_4_FOE: Blow[] = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8];
const NEGATIVE_4_ADVENTURER: Blow[] = [0, 6, 6, 5, 5, 4, 4, 3, 2, 0];
const NEGATIVE_5_FOE: Blow[] = [7, 0, 0, 0, 1, 2, 3, 4, 5, 6];
const NEGATIVE_5_ADVENTURER: Blow[] = [0, 'T', 8, 7, 7, 6, 6, 5, 4, 3];
const NEGATIVE_6_FOE: Blow[] = [6, 0, 0, 0, 0, 1, 2, 3, 4, 5];
const NEGATIVE_6_ADVENTURER: Blow[] = [0, 'T', 'T', 8, 8, 7, 6, 5, 4, 3];

const NEGATIVE_QUOTIENTS_FOE = [
  NEGATIVE_1_FOE,
  NEGATIVE_1_FOE,
  NEGATIVE_2_FOE,
  NEGATIVE_2_FOE,
  NEGATIVE_3_FOE,
  NEGATIVE_3_FOE,
  NEGATIVE_4_FOE,
  NEGATIVE_4_FOE,
  NEGATIVE_5_FOE,
  NEGATIVE_5_FOE,
  NEGATIVE_6_FOE,
  NEGATIVE_6_FOE,
];
const NEGATIVE_QUOTIENTS_ADVENTURER = [
  NEGATIVE_1_ADVENTURER,
  NEGATIVE_1_ADVENTURER,
  NEGATIVE_2_ADVENTURER,
  NEGATIVE_2_ADVENTURER,
  NEGATIVE_3_ADVENTURER,
  NEGATIVE_3_ADVENTURER,
  NEGATIVE_4_ADVENTURER,
  NEGATIVE_4_ADVENTURER,
  NEGATIVE_5_ADVENTURER,
  NEGATIVE_5_ADVENTURER,
  NEGATIVE_6_ADVENTURER,
  NEGATIVE_6_ADVENTURER,
];

// Quotient neutre
// 1 colonne : 0/0
const NEUTRAL_FOE: Blow[] = [12, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const NEUTRAL_ADVENTURER: Blow[] = [0, 5, 4, 4, 3, 2, 2, 1, 0, 0];

// Quotients positifs
// 6 colonnes : +1/+2, +3/+4, ..., +11 ou supérieur
const POSITIVE_1_FOE: Blow[] = [14, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const POSITIVE_1_ADVENTURER: Blow[] = [0, 5, 4, 3, 3, 2, 2, 1, 0, 0];
const POSITIVE_2_FOE: Blow[] = [16, 5, 6, 7, 8, 9, 10, 11, 12, 14];
const POSITIVE_2_ADVENTURER: Blow[] = [0, 4, 3, 3, 2, 2, 2, 1, 0, 0];
const POSITIVE_3_FOE: Blow[] = [18, 6, 7, 8, 9, 10, 11, 12, 14, 16];
const POSITIVE_3_ADVENTURER: Blow[] = [0, 4, 3, 3, 2, 2, 1, 0, 0, 0];
const POSITIVE_4_FOE: Blow[] = ['T', 7, 8, 9, 10, 11, 12, 14, 16, 18];
const POSITIVE_4_ADVENTURER: Blow[] = [0, 4, 3, 2, 2, 2, 1, 0, 0, 0];
const POSITIVE_5_FOE: Blow[] = ['T', 8, 9, 10, 11, 12, 14, 16, 18, 'T'];
const POSITIVE_5_ADVENTURER: Blow[] = [0, 3, 3, 2, 2, 2, 1, 0, 0, 0];
const POSITIVE_6_FOE: Blow[] = ['T', 9, 10, 11, 12, 14, 16, 18, 'T', 'T'];
const POSITIVE_6_ADVENTURER: Blow[] = [0, 3, 2, 2, 2, 1, 1, 0, 0, 0];

const POSITIVE_QUOTIENTS_FOE = [
  POSITIVE_1_FOE,
  POSITIVE_1_FOE,
  POSITIVE_2_FOE,
  POSITIVE_2_FOE,
  POSITIVE_3_FOE,
  POSITIVE_3_FOE,
  POSITIVE_4_FOE,
  POSITIVE_4_FOE,
  POSITIVE_5_FOE,
  POSITIVE_5_FOE,
  POSITIVE_6_FOE,
  POSITIVE_6_FOE,
];
const POSITIVE_QUOTIENTS_ADVENTURER = [
  POSITIVE_1_ADVENTURER,
  POSITIVE_1_ADVENTURER,
  POSITIVE_2_ADVENTURER,
  POSITIVE_2_ADVENTURER,
  POSITIVE_3_ADVENTURER,
  POSITIVE_3_ADVENTURER,
  POSITIVE_4_ADVENTURER,
  POSITIVE_4_ADVENTURER,
  POSITIVE_5_ADVENTURER,
  NEGATIVE_5_ADVENTURER,
  POSITIVE_6_ADVENTURER,
  POSITIVE_6_ADVENTURER,
];

/**
 * Détermine la valeur du coup sur un ennemi et sur l'aventurier.
 *
 * @param quotient Quotient d'attaque
 * @param strength Puissance d'attaque (de 0 à 9)
 * @returns END perdue pour l'ennemi et l'aventurier
 */
export const getBlow = (
  quotient: number,
  strength: number
): { foe: Blow; adventurer: Blow } => {
  let foeBlow: Blow[] = [];
  let adventurerBlow: Blow[] = [];
  const appliedQuotient = Math.abs(quotient - 1);
  if (quotient === 0) {
    foeBlow = NEUTRAL_FOE;
    adventurerBlow = NEUTRAL_ADVENTURER;
  } else if (quotient > 0) {
    foeBlow = POSITIVE_QUOTIENTS_FOE[appliedQuotient];
    adventurerBlow = POSITIVE_QUOTIENTS_ADVENTURER[appliedQuotient];
  } else {
    foeBlow = NEGATIVE_QUOTIENTS_FOE[appliedQuotient];
    adventurerBlow = NEGATIVE_QUOTIENTS_ADVENTURER[appliedQuotient];
  }
  return { foe: foeBlow[strength], adventurer: adventurerBlow[strength] };
};

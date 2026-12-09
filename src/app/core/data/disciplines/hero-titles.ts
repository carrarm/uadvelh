const KAI_TITLES = [
  'Postulant',
  'Novice',
  'Apprenti',
  'Disciple',
  'Initié',
  'Aspirant',
  'Gardien',
  'Guerrier ou Compagnon',
  'Savant',
  'Maître',
];

const MAGNAKAI_TITLES = [
  'Maître Kaï',
  'Maître Kaï intermédiaire',
  'Maître Kaî supérieur',
  'Maître primat',
  'Maître tutélaire',
  'Maître principal',
  'Maître mentor',
  'Maître éminent',
  'Maître transcendant',
  'Grand Maître Kaï',
];

const GRAND_MASTER_KAI_TITLES = [
  'Grand Maître Kaï',
  'Grand Maître Kaï intermédiaire',
  'Grand Maître Kaï supérieur',
  'Grand Maître primat',
  'Grand Maître tutélaire',
  'Grand Maître principal',
  'Grand Maître mentor',
  'Grand Maître éminent',
  'Grand Maître transcendant',
  'Grand Maître lunaire',
  'Grand Maître solaire',
  'Suprême Grand Maître Kaï',
];

export interface HeroOrder {
  order: string;
  titles: string[];
}

export type HeroOrderKey = 'KAI' | 'MAGNAKAI' | 'GRAND_MASTER_KAI';

export const HERO_ORDERS: Record<HeroOrderKey, HeroOrder> = {
  KAI: { order: 'Kaï', titles: KAI_TITLES },
  MAGNAKAI: { order: 'Magnakaï', titles: MAGNAKAI_TITLES },
  GRAND_MASTER_KAI: { order: 'Grand Maître Kaï', titles: GRAND_MASTER_KAI_TITLES },
};

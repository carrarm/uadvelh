export interface Discipline {
  name: string;
  notes?: string;
  description: string;
  weapons?: string[];
}

export const DISCIPLINES: Discipline[] = [
  { name: 'Camouflage', description: 'Permet de se fondre dans le paysage' },
  {
    name: 'Chasse',
    notes: 'Dispensé de repas sauf dans les déserts et régions arides',
    description:
      "Permet de se déplacer sans bruit en pistant une proie, permet de ne pas perdre d'END si l'on n'a pas de ration",
  },
  { name: 'Sixième Sens', description: 'Avertit des dangers imminents' },
  { name: 'Orientation', description: 'Permet de toujours choisir le bon chemin' },
  {
    name: 'Guérison',
    notes: '+1 END pour chaque paragraphe sans combat',
    description: "Permet de regagner un point d'END par paragraphe sans combat",
  },
  {
    name: 'Maîtrise des Armes',
    notes: "+2 HAB avec l'arme maîtrisée",
    description: "Donne un bonus d'HAB lorsque Loup Solitaire combat avec cette arme",
    weapons: [],
  },
  {
    name: 'Bouclier Psychique',
    notes: "Pas de perte de END en cas d'agression mentale",
    description: "Protège contre les attaques psychiques, notamment des monsters d'enfer",
  },
  {
    name: 'Puissance Psychique',
    notes: '+2 HAB',
    description:
      "Permet d'attaquer certaines créatures avec l'esprit, avec un bonus de +2 HAB",
  },
  {
    name: 'Communication animale',
    description: 'Permet de comprendre et parler aux animaux',
  },
  {
    name: 'Maître Psychique de la Matière',
    description: 'Télékinésie limitée, permet de déplacer des objets',
  },
].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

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

const LORDS = [
  { order: 'Kaï', titles: KAI_TITLES },
  { order: 'Magnakaï', titles: MAGNAKAI_TITLES },
  { order: 'Grand Maître Kaï', titles: GRAND_MASTER_KAI_TITLES },
];

export const getLordTitle = (order: number): string => LORDS[order].order;

/**
 * Récupère le titre de l'aventurier selon son niveau d'entraînement.
 *
 * @param disciplines Nombre de disciplines maîtrisées
 * @param order Ordre du titre
 * @returns Titre
 */
export const getAdventurerTitle = (disciplines: number, order: number): string => {
  let index = disciplines - 1;
  index = Math.max(0, index);
  const titles = LORDS[order].titles;
  index = Math.min(titles.length - 1, index);
  return titles[index];
};

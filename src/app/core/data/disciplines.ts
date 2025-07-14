export interface Discipline {
  name: string;
  notes?: string;
  description: string;
}

export const DISCIPLINES: Discipline[] = [
  { name: 'Camouflage', description: 'Permet de se cacher' },
  {
    name: 'Chasse',
    notes: 'Dispensé de repas',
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

const ADVENTURER_TITLES = [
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

/**
 * Récupère le titre de l'aventurier selon son niveau d'entraînement.
 *
 * @param disciplines Nombre de disciplines maîtrisées
 * @returns Titre
 */
export const getAdventurerTitle = (disciplines: number): string => {
  let index = disciplines - 1;
  index = Math.max(0, index);
  index = Math.min(ADVENTURER_TITLES.length - 1, index);
  return ADVENTURER_TITLES[index];
};

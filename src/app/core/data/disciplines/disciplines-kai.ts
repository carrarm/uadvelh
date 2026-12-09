import { Discipline } from '@core/data/disciplines/discipline.model';

export const DISCIPLINES_KAI: Record<string, Discipline> = {
  BOUCLIER_PSYCHIQUE: {
    key: 'BOUCLIER_PSYCHIQUE',
    name: 'Bouclier psychique',
    description:
      'Les Maîtres des Ténèbres et les nombreuses créatures malfaisantes qui leur obéissent ont la faculté de vous porter atteinte en faisant usage de leur force psychique. La technique du Bouclier psychique vous permet cependant de ne pas perdre de points d’ENDURANCE lorsque vous vous trouvez soumis à une telle agression.',
    summary: "Aucune perte d'ENDURANCE en cas d'agression psychique.",
  },
  CAMOUFLAGE: {
    key: 'CAMOUFLAGE',
    name: 'Camouflage',
    description:
      'Cette technique permet au Seigneur Kaï de se fondre dans le paysage. À la campagne, il peut se cacher parmi les arbres et les rochers et se rendre de cette façon invisible à l’ennemi même s’il passe tout près de lui. Dans une ville, cette discipline donnera à celui qui l’utilise la faculté d’avoir l’air d’un habitant du cru, tant par l’apparence que par l’accent ou la langue employée. On peut ainsi trouver un abri où se cacher en toute sécurité.',
    summary:
      'Campagne : vous devenez invisible aux yeux de l’ennemi. Ville : vous passez pour un habitant du lieu et pouvez trouver un abri sûr.',
  },
  CHASSE: {
    key: 'CHASSE',
    name: 'Chasse',
    description:
      'Cette discipline donne au Seigneur Kaï l’assurance qu’il ne mourra jamais de faim, même s’il se trouve dans un environnement hostile. Il aura toujours la possibilité de chasser pour se procurer de la nourriture, sauf dans les déserts et les autres régions arides. Cette technique permet également de se déplacer sans bruit en pistant une proie.',
    summary:
      'Vous êtes dispensé de Repas chaque fois qu’il est obligatoire de manger (sauf en milieu désertique ou aride).',
  },
  COMMUNICATION_ANIMALE: {
    key: 'COMMUNICATION_ANIMALE',
    name: 'Communication animale',
    description:
      'Grâce à cette technique, un Seigneur Kaï peut communiquer avec certains animaux et deviner les intentions de certains autres.',
    summary: 'Vous communiquez avec certains animaux et devinez les intentions d’autres.',
  },
  GUERISON: {
    key: 'GUERISON',
    name: 'Guérison',
    description:
      'Cette discipline donne la faculté de récupérer des points d’ENDURANCE. Si vous maîtrisez cette technique, vous pourrez ajouter 1 point d’ENDURANCE à votre total à chaque fois qu’il vous sera possible d’aller d’un bout à l’autre d’un paragraphe sans combattre, fournir un effort violent ou subir un stress intense. Vous n’aurez le droit d’utiliser cette technique de la Guérison que lorsque vos points d’ENDURANCE seront tombés au-dessous de votre total initial. Rappelez-vous que vos points d’ENDURANCE ne peuvent en aucun cas excéder votre total de départ.\n\nRègle optionnelle : les lecteurs les plus chevronnés pourront appliquer la règle suivante pour pimenter la partie : le nombre de points d’ENDURANCE récupérables avec la Guérison est limité à 10 par aventure.',
    summary:
      'Récupérez 1 point d’ENDURANCE par paragraphe parcouru sans combat, effort violent ni stress intense. Ne peut pas dépasser l’ENDURANCE initiale.',
  },
  MAITRISE_DES_ARMES: {
    key: 'MAITRISE_DES_ARMES',
    name: 'Maîtrise des armes',
    description:
      'En entrant au monastère Kaï, chaque élève a la possibilité d’être initié au maniement d’une arme. Utilisez la Table de Hasard pour obtenir un chiffre qui correspondra à l’arme dont on vous aura enseigné le maniement. Vous maîtriserez alors parfaitement cette arme et chaque fois que vous combattrez avec elle, vous aurez droit à 2 points d’HABILETÉ supplémentaires.',
    summary:
      'Bénéficiez de 2 points d’HABILETÉ lorsque vous combattez avec l’arme maîtrisée.',
  },
  MAITRE_PSYCHIQUE_DE_LA_MATIERE: {
    key: 'MAITRE_PSYCHIQUE_DE_LA_MATIERE',
    name: 'Maître psychique de la matière',
    description:
      'C’est une technique qui donne à un Seigneur Kaï la faculté de déplacer de petits objets par le simple pouvoir de sa concentration mentale.',
    summary: 'Vous pouvez déplacer de petits objets par la pensée.',
  },
  ORIENTATION: {
    key: 'ORIENTATION',
    name: 'Orientation',
    description:
      'Chaque fois qu’il se trouvera dans l’obligation de décider quelle direction il doit prendre, le Seigneur Kaï fera toujours le bon choix grâce à cette technique. Il saura ainsi quel chemin il convient d’emprunter dans une forêt et il pourra également, dans une ville, découvrir l’endroit où se cache une personne ou un objet. Par ailleurs, il saura interpréter chaque empreinte qui pourrait lui permettre de remonter une piste.',
    summary:
      'Forêt : vous trouvez toujours le bon chemin. Ville : vous localisez une personne ou un objet. Vous savez interpréter les empreintes.',
  },
  PUISSANCE_PSYCHIQUE: {
    key: 'PUISSANCE_PSYCHIQUE',
    name: 'Puissance psychique',
    description:
      'Cette technique permet au Seigneur Kaï d’attaquer un ennemi en se servant de la force de son esprit : on peut l’utiliser en même temps qu’une arme de combat habituelle et l’on dispose alors de 2 points supplémentaires d’HABILETÉ. Cette Puissance psychique, cependant, n’est pas forcément efficace avec toutes les créatures : il se peut que certaines d’entre elles y soient insensibles. Si le cas se présente, vous en serez averti au cours de votre mission.',
    summary:
      'Bénéficiez de 2 points d’HABILETÉ lors d’une attaque psychique (sauf indication contraire).',
  },
  SIXIEME_SENS: {
    key: 'SIXIEME_SENS',
    name: 'Sixième sens',
    description:
      'Grâce à cette technique, le Seigneur Kaï devine les dangers imminents qui le menacent. Ce Sixième Sens peut également lui révéler les intentions véritables d’un inconnu ou la nature d’un objet étrange rencontré au cours d’une aventure.',
    summary:
      'Vous percevez les dangers imminents et pouvez découvrir les intentions d’un inconnu ou la nature d’un objet étrange.',
  },
};

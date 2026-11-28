export interface Mob {
  readonly name: string;
  readonly emoji: string;
  readonly defense: number;
  readonly health: number;
  readonly powerTrainable: boolean;
}

export const MOBS: readonly Mob[] = [
  /* 00 */ { name: 'Rat Lv.1', emoji: '<:1_rat:781390912248348683>', defense: 4, health: 25, powerTrainable: true },
  /* 01 */ { name: 'Rat Lv.3', emoji: '<:3_rat:781390923753717781>', defense: 7, health: 35, powerTrainable: true },
  /* 02 */ { name: 'Crow Lv.6', emoji: '<:6_crow:781390951191937024>', defense: 13, health: 40, powerTrainable: true },
  /* 03 */ { name: 'Wolf Lv.9', emoji: '<:9_wolf:781390959735996436>', defense: 17, health: 50, powerTrainable: true },
  /* 04 */ { name: 'Scorpion Lv.12', emoji: '<:12_scorpion:781390969824215052>', defense: 18, health: 50, powerTrainable: true },
  /* 05 */ { name: 'Cobra Lv.13', emoji: '<:14_cobra:781390978988507158>', defense: 18, health: 50, powerTrainable: true },
  /* 06 */ { name: 'Worm Lv.14', emoji: '<:14_worm:781390986614014004>', defense: 19, health: 55, powerTrainable: true },
  /* 07 */ { name: 'Goblin Lv.15', emoji: '<:15_goblin:781390994376622140>', defense: 21, health: 60, powerTrainable: true },
  /* 08 */ { name: 'Mummy Lv.25', emoji: '<:25_mummy:781391003780513813>', defense: 36, health: 80, powerTrainable: true },
  /* 09 */ { name: 'Pharaoh Lv.35', emoji: '<:35_pharaoh:781391013591253063>', defense: 51, health: 100, powerTrainable: true },
  /* 10 */ { name: 'Assassin Lv.45', emoji: '<:45_assassin:781391026727682051>', defense: 71, health: 120, powerTrainable: true },
  /* 11 */ { name: 'Assassin Lv.50', emoji: '<:50_assassin:781391034990460958>', defense: 81, health: 140, powerTrainable: true },
  /* 12 */ { name: 'Assassin Ninja Lv.55', emoji: '<:55_ninja_assassin:781391057128390696>', defense: 91, health: 160, powerTrainable: true },
  /* 13 */ { name: 'Skeleton Archer Lv.80', emoji: '<:80_skeleton_archer:781391133023928359>', defense: 101, health: 300, powerTrainable: false },
  /* 14 */ { name: 'Zombie Lv.65', emoji: '<:65_zombie:781391115181228069>', defense: 106, health: 200, powerTrainable: true },
  /* 15 */ { name: 'Skeleton Lv.75', emoji: '<:75_skeleton:781391124929314827>', defense: 121, health: 300, powerTrainable: true },
  /* 16 */ { name: 'Skeleton Warrior Lv.90', emoji: '<:90_skeleton_warrior:781391140691771393>', defense: 146, health: 375, powerTrainable: true },
  /* 17 */ { name: 'Vampire Lv.100', emoji: '<:100_vampire:781391148982730763>', defense: 171, health: 450, powerTrainable: true },
  /* 18 */ { name: 'Vampire Lv.110', emoji: '<:110_vampire:781391156671807508>', defense: 186, health: 530, powerTrainable: true },
  /* 19 */ { name: 'Drow Ranger Lv.125', emoji: '<:120_drow_ranger:781391163743010867>', defense: 191, health: 600, powerTrainable: false },
  /* 20 */ { name: 'Drow Mage Lv. 130', emoji: '<:130_drow_mage:781391184470867968>', defense: 191, health: 600, powerTrainable: false },
  /* 21 */ { name: 'Drow Assassin Lv.120', emoji: '<:125_drow_assassin:781391173088575488>', defense: 221, health: 620, powerTrainable: true },
  /* 22 */ { name: 'Drow Sorceress Lv.140', emoji: '<:140_drow_sorceress:781391206755336222>', defense: 221, health: 600, powerTrainable: false },
  /* 23 */ { name: 'Drow Fighter Lv.135', emoji: '<:135_drow_fighter:781391196534472705>', defense: 246, health: 680, powerTrainable: true },
  /* 24 */ { name: 'Lizard Archer Lv.160', emoji: '<:160_lizard_archer:781391233582497793>', defense: 271, health: 650, powerTrainable: false },
  /* 25 */ { name: 'Lizard Shaman Lv.170', emoji: '<:170_lizard_shaman:781391275177672715>', defense: 276, health: 600, powerTrainable: false },
  /* 26 */ { name: 'Dead Eyes Lv.170', emoji: '<:170_dead_eyes:781391266923020309>', defense: 276, health: 600, powerTrainable: false },
  /* 27 */ { name: 'Lizard Warrior Lv.150', emoji: '<:150_lizard_warrior:781391223604117534>', defense: 301, health: 680, powerTrainable: true },
  /* 28 */ { name: 'Djinn Lv.150', emoji: '<:150_djinn:781391214833303562>', defense: 301, health: 640, powerTrainable: true },
  /* 29 */ { name: 'Lizard High Shaman Lv.190', emoji: '<:190_lizard_high_shaman:781391314947538944>', defense: 326, health: 740, powerTrainable: false },
  /* 30 */ { name: 'Gargoyle Lv.190', emoji: '<:190_gargoyle:781391298598010892>', defense: 326, health: 740, powerTrainable: true },
  /* 31 */ { name: 'Dragon Hatchling Lv. 240', emoji: '<:240_dragon_hatchling:781391338758471690>', defense: 331, health: 10000, powerTrainable: false },
  /* 32 */ { name: 'Lizard Captain lv.180', emoji: '<:180_lizard_captain:781391284002488370>', defense: 361, health: 815, powerTrainable: true },
  /* 33 */ { name: 'Dragon Lv.250', emoji: '<:250_dragon:781391347922894849>', defense: 501, health: 20000, powerTrainable: false },
  /* 34 */ { name: 'Minotaur Lv.225', emoji: '<:225_minotaur:781391328763314187>', defense: 511, health: 4250, powerTrainable: true },
  /* 35 */ { name: 'Minotaur Lv.250', emoji: '<:250_minotaur:781391355561246752>', defense: 591, health: 5000, powerTrainable: true },
  /* 36 */ { name: 'Dragon Warden Lv.280', emoji: '<:280_dragon_warden:781391390575165450>', defense: 626, health: 30000, powerTrainable: false },
  /* 37 */ { name: 'Ice Elemental Lv.300', emoji: '<:300_ice_elemental:781391399709835267>', defense: 676, health: 40000, powerTrainable: false },
  /* 38 */ { name: 'Minotaur Lv.275', emoji: '<:275_minotaur:781391363476291597>', defense: 681, health: 5750, powerTrainable: true },
  /* 39 */ { name: 'Ice Dragon Lv.320', emoji: '<:320_ice_dragon:781391412217249823>', defense: 726, health: 50000, powerTrainable: false },
  /* 40 */ { name: 'Yeti Lv.350', emoji: '<:350_yeti:781391428030431262>', defense: 826, health: 60000, powerTrainable: false },
];

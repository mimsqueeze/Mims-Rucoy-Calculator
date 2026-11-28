export interface Weapon {
  readonly name: string;
  readonly emojiCodes: readonly [melee: string, distance: string, magic: string];
  readonly attack: number;
  readonly buffs: number;
}

export function getAllWeaponEmojis(weapon: Weapon): string {
  return weapon.emojiCodes[0] + weapon.emojiCodes[1] + weapon.emojiCodes[2];
}

export const WEAPONS: readonly Weapon[] = [
  /* 00 */ {
    name: 'Training Weapon(4)',
    emojiCodes: ['<:4_7_9_11_13_golden_dagger:802411966684987422>', '<:4_7_9_11_13_golden_bow:802411945369927711>', '<:4_7_9_11_13_golden_wand:802411976001191946>'],
    attack: 4,
    buffs: 0,
  },
  /* 01 */ {
    name: 'Training Weapon(5)',
    emojiCodes: ['<:4_5_15_17_19_dagger:781573394603966504>', '<:4_5_15_17_19_bow:781573383217348658>', '<:4_5_15_17_19_wand:781573410525413376>'],
    attack: 5,
    buffs: 0,
  },
  /* 02 */ {
    name: 'Training Weapon(7)',
    emojiCodes: ['<:4_7_9_11_13_golden_dagger:802411966684987422>', '<:4_7_9_11_13_golden_bow:802411945369927711>', '<:4_7_9_11_13_golden_wand:802411976001191946>'],
    attack: 7,
    buffs: 0,
  },
  /* 03 */ {
    name: 'Training Weapon(9)',
    emojiCodes: ['<:4_7_9_11_13_golden_dagger:802411966684987422>', '<:4_7_9_11_13_golden_bow:802411945369927711>', '<:4_7_9_11_13_golden_wand:802411976001191946>'],
    attack: 9,
    buffs: 0,
  },
  /* 04 */ {
    name: 'Training Weapon(11)',
    emojiCodes: ['<:4_7_9_11_13_golden_dagger:802411966684987422>', '<:4_7_9_11_13_golden_bow:802411945369927711>', '<:4_7_9_11_13_golden_wand:802411976001191946>'],
    attack: 11,
    buffs: 0,
  },
  /* 05 */ {
    name: 'Training Weapon(13)',
    emojiCodes: ['<:4_7_9_11_13_golden_dagger:802411966684987422>', '<:4_7_9_11_13_golden_bow:802411945369927711>', '<:4_7_9_11_13_golden_wand:802411976001191946>'],
    attack: 13,
    buffs: 0,
  },
  /* 06 */ {
    name: 'Weapon(15)',
    emojiCodes: ['<:4_5_15_17_19_dagger:781573394603966504>', '<:4_5_15_17_19_bow:781573383217348658>', '<:4_5_15_17_19_wand:781573410525413376>'],
    attack: 15,
    buffs: 0,
  },
  /* 07 */ {
    name: 'Weapon(17)',
    emojiCodes: ['<:4_5_15_17_19_dagger:781573394603966504>', '<:4_5_15_17_19_bow:781573383217348658>', '<:4_5_15_17_19_wand:781573410525413376>'],
    attack: 17,
    buffs: 0,
  },
  /* 08 */ {
    name: 'Weapon(19)',
    emojiCodes: ['<:4_5_15_17_19_dagger:781573394603966504>', '<:4_5_15_17_19_bow:781573383217348658>', '<:4_5_15_17_19_wand:781573410525413376>'],
    attack: 19,
    buffs: 0,
  },
  /* 09 */ {
    name: 'Weapon(20)',
    emojiCodes: ['<:20_22_24_short_sword:781573430142566460>', '<:20_22_24_studded_bow:781573439143673922>', '<:20_22_24_novice_wand:781573421523402753>'],
    attack: 20,
    buffs: 0,
  },
  /* 10 */ {
    name: 'Weapon(22)',
    emojiCodes: ['<:20_22_24_short_sword:781573430142566460>', '<:20_22_24_studded_bow:781573439143673922>', '<:20_22_24_novice_wand:781573421523402753>'],
    attack: 22,
    buffs: 0,
  },
  /* 11 */ {
    name: 'Weapon(24)',
    emojiCodes: ['<:20_22_24_short_sword:781573430142566460>', '<:20_22_24_studded_bow:781573439143673922>', '<:20_22_24_novice_wand:781573421523402753>'],
    attack: 24,
    buffs: 0,
  },
  /* 12 */ {
    name: 'Weapon(25)',
    emojiCodes: ['<:25_27_29_sword:781573471007146035>', '<:25_27_29_iron_bow:781573448425275392>', '<:25_27_29_priest_wand:781573463285956668>'],
    attack: 25,
    buffs: 0,
  },
  /* 13 */ {
    name: 'Weapon(27)',
    emojiCodes: ['<:25_27_29_sword:781573471007146035>', '<:25_27_29_iron_bow:781573448425275392>', '<:25_27_29_priest_wand:781573463285956668>'],
    attack: 27,
    buffs: 0,
  },
  /* 14 */ {
    name: 'Weapon(29)',
    emojiCodes: ['<:25_27_29_sword:781573471007146035>', '<:25_27_29_iron_bow:781573448425275392>', '<:25_27_29_priest_wand:781573463285956668>'],
    attack: 29,
    buffs: 0,
  },
  /* 15 */ {
    name: 'Drow Weapon(30)',
    emojiCodes: ['<:30_32_34_341_broadsword:781573477776883723>', '<:30_32_34_341_drow_bow:781573484400607243>', '<:30_32_34_341_royal_priest_wand:781573492524449794>'],
    attack: 30,
    buffs: 0,
  },
  /* 16 */ {
    name: 'Drow Weapon(32)',
    emojiCodes: ['<:30_32_34_341_broadsword:781573477776883723>', '<:30_32_34_341_drow_bow:781573484400607243>', '<:30_32_34_341_royal_priest_wand:781573492524449794>'],
    attack: 32,
    buffs: 0,
  },
  /* 17 */ {
    name: 'Drow Weapon(34)',
    emojiCodes: ['<:30_32_34_341_broadsword:781573477776883723>', '<:30_32_34_341_drow_bow:781573484400607243>', '<:30_32_34_341_royal_priest_wand:781573492524449794>'],
    attack: 34,
    buffs: 0,
  },
  /* 18 */ {
    name: 'Drow Weapon(34+1)',
    emojiCodes: ['<:30_32_34_341_broadsword:781573477776883723>', '<:30_32_34_341_drow_bow:781573484400607243>', '<:30_32_34_341_royal_priest_wand:781573492524449794>'],
    attack: 34,
    buffs: 1,
  },
  /* 19 */ {
    name: 'Lizard/Gargoyle Weapon(35)',
    emojiCodes: [
      '<:35_37_39_391_lizard_slayer:781573548241059950><:35_37_39_391_gargoyle_slayer:781573514564993034>',
      '<:35_37_39_391_lizard_bow:781573535676104736><:35_37_39_391_gargoyle_bow:781573500762193921>',
      '<:35_37_39_391_shaman_wand:781573555975749663><:35_37_39_391_gargoyle_wand:781573524255014942>',
    ],
    attack: 35,
    buffs: 0,
  },
  /* 20 */ {
    name: 'Lizard/Gargoyle Weapon(37)',
    emojiCodes: [
      '<:35_37_39_391_lizard_slayer:781573548241059950><:35_37_39_391_gargoyle_slayer:781573514564993034>',
      '<:35_37_39_391_lizard_bow:781573535676104736><:35_37_39_391_gargoyle_bow:781573500762193921>',
      '<:35_37_39_391_shaman_wand:781573555975749663><:35_37_39_391_gargoyle_wand:781573524255014942>',
    ],
    attack: 37,
    buffs: 0,
  },
  /* 21 */ {
    name: 'Lizard/Gargoyle Weapon(39)',
    emojiCodes: [
      '<:35_37_39_391_lizard_slayer:781573548241059950><:35_37_39_391_gargoyle_slayer:781573514564993034>',
      '<:35_37_39_391_lizard_bow:781573535676104736><:35_37_39_391_gargoyle_bow:781573500762193921>',
      '<:35_37_39_391_shaman_wand:781573555975749663><:35_37_39_391_gargoyle_wand:781573524255014942>',
    ],
    attack: 39,
    buffs: 0,
  },
  /* 22 */ {
    name: 'Lizard/Gargoyle Weapon(39+1)',
    emojiCodes: [
      '<:35_37_39_391_lizard_slayer:781573548241059950><:35_37_39_391_gargoyle_slayer:781573514564993034>',
      '<:35_37_39_391_lizard_bow:781573535676104736><:35_37_39_391_gargoyle_bow:781573500762193921>',
      '<:35_37_39_391_shaman_wand:781573555975749663><:35_37_39_391_gargoyle_wand:781573524255014942>',
    ],
    attack: 39,
    buffs: 1,
  },
  /* 23 */ {
    name: 'Dragon/Minotaur Weapon(40+1)',
    emojiCodes: [
      '<:401_422_443_dragon_slayer:781573572421484555><:401_422_443_minotaur_slayer:781573599219286066>',
      '<:401_422_443_dragon_bow:781573565287891024><:401_422_443_minotaur_bow:781573590403121172>',
      '<:401_422_443_dragon_wand:781573581246955601><:401_422_443_minotaur_wand:781573607322681384>',
    ],
    attack: 40,
    buffs: 1,
  },
  /* 24 */ {
    name: 'Dragon/Minotaur Weapon(42+2)',
    emojiCodes: [
      '<:401_422_443_dragon_slayer:781573572421484555><:401_422_443_minotaur_slayer:781573599219286066>',
      '<:401_422_443_dragon_bow:781573565287891024><:401_422_443_minotaur_bow:781573590403121172>',
      '<:401_422_443_dragon_wand:781573581246955601><:401_422_443_minotaur_wand:781573607322681384>',
    ],
    attack: 42,
    buffs: 2,
  },
  /* 25 */ {
    name: 'Dragon/Minotaur Weapon(44+3)',
    emojiCodes: [
      '<:401_422_443_dragon_slayer:781573572421484555><:401_422_443_minotaur_slayer:781573599219286066>',
      '<:401_422_443_dragon_bow:781573565287891024><:401_422_443_minotaur_bow:781573590403121172>',
      '<:401_422_443_dragon_wand:781573581246955601><:401_422_443_minotaur_wand:781573607322681384>',
    ],
    attack: 44,
    buffs: 3,
  },
  /* 26 */ {
    name: 'Icy Weapon(45+1)',
    emojiCodes: ['<:451_472_493_icy_broadsword:781573626281328690>', '<:451_472_493_icy_bow:781573616629841951>', '<:451_472_493_icy_wand:781573633792540692>'],
    attack: 45,
    buffs: 1,
  },
  /* 27 */ {
    name: 'Icy Weapon(47+2)',
    emojiCodes: ['<:451_472_493_icy_broadsword:781573626281328690>', '<:451_472_493_icy_bow:781573616629841951>', '<:451_472_493_icy_wand:781573633792540692>'],
    attack: 47,
    buffs: 2,
  },
  /* 28 */ {
    name: 'Icy Weapon(49+3)',
    emojiCodes: ['<:451_472_493_icy_broadsword:781573626281328690>', '<:451_472_493_icy_bow:781573616629841951>', '<:451_472_493_icy_wand:781573633792540692>'],
    attack: 49,
    buffs: 3,
  },
  /* 29 */ {
    name: 'Golden Weapon(50+1)',
    emojiCodes: ['<:501_522_543_golden_broadsword:802412010616520716>', '<:501_522_543_golden_bow:802412021806792755>', '<:501_522_543_golden_wand:802411996715679794>'],
    attack: 50,
    buffs: 1,
  },
  /* 30 */ {
    name: 'Golden Weapon(52+2)',
    emojiCodes: ['<:501_522_543_golden_broadsword:802412010616520716>', '<:501_522_543_golden_bow:802412021806792755>', '<:501_522_543_golden_wand:802411996715679794>'],
    attack: 52,
    buffs: 2,
  },
  /* 31 */ {
    name: 'Golden Weapon(54+3)',
    emojiCodes: ['<:501_522_543_golden_broadsword:802412010616520716>', '<:501_522_543_golden_bow:802412021806792755>', '<:501_522_543_golden_wand:802411996715679794>'],
    attack: 54,
    buffs: 3,
  },
  // Preserved verbatim from Java v4.1 (attack: 54, buffs: 3) for exact output parity
  /* 32 */ {
    name: 'Golden Weapon(56+4)',
    emojiCodes: ['<:501_522_543_golden_broadsword:802412010616520716>', '<:501_522_543_golden_bow:802412021806792755>', '<:501_522_543_golden_wand:802411996715679794>'],
    attack: 54,
    buffs: 3,
  },
  /* 33 */ {
    name: 'Golden Weapon(58+5)',
    emojiCodes: ['<:501_522_543_golden_broadsword:802412010616520716>', '<:501_522_543_golden_bow:802412021806792755>', '<:501_522_543_golden_wand:802411996715679794>'],
    attack: 54,
    buffs: 3,
  },
];

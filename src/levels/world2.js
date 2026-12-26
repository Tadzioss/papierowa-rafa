// World 2: "Zatopiony Statek z Tektury Falistej" — Levels 4, 5, and 6 + Multi-World Registry

import { WORLD_1_LEVELS, ENDLESS_CONFIG } from './world1.js';

export const WORLD_2_LEVELS = [
  {
    id: 'level4',
    worldId: 'world2',
    bgKey: 'paper_bg_world2',
    musicTheme: 'world2',
    num: 4,
    nextId: 'level5',
    title: 'Poziom 4: Pokład Wraku',
    shortName: 'Pokład Wraku',
    mapPos: { x: 28.5, y: 73.0 },
    iconKey: 'paper_eel',
    tagline: 'Tekturowy wrak pełen niespodzianek — z bulajów wyskakuje Węgorz-Sznurówka, a nad pokładem szybuje Manta-Latawiec!',
    badges: ['Węgorz-Sznurówka', 'Manta-Latawiec', 'Wrak'],
    introToast: 'POZIOM 4: UWAŻAJ NA BULAJ Z WĘGORZEM I MANTY!',
    targetMass: 78,
    starScores: [3400, 5800],
    population: {
      origamiSchools: 18,
      angelfish: [3, 4, 5],
      pufferfish: [1, 2, 2],
      barracuda: [1, 2, 3],
      jellyfish: [1, 1, 2],
      crabs: [0, 0, 0],
      manta: [1, 1, 2],
      octopus: [0, 0, 0]
    },
    timers: {
      sharkInterval: [20, 17, 15],
      hammerheadInterval: null,
      currentInterval: null,
      clamClosedTime: 7.2,
      clamOpenTime: 5.4,
      clamWarnTime: 1.4,
      bonusInterval: 11.5
    },
    portholes: 2,
    mines: 0,
    hasChest: false
  },
  {
    id: 'level5',
    worldId: 'world2',
    bgKey: 'paper_bg_world2',
    musicTheme: 'world2',
    num: 5,
    nextId: 'level6',
    title: 'Poziom 5: Kotwicowisko Włóczki',
    shortName: 'Kotwicowisko',
    mapPos: { x: 72.0, y: 51.5 },
    iconKey: 'paper_mine',
    tagline: 'Omijaj kołyszące się Miny z Kłębka Włóczki na papierowych łańcuszkach, łap Prądy i pilnuj bulajów!',
    badges: ['Miny z Włóczki', 'Węgorze', 'Prądy'],
    introToast: 'POZIOM 5: OMIJAJ MINY Z KŁĘBKA WŁÓCZKI!',
    targetMass: 88,
    starScores: [4200, 7000],
    population: {
      origamiSchools: 19,
      angelfish: [3, 4, 5],
      pufferfish: [2, 2, 3],
      barracuda: [1, 2, 3],
      jellyfish: [1, 2, 2],
      crabs: [1, 1, 2],
      manta: [1, 2, 2],
      octopus: [0, 0, 0]
    },
    timers: {
      sharkInterval: [20, 17, 15],
      hammerheadInterval: [19, 16, 14],
      currentInterval: 12.5,
      clamClosedTime: 7.0,
      clamOpenTime: 5.2,
      clamWarnTime: 1.4,
      bonusInterval: 10.5
    },
    portholes: 2,
    mines: 3,
    hasChest: false
  },
  {
    id: 'level6',
    worldId: 'world2',
    bgKey: 'paper_bg_world2',
    musicTheme: 'world2',
    num: 6,
    nextId: null,
    title: 'Poziom 6: Kajuta Ośmiornicy',
    shortName: 'Kajuta Ośmiornicy',
    mapPos: { x: 30.0, y: 30.5 },
    iconKey: 'paper_octopus',
    tagline: 'Finał Wraku! Ośmiornica z Rękawiczki puszcza zasłony z czarnej bibułki — rozwieje je ZRYW! Na dnie czeka Skrzynia!',
    badges: ['Ośmiornica', 'Zasłona z Bibułki', 'Skrzynia'],
    introToast: 'POZIOM 6: ROZWIEWAJ CHMURY TUSZU ZRYWEM!',
    targetMass: 104,
    starScores: [5200, 8400],
    population: {
      origamiSchools: 20,
      angelfish: [4, 5, 5],
      pufferfish: [2, 2, 3],
      barracuda: [2, 3, 3],
      jellyfish: [1, 2, 2],
      crabs: [1, 1, 2],
      manta: [1, 2, 2],
      octopus: [1, 1, 2]
    },
    timers: {
      sharkInterval: [22, 19, 17],
      hammerheadInterval: [17, 14, 12],
      currentInterval: 13.5,
      clamClosedTime: 7.0,
      clamOpenTime: 5.0,
      clamWarnTime: 1.3,
      bonusInterval: 10.0
    },
    portholes: 2,
    mines: 2,
    hasChest: true
  }
];

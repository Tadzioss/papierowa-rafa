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

export const ALL_CAMPAIGN_LEVELS = [...WORLD_1_LEVELS, ...WORLD_2_LEVELS];

export const WORLDS_META = [
  {
    id: 'world1',
    tabLabel: '☀️ Świat 1: Rafa',
    subtitle: 'Świat 1: Słoneczna Rafa z Filcu',
    mapKey: 'paper_map_world1',
    levels: WORLD_1_LEVELS,
    trails: [
      { id: 'level2', d: 'M 25.5 76.5 C 46 75, 56 59, 77 54.5', dShadow: 'M 25.5 77.3 C 46 75.8, 56 59.8, 77 55.3' },
      { id: 'level3', d: 'M 77 54.5 C 58 43, 47 36, 27.5 35.5', dShadow: 'M 77 55.3 C 58 43.8, 47 36.8, 27.5 36.3' }
    ]
  },
  {
    id: 'world2',
    tabLabel: '🏴‍☠️ Świat 2: Wrak',
    subtitle: 'Świat 2: Zatopiony Statek z Tektury',
    mapKey: 'paper_map_world2',
    levels: WORLD_2_LEVELS,
    trails: [
      { id: 'level5', d: 'M 28.5 73 C 48 72, 66 78, 72 51.5', dShadow: 'M 28.5 73.8 C 48 72.8, 66 78.8, 72 52.3' },
      { id: 'level6', d: 'M 72 51.5 C 52 54, 43 47, 30 30.5', dShadow: 'M 72 52.3 C 52 54.8, 43 47.8, 30 31.3' }
    ]
  }
];

export function findLevelById(id) {
  if (id === 'endless') return ENDLESS_CONFIG;
  return ALL_CAMPAIGN_LEVELS.find((l) => l.id === id) || WORLD_1_LEVELS[0];
}

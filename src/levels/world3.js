// World 3: "Świecące Głębiny z Bibułki" — Levels 7, 8, and 9 + Unified Multi-World Registry

import { WORLD_1_LEVELS, ENDLESS_CONFIG } from './world1.js';
import { WORLD_2_LEVELS } from './world2.js';

export const WORLD_3_LEVELS = [
  {
    id: 'level7',
    worldId: 'world3',
    bgKey: 'paper_bg_world3',
    musicTheme: 'world3',
    darkness: 0.68,
    glowJellies: true,
    num: 7,
    nextId: 'level8',
    title: 'Poziom 7: Bibułkowy Jar',
    shortName: 'Bibułkowy Jar',
    mapPos: { x: 27.5, y: 73.5 },
    iconKey: 'paper_firefly',
    tagline: 'Głębiny z granatowego weluru! Zjadaj świecące Origami-Świetliki, by poszerzyć swój Blask Bibułki, i omijaj neonowe Meduzy-Lampki!',
    badges: ['Origami-Świetliki', 'Blask Bibułki', 'Meduza-Lampka'],
    introToast: 'POZIOM 7: ZJADAJ ORIGAMI-ŚWIETLIKI, BY ROZJAŚNIĆ GŁĘBINĘ!',
    targetMass: 84,
    starScores: [4000, 6600],
    population: {
      origamiSchools: 10,
      fireflySchools: 10,
      angelfish: [3, 4, 5],
      pufferfish: [1, 2, 2],
      barracuda: [1, 2, 3],
      jellyfish: [2, 2, 3],
      crabs: [0, 0, 0],
      manta: [1, 1, 2],
      octopus: [0, 0, 0],
      angler: [0, 0, 0]
    },
    timers: {
      sharkInterval: [21, 18, 16],
      hammerheadInterval: null,
      currentInterval: null,
      clamClosedTime: 7.0,
      clamOpenTime: 5.5,
      clamWarnTime: 1.4,
      bonusInterval: 11.0
    },
    portholes: 0,
    mines: 0,
    hasChest: false
  },
  {
    id: 'level8',
    worldId: 'world3',
    bgKey: 'paper_bg_world3',
    musicTheme: 'world3',
    darkness: 0.74,
    glowJellies: true,
    num: 8,
    nextId: 'level9',
    title: 'Poziom 8: Latarnie Żabnic',
    shortName: 'Latarnie Żabnic',
    mapPos: { x: 74.5, y: 50.5 },
    iconKey: 'paper_angler',
    tagline: 'Nie daj się zwieść dyndającej żarówce! Żabnica-Latarenka czyha w mroku, a Złota Fala rozpala magiczną Zorzę Głębin!',
    badges: ['Żabnica-Latarenka', 'Prądy Zorzy', 'Świetliki'],
    introToast: 'POZIOM 8: UWAŻAJ NA DYNDĄJACE LATARNIE ŻABNIC!',
    targetMass: 96,
    starScores: [4800, 7800],
    population: {
      origamiSchools: 9,
      fireflySchools: 11,
      angelfish: [3, 4, 5],
      pufferfish: [2, 2, 2],
      barracuda: [1, 2, 3],
      jellyfish: [2, 2, 3],
      crabs: [0, 0, 0],
      manta: [1, 2, 2],
      octopus: [0, 0, 0],
      angler: [1, 2, 2]
    },
    timers: {
      sharkInterval: [22, 19, 17],
      hammerheadInterval: null,
      currentInterval: 12.0,
      clamClosedTime: 6.8,
      clamOpenTime: 5.4,
      clamWarnTime: 1.4,
      bonusInterval: 10.5
    },
    portholes: 0,
    mines: 0,
    hasChest: false
  },
  {
    id: 'level9',
    worldId: 'world3',
    bgKey: 'paper_bg_world3',
    musicTheme: 'world3',
    darkness: 0.78,
    glowJellies: true,
    num: 9,
    nextId: null,
    title: 'Poziom 9: Zorza Głębin',
    shortName: 'Zorza Głębin',
    mapPos: { x: 29.0, y: 29.5 },
    iconKey: 'paper_glow_jelly',
    tagline: 'Finał Głębin! Rozpal Tęczową Falę, by rozświetlić całą otchłań kolorową Zorzą z Bibułki, pokonaj Żabnice i zgarnij Skrzynię!',
    badges: ['Zorza Głębin', 'Żabnice + Młot', 'Skrzynia'],
    introToast: 'POZIOM 9: ODPAL ZŁOTĄ FALĘ, BY ROZŚWIETLIĆ ZORZĘ GŁĘBIN!',
    targetMass: 112,
    starScores: [5800, 9200],
    population: {
      origamiSchools: 9,
      fireflySchools: 12,
      angelfish: [4, 5, 5],
      pufferfish: [2, 2, 3],
      barracuda: [2, 2, 3],
      jellyfish: [2, 3, 3],
      crabs: [0, 0, 0],
      manta: [1, 2, 2],
      octopus: [0, 0, 0],
      angler: [2, 2, 3]
    },
    timers: {
      sharkInterval: [23, 20, 18],
      hammerheadInterval: [18, 15, 13],
      currentInterval: 12.5,
      clamClosedTime: 6.8,
      clamOpenTime: 5.2,
      clamWarnTime: 1.3,
      bonusInterval: 10.0
    },
    portholes: 0,
    mines: 1,
    hasChest: true
  }
];

export const ALL_CAMPAIGN_LEVELS = [...WORLD_1_LEVELS, ...WORLD_2_LEVELS, ...WORLD_3_LEVELS];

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
  },
  {
    id: 'world3',
    tabLabel: '✨ Świat 3: Głębiny',
    subtitle: 'Świat 3: Świecące Głębiny z Bibułki',
    mapKey: 'paper_map_world3',
    levels: WORLD_3_LEVELS,
    trails: [
      { id: 'level8', d: 'M 27.5 73.5 C 46 72, 58 64, 74.5 50.5', dShadow: 'M 27.5 74.3 C 46 72.8, 58 64.8, 74.5 51.3' },
      { id: 'level9', d: 'M 74.5 50.5 C 58 43, 44 43, 29 29.5', dShadow: 'M 74.5 51.3 C 58 43.8, 44 43.8, 29 30.3' }
    ]
  }
];

export function findLevelById(id) {
  if (id === 'endless') return ENDLESS_CONFIG;
  return ALL_CAMPAIGN_LEVELS.find((l) => l.id === id) || WORLD_1_LEVELS[0];
}

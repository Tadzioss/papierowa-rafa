// World 4: "Królewski Zamek z Koronki i Złota" — Levels 10, 11, and 12 (Grand Finale!) + Unified 4-World Registry

import { WORLD_1_LEVELS, ENDLESS_CONFIG } from './world1.js';
import { WORLD_2_LEVELS } from './world2.js';
import { WORLD_3_LEVELS } from './world3.js';

export const WORLD_4_LEVELS = [
  {
    id: 'level10',
    worldId: 'world4',
    bgKey: 'paper_bg_world4',
    musicTheme: 'world4',
    laceJellies: true,
    royalShimmer: true,
    num: 10,
    nextId: 'level11',
    title: 'Poziom 10: Złoty Dziedziniec',
    shortName: 'Złoty Dziedziniec',
    mapPos: { x: 29.0, y: 74.0 },
    iconKey: 'paper_koi',
    tagline: 'Koronkowe bramy pałacu! Łap ławice Złotych Origami-Karpi (co trzeci sypie 🟡 Guzikiem!) i omijaj Koronkowe Meduzy!',
    badges: ['Złote Karpie', 'Koronkowe Meduzy', 'Miecznik'],
    introToast: 'POZIOM 10: ŁAP ZŁOTE ORIGAMI-KARPIE I UWAŻAJ NA MIECZNIKA!',
    targetMass: 94,
    starScores: [4800, 7800],
    population: {
      origamiSchools: 7,
      koiSchools: 12,
      angelfish: [3, 4, 5],
      pufferfish: [1, 2, 2],
      barracuda: [1, 2, 2],
      jellyfish: [2, 2, 3],
      crabs: [1, 1, 2],
      manta: [1, 1, 2],
      octopus: [0, 0, 0],
      angler: [0, 0, 0],
      swordfish: [1, 1, 2]
    },
    timers: {
      sharkInterval: [22, 19, 17],
      hammerheadInterval: null,
      currentInterval: 13.0,
      clamClosedTime: 6.8,
      clamOpenTime: 5.5,
      clamWarnTime: 1.4,
      bonusInterval: 10.5
    },
    portholes: 0,
    mines: 0,
    hasChest: false
  },
  {
    id: 'level11',
    worldId: 'world4',
    bgKey: 'paper_bg_world4',
    musicTheme: 'world4',
    laceJellies: true,
    royalShimmer: true,
    num: 11,
    nextId: 'level12',
    title: 'Poziom 11: Witrażowa Galeria',
    shortName: 'Witrażowa Galeria',
    mapPos: { x: 73.5, y: 52.0 },
    iconKey: 'paper_swordfish',
    tagline: 'Pastelowe witraże z kalki! Szybkie Kryształowe Mieczniki z folii robią błyskawiczne szarże — na Etapie 3 zjesz je za +3 🟡!',
    badges: ['Kryształowy Miecznik', 'Skrzynia Skarbów', 'Prądy'],
    introToast: 'POZIOM 11: UNIKAJ SZARŻY KRYSZTAŁOWYCH MIECZNIKÓW!',
    targetMass: 108,
    starScores: [5600, 9000],
    population: {
      origamiSchools: 6,
      koiSchools: 13,
      angelfish: [3, 4, 5],
      pufferfish: [2, 2, 2],
      barracuda: [1, 2, 3],
      jellyfish: [2, 3, 3],
      crabs: [1, 1, 2],
      manta: [1, 2, 2],
      octopus: [1, 1, 1],
      angler: [0, 0, 0],
      swordfish: [1, 2, 3]
    },
    timers: {
      sharkInterval: [23, 20, 18],
      hammerheadInterval: [18, 15, 13],
      currentInterval: 12.0,
      clamClosedTime: 6.5,
      clamOpenTime: 5.3,
      clamWarnTime: 1.3,
      bonusInterval: 10.0
    },
    portholes: 0,
    mines: 0,
    hasChest: true
  },
  {
    id: 'level12',
    worldId: 'world4',
    bgKey: 'paper_bg_world4',
    musicTheme: 'world4',
    laceJellies: true,
    royalShimmer: true,
    isGrandFinale: true,
    hasStage4: true,
    hasSharkKing: true,
    num: 12,
    nextId: null,
    title: 'Poziom 12: Uczta Cesarzowej',
    shortName: 'Wielki Finał 👑',
    mapPos: { x: 29.5, y: 31.0 },
    iconKey: 'paper_shark_king',
    tagline: 'WIELKI FINAŁ (4 Etapy)! Urośnij aż do Etapu 4 — GIGANTYCZNEJ CESARZOWEJ OCEANU — i schrup Króla Rekinów w Papierowej Koronie!',
    badges: ['Etap 4: Cesarzowa 👑', 'Król Rekinów', 'Parada Konfetti'],
    introToast: '👑 WIELKI FINAŁ! UROŚNIJ DO ETAPU 4 I ZJEDZ KRÓLA REKINÓW!',
    targetMass: 138,
    starScores: [7200, 11500],
    population: {
      origamiSchools: 6,
      koiSchools: 15,
      angelfish: [4, 5, 5, 4],
      pufferfish: [2, 2, 2, 2],
      barracuda: [1, 2, 3, 2],
      jellyfish: [2, 2, 3, 2],
      crabs: [1, 1, 2, 2],
      manta: [1, 2, 2, 2],
      octopus: [0, 1, 1, 1],
      angler: [0, 0, 1, 1],
      swordfish: [1, 2, 2, 2]
    },
    timers: {
      sharkInterval: [22, 19, 17, 16],
      hammerheadInterval: [20, 17, 15, 14],
      currentInterval: 12.5,
      clamClosedTime: 6.5,
      clamOpenTime: 5.2,
      clamWarnTime: 1.3,
      bonusInterval: 9.5
    },
    portholes: 0,
    mines: 0,
    hasChest: true
  }
];

export const ALL_CAMPAIGN_LEVELS = [
  ...WORLD_1_LEVELS,
  ...WORLD_2_LEVELS,
  ...WORLD_3_LEVELS,
  ...WORLD_4_LEVELS
];

export const WORLDS_META = [
  {
    id: 'world1',
    tabLabel: '☀️ 1. Rafa',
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
    tabLabel: '🏴‍☠️ 2. Wrak',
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
    tabLabel: '✨ 3. Głębiny',
    subtitle: 'Świat 3: Świecące Głębiny z Bibułki',
    mapKey: 'paper_map_world3',
    levels: WORLD_3_LEVELS,
    trails: [
      { id: 'level8', d: 'M 27.5 73.5 C 46 72, 58 64, 74.5 50.5', dShadow: 'M 27.5 74.3 C 46 72.8, 58 64.8, 74.5 51.3' },
      { id: 'level9', d: 'M 74.5 50.5 C 58 43, 44 43, 29 29.5', dShadow: 'M 74.5 51.3 C 58 43.8, 44 43.8, 29 30.3' }
    ]
  },
  {
    id: 'world4',
    tabLabel: '👑 4. Zamek',
    subtitle: 'Świat 4: Królewski Zamek z Koronki i Złota',
    mapKey: 'paper_map_world4',
    levels: WORLD_4_LEVELS,
    trails: [
      { id: 'level11', d: 'M 29 74 C 48 73, 60 66, 73.5 52', dShadow: 'M 29 74.8 C 48 73.8, 60 66.8, 73.5 52.8' },
      { id: 'level12', d: 'M 73.5 52 C 56 46, 46 42, 29.5 31', dShadow: 'M 73.5 52.8 C 56 46.8, 46 42.8, 29.5 31.8' }
    ]
  }
];

export function findLevelById(id) {
  if (id === 'endless') return ENDLESS_CONFIG;
  return ALL_CAMPAIGN_LEVELS.find((l) => l.id === id) || WORLD_1_LEVELS[0];
}

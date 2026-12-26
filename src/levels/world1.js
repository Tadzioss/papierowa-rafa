// World 1: "Słoneczna Rafa z Filcu i Origami" — Levels 1, 2, and 3

export const LOGICAL_W = 1280;
export const LOGICAL_H = 720;

export const SHARED_RULES = {
  maxHearts: 3,
  surgeNeed: 5,        // Streak to activate ZŁOTA FALA (x2)
  doubleSurgeNeed: 9,  // Continued streak to reach TĘCZOWA FALA (x3)
  surgeDuration: 7.0,
  comboWindow: 2.35,
  stages: [
    { stage: 1, name: 'Etap 1: Malutka', threshold: 0.0, heroWidth: 84, hitboxR: 24, maxSpeed: 370 },
    { stage: 2, name: 'Etap 2: Średnia', threshold: 0.32, heroWidth: 132, hitboxR: 36, maxSpeed: 405 },
    { stage: 3, name: 'Etap 3: Królowa', threshold: 0.68, heroWidth: 192, hitboxR: 49, maxSpeed: 435 }
  ],
  finaleStages: [
    { stage: 1, name: 'Etap 1: Malutka', threshold: 0.0, heroWidth: 84, hitboxR: 24, maxSpeed: 375 },
    { stage: 2, name: 'Etap 2: Średnia', threshold: 0.22, heroWidth: 132, hitboxR: 36, maxSpeed: 410 },
    { stage: 3, name: 'Etap 3: Królowa', threshold: 0.48, heroWidth: 192, hitboxR: 49, maxSpeed: 440 },
    { stage: 4, name: 'Etap 4: Cesarzowa!', threshold: 0.74, heroWidth: 266, hitboxR: 64, maxSpeed: 470 }
  ]
};

export const SPECIES = {
  origami: {
    tier: 1,
    keys: ['paper_origami_pink', 'paper_origami_yellow', 'paper_origami_mint', 'paper_origami_lavender'],
    width: 50,
    hitboxR: 16,
    mass: 1.35,
    score: 15,
    speed: [75, 130]
  },
  angelfish: {
    tier: 2,
    key: 'paper_angelfish',
    width: 88,
    hitboxR: 28,
    mass: 3.1,
    score: 45,
    speed: [95, 148]
  },
  puffer: {
    tier: 2,
    calmKey: 'paper_puffer_calm',
    puffKey: 'paper_puffer_puff',
    calmWidth: 96,
    puffWidth: 148,
    calmHitboxR: 29,
    puffHitboxR: 52,
    mass: 3.6,
    score: 65,
    speed: [62, 95]
  },
  barracuda: {
    tier: 3,
    key: 'paper_barracuda',
    width: 186,
    hitboxR: 42,
    mass: 5.5,
    score: 95,
    speed: [155, 225]
  },
  crab: {
    tier: 3, // Edible at Stage 3; pinches Stages 1-2!
    key: 'paper_crab',
    width: 144,
    hitboxR: 40,
    mass: 4.8,
    score: 110,
    speed: [55, 88]
  },
  shark: {
    tier: 4,
    key: 'paper_shark',
    width: 286,
    hitboxR: 68,
    mass: 11.0,
    score: 360,
    speed: [130, 168]
  },
  hammerhead: {
    tier: 4,
    key: 'paper_hammerhead',
    width: 296,
    hitboxR: 62,
    mass: 10.5,
    score: 390,
    speed: [225, 295]
  },
  jellyfish: {
    tier: 99,
    key: 'paper_jellyfish',
    width: 88,
    hitboxR: 28,
    riseSpeed: [38, 56]
  },
  eel: {
    tier: 3, // Edible at Stage 3; bites Stages 1-2 from ship porthole!
    key: 'paper_eel',
    width: 224,
    hitboxR: 38,
    mass: 5.0,
    score: 130
  },
  manta: {
    tier: 3, // Graceful Kite Manta Ray: edible Stage 3 (+2 buttons!)
    key: 'paper_manta',
    width: 222,
    hitboxR: 44,
    mass: 5.4,
    score: 145,
    speed: [115, 165]
  },
  octopus: {
    tier: 3, // Knit-Glove Octopus: puffs tissue ink clouds, edible Stage 3 (+3 buttons!)
    key: 'paper_octopus',
    width: 150,
    hitboxR: 42,
    mass: 6.2,
    score: 180,
    speed: [68, 105]
  },
  firefly: {
    tier: 1, // Glowing Origami-Świetlik: edible Stage 1+, boosts light halo in dark abyss!
    key: 'paper_firefly',
    width: 58,
    hitboxR: 17,
    mass: 1.55,
    score: 25,
    speed: [82, 138]
  },
  angler: {
    tier: 3, // Velvet Żabnica-Latarenka: dangles glowing glass-bead lure, lunges, edible Stage 3 (+3 buttons!)
    key: 'paper_angler',
    width: 176,
    hitboxR: 42,
    mass: 6.4,
    score: 165,
    speed: [74, 114]
  },
  glow_jelly: {
    tier: 99, // Neon Tissue-Paper Lantern Jellyfish: glows brightly in the abyss, shocks on contact!
    key: 'paper_glow_jelly',
    width: 92,
    hitboxR: 28,
    riseSpeed: [34, 52]
  },
  koi: {
    tier: 1, // Shimmering Gold-Foil Origami Koi: edible Stage 1+, every 3rd drops +1 Gold Button!
    key: 'paper_koi',
    width: 60,
    hitboxR: 17,
    mass: 1.75,
    score: 35,
    speed: [88, 142]
  },
  lace_jelly: {
    tier: 99, // Crocheted Ivory Lace Royal Jellyfish: elegant drifting palace hazard!
    key: 'paper_lace_jelly',
    width: 92,
    hitboxR: 28,
    riseSpeed: [32, 48]
  },
  swordfish: {
    tier: 3, // Iridescent Foil Crystal Swordfish: telegraphs then jousts swiftly, edible Stage 3 (+3 buttons!)
    key: 'paper_swordfish',
    width: 248,
    hitboxR: 42,
    mass: 6.8,
    score: 195,
    speed: [160, 230]
  },
  shark_king: {
    tier: 4, // Grand Finale Boss: Royal Crowned Shark King — edible ONLY at Stage 4 (Cesarzowa Oceanu)!
    key: 'paper_shark_king',
    width: 312,
    hitboxR: 66,
    mass: 36.0,
    score: 1500,
    speed: [148, 188]
  }
};

export const WORLD_1_LEVELS = [
  {
    id: 'level1',
    num: 1,
    nextId: 'level2',
    title: 'Poziom 1: Słoneczna Rafa',
    shortName: 'Słoneczna Rafa',
    mapPos: { x: 25.5, y: 76.5 },
    iconKey: 'paper_origami_pink',
    tagline: 'Klasyczna uczta na rafie z filcu — ławice origami, skalary, rozdymki i wielorybi rekin.',
    badges: ['Origami', 'Rozdymki', 'Małża'],
    introToast: 'POZIOM 1: ZJADAJ ORIGAMI I ROŚNIJ!',
    targetMass: 62,
    starScores: [2200, 4000],
    population: {
      origamiSchools: 16,
      angelfish: [3, 4, 4],
      pufferfish: [1, 2, 2],
      barracuda: [1, 2, 3],
      jellyfish: [1, 2, 2],
      crabs: [0, 0, 0]
    },
    timers: {
      sharkInterval: [19, 16, 14],
      hammerheadInterval: null,
      currentInterval: null,
      clamClosedTime: 7.5,
      clamOpenTime: 5.5,
      clamWarnTime: 1.5,
      bonusInterval: 13.0
    },
    hasChest: false
  },
  {
    id: 'level2',
    num: 2,
    nextId: 'level3',
    title: 'Poziom 2: Wstążkowe Prądy',
    shortName: 'Wstążkowe Prądy',
    mapPos: { x: 77.0, y: 54.5 },
    iconKey: 'paper_crab',
    tagline: 'Szybuj po satynowych prądach wstążkowych i uważaj na skaczące Kraby-Spinacze!',
    badges: ['Prądy Wstążkowe', 'Krab-Spinacz', 'Meduzy'],
    introToast: 'POZIOM 2: ŁAP PRĄDY WSTĄŻKOWE I UWAŻAJ NA KRABY!',
    targetMass: 76,
    starScores: [3000, 5200],
    population: {
      origamiSchools: 18,
      angelfish: [3, 4, 5],
      pufferfish: [2, 2, 3],
      barracuda: [1, 2, 3],
      jellyfish: [1, 2, 2],
      crabs: [1, 2, 2]
    },
    timers: {
      sharkInterval: [18, 15, 13],
      hammerheadInterval: null,
      currentInterval: 11.5,
      clamClosedTime: 7.0,
      clamOpenTime: 5.5,
      clamWarnTime: 1.5,
      bonusInterval: 11.5
    },
    hasChest: false
  },
  {
    id: 'level3',
    num: 3,
    nextId: null,
    title: 'Poziom 3: Finał Rafy',
    shortName: 'Finał Rafy',
    mapPos: { x: 27.5, y: 35.5 },
    iconKey: 'paper_chest_open',
    tagline: 'Szybki Rekin-Młot patroluje wrak, a Skrzynia Skarbów sypie Złotymi Guzikami!',
    badges: ['Rekin-Młot', 'Skrzynia Skarbów', 'Prądy'],
    introToast: 'POZIOM 3: ZBIERAJ GUZIKI ZE SKRZYNI I UNIKAJ REKINA-MŁOTA!',
    targetMass: 92,
    starScores: [4200, 6800],
    population: {
      origamiSchools: 19,
      angelfish: [4, 5, 5],
      pufferfish: [2, 3, 3],
      barracuda: [2, 3, 4],
      jellyfish: [2, 2, 3],
      crabs: [1, 2, 2]
    },
    timers: {
      sharkInterval: [21, 18, 16],
      hammerheadInterval: [16, 13, 11],
      currentInterval: 13.0,
      clamClosedTime: 7.0,
      clamOpenTime: 5.2,
      clamWarnTime: 1.4,
      bonusInterval: 10.5
    },
    hasChest: true
  }
];

export const ENDLESS_CONFIG = {
  id: 'endless',
  num: 0,
  isEndless: true,
  hasStage4: true,
  worldId: 'world1',
  bgKey: 'paper_bg',
  darkness: 0,
  royalShimmer: false,
  musicTheme: 'world1',
  nextId: null,
  title: 'Wieczna Uczta 2.0 (Endless)',
  shortName: 'Wieczna Uczta',
  tagline: 'Podróż przez wszystkie 4 Światy, Etap 4 Cesarzowej, Fale Bossów i Cykl Prestiżu ×2/×3/×4!',
  badges: ['4 Biomy', 'Boss co 4 Fale', 'Prestiż ×2/×3'],
  introToast: 'WIECZNA UCZTA 2.0 — FALA 1! ROŚNIJ DO CESARZOWEJ I PRESTIŻU!',
  targetMass: 96,
  starScores: [4000, 10000],
  population: {
    origamiSchools: 18,
    angelfish: [3, 4, 5, 5],
    pufferfish: [1, 2, 3, 3],
    barracuda: [1, 2, 3, 3],
    jellyfish: [1, 2, 2, 3],
    crabs: [0, 0, 0, 0] // dynamically escalated per biome & wave in Endless 2.0
  },
  timers: {
    sharkInterval: [19, 15, 13, 11],
    hammerheadInterval: null, // unlocked dynamically from Wave 3+
    currentInterval: null,    // unlocked dynamically from Wave 2+
    clamClosedTime: 7.0,
    clamOpenTime: 5.5,
    clamWarnTime: 1.4,
    bonusInterval: 10.5
  },
  hasChest: false // unlocked dynamically from Wave 3+
};

export function getLevelById(id) {
  if (id === 'endless') return ENDLESS_CONFIG;
  return WORLD_1_LEVELS.find((l) => l.id === id) || WORLD_1_LEVELS[0];
}

export function calcLevelStars(levelCfg, score, heartsLost, pearls) {
  let s = 1;
  if (score >= levelCfg.starScores[0]) s = 2;
  if (score >= levelCfg.starScores[1] || (score >= levelCfg.starScores[0] * 1.35 && (heartsLost <= 1 || pearls >= 2))) {
    s = 3;
  }
  return s;
}

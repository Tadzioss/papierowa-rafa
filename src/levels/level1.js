// Level 1 Configuration: "Słoneczna Rafa z Filcu i Origami"

export const LOGICAL_W = 1280;
export const LOGICAL_H = 720;

export const LEVEL_1 = {
  id: 'level1',
  name: 'Poziom 1: Słoneczna Rafa z Filcu',
  targetMass: 62,
  stages: [
    { stage: 1, name: 'Etap 1: Malutka', threshold: 0.0, heroWidth: 96, hitboxR: 25, maxSpeed: 370 },
    { stage: 2, name: 'Etap 2: Średnia', threshold: 0.32, heroWidth: 134, hitboxR: 35, maxSpeed: 405 },
    { stage: 3, name: 'Etap 3: Królowa', threshold: 0.68, heroWidth: 178, hitboxR: 47, maxSpeed: 435 }
  ],
  maxHearts: 3,
  surgeNeed: 5,        // Quick streak to activate ZŁOTA FALA (x2)!
  doubleSurgeNeed: 9,  // Continued streak to reach TĘCZOWA FALA (x3)!
  surgeDuration: 7.0,
  comboWindow: 2.35,

  population: {
    origamiSchools: 16,
    angelfish: [3, 4, 4],
    pufferfish: [1, 2, 2],
    barracuda: [1, 2, 3],
    jellyfish: [1, 2, 2]
  },

  timers: {
    sharkInterval: [19, 16, 14],
    clamClosedTime: 7.5,
    clamOpenTime: 5.5,
    clamWarnTime: 1.5,
    bonusInterval: 13.0
  },

  species: {
    origami: {
      tier: 1,
      keys: ['paper_origami_pink', 'paper_origami_yellow', 'paper_origami_mint', 'paper_origami_lavender'],
      width: 52,
      hitboxR: 16,
      mass: 1.35,
      score: 15,
      speed: [75, 130]
    },
    angelfish: {
      tier: 2,
      key: 'paper_angelfish',
      width: 108,
      hitboxR: 32,
      mass: 3.1,
      score: 45,
      speed: [95, 148]
    },
    puffer: {
      tier: 2,
      calmKey: 'paper_puffer_calm',
      puffKey: 'paper_puffer_puff',
      calmWidth: 88,
      puffWidth: 136,
      calmHitboxR: 27,
      puffHitboxR: 48,
      mass: 3.6,
      score: 65,
      speed: [62, 95]
    },
    barracuda: {
      tier: 3,
      key: 'paper_barracuda',
      width: 176,
      hitboxR: 40,
      mass: 5.5,
      score: 95,
      speed: [155, 225]
    },
    shark: {
      tier: 4,
      key: 'paper_shark',
      width: 265,
      hitboxR: 62,
      speed: [130, 168]
    },
    jellyfish: {
      tier: 99,
      key: 'paper_jellyfish',
      width: 88,
      hitboxR: 28,
      riseSpeed: [38, 56]
    }
  },

  stars(score, heartsLost, pearls) {
    let s = 1;
    if (score >= 2200) s = 2;
    if (score >= 4000 || (score >= 3000 && (heartsLost <= 1 || pearls >= 2))) s = 3;
    return s;
  }
};

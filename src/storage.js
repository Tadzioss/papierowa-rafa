// Persistent localStorage Save Manager v2.4 (Campaign, Heroes, 18 Accessories, Atlas, 66 Badges, Endless 2.0 & Prefs)

import { BADGES, getAccessoryById, isAccessoryUnlocked } from './meta.js';

const SAVE_KEY = 'papierowa_rafa_save_v1';
const LEGACY_L1_KEY = 'papierowa_rafa_l1_best_v1';

function defaultSave() {
  let legacyBest = 0;
  try {
    legacyBest = parseInt(localStorage.getItem(LEGACY_L1_KEY) || '0', 10) || 0;
  } catch {
    legacyBest = 0;
  }
  return {
    buttons: 0,
    levels: {
      level1: { unlocked: true, completed: false, stars: 0, bestScore: legacyBest },
      level2: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level3: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level4: { unlocked: true, completed: false, stars: 0, bestScore: 0 },
      level5: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level6: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level7: { unlocked: true, completed: false, stars: 0, bestScore: 0 },
      level8: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level9: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level10: { unlocked: true, completed: false, stars: 0, bestScore: 0 },
      level11: { unlocked: false, completed: false, stars: 0, bestScore: 0 },
      level12: { unlocked: false, completed: false, stars: 0, bestScore: 0 }
    },
    equippedHero: 'clownfish',
    unlockedHeroes: ['clownfish'],
    equippedAccessory: 'none',
    unlockedAccessories: ['none'],
    atlas: {},
    badges: {},
    totals: {
      origami: 0,
      fireflies: 0,
      koi: 0,
      kingChomps: 0,
      pearls: 0,
      goldPearls: 0,
      crabs: 0,
      eels: 0,
      octopuses: 0,
      anglers: 0,
      swordfish: 0,
      sharks: 0,
      inkCleared: 0,
      rainbowWaves: 0,
      nearMisses: 0,
      bestCombo: 0,
      bestNearMissRun: 0,
      flawlessWins: 0,
      flawlessFinale: 0,
      bestEndlessWave: 0,
      bestEndlessPrestige: 1,
      totalFishEaten: 0,
      heroesWonWith: [],
      runs: 0
    },
    endlessTop5: [],
    prefs: {
      lang: 'auto',
      haptics: true,
      leftHanded: false,
      music: true,
      sfx: true,
      stopMotion: false
    }
  };
}

export class SaveStore {
  constructor() {
    this.data = this._load();
  }

  _load() {
    const base = defaultSave();
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      const mergedTotals = { ...base.totals, ...(parsed.totals || {}) };
      mergedTotals.heroesWonWith = Array.isArray(mergedTotals.heroesWonWith)
        ? [...new Set(mergedTotals.heroesWonWith)]
        : [];
      return {
        buttons: Number(parsed.buttons) || 0,
        levels: {
          level1: { ...base.levels.level1, ...(parsed.levels?.level1 || {}), unlocked: true },
          level2: { ...base.levels.level2, ...(parsed.levels?.level2 || {}) },
          level3: { ...base.levels.level3, ...(parsed.levels?.level3 || {}) },
          level4: { ...base.levels.level4, ...(parsed.levels?.level4 || {}), unlocked: true },
          level5: { ...base.levels.level5, ...(parsed.levels?.level5 || {}) },
          level6: { ...base.levels.level6, ...(parsed.levels?.level6 || {}) },
          level7: { ...base.levels.level7, ...(parsed.levels?.level7 || {}), unlocked: true },
          level8: { ...base.levels.level8, ...(parsed.levels?.level8 || {}) },
          level9: { ...base.levels.level9, ...(parsed.levels?.level9 || {}) },
          level10: { ...base.levels.level10, ...(parsed.levels?.level10 || {}), unlocked: true },
          level11: { ...base.levels.level11, ...(parsed.levels?.level11 || {}) },
          level12: { ...base.levels.level12, ...(parsed.levels?.level12 || {}) }
        },
        equippedHero: parsed.equippedHero || 'clownfish',
        unlockedHeroes: Array.isArray(parsed.unlockedHeroes) && parsed.unlockedHeroes.length
          ? [...new Set(['clownfish', ...parsed.unlockedHeroes])]
          : ['clownfish'],
        equippedAccessory: parsed.equippedAccessory || 'none',
        unlockedAccessories: Array.isArray(parsed.unlockedAccessories) && parsed.unlockedAccessories.length
          ? [...new Set(['none', ...parsed.unlockedAccessories])]
          : ['none'],
        atlas: (parsed.atlas && typeof parsed.atlas === 'object') ? parsed.atlas : {},
        badges: (parsed.badges && typeof parsed.badges === 'object') ? parsed.badges : {},
        totals: mergedTotals,
        endlessTop5: Array.isArray(parsed.endlessTop5) ? parsed.endlessTop5.slice(0, 5) : [],
        prefs: { ...base.prefs, ...(parsed.prefs || {}) }
      };
    } catch {
      return base;
    }
  }

  save() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.data));
    } catch {
      // ignore restricted storage
    }
  }

  getLevel(id) {
    return this.data.levels[id] || { unlocked: false, completed: false, stars: 0, bestScore: 0 };
  }

  getTotalStars() {
    return Object.values(this.data.levels).reduce((acc, lv) => acc + (lv.stars || 0), 0);
  }

  getWorldStars(levelIds) {
    return levelIds.reduce((acc, id) => acc + (this.data.levels[id]?.stars || 0), 0);
  }

  getMaxStars() {
    return Object.keys(this.data.levels).length * 3;
  }

  recordAtlasSeen(speciesId) {
    if (!speciesId) return;
    if (!this.data.atlas[speciesId]) {
      this.data.atlas[speciesId] = { seen: true, eaten: 0 };
    } else if (!this.data.atlas[speciesId].seen) {
      this.data.atlas[speciesId].seen = true;
    }
  }

  recordAtlasEaten(speciesId, count = 1) {
    if (!speciesId) return;
    if (!this.data.atlas[speciesId]) {
      this.data.atlas[speciesId] = { seen: true, eaten: 0 };
    }
    this.data.atlas[speciesId].seen = true;
    this.data.atlas[speciesId].eaten = (this.data.atlas[speciesId].eaten || 0) + count;
  }

  buyOrEquipHero(heroId, cost) {
    if (this.data.unlockedHeroes.includes(heroId)) {
      this.data.equippedHero = heroId;
      this.save();
      return { ok: true, bought: false, newBadges: [] };
    }
    if ((this.data.buttons || 0) < cost) {
      return { ok: false, bought: false, newBadges: [] };
    }
    this.data.buttons -= cost;
    this.data.unlockedHeroes.push(heroId);
    this.data.equippedHero = heroId;
    const newBadges = this.evaluateBadges();
    this.save();
    return { ok: true, bought: true, newBadges };
  }

  buyOrEquipAccessory(accId, costOverride = null) {
    const acc = getAccessoryById(accId);
    const unlocked = isAccessoryUnlocked(acc, this.data, this);
    if (unlocked) {
      if (!this.data.unlockedAccessories.includes(acc.id)) {
        this.data.unlockedAccessories.push(acc.id);
      }
      this.data.equippedAccessory = acc.id;
      const newBadges = this.evaluateBadges();
      this.save();
      return { ok: true, bought: false, reason: null, newBadges };
    }
    if (acc.unlockType === 'stars') {
      return {
        ok: false,
        bought: false,
        reason: 'stars',
        req: acc.starsReq || 0,
        cur: this.getTotalStars(),
        newBadges: []
      };
    }
    if (acc.unlockType === 'badge') {
      return {
        ok: false,
        bought: false,
        reason: 'badge',
        badgeId: acc.badgeId,
        newBadges: []
      };
    }
    const cost = costOverride != null ? costOverride : (acc.cost || 0);
    if ((this.data.buttons || 0) < cost) {
      return { ok: false, bought: false, reason: 'buttons', req: cost, newBadges: [] };
    }
    this.data.buttons -= cost;
    this.data.unlockedAccessories.push(acc.id);
    this.data.equippedAccessory = acc.id;
    const newBadges = this.evaluateBadges();
    this.save();
    return { ok: true, bought: true, reason: null, newBadges };
  }

  recordRun(levelId, score, isVictory, stars = 0, buttonsEarned = 0, nextLevelId = null, runMeta = null) {
    const lv = this.data.levels[levelId];
    if (lv) {
      lv.bestScore = Math.max(lv.bestScore || 0, score);
      if (isVictory) {
        lv.completed = true;
        lv.stars = Math.max(lv.stars || 0, stars);
        if (nextLevelId && this.data.levels[nextLevelId]) {
          this.data.levels[nextLevelId].unlocked = true;
        }
      }
    }
    this.data.buttons = (this.data.buttons || 0) + (buttonsEarned || 0);
    this._mergeRunMeta(runMeta);
    if (isVictory) {
      const t = this.data.totals;
      if (runMeta && runMeta.heartsLost === 0) {
        t.flawlessWins = (t.flawlessWins || 0) + 1;
        if (levelId === 'level12') {
          t.flawlessFinale = (t.flawlessFinale || 0) + 1;
        }
      }
      const hId = runMeta?.heroId || this.data.equippedHero;
      if (hId) {
        if (!Array.isArray(t.heroesWonWith)) t.heroesWonWith = [];
        if (!t.heroesWonWith.includes(hId)) t.heroesWonWith.push(hId);
      }
    }
    const newBadges = this.evaluateBadges();
    this.save();
    return { bestScore: lv ? lv.bestScore : score, newBadges };
  }

  recordEndlessRun(score, wave, heroId, buttonsEarned = 0, runMeta = null) {
    this.data.buttons = (this.data.buttons || 0) + (buttonsEarned || 0);
    this._mergeRunMeta(runMeta);

    const prestige = Math.max(1, runMeta?.endlessPrestige || 1);
    const t = this.data.totals;
    t.bestEndlessWave = Math.max(t.bestEndlessWave || 0, wave || 1);
    t.bestEndlessPrestige = Math.max(t.bestEndlessPrestige || 1, prestige);

    const entry = {
      score: Math.round(score || 0),
      wave: Math.max(1, wave || 1),
      prestige,
      heroId: heroId || this.data.equippedHero || 'clownfish',
      ts: Date.now()
    };
    const list = [...(this.data.endlessTop5 || []), entry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    this.data.endlessTop5 = list;
    const rank = list.indexOf(entry) + 1;
    const newBadges = this.evaluateBadges();
    this.save();
    return { bestScore: list[0]?.score || score, rank: rank > 0 ? rank : null, newBadges };
  }

  _mergeRunMeta(runMeta) {
    if (!runMeta) return;
    const t = this.data.totals;
    t.runs = (t.runs || 0) + 1;
    t.origami = (t.origami || 0) + (runMeta.origami || 0);
    t.fireflies = (t.fireflies || 0) + (runMeta.fireflies || runMeta.eaten?.firefly || 0);
    t.koi = (t.koi || 0) + (runMeta.koi || runMeta.eaten?.koi || 0);
    t.kingChomps = (t.kingChomps || 0) + (runMeta.eaten?.shark_king || (runMeta.kingChomped ? 1 : 0));
    t.pearls = (t.pearls || 0) + (runMeta.pearls || 0);
    t.goldPearls = (t.goldPearls || 0) + (runMeta.goldPearls || 0);
    t.crabs = (t.crabs || 0) + (runMeta.crabs || runMeta.eaten?.crab || 0);
    t.eels = (t.eels || 0) + (runMeta.eaten?.eel || 0);
    t.octopuses = (t.octopuses || 0) + (runMeta.eaten?.octopus || 0);
    t.anglers = (t.anglers || 0) + (runMeta.eaten?.angler || 0);
    t.swordfish = (t.swordfish || 0) + (runMeta.eaten?.swordfish || 0);
    t.sharks = (t.sharks || 0) + (runMeta.eaten?.shark || 0) + (runMeta.eaten?.hammerhead || 0);
    t.inkCleared = (t.inkCleared || 0) + (runMeta.inkCleared || 0);
    t.nearMisses = (t.nearMisses || 0) + (runMeta.nearMisses || 0);
    t.bestCombo = Math.max(t.bestCombo || 0, runMeta.maxCombo || 0);
    t.bestNearMissRun = Math.max(t.bestNearMissRun || 0, runMeta.nearMisses || 0);
    if (runMeta.hitRainbow) t.rainbowWaves = (t.rainbowWaves || 0) + 1;
    if (runMeta.seen) {
      for (const sp of runMeta.seen) this.recordAtlasSeen(sp);
    }
    if (runMeta.eaten) {
      let runEatenSum = 0;
      for (const [sp, cnt] of Object.entries(runMeta.eaten)) {
        if (cnt > 0) {
          this.recordAtlasEaten(sp, cnt);
          runEatenSum += cnt;
        }
      }
      t.totalFishEaten = (t.totalFishEaten || 0) + runEatenSum;
    }
  }

  evaluateBadges() {
    const unlockedNow = [];
    for (const b of BADGES) {
      if (this.data.badges[b.id]) continue;
      if (b.check(this.data, this)) {
        this.data.badges[b.id] = true;
        this.data.buttons = (this.data.buttons || 0) + (b.reward || 0);
        unlockedNow.push(b);
      }
    }
    return unlockedNow;
  }

  setPref(key, val) {
    this.data.prefs[key] = val;
    this.save();
  }

  vibrate(pattern) {
    if (!this.data.prefs.haptics) return;
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {
      // ignore unsupported browsers
    }
  }
}

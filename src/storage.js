// Persistent localStorage Save Manager (Campaign progress, stars, golden buttons & mobile prefs)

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
      level3: { unlocked: false, completed: false, stars: 0, bestScore: 0 }
    },
    prefs: {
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
      return {
        buttons: Number(parsed.buttons) || 0,
        levels: {
          level1: { ...base.levels.level1, ...(parsed.levels?.level1 || {}), unlocked: true },
          level2: { ...base.levels.level2, ...(parsed.levels?.level2 || {}) },
          level3: { ...base.levels.level3, ...(parsed.levels?.level3 || {}) }
        },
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

  getMaxStars() {
    return Object.keys(this.data.levels).length * 3;
  }

  recordRun(levelId, score, isVictory, stars = 0, buttonsEarned = 0, nextLevelId = null) {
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
    this.save();
    return lv ? lv.bestScore : score;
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

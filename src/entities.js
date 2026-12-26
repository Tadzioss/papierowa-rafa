// Multi-Level World 1 Reef Simulation: Levels 1–3, Ribbon Currents, Crabs, Hammerhead, Treasure Chest & Haptics

import { LOGICAL_W, LOGICAL_H, SHARED_RULES, SPECIES, WORLD_1_LEVELS, calcLevelStars } from './levels/world1.js';
import { getHeroById } from './meta.js';
import { tr, tLevel, tStageName } from './i18n.js';

const CONFETTI_COLS = ['#ff8fa3', '#ffe066', '#80ed99', '#72efdd', '#cdb4db', '#ff9f43', '#ffffff'];

export class ReefWorld {
  constructor(sound, saveStore, callbacks) {
    this.sound = sound;
    this.store = saveStore;
    this.cb = callbacks; // { onToast, onHud, onVictory, onGameOver }
    this.W = LOGICAL_W;
    this.H = LOGICAL_H;
    this.level = WORLD_1_LEVELS[0];
    this.mode = 'title'; // 'title' | 'playing' | 'paused' | 'dying' | 'celebrating' | 'victory' | 'gameover'
    this.time = 0;
    this.reset('title', WORLD_1_LEVELS[0]);
  }

  resize(w, h) {
    this.W = w;
    this.H = h;
    if (this.hero) {
      this.hero.x = Math.max(54, Math.min(this.W - 54, this.hero.x));
      this.hero.y = Math.max(82, Math.min(this.H - 68, this.hero.y));
    }
    if (this.clam) {
      this.clam.x = this.W * (this.chest ? 0.72 : 0.62);
      this.clam.y = this.H - 64;
    }
    if (this.chest) {
      this.chest.x = this.W * 0.28;
      this.chest.y = this.H - 58;
    }
    if (this.crabs) {
      for (const c of this.crabs) {
        c.groundY = this.H - 76;
        c.x = Math.max(70, Math.min(this.W - 70, c.x));
        if (c.y > c.groundY) c.y = c.groundY;
      }
    }
    if (this.portholes) {
      for (const ph of this.portholes) {
        ph.x = ph.side === 'left' ? 68 : this.W - 68;
        ph.y = this.H * (ph.yRatio || 0.5);
      }
    }
    if (this.mines) {
      for (const m of this.mines) {
        m.anchorX = Math.max(120, Math.min(this.W - 120, this.W * (m.anchorRatio || 0.5)));
        m.baseY = Math.min(this.H - 160, m.baseY);
      }
    }
  }

  _markSeen(speciesId) {
    if (this.mode === 'playing' && this.runMeta && speciesId) {
      this.runMeta.seen.add(speciesId);
    }
  }

  _markEaten(speciesId) {
    if (this.mode === 'playing' && this.runMeta && speciesId) {
      this.runMeta.seen.add(speciesId);
      this.runMeta.eaten[speciesId] = (this.runMeta.eaten[speciesId] || 0) + 1;
    }
  }

  _buildRunMeta() {
    const h = this.hero;
    return {
      heroId: h.heroId,
      heartsLost: h.heartsLost || 0,
      maxCombo: h.maxCombo || 0,
      origami: h.stats.origami,
      pearls: h.stats.pearls,
      goldPearls: this.runMeta?.goldPearls || 0,
      crabs: this.runMeta?.eaten?.crab || 0,
      inkCleared: this.runMeta?.inkCleared || 0,
      nearMisses: this.runMeta?.nearMisses || 0,
      hitRainbow: !!this.runMeta?.hitRainbow,
      kingChomped: !!this.runMeta?.kingChomped,
      endlessPrestige: this.prestige || 1,
      endlessWave: this.wave || 1,
      seen: this.runMeta ? [...this.runMeta.seen] : [],
      eaten: this.runMeta ? { ...this.runMeta.eaten } : {}
    };
  }

  _getStages() {
    return this.level?.hasStage4 ? SHARED_RULES.finaleStages : SHARED_RULES.stages;
  }

  _getScoreMult() {
    const h = this.hero;
    const surge = h.surgeLevel >= 2 ? 3 : h.surgeLevel === 1 ? 2 : 1;
    const prestige = this.level?.isEndless ? (this.prestige || 1) : 1;
    return surge * prestige;
  }

  applyEquippedCosmetics() {
    if (!this.hero) return;
    const heroSkin = getHeroById(this.store?.data?.equippedHero);
    const sMult = heroSkin.scaleMult || 1.0;
    const stages = this._getStages();
    const stCfg = stages[(this.hero.stage || 1) - 1] || stages[0];
    this.hero.heroId = heroSkin.id;
    this.hero.assetKey = heroSkin.assetKey;
    this.hero.scaleMult = sMult;
    this.hero.width = Math.round(stCfg.heroWidth * sMult);
    this.hero.targetWidth = Math.round(stCfg.heroWidth * sMult);
    this.hero.eyePos = heroSkin.eyePos;
    this.hero.hatAnchor = heroSkin.hatAnchor;
    this.hero.scarfAnchor = heroSkin.scarfAnchor;
    this.hero.accessory = this.store?.data?.equippedAccessory || 'none';
    this.hero.passiveMagnet = heroSkin.stats.passiveMagnet || 0;
    this.hero.lightBonus = heroSkin.stats.lightBonus || 1.0;
  }

  reset(nextMode = 'playing', levelCfg = null) {
    if (levelCfg) {
      this.level = levelCfg.isEndless
        ? { ...levelCfg, population: { ...levelCfg.population }, timers: { ...levelCfg.timers } }
        : levelCfg;
    }
    this.mode = nextMode;
    const s0 = this._getStages()[0];
    const heroSkin = getHeroById(this.store?.data?.equippedHero);
    const maxHearts = heroSkin.stats.maxHearts || SHARED_RULES.maxHearts;
    const sMult = heroSkin.scaleMult || 1.0;
    const initW = Math.round(s0.heroWidth * sMult);

    this.hero = {
      heroId: heroSkin.id,
      assetKey: heroSkin.assetKey,
      scaleMult: sMult,
      eyePos: heroSkin.eyePos,
      hatAnchor: heroSkin.hatAnchor,
      scarfAnchor: heroSkin.scarfAnchor,
      accessory: this.store?.data?.equippedAccessory || 'none',
      surgeDuration: SHARED_RULES.surgeDuration * (heroSkin.stats.surgeDurationMult || 1.0),
      dashCdMult: heroSkin.stats.dashCdMult || 1.0,
      turnMult: heroSkin.stats.turnMult || 1.0,
      passiveMagnet: heroSkin.stats.passiveMagnet || 0,
      lightBonus: heroSkin.stats.lightBonus || 1.0,
      lightBoost: 0,
      x: this.W * 0.46,
      y: this.H * 0.48,
      vx: 0,
      vy: 0,
      facing: 1,
      flipAngle: 0,
      rot: 0,
      stage: 1,
      width: initW,
      targetWidth: initW,
      hitboxR: s0.hitboxR,
      maxSpeed: s0.maxSpeed,
      squash: 1,
      squashVel: 0,
      swimPhase: 0,
      chomp: 0,
      blink: 0,
      blinkCd: 2.2,
      lookX: 0,
      lookY: 0,
      wideEye: 0,
      afterimageCd: 0,
      newTierGlowTimer: 0,
      newTierStage: 0,
      dashTimer: 0,
      dashCd: 0,
      invuln: 1.8,
      stunTimer: 0,
      startle: 0,
      shield: false,
      magnetTimer: 0,
      inCurrent: false,
      maxHearts,
      hearts: maxHearts,
      heartsLost: 0,
      mass: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      comboTimer: 0,
      surgeLevel: 0, // 0, 1 (ZŁOTA FALA x2), 2 (TĘCZOWA FALA x3)
      surgeTimer: 0,
      surgeProgress: 0,
      buttonsEarned: 0,
      stats: { origami: 0, medium: 0, large: 0, pearls: 0 }
    };

    this.runMeta = {
      seen: new Set(),
      eaten: {},
      hitRainbow: false,
      inkCleared: 0,
      nearMisses: 0,
      goldPearls: 0,
      kingChomped: false,
      endlessPrestige: 1
    };

    this.koiCounter = 0;
    this.kingSpawned = false;
    this.kingChomped = false;
    this.kingTimer = this.level.hasSharkKing ? 14.0 : 9999;
    this.auroraLevel = 0;
    this.targetDarkness = this.level.darkness || 0;
    this.sound.setTheme(this.level.musicTheme || 'world1');

    this.wave = 1;
    this.waveTimer = 22.0;
    this.prestige = 1;
    this.endlessEvent = null;

    this.fish = [];
    this.crabs = [];
    this.jellies = [];
    this.currents = [];
    this.portholes = [];
    this.mines = [];
    this.octopuses = [];
    this.inkClouds = [];
    this.goldButtons = [];
    this.warnings = [];
    this.bonuses = [];
    this.confetti = [];
    this.popups = [];
    this.impactBursts = [];
    this.afterimages = [];
    this.shockwaves = [];
    this.nearMissGlobalCd = 0;
    this.bubbles = Array.from({ length: 24 }, () => ({
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      r: 3 + Math.random() * 6.5,
      vy: 18 + Math.random() * 28,
      w: Math.random() * 6.28
    }));

    this.chest = this.level.hasChest
      ? {
          x: this.W * 0.28,
          y: this.H - 58,
          width: 126,
          state: 'closed', // 'closed' | 'rattling' | 'open'
          timer: 4.5,
          spring: 1,
          springVel: 0
        }
      : null;

    this.clam = {
      x: this.W * (this.chest ? 0.72 : 0.62),
      y: this.H - 64,
      width: 118,
      state: 'closed',
      timer: 3.5,
      isGold: false,
      pearlTaken: false,
      spring: 1,
      springVel: 0
    };

    // World 2 Ship Portholes (housing Shoelace Eels!)
    const phCount = this.level.portholes || 0;
    if (phCount >= 1) {
      this.portholes.push({
        side: 'left',
        x: 68,
        yRatio: 0.42,
        y: this.H * 0.42,
        dir: 1,
        state: 'dormant', // 'dormant' | 'peeking' | 'lunging' | 'retracting'
        timer: 3.2,
        extend: 0,
        eelWidth: SPECIES.eel.width,
        phase: 0.4,
        didHit: false
      });
    }
    if (phCount >= 2) {
      this.portholes.push({
        side: 'right',
        x: this.W - 68,
        yRatio: 0.62,
        y: this.H * 0.62,
        dir: -1,
        state: 'dormant',
        timer: 5.8,
        extend: 0,
        eelWidth: SPECIES.eel.width,
        phase: 2.6,
        didHit: false
      });
    }

    // World 2 Tethered Yarn-Ball Mines
    const mineCount = this.level.mines || 0;
    for (let i = 0; i < mineCount; i++) {
      this._spawnMine(i, mineCount);
    }
    this.mineRespawnTimer = 9.0;

    const tm = this.level.timers;
    this.sharkTimer = tm.sharkInterval ? Math.min(11, tm.sharkInterval[0] * 0.6) : 9999;
    this.hammerTimer = tm.hammerheadInterval ? Math.min(9, tm.hammerheadInterval[0] * 0.55) : 9999;
    this.currentTimer = tm.currentInterval ? 4.5 : 9999;
    this.bonusTimer = 6.5;
    this.spawnCheckTimer = 0.25;
    this.screenShake = 0;

    this.hitStop = 0;
    this.dyingTimer = 0;
    this.defeatCause = '';
    this.celebrateTimer = 0;

    if (nextMode === 'playing') {
      this._markSeen('clam');
      if (this.chest) this._markSeen('chest');
      if (mineCount > 0) this._markSeen('mine');
    }

    const initOrigami = (this.level.population.fireflySchools > 0 || this.level.population.koiSchools > 0) ? 1 : 3;
    for (let i = 0; i < initOrigami; i++) this._spawnOrigamiSchool(true);
    if (this.level.population.fireflySchools > 0) {
      for (let i = 0; i < 2; i++) this._spawnFireflySchool(true);
    }
    if (this.level.population.koiSchools > 0) {
      for (let i = 0; i < 2; i++) this._spawnKoiSchool(true);
    }
    for (let i = 0; i < 3; i++) this._spawnFish('angelfish', true);
    this._spawnFish('puffer', true);
    this._spawnJellyfish(true);
    if (this.level.population.crabs?.[0] > 0) this._spawnCrab(true);
    if (this.level.population.manta?.[0] > 0) this._spawnFish('manta', true);
    if (this.level.population.octopus?.[0] > 0) this._spawnOctopus(true);
    if (this.level.population.angler?.[0] > 0) this._spawnFish('angler', true);
    if (this.level.population.swordfish?.[0] > 0) this._spawnFish('swordfish', true);

    this._emitHud();
  }

  triggerDash() {
    if (this.mode !== 'playing') return;
    const h = this.hero;
    if (h.dashCd > 0 || h.stunTimer > 0) return;

    h.dashTimer = 0.26;
    h.dashCd = 0.62 * (h.dashCdMult || 1.0);
    h.squash = 1.32;
    h.chomp = 0.85;
    const speed = Math.hypot(h.vx, h.vy);
    const dirX = speed > 20 ? h.vx / speed : h.facing;
    const dirY = speed > 20 ? h.vy / speed : 0;
    h.vx = dirX * (h.maxSpeed * 1.95);
    h.vy = dirY * (h.maxSpeed * 1.75);
    this.sound.playDash();
    this.store?.vibrate(20);
    this._spawnConfetti(h.x - h.facing * h.width * 0.38, h.y, 10);
    // World 2 Counterplay: ZRYW shatters nearby black tissue-paper ink clouds!
    if (this.inkClouds && this.inkClouds.length > 0) {
      this._clearInkCloudsNearHero(135);
    }
    for (let i = 0; i < 5; i++) {
      this.bubbles.push({
        x: h.x - h.facing * h.width * 0.4 + (Math.random() - 0.5) * 20,
        y: h.y + (Math.random() - 0.5) * 20,
        r: 4 + Math.random() * 5,
        vy: 30 + Math.random() * 30,
        w: Math.random() * 6.28
      });
    }
  }

  // ---------- Spawners ----------
  _spawnOrigamiSchool(randomX = false, originX = null, originY = null, forcedCount = null) {
    this._markSeen('origami');
    const cfg = SPECIES.origami;
    const fromLeft = Math.random() < 0.5;
    const baseY = originY != null ? originY : (105 + Math.random() * (this.H - 250));
    const baseX = originX != null ? originX : (randomX ? (120 + Math.random() * (this.W - 240)) : (fromLeft ? -60 : this.W + 60));
    const count = forcedCount || (4 + Math.floor(Math.random() * 3));
    const key = cfg.keys[Math.floor(Math.random() * cfg.keys.length)];
    const baseSp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);

    for (let i = 0; i < count; i++) {
      const sz = cfg.width * (0.88 + Math.random() * 0.24);
      this.fish.push({
        kind: 'origami',
        tier: cfg.tier,
        key,
        x: baseX + (Math.random() - 0.5) * 90,
        y: Math.max(85, Math.min(this.H - 115, baseY + (Math.random() - 0.5) * 65)),
        vx: (fromLeft ? 1 : -1) * (baseSp * (0.9 + Math.random() * 0.2)),
        vy: (Math.random() - 0.5) * 24,
        width: sz,
        hitboxR: cfg.hitboxR * (sz / cfg.width),
        mass: cfg.mass,
        score: cfg.score,
        flipAngle: fromLeft ? 0 : Math.PI,
        rot: 0,
        swimPhase: Math.random() * 6.28,
        chomp: 0,
        fleeing: false,
        depth: 0.65 + Math.random() * 0.45
      });
    }
  }

  _spawnFireflySchool(randomX = false) {
    this._markSeen('firefly');
    const cfg = SPECIES.firefly;
    const fromLeft = Math.random() < 0.5;
    const baseY = 105 + Math.random() * (this.H - 250);
    const baseX = randomX ? (140 + Math.random() * (this.W - 280)) : (fromLeft ? -60 : this.W + 60);
    const count = 3 + Math.floor(Math.random() * 3);
    const baseSp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);

    for (let i = 0; i < count; i++) {
      const sz = cfg.width * (0.90 + Math.random() * 0.22);
      this.fish.push({
        kind: 'firefly',
        tier: cfg.tier,
        key: cfg.key,
        x: baseX + (Math.random() - 0.5) * 95,
        y: Math.max(85, Math.min(this.H - 115, baseY + (Math.random() - 0.5) * 70)),
        vx: (fromLeft ? 1 : -1) * (baseSp * (0.9 + Math.random() * 0.2)),
        vy: (Math.random() - 0.5) * 26,
        width: sz,
        hitboxR: cfg.hitboxR * (sz / cfg.width),
        mass: cfg.mass,
        score: cfg.score,
        flipAngle: fromLeft ? 0 : Math.PI,
        rot: 0,
        swimPhase: Math.random() * 6.28,
        glowPhase: Math.random() * 6.28,
        chomp: 0,
        fleeing: false,
        depth: 0.72 + Math.random() * 0.35
      });
    }
  }

  _spawnKoiSchool(randomX = false) {
    this._markSeen('koi');
    const cfg = SPECIES.koi;
    const fromLeft = Math.random() < 0.5;
    const baseY = 105 + Math.random() * (this.H - 250);
    const baseX = randomX ? (140 + Math.random() * (this.W - 280)) : (fromLeft ? -60 : this.W + 60);
    const count = 3 + Math.floor(Math.random() * 3);
    const baseSp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);

    for (let i = 0; i < count; i++) {
      const sz = cfg.width * (0.90 + Math.random() * 0.20);
      this.fish.push({
        kind: 'koi',
        tier: cfg.tier,
        key: cfg.key,
        x: baseX + (Math.random() - 0.5) * 95,
        y: Math.max(85, Math.min(this.H - 115, baseY + (Math.random() - 0.5) * 65)),
        vx: (fromLeft ? 1 : -1) * (baseSp * (0.9 + Math.random() * 0.2)),
        vy: (Math.random() - 0.5) * 22,
        width: sz,
        hitboxR: cfg.hitboxR * (sz / cfg.width),
        mass: cfg.mass,
        score: cfg.score,
        flipAngle: fromLeft ? 0 : Math.PI,
        rot: 0,
        swimPhase: Math.random() * 6.28,
        chomp: 0,
        fleeing: false,
        depth: 0.74 + Math.random() * 0.34
      });
    }
  }

  _spawnFish(kind, randomX = false, forcedSide = null, forcedY = null) {
    this._markSeen(kind);
    const cfg = SPECIES[kind];
    const fromLeft = forcedSide ? forcedSide === 'left' : Math.random() < 0.5;
    const waveSpeedBoost = (this.level.isEndless && cfg.tier >= 3)
      ? Math.min(1.42, 1 + (this.wave - 1) * 0.028)
      : 1.0;
    const sp = (cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0])) * waveSpeedBoost;
    const y = forcedY != null ? forcedY : (105 + Math.random() * (this.H - 245));
    const margin = (cfg.width || cfg.calmWidth) * 0.65 + 25;
    const x = randomX
      ? (fromLeft ? 140 + Math.random() * 220 : this.W - 140 - Math.random() * 220)
      : (fromLeft ? -margin : this.W + margin);

    const ent = {
      kind,
      tier: cfg.tier,
      key: cfg.key || cfg.calmKey,
      x,
      y,
      vx: (fromLeft ? 1 : -1) * sp,
      vy: (Math.random() - 0.5) * 22,
      baseSpeed: sp,
      width: cfg.width || cfg.calmWidth,
      hitboxR: cfg.hitboxR || cfg.calmHitboxR,
      mass: cfg.mass || 0,
      score: cfg.score || 0,
      flipAngle: fromLeft ? 0 : Math.PI,
      rot: 0,
      swimPhase: Math.random() * 6.28,
      chomp: 0,
      fleeing: false,
      depth: (kind === 'shark' || kind === 'hammerhead' || kind === 'shark_king') ? 0.76 : kind === 'barracuda' ? 0.86 : 0.92
    };

    if (kind === 'puffer') {
      ent.puffed = false;
      ent.puffAmount = 0;
      ent.puffTimer = 3.2 + Math.random() * 3.0;
      ent.puffSpring = 1;
      ent.puffSpringVel = 0;
    } else if (kind === 'angler') {
      ent.lurePhase = Math.random() * 6.28;
      ent.lungeTimer = 0;
      ent.lungeCd = 0.8;
      ent.lureX = x + (fromLeft ? 1 : -1) * (ent.width * 0.44);
      ent.lureY = y - ent.width * 0.14;
    } else if (kind === 'swordfish') {
      ent.dashCd = 2.0 + Math.random() * 1.4;
      ent.windupTimer = 0;
      ent.joustTimer = 0;
      ent.joustDir = fromLeft ? 1 : -1;
    } else if (kind === 'shark_king') {
      ent.isBoss = true;
      this.kingSpawned = true;
    }

    this.fish.push(ent);
  }

  _spawnCrab(randomX = false) {
    this._markSeen('crab');
    const cfg = SPECIES.crab;
    const fromLeft = Math.random() < 0.5;
    const sp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);
    const groundY = this.H - 76;
    this.crabs.push({
      kind: 'crab',
      tier: cfg.tier,
      key: cfg.key,
      x: randomX ? (160 + Math.random() * (this.W - 320)) : (fromLeft ? -60 : this.W + 60),
      y: groundY,
      groundY,
      vx: (fromLeft ? 1 : -1) * sp,
      vy: 0,
      width: cfg.width,
      hitboxR: cfg.hitboxR,
      mass: cfg.mass,
      score: cfg.score,
      phase: Math.random() * 6.28,
      hopTimer: 2.4 + Math.random() * 2.5,
      crouch: 0,
      hopping: false,
      squash: 1,
      squashVel: 0
    });
  }

  _spawnRibbonCurrent() {
    const dir = Math.random() < 0.5 ? 1 : -1;
    const y = 165 + Math.random() * Math.max(120, this.H - 360);
    this.currents.push({
      y,
      height: 122,
      dir,
      state: 'warning', // 'warning' | 'active' | 'fading'
      timer: 1.5,
      alpha: 0
    });
  }

  _queuePredatorWithWarning(kind) {
    const side = Math.random() < 0.5 ? 'left' : 'right';
    const y = 125 + Math.random() * (this.H - 290);
    const delay = (kind === 'shark' || kind === 'shark_king') ? 1.45 : 1.15;
    this.warnings.push({ kind, side, y, timer: delay });
    if (this.mode === 'playing') this.sound.playWarn();
  }

  _spawnJellyfish(randomY = false) {
    const isGlow = !!this.level.glowJellies;
    const isLace = !!this.level.laceJellies;
    const spId = isLace ? 'lace_jelly' : isGlow ? 'glow_jelly' : 'jellyfish';
    this._markSeen(spId);
    const cfg = SPECIES[spId];
    this.jellies.push({
      isGlow,
      isLace,
      key: cfg.key,
      x: 130 + Math.random() * (this.W - 260),
      y: randomY ? (150 + Math.random() * (this.H - 280)) : (this.H + 80),
      vx: (Math.random() - 0.5) * 22,
      rise: cfg.riseSpeed[0] + Math.random() * (cfg.riseSpeed[1] - cfg.riseSpeed[0]),
      width: cfg.width * (0.9 + Math.random() * 0.2),
      hitboxR: cfg.hitboxR,
      phase: Math.random() * 6.28
    });
  }

  _spawnBonusBubble() {
    const roll = Math.random();
    const kind = roll < 0.36 ? 'star' : roll < 0.70 ? 'magnet' : 'shield';
    this.bonuses.push({
      kind,
      x: 160 + Math.random() * (this.W - 320),
      y: this.H + 40,
      r: 29,
      vy: 48 + Math.random() * 18,
      phase: Math.random() * 6.28
    });
  }

  _spawnConfetti(x, y, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * 6.28;
      const sp = 60 + Math.random() * 190;
      this.confetti.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 55,
        size: 6 + Math.random() * 7,
        rot: Math.random() * 6.28,
        rotSpd: (Math.random() - 0.5) * 11,
        flip: Math.random() * 6.28,
        flipSpd: 7 + Math.random() * 8,
        shape: i % 3,
        col: CONFETTI_COLS[i % CONFETTI_COLS.length],
        life: 0.7 + Math.random() * 0.55,
        maxLife: 1.25
      });
    }
    if (this.confetti.length > 56) {
      this.confetti.splice(0, this.confetti.length - 56);
    }
  }

  _popup(x, y, text, color = '#fff9e6', scale = 1) {
    this.popups.push({ x, y, text, color, scale, life: 0.95, maxLife: 0.95 });
    if (this.popups.length > 14) {
      this.popups.splice(0, this.popups.length - 14);
    }
  }

  // ---------- Main Simulation Step ----------
  update(dt, inputSample) {
    if (this.mode === 'paused' || this.mode === 'victory' || this.mode === 'gameover') return;
    this.time += dt;
    this.screenShake = Math.max(0, this.screenShake - dt * 18);

    for (let i = this.impactBursts.length - 1; i >= 0; i--) {
      const ib = this.impactBursts[i];
      ib.life -= dt;
      if (ib.life <= 0) this.impactBursts.splice(i, 1);
    }

    if (this.hitStop > 0) {
      this.hitStop = Math.max(0, this.hitStop - dt);
      return;
    }

    const h = this.hero;

    // Cinematic Defeat Tumble Sequence (~1.55s)
    if (this.mode === 'dying') {
      this.dyingTimer -= dt;
      const slowDt = dt * 0.45;
      h.vx *= Math.pow(0.25, dt);
      h.vy += (-135 - h.vy) * Math.min(1, 3.2 * dt);
      h.x = Math.max(48, Math.min(this.W - 48, h.x + (h.vx + Math.sin(this.time * 5.5) * 42) * dt));
      h.y = Math.max(58, h.y + h.vy * dt);
      const targetUpsideDown = h.facing >= 0 ? Math.PI : -Math.PI;
      h.rot += (targetUpsideDown - h.rot) * Math.min(1, 5.2 * dt);
      h.swimPhase += dt * 3.2;
      h.squashVel += ((1 - h.squash) * 120 - h.squashVel * 10) * dt;
      h.squash += h.squashVel * dt;

      if (Math.random() < 0.42) {
        this.bubbles.push({
          x: h.x + (Math.random() - 0.5) * 28,
          y: h.y - 10,
          r: 4 + Math.random() * 5.5,
          vy: 42 + Math.random() * 35,
          w: Math.random() * 6.28
        });
      }

      this._updateFish(slowDt);
      this._updateCrabs(slowDt);
      this._updateJellies(slowDt);
      this._updateClam(slowDt);
      this._updateParticles(dt);

      if (this.dyingTimer <= 0) {
        this.mode = 'gameover';
        this.cb.onGameOver({
          levelId: this.level.id,
          isEndless: !!this.level.isEndless,
          wave: this.wave,
          prestige: this.prestige || 1,
          heroId: h.heroId,
          score: h.score,
          maxCombo: h.maxCombo,
          buttonsEarned: h.buttonsEarned,
          stats: { ...h.stats },
          causeText: this.defeatCause,
          runMeta: this._buildRunMeta()
        });
      }
      return;
    }

    // Cinematic Victory Celebration (~1.25s normal, ~2.35s Grand Finale Parade!)
    if (this.mode === 'celebrating') {
      this.celebrateTimer -= dt;
      const slowDt = dt * 0.55;
      h.vx *= 0.92;
      h.vy *= 0.92;
      h.y += Math.sin(this.time * 10) * 32 * dt;
      h.rot = Math.sin(this.time * 9) * 0.24;
      h.swimPhase += dt * 15;
      h.squash = 1 + Math.sin(this.time * 14) * 0.12;
      if (Math.random() < (this.level.isGrandFinale ? 0.92 : 0.65)) {
        this._spawnConfetti(h.x, h.y, this.level.isGrandFinale ? 4 : 2);
        if (this.level.isGrandFinale) {
          this._spawnConfetti(Math.random() * this.W, 70 + Math.random() * (this.H * 0.45), 3);
        }
      }

      this._updateFish(slowDt);
      this._updateParticles(dt);

      if (this.celebrateTimer <= 0) {
        this.mode = 'victory';
        const stars = calcLevelStars(this.level, h.score, h.heartsLost, h.stats.pearls);
        const completionButtons = (this.level.isGrandFinale ? 15 : 5) + stars * 2;
        h.buttonsEarned += completionButtons;
        this.cb.onVictory({
          levelId: this.level.id,
          nextLevelId: this.level.nextId,
          isGrandFinale: !!this.level.isGrandFinale,
          kingChomped: !!this.kingChomped,
          heroId: h.heroId,
          score: h.score,
          stars,
          maxCombo: h.maxCombo,
          buttonsEarned: h.buttonsEarned,
          stats: { ...h.stats },
          runMeta: this._buildRunMeta()
        });
      }
      return;
    }

    this.sound.setPlaying(this.mode === 'playing', h.surgeLevel);
    this.sound.updateMusic(dt);

    // 1. Hero movement & Ribbon Current boost
    let currentPushX = 0;
    let nowInCurrent = false;
    for (const cur of this.currents) {
      if (cur.state === 'active' && Math.abs(h.y - cur.y) < cur.height * 0.56) {
        currentPushX += cur.dir * 275;
        nowInCurrent = true;
      }
    }
    if (nowInCurrent && !h.inCurrent && this.mode === 'playing') {
      this.sound.playCurrentSwoosh();
      this.store?.vibrate(14);
    }
    h.inCurrent = nowInCurrent;
    if (nowInCurrent && Math.random() < 0.35) {
      this._spawnConfetti(h.x, h.y, 1);
    }

    if (this.mode === 'title') {
      const tx = this.W * 0.5 + Math.cos(this.time * 0.65) * 300;
      const ty = this.H * 0.48 + Math.sin(this.time * 1.05) * 120;
      h.vx += ((tx - h.x) * 2.2 - h.vx) * Math.min(1, 5 * dt);
      h.vy += ((ty - h.y) * 2.2 - h.vy) * Math.min(1, 5 * dt);
    } else if (h.stunTimer > 0) {
      h.stunTimer = Math.max(0, h.stunTimer - dt);
      h.vx *= 0.90;
      h.vy *= 0.90;
    } else {
      const surgeSpeed = h.surgeLevel >= 2 ? 1.32 : h.surgeLevel === 1 ? 1.18 : 1.0;
      const maxSp = (h.dashTimer > 0 ? h.maxSpeed * 1.9 : h.maxSpeed) * surgeSpeed;
      const tMult = h.turnMult || 1.0;

      if (inputSample.mode === 'axis') {
        const stickMag = Math.hypot(inputSample.axisX, inputSample.axisY);
        if (h.dashTimer > 0 && stickMag < 0.15) {
          h.vx *= Math.pow(0.28, dt);
          h.vy *= Math.pow(0.28, dt);
        } else {
          const dvx = inputSample.axisX * maxSp + currentPushX;
          const dvy = inputSample.axisY * maxSp;
          const acc = (h.dashTimer > 0 ? 14 : (stickMag > 0.05 ? 12.5 : 5.8)) * tMult;
          h.vx += (dvx - h.vx) * Math.min(1, acc * dt);
          h.vy += (dvy - h.vy) * Math.min(1, acc * dt);
        }
      } else if (inputSample.active) {
        const dx = inputSample.tx - h.x;
        const dy = inputSample.ty - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          const spd = Math.min(maxSp, dist * 6.2);
          const acc = (h.dashTimer > 0 ? 15 : 10.5) * tMult;
          h.vx += ((dx / dist) * spd + currentPushX * 0.7 - h.vx) * Math.min(1, acc * dt);
          h.vy += ((dy / dist) * spd - h.vy) * Math.min(1, acc * dt);
        } else {
          h.vx += (currentPushX * 0.65 - h.vx) * Math.min(1, 7 * dt);
          h.vy *= 0.88;
        }
      } else {
        h.vx += (currentPushX - h.vx) * Math.min(1, 5.8 * dt);
        h.vy *= Math.pow(0.25, dt);
      }
    }

    h.x = Math.max(54, Math.min(this.W - 54, h.x + h.vx * dt));
    h.y = Math.max(66, Math.min(this.H - 64, h.y + h.vy * dt));

    if (Math.abs(h.vx) > 16) h.facing = h.vx >= 0 ? 1 : -1;
    const targetFlip = h.facing === 1 ? 0 : Math.PI;
    h.flipAngle += (targetFlip - h.flipAngle) * Math.min(1, 14 * (h.turnMult || 1.0) * dt);

    const targetRot = Math.max(-0.34, Math.min(0.34, (h.vy / 360) * h.facing));
    h.rot += (targetRot - h.rot) * Math.min(1, 10 * dt);

    h.width += (h.targetWidth - h.width) * Math.min(1, 6.5 * dt);
    h.squashVel += ((1 - h.squash) * 145 - h.squashVel * 11.5) * dt;
    h.squash += h.squashVel * dt;

    const spNorm = Math.min(1.5, Math.hypot(h.vx, h.vy) / 300);
    h.swimPhase += dt * (6.5 + spNorm * 10.5 + h.surgeLevel * 3.5);
    h.chomp = Math.max(0, h.chomp - dt * 4.5);
    h.dashTimer = Math.max(0, h.dashTimer - dt);
    h.dashCd = Math.max(0, h.dashCd - dt);
    h.invuln = Math.max(0, h.invuln - dt);
    h.startle = Math.max(0, h.startle - dt * 2.5);
    h.magnetTimer = Math.max(0, h.magnetTimer - dt);
    h.lightBoost = Math.max(0, (h.lightBoost || 0) - dt);
    h.newTierGlowTimer = Math.max(0, (h.newTierGlowTimer || 0) - dt);
    this.nearMissGlobalCd = Math.max(0, (this.nearMissGlobalCd || 0) - dt);

    // Paper Dash Afterimage Trail (max 4 echoes) + flora brush micro-bubbles
    if (h.dashTimer > 0) {
      h.afterimageCd = (h.afterimageCd || 0) - dt;
      if (h.afterimageCd <= 0) {
        h.afterimageCd = 0.045;
        this.afterimages.push({
          x: h.x,
          y: h.y,
          width: h.width,
          flipAngle: h.flipAngle,
          rot: h.rot,
          life: 0.24,
          maxLife: 0.24
        });
        if (this.afterimages.length > 4) this.afterimages.shift();
        if (h.y > this.H - 180 || h.x < 140 || h.x > this.W - 140) {
          this.bubbles.push({
            x: h.x + (Math.random() - 0.5) * 32,
            y: h.y + (Math.random() - 0.5) * 20,
            r: 3 + Math.random() * 4.5,
            vy: 38 + Math.random() * 34,
            w: Math.random() * 6.28
          });
        }
      }
    } else {
      h.afterimageCd = 0;
    }

    if (this.level.isEndless) {
      const curD = this.level.darkness || 0;
      const tgtD = this.targetDarkness || 0;
      if (Math.abs(tgtD - curD) > 0.002) {
        this.level.darkness = curD + (tgtD - curD) * Math.min(1, 2.2 * dt);
      } else {
        this.level.darkness = tgtD;
      }
    }

    const targetAurora = (this.level.darkness > 0 && h.surgeLevel > 0)
      ? (h.surgeLevel >= 2 ? 1.0 : 0.62)
      : 0;
    this.auroraLevel += (targetAurora - this.auroraLevel) * Math.min(1, 3.8 * dt);

    h.blinkCd -= dt;
    if (h.blinkCd <= 0) {
      h.blink = 0.13;
      h.blinkCd = 2.4 + Math.random() * 3.0;
    }
    h.blink = Math.max(0, h.blink - dt);

    this._updateHeroGaze(dt);

    if (h.comboTimer > 0) {
      h.comboTimer -= dt;
      if (h.comboTimer <= 0) {
        h.combo = 0;
        if (h.surgeLevel === 0) h.surgeProgress = Math.max(0, h.surgeProgress - 0.35);
      }
    }
    const surgeDur = h.surgeDuration || SHARED_RULES.surgeDuration;
    if (h.surgeLevel > 0) {
      h.surgeTimer -= dt;
      h.surgeProgress = Math.max(0, h.surgeTimer / surgeDur);
      if (Math.random() < 0.38) this._spawnConfetti(h.x - h.facing * h.width * 0.32, h.y, 1);
      if (h.surgeTimer <= 0) {
        h.surgeLevel = 0;
        h.surgeProgress = 0;
      }
    } else {
      h.surgeProgress = Math.max(0, h.surgeProgress - dt * 0.055);
    }

    if (this.mode === 'playing' && this.level.isEndless) {
      this._updateEndlessWave(dt);
    }

    this._updateSpawners(dt);

    for (let i = this.warnings.length - 1; i >= 0; i--) {
      const w = this.warnings[i];
      w.timer -= dt;
      if (w.timer <= 0) {
        this._spawnFish(w.kind, false, w.side, w.y);
        this.warnings.splice(i, 1);
      }
    }

    this._updateCurrents(dt);
    this._updatePortholes(dt);
    this._updateMines(dt);
    this._updateFish(dt);
    this._updateOctopusesAndInk(dt);
    this._updateCrabs(dt);
    this._updateJellies(dt);
    this._updateClam(dt);
    this._updateChestAndButtons(dt);
    this._updateBonuses(dt);
    this._updateParticles(dt);

    this._emitHud();
  }

  _updateHeroGaze(dt) {
    const h = this.hero;
    let targetX = null;
    let targetY = null;
    let targetWide = 0;

    // 1. Check closest nearby predator/hazard first (nervous wide eyes!)
    let minThreat = 250;
    for (const f of this.fish) {
      if (this._canEat(f)) continue;
      const d = Math.hypot(f.x - h.x, f.y - h.y);
      if (d < minThreat) {
        minThreat = d;
        targetX = f.x;
        targetY = f.y;
        targetWide = Math.max(0, Math.min(1, 1 - d / 250));
      }
    }
    for (const m of this.mines) {
      const d = Math.hypot(m.x - h.x, m.y - h.y);
      if (d < minThreat) {
        minThreat = d;
        targetX = m.x;
        targetY = m.y;
        targetWide = Math.max(targetWide, Math.min(1, 1 - d / 240));
      }
    }
    for (const o of this.octopuses) {
      if (h.stage >= o.tier) continue;
      const d = Math.hypot(o.x - h.x, o.y - h.y);
      if (d < minThreat) {
        minThreat = d;
        targetX = o.x;
        targetY = o.y;
        targetWide = Math.max(targetWide, Math.min(1, 1 - d / 240));
      }
    }

    // 2. Otherwise track the closest tasty snack / golden button / open pearl!
    if (targetX === null) {
      let minSnack = 300;
      for (const f of this.fish) {
        if (!this._canEat(f)) continue;
        const d = Math.hypot(f.x - h.x, f.y - h.y);
        if (d < minSnack) {
          minSnack = d;
          targetX = f.x;
          targetY = f.y;
        }
      }
      for (const btn of this.goldButtons) {
        const d = Math.hypot(btn.x - h.x, btn.y - h.y);
        if (d < minSnack) {
          minSnack = d;
          targetX = btn.x;
          targetY = btn.y;
        }
      }
      if (this.clam && (this.clam.state === 'open' || this.clam.state === 'warning') && !this.clam.pearlTaken) {
        const d = Math.hypot(this.clam.x - h.x, (this.clam.y - 42) - h.y);
        if (d < minSnack) {
          minSnack = d;
          targetX = this.clam.x;
          targetY = this.clam.y - 42;
        }
      }
    }

    let desiredLX = 0;
    let desiredLY = 0;
    if (targetX !== null) {
      const dx = targetX - h.x;
      const dy = targetY - h.y;
      const d = Math.max(1, Math.hypot(dx, dy));
      desiredLX = Math.max(-1, Math.min(1, (dx * h.facing) / d));
      desiredLY = Math.max(-1, Math.min(1, dy / d));
    } else {
      const spd = Math.hypot(h.vx, h.vy);
      if (spd > 25) {
        desiredLX = Math.max(-1, Math.min(1, (h.vx * h.facing) / spd)) * 0.55;
        desiredLY = Math.max(-1, Math.min(1, h.vy / spd)) * 0.55;
      }
    }

    const k = Math.min(1, 11 * dt);
    h.lookX += (desiredLX - h.lookX) * k;
    h.lookY += (desiredLY - h.lookY) * k;
    h.wideEye += (targetWide - h.wideEye) * Math.min(1, 9 * dt);
  }

  _triggerNearMiss(hx, hy, srcX, srcY) {
    const h = this.hero;
    this.nearMissGlobalCd = 0.75;
    if (this.runMeta) this.runMeta.nearMisses = (this.runMeta.nearMisses || 0) + 1;
    const mult = this._getScoreMult();
    const pts = 25 * mult;
    h.score += pts;
    const mx = (hx + srcX) * 0.5;
    const my = (hy + srcY) * 0.5;
    this.sound.playNearMiss();
    this.store?.vibrate(10);
    this._spawnConfetti(mx, my, 8);
    this._popup(hx, hy - 28, tr('game.nearMiss', { pts }), '#9ef9ff', 1.15);
  }

  _spawnMine(slotIdx = 0, totalSlots = 3) {
    this._markSeen('mine');
    const ratio = (slotIdx + 1) / (totalSlots + 1);
    const anchorX = Math.max(150, Math.min(this.W - 150, this.W * ratio + (Math.random() - 0.5) * 65));
    const baseY = this.H * (0.44 + (slotIdx % 2) * 0.16) + (Math.random() - 0.5) * 35;
    this.mines.push({
      slotIdx,
      anchorRatio: anchorX / Math.max(1, this.W),
      anchorX,
      baseY,
      x: anchorX,
      y: baseY,
      width: 78,
      hitboxR: 30,
      phase: Math.random() * 6.28,
      warn: 0
    });
  }

  _spawnOctopus(randomX = false) {
    this._markSeen('octopus');
    const cfg = SPECIES.octopus;
    const fromLeft = Math.random() < 0.5;
    const sp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);
    this.octopuses.push({
      kind: 'octopus',
      tier: cfg.tier,
      key: cfg.key,
      x: randomX ? (this.W * (fromLeft ? 0.25 : 0.75)) : (fromLeft ? -80 : this.W + 80),
      y: 170 + Math.random() * Math.max(120, this.H - 360),
      vx: (fromLeft ? 1 : -1) * sp,
      vy: (Math.random() - 0.5) * 30,
      facing: fromLeft ? 1 : -1,
      width: cfg.width,
      hitboxR: cfg.hitboxR,
      mass: cfg.mass,
      score: cfg.score,
      phase: Math.random() * 6.28,
      inkTimer: 3.4 + Math.random() * 2.2,
      puffWindup: 0
    });
  }

  _clearInkCloudsNearHero(extraRadius = 110) {
    const h = this.hero;
    let cleared = 0;
    for (let i = this.inkClouds.length - 1; i >= 0; i--) {
      const cl = this.inkClouds[i];
      const dist = Math.hypot(cl.x - h.x, cl.y - h.y);
      if (dist < cl.r + h.hitboxR + extraRadius) {
        this.inkClouds.splice(i, 1);
        cleared++;
        if (this.runMeta) this.runMeta.inkCleared = (this.runMeta.inkCleared || 0) + 1;
        h.score += 40;
        this._spawnConfetti(cl.x, cl.y, 18);
        this._popup(cl.x, cl.y - 10, tr('game.inkCleared'), '#ffe066', 1.15);
      }
    }
    if (cleared > 0) {
      this.sound.playInkClear();
      this.store?.vibrate([12, 16, 18]);
    }
    return cleared;
  }

  _updatePortholes(dt) {
    const h = this.hero;
    const isPlaying = this.mode === 'playing';
    for (const ph of this.portholes) {
      ph.timer -= dt;
      if (ph.state === 'dormant') {
        ph.extend = Math.max(0, ph.extend - dt * 3.0);
        if (ph.timer <= 0) {
          ph.state = 'peeking';
          ph.timer = 1.55;
        }
      } else if (ph.state === 'peeking') {
        if (ph.timer <= 0) {
          ph.state = 'lunging';
          ph.timer = 1.35;
          ph.didHit = false;
          this._markSeen('eel');
          if (isPlaying) this.sound.playEelLunge();
        }
      } else if (ph.state === 'lunging') {
        ph.extend = Math.min(1, ph.extend + dt * 4.8);
        if (ph.timer <= 0) {
          ph.state = 'retracting';
          ph.timer = 0.55;
        }
      } else {
        ph.extend = Math.max(0, ph.extend - dt * 2.4);
        if (ph.timer <= 0 || ph.extend <= 0.01) {
          ph.extend = 0;
          ph.state = 'dormant';
          ph.timer = 4.2 + Math.random() * 2.8;
        }
      }

      if (!isPlaying || ph.extend < 0.35 || ph.didHit) continue;
      const headX = ph.x + ph.dir * (ph.extend * (ph.eelWidth * 0.96));
      const headY = ph.y;
      const midX = ph.x + ph.dir * (ph.extend * (ph.eelWidth * 0.52));
      const dHead = Math.hypot(headX - h.x, headY - h.y);
      const dMid = Math.hypot(midX - h.x, headY - h.y);
      if (Math.min(dHead, dMid) < h.hitboxR + SPECIES.eel.hitboxR * 0.86) {
        ph.didHit = true;
        if (h.stage >= SPECIES.eel.tier) {
          // Stage 3 Queen chomps the Shoelace Eel!
          ph.state = 'retracting';
          ph.timer = 0.35;
          h.combo++;
          if (h.combo > h.maxCombo) h.maxCombo = h.combo;
          h.comboTimer = SHARED_RULES.comboWindow;
          h.chomp = 1.0;
          h.squash = 1.3;
          const mult = this._getScoreMult();
          const pts = SPECIES.eel.score * mult;
          h.score += pts;
          h.mass += SPECIES.eel.mass;
          h.buttonsEarned += 2;
          h.stats.large++;
          this._markEaten('eel');
          this.hitStop = Math.max(this.hitStop, 0.036);
          this.screenShake = Math.max(this.screenShake, 4.5);
          this.sound.playChomp(h.combo, true);
          this.store?.vibrate(18);
          this._spawnConfetti(headX, headY, 22);
          this._popup(headX, headY - 18, tr('game.eelPts', { pts }), '#ffe066', 1.25);
          this._checkGrowthAndVictory();
        } else {
          this._hurtHero(headX, headY, tr('game.eelHitShort'), tr('game.eelHitLong'));
        }
      }
    }
  }

  _updateMines(dt) {
    const h = this.hero;
    const isPlaying = this.mode === 'playing';
    for (let i = this.mines.length - 1; i >= 0; i--) {
      const m = this.mines[i];
      m.nearMissCd = Math.max(0, (m.nearMissCd || 0) - dt);
      m.x = m.anchorX + Math.sin(this.time * 1.15 + m.phase) * 26;
      m.y = m.baseY + Math.cos(this.time * 1.7 + m.phase) * 15;
      const dist = Math.hypot(m.x - h.x, m.y - h.y);
      const targetWarn = (isPlaying && dist < m.hitboxR + h.hitboxR + 105) ? 1 : 0;
      m.warn += (targetWarn - m.warn) * Math.min(1, 8 * dt);

      const hitR = h.hitboxR + m.hitboxR * 0.88;
      if (isPlaying && dist < hitR) {
        this.mines.splice(i, 1);
        this.mineRespawnTimer = 10.0;
        this.sound.playMineBoom();
        this.screenShake = 14;
        this._spawnConfetti(m.x, m.y, 38);
        this.impactBursts.push({ x: m.x, y: m.y, label: tr('game.mineHitShort'), life: 1.0, maxLife: 1.0 });
        this._hurtHero(m.x, m.y, tr('game.mineHitShort'), tr('game.mineHitLong'));
      } else if (
        isPlaying &&
        h.invuln <= 0 &&
        this.nearMissGlobalCd <= 0 &&
        m.nearMissCd <= 0 &&
        (h.dashTimer > 0 || Math.hypot(h.vx, h.vy) > 240) &&
        dist < hitR + 42
      ) {
        m.nearMissCd = 2.4;
        this._triggerNearMiss(h.x, h.y, m.x, m.y);
      }
    }
  }

  _updateOctopusesAndInk(dt) {
    const h = this.hero;
    const isPlaying = this.mode === 'playing';

    for (let i = this.octopuses.length - 1; i >= 0; i--) {
      const o = this.octopuses[i];
      o.nearMissCd = Math.max(0, (o.nearMissCd || 0) - dt);
      o.phase += dt * 3.1;
      o.x += o.vx * dt;
      o.y += (o.vy + Math.sin(o.phase * 0.8) * 26) * dt;
      if (o.x < 95) { o.x = 95; o.vx = Math.abs(o.vx); }
      if (o.x > this.W - 95) { o.x = this.W - 95; o.vx = -Math.abs(o.vx); }
      if (o.y < 115) { o.y = 115; o.vy = Math.abs(o.vy); }
      if (o.y > this.H - 170) { o.y = this.H - 170; o.vy = -Math.abs(o.vy); }
      o.facing = o.vx >= 0 ? 1 : -1;

      if (isPlaying) {
        o.inkTimer -= dt;
        if (o.inkTimer <= 0.7 && o.inkTimer > 0) {
          o.puffWindup = 1;
        } else if (o.inkTimer <= 0) {
          o.puffWindup = 0;
          o.inkTimer = 5.4 + Math.random() * 2.4;
          if (this.inkClouds.length < 3) {
            this.inkClouds.push({
              x: o.x,
              y: o.y + 18,
              r: 86,
              life: 6.5,
              maxLife: 6.5,
              phase: Math.random() * 6.28,
              heroNear: false
            });
            this.sound.playInkPuff();
          }
        } else {
          o.puffWindup = 0;
        }

        const dist = Math.hypot(o.x - h.x, o.y - h.y);
        const hitR = h.hitboxR + o.hitboxR * 0.88;
        if (dist < hitR) {
          if (h.stage >= o.tier) {
            this.octopuses.splice(i, 1);
            h.combo++;
            if (h.combo > h.maxCombo) h.maxCombo = h.combo;
            h.comboTimer = SHARED_RULES.comboWindow;
            h.chomp = 1.0;
            h.squash = 1.32;
            const mult = this._getScoreMult();
            const pts = o.score * mult;
            h.score += pts;
            h.mass += o.mass;
            h.buttonsEarned += 3;
            h.stats.large++;
            this._markEaten('octopus');
            this.hitStop = Math.max(this.hitStop, 0.036);
            this.screenShake = Math.max(this.screenShake, 4.5);
            this.sound.playChomp(h.combo, true);
            this.store?.vibrate([16, 18, 22]);
            this._spawnConfetti(o.x, o.y, 26);
            this._popup(o.x, o.y - 18, tr('game.octoPts', { pts }), '#ffe066', 1.3);
            this._checkGrowthAndVictory();
          } else {
            this._hurtHero(o.x, o.y, tr('game.octoHitShort'), tr('game.octoHitLong'));
          }
        } else if (
          h.stage < o.tier &&
          h.invuln <= 0 &&
          this.nearMissGlobalCd <= 0 &&
          o.nearMissCd <= 0 &&
          (h.dashTimer > 0 || Math.hypot(h.vx, h.vy) > 240) &&
          dist < hitR + 46
        ) {
          o.nearMissCd = 2.4;
          this._triggerNearMiss(h.x, h.y, o.x, o.y);
        }
      }
    }

    // Update Black Tissue-Paper Ink Clouds (slow hero inside, shattered by Dash!)
    for (let i = this.inkClouds.length - 1; i >= 0; i--) {
      const cl = this.inkClouds[i];
      cl.life -= dt;
      cl.y -= 9 * dt;
      if (cl.life <= 0) {
        this.inkClouds.splice(i, 1);
        continue;
      }
      const dist = Math.hypot(cl.x - h.x, cl.y - h.y);
      cl.heroNear = isPlaying && dist < cl.r + h.hitboxR + 65;
      if (isPlaying && dist < cl.r + h.hitboxR * 0.6) {
        if (h.dashTimer > 0) {
          this._clearInkCloudsNearHero(80);
          break;
        } else {
          h.vx *= Math.pow(0.45, dt);
          h.vy *= Math.pow(0.45, dt);
        }
      }
    }
  }

  _updateCurrents(dt) {
    for (let i = this.currents.length - 1; i >= 0; i--) {
      const c = this.currents[i];
      c.timer -= dt;
      if (c.state === 'warning') {
        c.alpha = Math.min(1, c.alpha + dt * 2.5);
        if (c.timer <= 0) {
          c.state = 'active';
          c.timer = 6.2;
          if (this.mode === 'playing') this.sound.playCurrentSwoosh();
        }
      } else if (c.state === 'active') {
        c.alpha = 1;
        if (c.timer <= 0) {
          c.state = 'fading';
          c.timer = 1.0;
        }
      } else {
        c.alpha = Math.max(0, c.timer);
        if (c.timer <= 0) this.currents.splice(i, 1);
      }
    }
  }

  _updateCrabs(dt) {
    const h = this.hero;
    const isPlaying = this.mode === 'playing';
    for (let i = this.crabs.length - 1; i >= 0; i--) {
      const c = this.crabs[i];
      c.nearMissCd = Math.max(0, (c.nearMissCd || 0) - dt);
      c.phase += dt * 4.5;
      c.squashVel += ((1 - c.squash) * 145 - c.squashVel * 11) * dt;
      c.squash += c.squashVel * dt;

      if (!c.hopping) {
        c.x += c.vx * dt;
        if (c.x < 72) { c.x = 72; c.vx = Math.abs(c.vx); }
        if (c.x > this.W - 72) { c.x = this.W - 72; c.vx = -Math.abs(c.vx); }

        c.hopTimer -= dt;
        if (c.hopTimer <= 0.35 && c.hopTimer > 0) {
          // Anticipation crouch right before playful hop!
          c.squash = 1.18;
        } else if (c.hopTimer <= 0) {
          c.hopping = true;
          c.vy = -345 - Math.random() * 80;
          c.squash = 0.80;
          if (isPlaying) this.sound.playCrabSnap();
        }
      } else {
        c.x += c.vx * 1.15 * dt;
        c.vy += 680 * dt;
        c.y += c.vy * dt;
        if (c.y >= c.groundY) {
          c.y = c.groundY;
          c.vy = 0;
          c.hopping = false;
          c.squash = 1.24;
          c.hopTimer = 2.6 + Math.random() * 2.8;
        }
      }

      if (!isPlaying) continue;
      const dist = Math.hypot(c.x - h.x, c.y - h.y);
      const hitR = h.hitboxR + c.hitboxR * 0.85;
      if (dist < hitR) {
        if (h.stage >= c.tier) {
          // Stage 3 Queen eats the Crab-Clothespin!
          this.crabs.splice(i, 1);
          h.combo++;
          if (h.combo > h.maxCombo) h.maxCombo = h.combo;
          h.comboTimer = SHARED_RULES.comboWindow;
          h.chomp = 1.0;
          h.squash = 1.3;
          const mult = this._getScoreMult();
          const pts = c.score * mult;
          h.score += pts;
          h.mass += c.mass;
          h.buttonsEarned += 2;
          h.stats.large++;
          this._markEaten('crab');
          this.hitStop = Math.max(this.hitStop, 0.036);
          this.screenShake = Math.max(this.screenShake, 4.5);
          this.sound.playChomp(h.combo, true);
          this.store?.vibrate(18);
          this._spawnConfetti(c.x, c.y, 20);
          this._popup(c.x, c.y - 18, tr('game.crabPts', { pts }), '#ffe066', 1.25);
          this._checkGrowthAndVictory();
        } else {
          this.sound.playCrabSnap();
          this._hurtHero(c.x, c.y, tr('game.crabHitShort'), tr('game.crabHitLong'));
        }
      } else if (
        h.stage < c.tier &&
        h.invuln <= 0 &&
        this.nearMissGlobalCd <= 0 &&
        c.nearMissCd <= 0 &&
        (h.dashTimer > 0 || Math.hypot(h.vx, h.vy) > 240) &&
        dist < hitR + 44
      ) {
        c.nearMissCd = 2.4;
        this._triggerNearMiss(h.x, h.y, c.x, c.y);
      }
    }
  }

  _updateChestAndButtons(dt) {
    const h = this.hero;
    if (this.chest) {
      const ch = this.chest;
      ch.springVel += ((1 - ch.spring) * 140 - ch.springVel * 11) * dt;
      ch.spring += ch.springVel * dt;
      ch.timer -= dt;

      if (ch.state === 'closed' && ch.timer <= 0) {
        ch.state = 'rattling';
        ch.timer = 1.4;
      } else if (ch.state === 'rattling' && ch.timer <= 0) {
        ch.state = 'open';
        ch.timer = 5.5;
        ch.spring = 1.28;
        if (this.mode === 'playing') {
          this.sound.playChestOpen();
          this.cb.onToast(tr('game.chestToast'));
        }
        // Launch fountain of 6 shiny spinning Golden Craft Buttons!
        for (let k = 0; k < 6; k++) {
          const spread = (k - 2.5) * 48 + (Math.random() - 0.5) * 20;
          this.goldButtons.push({
            x: ch.x + (Math.random() - 0.5) * 26,
            y: ch.y - 54,
            vx: spread,
            vy: -245 - Math.random() * 120,
            r: 15,
            phase: Math.random() * 6.28,
            life: 8.5
          });
        }
        // Plus a joyful surprise school of 3 origami!
        this._spawnOrigamiSchool(false, ch.x, ch.y - 90, 3);
      } else if (ch.state === 'open' && ch.timer <= 0) {
        ch.state = 'closed';
        ch.timer = 9.5;
        ch.spring = 0.84;
      }
    }

    // Update floating Golden Craft Buttons
    for (let i = this.goldButtons.length - 1; i >= 0; i--) {
      const b = this.goldButtons[i];
      b.life -= dt;
      b.vx *= Math.pow(0.45, dt);
      b.vy += (28 - b.vy) * Math.min(1, 2.2 * dt); // gentle buoyant drift!
      b.x = Math.max(40, Math.min(this.W - 40, b.x + (b.vx + Math.sin(this.time * 2.5 + b.phase) * 18) * dt));
      b.y = Math.max(85, Math.min(this.H - 72, b.y + b.vy * dt));

      // Magnet (temporary bubble OR Rybka-Koralik passive perk!) pulls Golden Buttons!
      const dx = b.x - h.x;
      const dy = b.y - h.y;
      const dist = Math.hypot(dx, dy);
      const btnPullR = h.magnetTimer > 0 ? 320 : (h.passiveMagnet || 0);
      if (this.mode === 'playing' && btnPullR > 0 && dist < btnPullR && dist > 6) {
        const pullSpd = h.magnetTimer > 0 ? 380 : 240;
        b.x -= (dx / dist) * pullSpd * dt;
        b.y -= (dy / dist) * pullSpd * dt;
      }

      if (this.mode === 'playing' && dist < h.hitboxR + b.r + 8) {
        this.goldButtons.splice(i, 1);
        const mult = this._getScoreMult();
        const pts = 50 * mult;
        h.score += pts;
        h.mass += 1.25;
        h.buttonsEarned += 1;
        h.squash = 1.18;
        this.sound.playButtonPickup();
        this.store?.vibrate(10);
        this._spawnConfetti(b.x, b.y, 10);
        this._popup(b.x, b.y - 12, tr('game.buttonPts', { pts }), '#ffe066', 1.1);
        this._checkGrowthAndVictory();
        continue;
      }

      if (b.life <= 0) this.goldButtons.splice(i, 1);
    }
  }

  _updateParticles(dt) {
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.w += dt * 2.1;
      b.y -= b.vy * dt;
      b.x += Math.sin(b.w) * 10 * dt;
      if (b.y < -18) {
        if (this.bubbles.length > 26) this.bubbles.splice(i, 1);
        else { b.y = this.H + 15; b.x = Math.random() * this.W; }
      }
    }
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.life -= dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.vx *= 0.94;
      c.vy = c.vy * 0.94 + 85 * dt;
      c.rot += c.rotSpd * dt;
      c.flip += c.flipSpd * dt;
      if (c.life <= 0) this.confetti.splice(i, 1);
    }
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.life -= dt;
      p.y -= 34 * dt;
      if (p.life <= 0) this.popups.splice(i, 1);
    }
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.life -= dt;
      if (a.life <= 0) this.afterimages.splice(i, 1);
    }
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) this.shockwaves.splice(i, 1);
    }
  }

  _applyEndlessBiome(wave) {
    const BIOMES = [
      { worldId: 'world1', bgKey: 'paper_bg',        darkness: 0,    royalShimmer: false, glowJellies: false, laceJellies: false, musicTheme: 'world1' },
      { worldId: 'world2', bgKey: 'paper_bg_world2', darkness: 0,    royalShimmer: false, glowJellies: false, laceJellies: false, musicTheme: 'world2' },
      { worldId: 'world3', bgKey: 'paper_bg_world3', darkness: 0.78, royalShimmer: false, glowJellies: true,  laceJellies: false, musicTheme: 'world3' },
      { worldId: 'world4', bgKey: 'paper_bg_world4', darkness: 0,    royalShimmer: true,  glowJellies: false, laceJellies: true,  musicTheme: 'world4' }
    ];
    const idx = Math.floor((wave - 1) / 2) % 4;
    const b = BIOMES[idx];
    const prevWorld = this.level.worldId;
    this.level.worldId = b.worldId;
    this.level.bgKey = b.bgKey;
    this.targetDarkness = b.darkness;
    this.level.royalShimmer = b.royalShimmer;
    this.level.glowJellies = b.glowJellies;
    this.level.laceJellies = b.laceJellies;
    this.level.musicTheme = b.musicTheme;
    if (prevWorld !== b.worldId) {
      this.sound.setTheme(b.musicTheme);
      // Clear shipwreck mines cleanly when leaving World 2 waves
      if (b.worldId !== 'world2' && this.mines.length > 0) {
        this.mines.length = 0;
      }
    }
    return idx;
  }

  _updateEndlessWave(dt) {
    this.waveTimer -= dt;
    if (this.waveTimer > 0) return;

    this.wave++;
    const loopNum = Math.floor((this.wave - 1) / 8) + 1;
    this.waveTimer = Math.max(18.0, 23.0 - (loopNum - 1) * 1.5);
    const h = this.hero;
    const pMult = this.prestige || 1;
    h.buttonsEarned += 3 + (this.wave % 4 === 0 ? 2 : 0);
    h.score += 150 * this.wave * pMult;

    // Reward survival with +1 heart every even wave (up to hero's maxHearts)
    let healed = false;
    if (this.wave % 2 === 0 && h.hearts < h.maxHearts) {
      h.hearts++;
      healed = true;
    }
    const heal = healed ? ' +1 ♥' : '';

    const biomeIdx = this._applyEndlessBiome(this.wave);
    const mod8 = ((this.wave - 1) % 8) + 1; // 1..8 within each 4-biome loop

    if (this.wave % 4 === 0) {
      // BOSS WAVE (Wave 4, 8, 12, 16...): Crowned Shark King enters the arena!
      this.endlessEvent = 'boss_wave';
      this.kingChomped = false;
      const hasKing = this.fish.some((f) => f.kind === 'shark_king') || this.warnings.some((w) => w.kind === 'shark_king');
      if (!hasKing) this._queuePredatorWithWarning('shark_king');
      if (biomeIdx === 1) {
        this._spawnFish('manta', false);
        this.mineRespawnTimer = Math.min(this.mineRespawnTimer, 1.5);
      } else if (biomeIdx === 3) {
        this._spawnKoiSchool(false);
        this._spawnFish('swordfish', false);
      }
      this.cb.onToast(tr('game.endlessBossWave', { wave: this.wave, heal }));
    } else if (mod8 === 2) {
      this.endlessEvent = 'turbo_currents';
      this.currentTimer = 1.5;
      this._spawnCrab(false);
      this._spawnOrigamiSchool(false);
      this.cb.onToast(tr('game.wave2'));
    } else if (mod8 === 3) {
      this.endlessEvent = 'wreck_enter';
      this.hammerTimer = 2.5;
      if (!this.chest) {
        this.chest = {
          x: this.W * 0.28,
          y: this.H - 58,
          width: 126,
          state: 'closed',
          timer: 2.0,
          spring: 1.25,
          springVel: 0
        };
        if (this.clam) this.clam.x = this.W * 0.72;
        this._markSeen('chest');
      }
      this._spawnFish('manta', false);
      this.mineRespawnTimer = 1.8;
      this.cb.onToast(tr('game.endlessWreckWave', { wave: this.wave }));
    } else if (mod8 === 5) {
      this.endlessEvent = 'abyss_dive';
      this._spawnFireflySchool(false);
      this._spawnFish('angler', false);
      this.cb.onToast(tr('game.endlessAbyssWave', { wave: this.wave, heal }));
    } else if (mod8 === 6) {
      this.endlessEvent = 'ink_ambush';
      this._spawnFireflySchool(false);
      if (this.octopuses.length < 2) this._spawnOctopus(false);
      this.cb.onToast(tr('game.endlessInkWave', { wave: this.wave, heal }));
    } else if (mod8 === 7) {
      this.endlessEvent = 'gold_rush';
      this._spawnKoiSchool(false);
      this._spawnFish('swordfish', false);
      // Celebratory golden button shower when rising into the Royal Palace!
      for (let k = 0; k < 4; k++) {
        this.goldButtons.push({
          x: this.W * (0.22 + k * 0.18),
          y: 120,
          vx: (Math.random() - 0.5) * 60,
          vy: 45 + Math.random() * 40,
          r: 15,
          phase: Math.random() * 6.28,
          life: 9.0
        });
      }
      this.cb.onToast(tr('game.endlessPalaceWave', { wave: this.wave, heal }));
    } else {
      // Loop II, III... Turbo Reef!
      this.endlessEvent = 'shark_hunt';
      this._spawnOrigamiSchool(false);
      this._queuePredatorWithWarning('hammerhead');
      this.cb.onToast(tr('game.endlessTurboLoop', { wave: this.wave, loop: loopNum, heal }));
    }

    this.sound.playWaveUp();
    this.store?.vibrate([18, 25, 30]);
    this._spawnConfetti(h.x, h.y, 26);
    this._popup(h.x, h.y - 26, tr('game.wavePopup', { wave: this.wave }), '#ffe066', 1.3);
  }

  _updateSpawners(dt) {
    const stIdx = this.hero.stage - 1;
    const atStage = (arr) => (arr && arr.length ? arr[Math.min(stIdx, arr.length - 1)] : 0);
    const pop = this.level.population;
    const tm = this.level.timers;
    const isEnd = !!this.level.isEndless;
    const biomeIdx = isEnd ? (Math.floor((this.wave - 1) / 2) % 4) : -1;
    const loopNum = isEnd ? (Math.floor((this.wave - 1) / 8) + 1) : 1;
    const waveBoost = isEnd ? Math.min(3, Math.floor((this.wave - 1) / 2)) : 0;

    this.spawnCheckTimer -= dt;
    if (this.spawnCheckTimer <= 0) {
      this.spawnCheckTimer = 0.85;
      const countKind = (k) => this.fish.filter((f) => f.kind === k).length + this.warnings.filter((w) => w.kind === k).length;

      if (countKind('origami') < pop.origamiSchools - 3) this._spawnOrigamiSchool(false);
      const fireflyCap = isEnd ? (biomeIdx === 2 ? 9 : (this.wave >= 5 ? 4 : 0)) : (pop.fireflySchools || 0);
      if (fireflyCap > 0 && countKind('firefly') < fireflyCap - 2) this._spawnFireflySchool(false);
      const koiCap = isEnd ? ((biomeIdx === 3 || this.endlessEvent === 'gold_rush') ? 9 : (this.wave >= 7 ? 4 : 0)) : (pop.koiSchools || 0);
      if (koiCap > 0 && countKind('koi') < koiCap - 2) this._spawnKoiSchool(false);

      if (countKind('angelfish') < atStage(pop.angelfish)) this._spawnFish('angelfish', false);
      if (countKind('puffer') < atStage(pop.pufferfish)) this._spawnFish('puffer', false);
      if (this.mode === 'playing' && countKind('barracuda') < atStage(pop.barracuda) + Math.min(2, waveBoost)) {
        this._queuePredatorWithWarning('barracuda');
      }
      if (this.jellies.length < atStage(pop.jellyfish) + (this.wave >= 4 ? 1 : 0)) this._spawnJellyfish(false);
      const crabCap = isEnd
        ? (this.wave >= 2 ? (biomeIdx <= 1 ? Math.min(3, 1 + Math.floor(this.wave / 3)) : 1) : 0)
        : atStage(pop.crabs);
      if (this.crabs.length < crabCap) this._spawnCrab(false);

      const mantaCap = isEnd ? (this.wave >= 3 && (biomeIdx === 1 || loopNum >= 2) ? 1 : 0) : atStage(pop.manta);
      if (countKind('manta') < mantaCap) this._spawnFish('manta', false);

      const octCap = isEnd
        ? (this.endlessEvent === 'ink_ambush' ? 2 : (this.wave >= 4 && (biomeIdx === 1 || loopNum >= 2) ? 1 : 0))
        : atStage(pop.octopus);
      if (this.octopuses.length < octCap) this._spawnOctopus(false);

      const anglerCap = isEnd ? (this.wave >= 5 && (biomeIdx === 2 || loopNum >= 2) ? 1 : 0) : atStage(pop.angler);
      if (countKind('angler') < anglerCap) this._spawnFish('angler', false);

      const swordCap = isEnd ? (this.wave >= 7 && (biomeIdx === 3 || loopNum >= 2) ? 1 : 0) : atStage(pop.swordfish);
      if (countKind('swordfish') < swordCap) this._spawnFish('swordfish', false);
    }

    if (this.mode === 'playing') {
      // Grand Finale Boss: Król Rekinów w Papierowej Koronie!
      if (this.level.hasSharkKing && !this.kingChomped) {
        const hasKing = this.fish.some((f) => f.kind === 'shark_king') || this.warnings.some((w) => w.kind === 'shark_king');
        if (!hasKing) {
          this.kingTimer -= dt;
          if (this.kingTimer <= 0 || this.hero.stage >= 4) {
            this._queuePredatorWithWarning('shark_king');
            this.kingTimer = 18.0;
            if (this.hero.stage >= 4) {
              this.cb.onToast(tr('game.kingIncoming'));
            }
          }
        }
      }

      const targetMines = isEnd ? (biomeIdx === 1 ? Math.min(2, loopNum) : 0) : (this.level.mines || 0);
      if (targetMines > 0 && this.mines.length < targetMines) {
        this.mineRespawnTimer -= dt;
        if (this.mineRespawnTimer <= 0) {
          this._spawnMine(this.mines.length, targetMines);
          this.mineRespawnTimer = 9.0;
        }
      }

      const sharkInt = tm.sharkInterval
        ? Math.max(7.5, atStage(tm.sharkInterval) - (isEnd ? (this.wave - 1) * 0.85 : 0))
        : null;
      if (sharkInt) {
        this.sharkTimer -= dt;
        if (this.sharkTimer <= 0) {
          const hasBig = this.fish.some((f) => f.kind === 'shark') || this.warnings.some((w) => w.kind === 'shark');
          if (!hasBig) this._queuePredatorWithWarning('shark');
          this.sharkTimer = sharkInt;
        }
      }

      const hammerInt = tm.hammerheadInterval
        ? atStage(tm.hammerheadInterval)
        : (isEnd && this.wave >= 3
          ? (this.endlessEvent === 'shark_hunt' ? 7.5 : Math.max(7.5, 14.5 - (this.wave - 3) * 0.7))
          : null);
      if (hammerInt) {
        this.hammerTimer -= dt;
        if (this.hammerTimer <= 0) {
          const hasH = this.fish.some((f) => f.kind === 'hammerhead') || this.warnings.some((w) => w.kind === 'hammerhead');
          if (!hasH) this._queuePredatorWithWarning('hammerhead');
          this.hammerTimer = hammerInt;
        }
      }

      const curInt = tm.currentInterval || (isEnd && this.wave >= 2 ? (this.endlessEvent === 'turbo_currents' ? 7.0 : 11.5) : null);
      if (curInt) {
        this.currentTimer -= dt;
        if (this.currentTimer <= 0) {
          if (this.currents.length < 1) this._spawnRibbonCurrent();
          this.currentTimer = curInt;
        }
      }

      this.bonusTimer -= dt;
      if (this.bonusTimer <= 0) {
        if (this.bonuses.length < 2) this._spawnBonusBubble();
        this.bonusTimer = tm.bonusInterval;
      }
    }
  }

  _canEat(f) {
    if (f.kind === 'puffer' && f.puffed) return false;
    return f.tier <= this.hero.stage;
  }

  _updateFish(dt) {
    const h = this.hero;
    const isPlaying = this.mode === 'playing';

    for (let i = this.fish.length - 1; i >= 0; i--) {
      const f = this.fish[i];
      f.nearMissCd = Math.max(0, (f.nearMissCd || 0) - dt);
      const edible = this._canEat(f);
      const dx = f.x - h.x;
      const dy = f.y - h.y;
      const dist = Math.hypot(dx, dy);

      f.fleeing = false;
      f.chomp = Math.max(0, f.chomp - dt * 4);

      if (f.kind === 'puffer') {
        const cfg = SPECIES.puffer;
        f.puffTimer -= dt;
        if (!f.puffed && ((isPlaying && dist < 175 && h.stage >= 2) || f.puffTimer <= 0)) {
          f.puffed = true;
          f.puffTimer = 3.6 + Math.random() * 1.4;
          f.puffSpring = 1.32;
          if (isPlaying && f.x > 40 && f.x < this.W - 40) this.sound.playPuff();
        } else if (f.puffed && f.puffTimer <= 0) {
          f.puffed = false;
          f.puffTimer = 4.0 + Math.random() * 2.5;
          f.puffSpring = 0.82;
        }
        const targetAmt = f.puffed ? 1 : 0;
        f.puffAmount += (targetAmt - f.puffAmount) * Math.min(1, 9 * dt);
        f.puffSpringVel += ((1 - f.puffSpring) * 140 - f.puffSpringVel * 10) * dt;
        f.puffSpring += f.puffSpringVel * dt;
        f.width = cfg.calmWidth + (cfg.puffWidth - cfg.calmWidth) * f.puffAmount;
        f.hitboxR = cfg.calmHitboxR + (cfg.puffHitboxR - cfg.calmHitboxR) * f.puffAmount;
      }

      // World 3 Anglerfish dangling lantern lure & bait-snap lunge!
      if (f.kind === 'angler') {
        f.lurePhase = (f.lurePhase || 0) + dt * 3.8;
        f.lungeTimer = Math.max(0, (f.lungeTimer || 0) - dt);
        f.lungeCd = Math.max(0, (f.lungeCd || 0) - dt);
        const dirA = Math.cos(f.flipAngle) >= 0 ? 1 : -1;
        f.lureX = f.x + dirA * (f.width * 0.44);
        f.lureY = f.y - f.width * 0.14 + Math.sin(f.lurePhase) * 8;
        if (isPlaying && !edible && h.invuln <= 0 && f.lungeCd <= 0) {
          const lureDist = Math.hypot(f.lureX - h.x, f.lureY - h.y);
          if (lureDist < 155 && dist > 1) {
            f.lungeTimer = 0.52;
            f.lungeCd = 3.1;
            f.chomp = 1.0;
            f.vx = (-dx / dist) * 275;
            f.vy = (-dy / dist) * 210;
            this.sound.playAnglerSnap();
          }
        }
      }

      // World 4 Crystal Swordfish: metallic glint windup -> swift horizontal joust dash!
      if (f.kind === 'swordfish') {
        f.dashCd = Math.max(0, (f.dashCd || 0) - dt);
        if (f.windupTimer > 0) {
          f.windupTimer -= dt;
          f.vx *= Math.pow(0.15, dt);
          f.vy *= Math.pow(0.15, dt);
          if (f.windupTimer <= 0) {
            f.joustTimer = 0.65;
            f.dashCd = 3.8;
            f.vx = f.joustDir * 425;
            f.vy = Math.max(-65, Math.min(65, (h.y - f.y) * 0.4));
            if (isPlaying) this.sound.playSwordDash();
          }
        } else if (f.joustTimer > 0) {
          f.joustTimer -= dt;
        } else if (isPlaying && !edible && h.invuln <= 0 && f.dashCd <= 0 && f.x > 80 && f.x < this.W - 80) {
          if (Math.abs(f.y - h.y) < 115 && dist < 430) {
            f.windupTimer = 0.45;
            f.joustDir = h.x >= f.x ? 1 : -1;
            f.flipAngle = f.joustDir > 0 ? 0 : Math.PI;
          }
        }
      }

      if (isPlaying && edible && dist < h.hitboxR + f.hitboxR + 75 && dx * h.facing > -15) {
        h.chomp = Math.max(h.chomp, 0.52);
      }

      // Ribbon currents gently accelerate origami, fireflies & golden koi along the stream too!
      const isTinySchool = f.kind === 'origami' || f.kind === 'firefly' || f.kind === 'koi';
      if (isTinySchool) {
        for (const cur of this.currents) {
          if (cur.state === 'active' && Math.abs(f.y - cur.y) < cur.height * 0.5) {
            f.vx += cur.dir * 160 * dt;
          }
        }
      }

      if (isPlaying && isTinySchool) {
        const passiveR = h.passiveMagnet ? h.passiveMagnet * 0.78 : 0;
        const pullRadius = h.magnetTimer > 0 ? 310 : Math.max(h.dashTimer > 0 ? 155 : 0, passiveR);
        if (pullRadius > 0 && dist < pullRadius && dist > 8) {
          const pullStrength = h.magnetTimer > 0 ? 480 : (h.dashTimer > 0 ? 320 : 210);
          f.vx -= (dx / dist) * pullStrength * dt;
          f.vy -= (dy / dist) * pullStrength * dt;
        } else if (dist < 145 && dist > 1) {
          f.fleeing = true;
          f.vx += (dx / dist) * 210 * dt;
          f.vy += (dy / dist) * 160 * dt;
        }
      } else if (isPlaying && edible && dist < (f.kind === 'shark_king' ? 320 : 210) && dist > 1 && f.kind !== 'puffer') {
        f.fleeing = true;
        const fleeStr = f.kind === 'shark_king' ? 215 : 240;
        f.vx += (dx / dist) * fleeStr * dt;
        f.vy += (dy / dist) * (fleeStr * 0.78) * dt;
      } else if (isPlaying && !edible && f.kind !== 'puffer' && f.kind !== 'manta' && h.invuln <= 0 && dist < 260 && dist > 1) {
        const chase = f.kind === 'hammerhead' ? 175
          : f.kind === 'shark_king' ? 120
          : f.kind === 'swordfish' ? (f.joustTimer > 0 ? 90 : 110)
          : f.kind === 'angler' ? (f.lungeTimer > 0 ? 220 : 105)
          : f.kind === 'shark' ? 75
          : f.kind === 'barracuda' ? 145
          : 95;
        if (-dx * (f.vx >= 0 ? 1 : -1) > -40) {
          f.vx -= (dx / dist) * chase * dt;
          f.vy -= (dy / dist) * chase * 0.85 * dt;
          if (dist < 155) f.chomp = Math.max(f.chomp, 0.72);
        }
      }

      const spdNow = Math.hypot(f.vx, f.vy);
      f.swimPhase += dt * (5.5 + Math.min(2.4, spdNow / 90) * 6.5 + (f.fleeing ? 4 : 0));
      f.vy += Math.sin(f.swimPhase * (f.kind === 'manta' ? 0.35 : 0.55)) * (f.kind === 'manta' ? 38 : 22) * dt;

      const cap = isTinySchool ? 225
        : f.kind === 'swordfish' ? (f.joustTimer > 0 ? 440 : 215)
        : f.kind === 'hammerhead' ? 320
        : f.kind === 'shark_king' ? (edible ? 240 : 205)
        : f.kind === 'angler' ? (f.lungeTimer > 0 ? 285 : 155)
        : f.kind === 'barracuda' ? 275
        : f.kind === 'manta' ? 190
        : f.kind === 'shark' ? 185
        : 175;
      const curSp = Math.hypot(f.vx, f.vy);
      if (curSp > cap) { f.vx = (f.vx / curSp) * cap; f.vy = (f.vy / curSp) * cap; }

      f.x += f.vx * dt;
      f.y += f.vy * dt;

      if (f.y < 76) { f.y = 76; f.vy = Math.abs(f.vy); }
      if (f.y > this.H - 94) { f.y = this.H - 94; f.vy = -Math.abs(f.vy); }

      // On Stage 4 Grand Finale, Król Rekinów stays inside the palace arena so the Empress can chomp him!
      if (f.kind === 'shark_king' && h.stage >= 4) {
        if (f.x < 120) { f.x = 120; f.vx = Math.abs(f.vx) + 95; }
        if (f.x > this.W - 120) { f.x = this.W - 120; f.vx = -Math.abs(f.vx) - 95; }
      }

      if (Math.abs(f.vx) > 8) {
        const tf = f.vx >= 0 ? 0 : Math.PI;
        f.flipAngle += (tf - f.flipAngle) * Math.min(1, 11 * dt);
      }
      const fDir = f.vx >= 0 ? 1 : -1;
      const fRot = Math.max(-0.34, Math.min(0.34, (f.vy / 220) * fDir));
      f.rot += (fRot - f.rot) * Math.min(1, 8 * dt);

      if (f.x < -360 || f.x > this.W + 360) {
        this.fish.splice(i, 1);
        continue;
      }

      if (!isPlaying) continue;
      const hitR = h.hitboxR + f.hitboxR * 0.88;
      if (dist < hitR) {
        if (edible) {
          this._eatFish(f, i);
        } else if (f.kind === 'puffer' && f.puffed) {
          this._hurtHero(f.x, f.y, tr('game.pufferHitShort'), tr('game.pufferHitLong'));
        } else {
          f.chomp = 1.0;
          const shortLbl = f.kind === 'shark_king' ? tr('game.hitKingShort')
            : f.kind === 'swordfish' ? tr('game.hitSwordShort')
            : f.kind === 'hammerhead' ? tr('game.hitHammerShort')
            : f.kind === 'angler' ? tr('game.hitAnglerShort')
            : f.kind === 'shark' ? tr('game.hitSharkShort')
            : f.kind === 'barracuda' ? tr('game.hitBarracudaShort')
            : f.kind === 'manta' ? tr('game.hitMantaShort')
            : tr('game.hitAngelShort');
          const longLbl = f.kind === 'shark_king'
            ? tr('game.hitKingLong')
            : f.kind === 'swordfish'
              ? tr('game.hitSwordLong')
              : f.kind === 'hammerhead'
                ? tr('game.hitHammerLong')
                : f.kind === 'angler'
                  ? tr('game.hitAnglerLong')
                  : f.kind === 'shark'
                    ? tr('game.hitSharkLong')
                    : f.kind === 'barracuda'
                      ? tr('game.hitBarracudaLong')
                      : f.kind === 'manta'
                        ? tr('game.hitMantaLong')
                        : tr('game.hitAngelLong');
          this._hurtHero(f.x, f.y, shortLbl, longLbl);
        }
      } else if (
        !edible &&
        h.invuln <= 0 &&
        this.nearMissGlobalCd <= 0 &&
        f.nearMissCd <= 0 &&
        (h.dashTimer > 0 || Math.hypot(h.vx, h.vy) > 240) &&
        dist < hitR + 48
      ) {
        f.nearMissCd = 2.4;
        this._triggerNearMiss(h.x, h.y, f.x, f.y);
      }
    }
  }

  _eatFish(f, index) {
    const h = this.hero;
    this.fish.splice(index, 1);

    h.combo++;
    if (h.combo > h.maxCombo) h.maxCombo = h.combo;
    h.comboTimer = SHARED_RULES.comboWindow;
    h.chomp = 1.0;
    h.squash = 1.28;

    const isDark = (this.level.darkness || 0) > 0;
    const surgeDur = h.surgeDuration || SHARED_RULES.surgeDuration;
    if (h.surgeLevel === 0) {
      h.surgeProgress = Math.min(1, h.surgeProgress + 1 / SHARED_RULES.surgeNeed);
      if (h.surgeProgress >= 1) {
        h.surgeLevel = 1;
        h.surgeTimer = surgeDur;
        if (isDark) this.sound.playAuroraSwell();
        else this.sound.playSurge(false);
        this.store?.vibrate([16, 20, 26]);
        this.cb.onToast(isDark ? tr('game.auroraGolden') : tr('game.goldenWaveToast'));
        this._spawnConfetti(h.x, h.y, 26);
      }
    } else if (h.surgeLevel === 1) {
      h.surgeTimer = Math.min(surgeDur, h.surgeTimer + 0.55);
      if (h.combo >= SHARED_RULES.doubleSurgeNeed) {
        h.surgeLevel = 2;
        h.surgeTimer = surgeDur;
        if (this.runMeta) this.runMeta.hitRainbow = true;
        if (isDark) this.sound.playAuroraSwell();
        else this.sound.playSurge(true);
        this.store?.vibrate([20, 20, 35]);
        this.cb.onToast(isDark ? tr('game.auroraRainbow') : tr('game.rainbowWaveToast'));
        this._spawnConfetti(h.x, h.y, 34);
      }
    } else {
      h.surgeTimer = Math.min(surgeDur, h.surgeTimer + 0.4);
    }

    const mult = this._getScoreMult();
    const pts = f.score * mult;
    h.score += pts;
    h.mass += f.mass;

    this._markEaten(f.kind);
    let koiButtonDrop = false;
    if (f.kind === 'origami') h.stats.origami++;
    else if (f.kind === 'firefly') {
      h.stats.origami++;
      h.lightBoost = Math.min(6.0, (h.lightBoost || 0) + 3.8);
    } else if (f.kind === 'koi') {
      h.stats.origami++;
      this.koiCounter = (this.koiCounter || 0) + 1;
      if (this.koiCounter % 3 === 0) {
        h.buttonsEarned += 1;
        koiButtonDrop = true;
      }
    } else if (f.kind === 'angelfish' || f.kind === 'puffer') h.stats.medium++;
    else if (f.kind === 'barracuda' || f.kind === 'manta' || f.kind === 'angler' || f.kind === 'swordfish') {
      h.stats.large++;
      if (f.kind === 'manta') h.buttonsEarned += 2;
      if (f.kind === 'angler' || f.kind === 'swordfish') h.buttonsEarned += 3;
      this.hitStop = Math.max(this.hitStop, 0.036);
      this.screenShake = Math.max(this.screenShake, 4.5);
    } else if (f.kind === 'shark' || f.kind === 'hammerhead') {
      h.stats.large++;
      h.buttonsEarned += 5;
      this.hitStop = Math.max(this.hitStop, 0.055);
      this.screenShake = Math.max(this.screenShake, 7.5);
    } else if (f.kind === 'shark_king') {
      // EPIC BOSS CHOMP (Grand Finale OR Endless 2.0 Boss Wave!)
      h.stats.large++;
      h.buttonsEarned += this.level.isEndless ? 8 : 15;
      this.kingChomped = true;
      if (this.runMeta) this.runMeta.kingChomped = true;
      if (this.level.isEndless) {
        if (h.hearts < h.maxHearts) h.hearts++;
        h.mass += 42;
      } else {
        h.mass = Math.max(h.mass, this.level.targetMass);
      }
      this.hitStop = Math.max(this.hitStop, 0.075);
      this.screenShake = 16;
      this.impactBursts.push({ x: f.x, y: f.y, label: tr('game.kingChompBurst'), life: 1.4, maxLife: 1.4 });
      this._spawnConfetti(f.x, f.y, 90);
      this._popup(f.x, f.y - 24, tr('game.kingChompPopup', { pts }), '#ffe066', 1.45);
      this.sound.playGrandFinaleFanfare();
      this.store?.vibrate([30, 30, 45, 30, 80]);
      this._checkGrowthAndVictory();
      return;
    }

    if (f.kind === 'firefly') this.sound.playFireflyChime();
    else if (koiButtonDrop) this.sound.playButtonPickup();
    else this.sound.playChomp(h.combo, f.tier >= 2);
    this.store?.vibrate(f.tier >= 2 ? 15 : 8);
    this._spawnConfetti(f.x, f.y, f.tier >= 2 ? 18 : 9);
    const popLabel = f.kind === 'swordfish'
      ? tr('game.swordPts', { pts })
      : f.kind === 'angler'
        ? tr('game.anglerPts', { pts })
        : f.kind === 'firefly'
          ? tr('game.glowPts', { pts })
          : koiButtonDrop
            ? tr('game.koiBonusPts', { pts })
            : `+${pts}`;
    const popColor = f.kind === 'firefly' ? '#8ef8ff' : (koiButtonDrop || mult > 1 ? '#ffe066' : '#fffdf7');
    this._popup(f.x, f.y - 12, popLabel, popColor, f.tier >= 2 ? 1.25 : 1.05);

    this._checkGrowthAndVictory();
  }

  _triggerEndlessPrestige() {
    const h = this.hero;
    const stages = this._getStages();
    const s0 = stages[0];

    this.prestige = (this.prestige || 1) + 1;
    if (this.runMeta) {
      this.runMeta.endlessPrestige = Math.max(this.runMeta.endlessPrestige || 1, this.prestige);
    }

    const bonusPts = 600 * this.prestige;
    h.score += bonusPts;
    h.buttonsEarned += 6;
    if (h.hearts < h.maxHearts) h.hearts++;
    h.shield = true;
    h.invuln = 2.8;

    // Reset back to nimble Stage 1 with permanent ×Prestige score multiplier!
    h.mass = 0;
    h.stage = 1;
    h.targetWidth = Math.round(s0.heroWidth * (h.scaleMult || 1.0));
    h.hitboxR = s0.hitboxR;
    h.maxSpeed = s0.maxSpeed;
    h.squash = 1.5;
    h.newTierGlowTimer = 0;
    this.level.targetMass = Math.min(144, Math.round(this.level.targetMass * 1.12));

    // Gently push all nearby fish outward so shrinking back to Stage 1 always feels safe & heroic!
    for (const f of this.fish) {
      const dx = f.x - h.x;
      const dy = f.y - h.y;
      const d = Math.hypot(dx, dy);
      if (d < 340 && d > 1) {
        f.vx += (dx / d) * 260;
        f.vy += (dy / d) * 210;
      }
    }

    this.shockwaves.push({
      x: h.x,
      y: h.y,
      maxR: 540,
      life: 0.85,
      maxLife: 0.85,
      color: '#ffe066'
    });
    this.impactBursts.push({
      x: h.x,
      y: h.y - 22,
      label: tr('game.prestigeBurst', { n: this.prestige }),
      life: 1.25,
      maxLife: 1.25
    });
    this._spawnConfetti(h.x, h.y, 75);
    this._popup(h.x, h.y - 44, `+${bonusPts}`, '#ffe066', 1.4);
    this.screenShake = 12;
    this.sound.playEmpressAscend();
    this.store?.vibrate([25, 30, 40, 30, 65]);
    this.cb.onToast(tr('game.prestigeToast', { n: this.prestige }));
  }

  _checkGrowthAndVictory() {
    const h = this.hero;
    const pct = h.mass / this.level.targetMass;
    const stages = this._getStages();

    for (let s = stages.length - 1; s >= 0; s--) {
      const cfg = stages[s];
      if (pct >= cfg.threshold && h.stage < cfg.stage) {
        h.stage = cfg.stage;
        h.targetWidth = Math.round(cfg.heroWidth * (h.scaleMult || 1.0));
        h.hitboxR = cfg.hitboxR;
        h.maxSpeed = cfg.maxSpeed;
        h.squash = 1.45;
        h.invuln = Math.max(h.invuln, cfg.stage === 4 ? 2.4 : 1.5);
        h.newTierGlowTimer = 2.2;
        h.newTierStage = cfg.stage;

        // Spectacular Pop-Up Paper Shockwave + Comic Starburst + playful fish scatter!
        this.shockwaves.push({
          x: h.x,
          y: h.y,
          maxR: cfg.stage === 4 ? 500 : 360,
          life: 0.72,
          maxLife: 0.72,
          color: cfg.stage === 4 ? '#ffe066' : '#7ef9ff'
        });
        const burstKey = cfg.stage === 4
          ? 'game.popupStage4'
          : cfg.stage === 3
            ? 'game.popupStage3'
            : 'game.popupStage2';
        this.impactBursts.push({
          x: h.x,
          y: h.y - 18,
          label: tr(burstKey),
          life: 0.95,
          maxLife: 0.95
        });
        for (const f of this.fish) {
          if (!this._canEat(f)) continue;
          const dx = f.x - h.x;
          const dy = f.y - h.y;
          const d = Math.hypot(dx, dy);
          if (d < 280 && d > 1) {
            f.vx += (dx / d) * 190;
            f.vy += (dy / d) * 140;
            f.fleeing = true;
          }
        }

        if (cfg.stage === 4) {
          this.sound.playEmpressAscend();
          this.store?.vibrate([25, 30, 40, 30, 65]);
          this._spawnConfetti(h.x, h.y, 70);
          this.screenShake = 12;
          this.cb.onToast(tr('game.growStage4'));
          if (this.level.hasSharkKing && !this.kingChomped) {
            const hasKing = this.fish.some((f) => f.kind === 'shark_king') || this.warnings.some((w) => w.kind === 'shark_king');
            if (!hasKing) this._queuePredatorWithWarning('shark_king');
          }
        } else {
          this.sound.playGrow();
          this.store?.vibrate([20, 30, 40]);
          this._spawnConfetti(h.x, h.y, 36);
          this.screenShake = Math.max(this.screenShake, 5.5);
          this.cb.onToast(cfg.stage === 2 ? tr('game.growStage2') : tr('game.growStage3'));
        }
        break;
      }
    }

    if (this.level.isEndless && pct >= 1.0 && this.mode === 'playing') {
      this._triggerEndlessPrestige();
      return;
    }

    if (!this.level.isEndless && pct >= 1.0 && this.mode === 'playing') {
      this.mode = 'celebrating';
      this.celebrateTimer = this.level.isGrandFinale ? 2.35 : 1.25;
      this.sound.setPlaying(false);
      if (this.level.isGrandFinale) {
        if (!this.kingChomped) this.sound.playGrandFinaleFanfare();
        this._spawnConfetti(h.x, h.y, 95);
        this.cb.onToast(tr('game.finaleVictoryToast'));
      } else {
        this.sound.playVictory();
        this._spawnConfetti(h.x, h.y, 55);
        this.cb.onToast(tr('game.levelDoneToast', { name: tLevel(this.level).shortName.toUpperCase() }));
      }
      this.store?.vibrate([25, 30, 25, 30, 60]);
    }
  }

  _hurtHero(srcX, srcY, shortMsg, longCause = '') {
    const h = this.hero;
    if (h.invuln > 0 || this.mode !== 'playing') return;

    const ang = Math.atan2(h.y - srcY, h.x - srcX);
    h.vx = Math.cos(ang) * 440;
    h.vy = Math.sin(ang) * 340;
    h.startle = 1.0;

    if (h.shield) {
      h.shield = false;
      h.invuln = 1.5;
      this.sound.playBonus();
      this.store?.vibrate(24);
      this._spawnConfetti(h.x, h.y, 16);
      this._popup(h.x, h.y - 26, tr('game.shieldSaved'), '#7ef9ff', 1.15);
      return;
    }

    h.hearts--;
    h.heartsLost++;
    h.combo = 0;
    h.surgeLevel = 0;
    h.surgeProgress = 0;
    this.screenShake = 11;

    const midX = (h.x + srcX) * 0.5;
    const midY = (h.y + srcY) * 0.5;
    this.impactBursts.push({ x: midX, y: midY, label: shortMsg, life: 0.95, maxLife: 0.95 });
    this._spawnConfetti(h.x, h.y, 22);

    if (h.hearts <= 0) {
      this.mode = 'dying';
      this.hitStop = 0.16;
      this.dyingTimer = 1.55;
      this.defeatCause = longCause || shortMsg;
      h.squash = 1.38;
      h.invuln = 0;
      this.sound.setPlaying(false);
      this.sound.playDefeat();
      this.store?.vibrate([50, 40, 80]);
      this._emitHud();
      return;
    }

    h.invuln = 2.2;
    this.sound.playHurt();
    this.store?.vibrate([35, 25, 45]);
    this._popup(h.x, h.y - 24, shortMsg, '#ff8fa3', 1.2);
  }

  _updateJellies(dt) {
    const h = this.hero;
    for (let i = this.jellies.length - 1; i >= 0; i--) {
      const j = this.jellies[i];
      j.phase += dt * 2.6;
      const surge = 0.55 + Math.max(0, Math.cos(j.phase)) * 0.95;
      j.y -= j.rise * surge * dt;
      j.x += (j.vx + Math.sin(j.phase * 0.7) * 18) * dt;
      if (j.y < -120) {
        this.jellies.splice(i, 1);
        continue;
      }

      if (this.mode === 'playing' && h.invuln <= 0 && h.stunTimer <= 0) {
        const d = Math.hypot(j.x - h.x, j.y - h.y);
        if (d < h.hitboxR + j.hitboxR) {
          if (h.shield) {
            h.shield = false;
            h.invuln = 1.2;
            this.sound.playBonus();
            this._popup(h.x, h.y - 24, tr('game.shieldShort'), '#7ef9ff', 1.1);
          } else {
            h.stunTimer = 1.45;
            h.invuln = 1.6;
            const ang = Math.atan2(h.y - j.y, h.x - j.x);
            h.vx = Math.cos(ang) * 260;
            h.vy = Math.sin(ang) * 220;
            this.sound.playZap();
            this.store?.vibrate([20, 20, 20, 20]);
            this._popup(h.x, h.y - 26, tr('game.zapStun'), '#e2c2ff', 1.15);
          }
        }
      }
    }
  }

  _updateClam(dt) {
    const c = this.clam;
    const h = this.hero;
    const tm = this.level.timers;
    c.springVel += ((1 - c.spring) * 140 - c.springVel * 11) * dt;
    c.spring += c.springVel * dt;
    c.timer -= dt;

    if (c.state === 'closed' && c.timer <= 0) {
      c.state = 'open';
      c.timer = tm.clamOpenTime;
      c.pearlTaken = false;
      c.isGold = Math.random() < 0.28;
      c.spring = 1.24;
    } else if (c.state === 'open' && c.timer <= 0) {
      c.state = 'warning';
      c.timer = tm.clamWarnTime;
    } else if (c.state === 'warning' && c.timer <= 0) {
      c.state = 'closed';
      c.timer = tm.clamClosedTime;
      c.spring = 0.80;
      if (this.mode === 'playing') {
        this.sound.playClamSnap();
        if (Math.hypot(h.x - c.x, h.y - (c.y - 38)) < h.hitboxR + 30) {
          this._hurtHero(c.x, c.y - 40, tr('game.clamHitShort'), tr('game.clamHitLong'));
        }
      }
    }

    if (this.mode === 'playing' && (c.state === 'open' || c.state === 'warning') && !c.pearlTaken) {
      const pearlReach = h.hitboxR + 34 + (h.passiveMagnet ? 28 : 0);
      if (Math.hypot(h.x - c.x, h.y - (c.y - 42)) < pearlReach) {
        c.pearlTaken = true;
        c.spring = 1.18;
        h.stats.pearls++;
        if (c.isGold && this.runMeta) {
          this.runMeta.goldPearls = (this.runMeta.goldPearls || 0) + 1;
        }
        h.buttonsEarned += c.isGold ? 6 : 3;
        const pMult = this.level.isEndless ? (this.prestige || 1) : 1;
        const pts = (c.isGold ? 400 : 150) * pMult;
        h.score += pts;
        h.mass += c.isGold ? 5.0 : 2.5;
        this.sound.playPearl(c.isGold);
        this.store?.vibrate([15, 20, 25]);
        this._spawnConfetti(c.x, c.y - 45, c.isGold ? 30 : 18);
        this._popup(c.x, c.y - 72, c.isGold ? tr('game.goldPearlPopup') : tr('game.pearlPopup'), '#ffe066', 1.3);

        if (c.isGold) {
          h.surgeLevel = Math.max(1, h.surgeLevel);
          h.surgeTimer = SHARED_RULES.surgeDuration;
          this.cb.onToast(tr('game.goldPearlToast'));
        }
        this._checkGrowthAndVictory();
      }
    }
  }

  _updateBonuses(dt) {
    const h = this.hero;
    for (let i = this.bonuses.length - 1; i >= 0; i--) {
      const b = this.bonuses[i];
      b.y -= b.vy * dt;
      b.x += Math.sin(this.time * 2.2 + b.phase) * 28 * dt;
      if (this.mode === 'playing' && h.passiveMagnet > 0) {
        const dx = b.x - h.x;
        const dy = b.y - h.y;
        const bd = Math.hypot(dx, dy);
        if (bd < h.passiveMagnet && bd > 6) {
          b.x -= (dx / bd) * 195 * dt;
          b.y -= (dy / bd) * 195 * dt;
        }
      }
      if (b.y < -45) {
        this.bonuses.splice(i, 1);
        continue;
      }
      if (this.mode === 'playing' && Math.hypot(h.x - b.x, h.y - b.y) < h.hitboxR + b.r) {
        this.bonuses.splice(i, 1);
        this.sound.playBonus();
        this.store?.vibrate(16);
        this._spawnConfetti(b.x, b.y, 18);
        if (b.kind === 'shield') {
          h.shield = true;
          this._popup(b.x, b.y - 16, tr('game.shieldShort'), '#7ef9ff', 1.2);
          this.cb.onToast(tr('game.shieldToast'));
        } else if (b.kind === 'magnet') {
          h.magnetTimer = 6.5;
          this._popup(b.x, b.y - 16, tr('game.magnetPopup'), '#ff8fa3', 1.2);
          this.cb.onToast(tr('game.magnetToast'));
        } else {
          const pMult = this.level.isEndless ? (this.prestige || 1) : 1;
          h.score += 200 * pMult;
          h.mass += 2.6;
          h.buttonsEarned += 2;
          this._popup(b.x, b.y - 16, tr('game.starPopup'), '#ffe066', 1.25);
          this._checkGrowthAndVictory();
        }
      }
    }
  }

  _emitHud() {
    const h = this.hero;
    this.cb.onHud({
      levelNum: this.level.num,
      isEndless: !!this.level.isEndless,
      wave: this.wave,
      prestige: this.prestige || 1,
      score: h.score,
      hearts: h.hearts,
      maxHearts: h.maxHearts || SHARED_RULES.maxHearts,
      stageName: tStageName(h.stage, !!this.level.isEndless),
      growthPct: Math.min(100, (h.mass / this.level.targetMass) * 100),
      surgePct: Math.min(100, h.surgeProgress * 100),
      surgeLevel: h.surgeLevel,
      combo: h.combo,
      shield: h.shield,
      magnetSec: Math.ceil(h.magnetTimer),
      lightBoostSec: (this.level.darkness || 0) > 0 ? Math.ceil(h.lightBoost || 0) : 0,
      inCurrent: h.inCurrent
    });
  }
}

// Full Level 1 Reef Simulation: Growth Stages, Złota Fala, Predators, Defeat & Victory Animations

import { LEVEL_1, LOGICAL_W, LOGICAL_H } from './levels/level1.js';

const CONFETTI_COLS = ['#ff8fa3', '#ffe066', '#80ed99', '#72efdd', '#cdb4db', '#ff9f43', '#ffffff'];

export class ReefWorld {
  constructor(sound, callbacks) {
    this.sound = sound;
    this.cb = callbacks; // { onToast, onHud, onVictory, onGameOver }
    this.W = LOGICAL_W;
    this.H = LOGICAL_H;
    this.mode = 'title'; // 'title' | 'playing' | 'paused' | 'dying' | 'celebrating' | 'victory' | 'gameover'
    this.time = 0;
    this.reset('title');
  }

  resize(w, h) {
    this.W = w;
    this.H = h;
    if (this.hero) {
      this.hero.x = Math.max(54, Math.min(this.W - 54, this.hero.x));
      this.hero.y = Math.max(82, Math.min(this.H - 68, this.hero.y));
    }
    if (this.clam) {
      this.clam.x = this.W * 0.62;
      this.clam.y = this.H - 64;
    }
  }

  reset(nextMode = 'playing') {
    this.mode = nextMode;
    const s0 = LEVEL_1.stages[0];

    this.hero = {
      x: this.W * 0.46,
      y: this.H * 0.50,
      vx: 0,
      vy: 0,
      facing: 1,
      flipAngle: 0,
      rot: 0,
      stage: 1,
      width: s0.heroWidth,
      targetWidth: s0.heroWidth,
      hitboxR: s0.hitboxR,
      maxSpeed: s0.maxSpeed,
      squash: 1,
      squashVel: 0,
      swimPhase: 0,
      chomp: 0,
      blink: 0,
      blinkCd: 2.2,
      dashTimer: 0,
      dashCd: 0,
      invuln: 1.8,
      stunTimer: 0,
      startle: 0,
      shield: false,
      magnetTimer: 0,
      hearts: LEVEL_1.maxHearts,
      heartsLost: 0,
      mass: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      comboTimer: 0,
      surgeLevel: 0, // 0 = normal, 1 = ZŁOTA FALA x2, 2 = TĘCZOWA FALA x3
      surgeTimer: 0,
      surgeProgress: 0,
      stats: { origami: 0, medium: 0, large: 0, pearls: 0 }
    };

    this.fish = [];
    this.jellies = [];
    this.warnings = [];
    this.bonuses = [];
    this.confetti = [];
    this.popups = [];
    this.impactBursts = [];
    this.bubbles = Array.from({ length: 24 }, () => ({
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      r: 3 + Math.random() * 6.5,
      vy: 18 + Math.random() * 28,
      w: Math.random() * 6.28
    }));

    this.clam = {
      x: this.W * 0.62,
      y: this.H - 64,
      width: 118,
      state: 'closed', // 'closed' | 'open' | 'warning'
      timer: 3.5,
      isGold: false,
      pearlTaken: false,
      spring: 1,
      springVel: 0
    };

    this.sharkTimer = 11.0;
    this.bonusTimer = 6.5;
    this.spawnCheckTimer = 0.25;
    this.screenShake = 0;

    // Cinematic defeat / victory transition state
    this.hitStop = 0;
    this.dyingTimer = 0;
    this.defeatCause = '';
    this.celebrateTimer = 0;

    for (let i = 0; i < 3; i++) this._spawnOrigamiSchool(true);
    for (let i = 0; i < 3; i++) this._spawnFish('angelfish', true);
    this._spawnFish('puffer', true);
    this._spawnJellyfish(true);

    this._emitHud();
  }

  triggerDash() {
    if (this.mode !== 'playing') return;
    const h = this.hero;
    if (h.dashCd > 0 || h.stunTimer > 0) return;

    h.dashTimer = 0.26;
    h.dashCd = 0.62;
    h.squash = 1.32;
    h.chomp = 0.85;
    const speed = Math.hypot(h.vx, h.vy);
    const dirX = speed > 20 ? h.vx / speed : h.facing;
    const dirY = speed > 20 ? h.vy / speed : 0;
    h.vx = dirX * (h.maxSpeed * 1.95);
    h.vy = dirY * (h.maxSpeed * 1.75);
    this.sound.playDash();
    this._spawnConfetti(h.x - h.facing * h.width * 0.38, h.y, 10);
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
  _spawnOrigamiSchool(randomX = false) {
    const cfg = LEVEL_1.species.origami;
    const fromLeft = Math.random() < 0.5;
    const baseY = 105 + Math.random() * (this.H - 250);
    const baseX = randomX ? (120 + Math.random() * (this.W - 240)) : (fromLeft ? -60 : this.W + 60);
    const count = 4 + Math.floor(Math.random() * 3);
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

  _spawnFish(kind, randomX = false, forcedSide = null, forcedY = null) {
    const cfg = LEVEL_1.species[kind];
    const fromLeft = forcedSide ? forcedSide === 'left' : Math.random() < 0.5;
    const sp = cfg.speed[0] + Math.random() * (cfg.speed[1] - cfg.speed[0]);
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
      depth: kind === 'shark' ? 0.72 : kind === 'barracuda' ? 0.86 : 0.92
    };

    if (kind === 'puffer') {
      ent.puffed = false;
      ent.puffAmount = 0;
      ent.puffTimer = 3.2 + Math.random() * 3.0;
      ent.puffSpring = 1;
      ent.puffSpringVel = 0;
    }

    this.fish.push(ent);
  }

  _queuePredatorWithWarning(kind) {
    const side = Math.random() < 0.5 ? 'left' : 'right';
    const y = 125 + Math.random() * (this.H - 290);
    const delay = kind === 'shark' ? 1.35 : 1.15;
    this.warnings.push({ kind, side, y, timer: delay });
    if (this.mode === 'playing') this.sound.playWarn();
  }

  _spawnJellyfish(randomY = false) {
    const cfg = LEVEL_1.species.jellyfish;
    this.jellies.push({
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
  }

  _popup(x, y, text, color = '#fff9e6', scale = 1) {
    this.popups.push({ x, y, text, color, scale, life: 0.95, maxLife: 0.95 });
  }

  // ---------- Main Simulation Step ----------
  update(dt, inputSample) {
    if (this.mode === 'paused' || this.mode === 'victory' || this.mode === 'gameover') return;
    this.time += dt;
    this.screenShake = Math.max(0, this.screenShake - dt * 18);

    // Impact starburst decay runs even during hit-stop!
    for (let i = this.impactBursts.length - 1; i >= 0; i--) {
      const ib = this.impactBursts[i];
      ib.life -= dt;
      if (ib.life <= 0) this.impactBursts.splice(i, 1);
    }

    // Brief dramatic freeze-frame right on lethal impact so player sees exactly what hit them!
    if (this.hitStop > 0) {
      this.hitStop = Math.max(0, this.hitStop - dt);
      return;
    }

    const h = this.hero;

    // Cinematic Defeat Tumble Sequence (~1.55s slow-mo ocean + belly-up dizzy drift!)
    if (this.mode === 'dying') {
      this.dyingTimer -= dt;
      const slowDt = dt * 0.45;
      // Felt fish tumbles playfully belly-up and floats gently upward with bubbles & orbiting stars!
      h.vx *= Math.pow(0.25, dt);
      h.vy += (-135 - h.vy) * Math.min(1, 3.2 * dt);
      h.x = Math.max(48, Math.min(this.W - 48, h.x + (h.vx + Math.sin(this.time * 5.5) * 42) * dt));
      h.y = Math.max(58, h.y + h.vy * dt);
      // Roll smoothly upside-down onto its back!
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

      // Ocean keeps moving gently in slow-motion so you clearly see the shark / barracuda / clam!
      this._updateFish(slowDt);
      this._updateJellies(slowDt);
      this._updateClam(slowDt);
      this._updateParticles(dt);

      if (this.dyingTimer <= 0) {
        this.mode = 'gameover';
        this.cb.onGameOver({
          score: h.score,
          maxCombo: h.maxCombo,
          stats: { ...h.stats },
          causeText: this.defeatCause
        });
      }
      return;
    }

    // Cinematic Victory Dance (~1.25s joyful spin-bounce & confetti shower!)
    if (this.mode === 'celebrating') {
      this.celebrateTimer -= dt;
      const slowDt = dt * 0.55;
      h.vx *= 0.92;
      h.vy *= 0.92;
      h.y += Math.sin(this.time * 10) * 32 * dt;
      h.rot = Math.sin(this.time * 9) * 0.24;
      h.swimPhase += dt * 15;
      h.squash = 1 + Math.sin(this.time * 14) * 0.12;
      if (Math.random() < 0.65) this._spawnConfetti(h.x, h.y, 2);

      this._updateFish(slowDt);
      this._updateParticles(dt);

      if (this.celebrateTimer <= 0) {
        this.mode = 'victory';
        const stars = LEVEL_1.stars(h.score, h.heartsLost, h.stats.pearls);
        this.cb.onVictory({ score: h.score, stars, maxCombo: h.maxCombo, stats: { ...h.stats } });
      }
      return;
    }

    this.sound.setPlaying(this.mode === 'playing', h.surgeLevel);
    this.sound.updateMusic(dt);

    // 1. Hero movement & animation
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

      if (inputSample.mode === 'axis') {
        const stickMag = Math.hypot(inputSample.axisX, inputSample.axisY);
        if (h.dashTimer > 0 && stickMag < 0.15) {
          h.vx *= Math.pow(0.28, dt);
          h.vy *= Math.pow(0.28, dt);
        } else {
          const dvx = inputSample.axisX * maxSp;
          const dvy = inputSample.axisY * maxSp;
          const acc = h.dashTimer > 0 ? 14 : (stickMag > 0.05 ? 12.5 : 5.8);
          h.vx += (dvx - h.vx) * Math.min(1, acc * dt);
          h.vy += (dvy - h.vy) * Math.min(1, acc * dt);
        }
      } else if (inputSample.active) {
        const dx = inputSample.tx - h.x;
        const dy = inputSample.ty - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          const spd = Math.min(maxSp, dist * 6.2);
          const acc = h.dashTimer > 0 ? 15 : 10.5;
          h.vx += ((dx / dist) * spd - h.vx) * Math.min(1, acc * dt);
          h.vy += ((dy / dist) * spd - h.vy) * Math.min(1, acc * dt);
        } else {
          h.vx *= 0.88;
          h.vy *= 0.88;
        }
      }
    }

    h.x = Math.max(54, Math.min(this.W - 54, h.x + h.vx * dt));
    h.y = Math.max(66, Math.min(this.H - 64, h.y + h.vy * dt));

    // Smooth 3D card-flip turnaround
    if (Math.abs(h.vx) > 16) h.facing = h.vx >= 0 ? 1 : -1;
    const targetFlip = h.facing === 1 ? 0 : Math.PI;
    h.flipAngle += (targetFlip - h.flipAngle) * Math.min(1, 14 * dt);

    const targetRot = Math.max(-0.34, Math.min(0.34, (h.vy / 360) * h.facing));
    h.rot += (targetRot - h.rot) * Math.min(1, 10 * dt);

    h.width += (h.targetWidth - h.width) * Math.min(1, 6.5 * dt);
    h.squashVel += ((1 - h.squash) * 145 - h.squashVel * 11.5) * dt;
    h.squash += h.squashVel * dt;

    const spNorm = Math.min(1.4, Math.hypot(h.vx, h.vy) / 300);
    h.swimPhase += dt * (6.5 + spNorm * 10.5 + h.surgeLevel * 3.5);
    h.chomp = Math.max(0, h.chomp - dt * 4.5);
    h.dashTimer = Math.max(0, h.dashTimer - dt);
    h.dashCd = Math.max(0, h.dashCd - dt);
    h.invuln = Math.max(0, h.invuln - dt);
    h.startle = Math.max(0, h.startle - dt * 2.5);
    h.magnetTimer = Math.max(0, h.magnetTimer - dt);

    h.blinkCd -= dt;
    if (h.blinkCd <= 0) {
      h.blink = 0.13;
      h.blinkCd = 2.4 + Math.random() * 3.0;
    }
    h.blink = Math.max(0, h.blink - dt);

    // Combo & Złota Fala / Tęczowa Fala timers
    if (h.comboTimer > 0) {
      h.comboTimer -= dt;
      if (h.comboTimer <= 0) {
        h.combo = 0;
        if (h.surgeLevel === 0) h.surgeProgress = Math.max(0, h.surgeProgress - 0.35);
      }
    }
    if (h.surgeLevel > 0) {
      h.surgeTimer -= dt;
      h.surgeProgress = Math.max(0, h.surgeTimer / LEVEL_1.surgeDuration);
      if (Math.random() < 0.38) {
        this._spawnConfetti(h.x - h.facing * h.width * 0.32, h.y, 1);
      }
      if (h.surgeTimer <= 0) {
        h.surgeLevel = 0;
        h.surgeProgress = 0;
      }
    } else {
      h.surgeProgress = Math.max(0, h.surgeProgress - dt * 0.055);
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

    this._updateFish(dt);
    this._updateJellies(dt);
    this._updateClam(dt);
    this._updateBonuses(dt);
    this._updateParticles(dt);

    this._emitHud();
  }

  _updateParticles(dt) {
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.w += dt * 2.1;
      b.y -= b.vy * dt;
      b.x += Math.sin(b.w) * 10 * dt;
      if (b.y < -18) {
        if (this.bubbles.length > 26) {
          this.bubbles.splice(i, 1);
        } else {
          b.y = this.H + 15;
          b.x = Math.random() * this.W;
        }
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
  }

  _updateSpawners(dt) {
    const stIdx = this.hero.stage - 1;
    this.spawnCheckTimer -= dt;
    if (this.spawnCheckTimer <= 0) {
      this.spawnCheckTimer = 0.85;
      const countKind = (k) => this.fish.filter((f) => f.kind === k).length + this.warnings.filter((w) => w.kind === k).length;

      if (countKind('origami') < LEVEL_1.population.origamiSchools - 3) {
        this._spawnOrigamiSchool(false);
      }
      if (countKind('angelfish') < LEVEL_1.population.angelfish[stIdx]) {
        this._spawnFish('angelfish', false);
      }
      if (countKind('puffer') < LEVEL_1.population.pufferfish[stIdx]) {
        this._spawnFish('puffer', false);
      }
      if (this.mode === 'playing' && countKind('barracuda') < LEVEL_1.population.barracuda[stIdx]) {
        this._queuePredatorWithWarning('barracuda');
      }
      if (this.jellies.length < LEVEL_1.population.jellyfish[stIdx]) {
        this._spawnJellyfish(false);
      }
    }

    if (this.mode === 'playing') {
      this.sharkTimer -= dt;
      if (this.sharkTimer <= 0) {
        const already = this.fish.some((f) => f.kind === 'shark') || this.warnings.some((w) => w.kind === 'shark');
        if (!already) this._queuePredatorWithWarning('shark');
        this.sharkTimer = LEVEL_1.timers.sharkInterval[stIdx];
      }

      this.bonusTimer -= dt;
      if (this.bonusTimer <= 0) {
        if (this.bonuses.length < 2) this._spawnBonusBubble();
        this.bonusTimer = LEVEL_1.timers.bonusInterval;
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
      const edible = this._canEat(f);
      const dx = f.x - h.x;
      const dy = f.y - h.y;
      const dist = Math.hypot(dx, dy);

      f.fleeing = false;
      f.chomp = Math.max(0, f.chomp - dt * 4);

      if (f.kind === 'puffer') {
        const cfg = LEVEL_1.species.puffer;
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

      if (isPlaying && edible && dist < h.hitboxR + f.hitboxR + 75 && dx * h.facing > -15) {
        h.chomp = Math.max(h.chomp, 0.52);
      }

      if (isPlaying && f.kind === 'origami') {
        const pullRadius = h.magnetTimer > 0 ? 310 : (h.dashTimer > 0 ? 155 : 0);
        if (pullRadius > 0 && dist < pullRadius && dist > 8) {
          const pullStrength = h.magnetTimer > 0 ? 480 : 320;
          f.vx -= (dx / dist) * pullStrength * dt;
          f.vy -= (dy / dist) * pullStrength * dt;
        } else if (dist < 145 && dist > 1) {
          f.fleeing = true;
          f.vx += (dx / dist) * 210 * dt;
          f.vy += (dy / dist) * 160 * dt;
        }
      } else if (isPlaying && edible && dist < 210 && dist > 1 && f.kind !== 'puffer') {
        f.fleeing = true;
        f.vx += (dx / dist) * 240 * dt;
        f.vy += (dy / dist) * 185 * dt;
      } else if (isPlaying && !edible && f.kind !== 'puffer' && h.invuln <= 0 && dist < 245 && dist > 1) {
        const chase = f.kind === 'shark' ? 75 : f.kind === 'barracuda' ? 145 : 95;
        if (-dx * (f.vx >= 0 ? 1 : -1) > -40) {
          f.vx -= (dx / dist) * chase * dt;
          f.vy -= (dy / dist) * chase * 0.85 * dt;
          if (dist < 145) f.chomp = Math.max(f.chomp, 0.65);
        }
      }

      const spdNow = Math.hypot(f.vx, f.vy);
      f.swimPhase += dt * (5.5 + Math.min(2.2, spdNow / 90) * 6.5 + (f.fleeing ? 4 : 0));
      f.vy += Math.sin(f.swimPhase * 0.55) * 22 * dt;

      const cap = f.kind === 'origami' ? 195 : f.kind === 'barracuda' ? 275 : f.kind === 'shark' ? 185 : 175;
      const curSp = Math.hypot(f.vx, f.vy);
      if (curSp > cap) { f.vx = (f.vx / curSp) * cap; f.vy = (f.vy / curSp) * cap; }

      f.x += f.vx * dt;
      f.y += f.vy * dt;

      if (f.y < 76) { f.y = 76; f.vy = Math.abs(f.vy); }
      if (f.y > this.H - 94) { f.y = this.H - 94; f.vy = -Math.abs(f.vy); }

      if (Math.abs(f.vx) > 8) {
        const tf = f.vx >= 0 ? 0 : Math.PI;
        f.flipAngle += (tf - f.flipAngle) * Math.min(1, 11 * dt);
      }
      const fDir = f.vx >= 0 ? 1 : -1;
      const fRot = Math.max(-0.34, Math.min(0.34, (f.vy / 220) * fDir));
      f.rot += (fRot - f.rot) * Math.min(1, 8 * dt);

      if (f.x < -340 || f.x > this.W + 340) {
        this.fish.splice(i, 1);
        continue;
      }

      if (!isPlaying) continue;
      if (dist < h.hitboxR + f.hitboxR * 0.88) {
        if (edible) {
          this._eatFish(f, i);
        } else if (f.kind === 'puffer' && f.puffed) {
          this._hurtHero(f.x, f.y, 'AUĆ! ROZDYMKA!', 'Ukłuła Cię nadęta Rozdymka-Pompon!');
        } else {
          f.chomp = 1.0;
          const shortLbl = f.kind === 'shark' ? 'CHAP! REKIN!' : f.kind === 'barracuda' ? 'CHAP! BARAKUDA!' : 'ZA DUŻY SKALAR!';
          const longLbl = f.kind === 'shark'
            ? 'Złapał Cię Wielorybi Rekin w kropki!'
            : f.kind === 'barracuda'
              ? 'Dopadła Cię głodna Filcowa Barakuda!'
              : 'Kartonowy Skalar był jeszcze za duży!';
          this._hurtHero(f.x, f.y, shortLbl, longLbl);
        }
      }
    }
  }

  _eatFish(f, index) {
    const h = this.hero;
    this.fish.splice(index, 1);

    h.combo++;
    if (h.combo > h.maxCombo) h.maxCombo = h.combo;
    h.comboTimer = LEVEL_1.comboWindow;
    h.chomp = 1.0;
    h.squash = 1.28;

    // Złota Fala (x2) & Tęczowa Fala (x3) combo progression
    if (h.surgeLevel === 0) {
      h.surgeProgress = Math.min(1, h.surgeProgress + 1 / LEVEL_1.surgeNeed);
      if (h.surgeProgress >= 1) {
        h.surgeLevel = 1;
        h.surgeTimer = LEVEL_1.surgeDuration;
        this.sound.playSurge(false);
        this.cb.onToast('ZŁOTA FALA! x2');
        this._spawnConfetti(h.x, h.y, 26);
      }
    } else if (h.surgeLevel === 1) {
      h.surgeTimer = Math.min(LEVEL_1.surgeDuration, h.surgeTimer + 0.55);
      if (h.combo >= LEVEL_1.doubleSurgeNeed) {
        h.surgeLevel = 2;
        h.surgeTimer = LEVEL_1.surgeDuration;
        this.sound.playSurge(true);
        this.cb.onToast('TĘCZOWA FALA! x3');
        this._spawnConfetti(h.x, h.y, 34);
      }
    } else {
      h.surgeTimer = Math.min(LEVEL_1.surgeDuration, h.surgeTimer + 0.4);
    }

    const mult = h.surgeLevel >= 2 ? 3 : h.surgeLevel === 1 ? 2 : 1;
    const pts = f.score * mult;
    h.score += pts;
    h.mass += f.mass;

    if (f.kind === 'origami') h.stats.origami++;
    else if (f.kind === 'angelfish' || f.kind === 'puffer') h.stats.medium++;
    else if (f.kind === 'barracuda') h.stats.large++;

    this.sound.playChomp(h.combo, f.tier >= 2);
    this._spawnConfetti(f.x, f.y, f.tier >= 2 ? 18 : 9);
    this._popup(f.x, f.y - 12, `+${pts}`, mult > 1 ? '#ffe066' : '#fffdf7', f.tier >= 2 ? 1.25 : 1);

    this._checkGrowthAndVictory();
  }

  _checkGrowthAndVictory() {
    const h = this.hero;
    const pct = h.mass / LEVEL_1.targetMass;

    for (let s = LEVEL_1.stages.length - 1; s >= 0; s--) {
      const cfg = LEVEL_1.stages[s];
      if (pct >= cfg.threshold && h.stage < cfg.stage) {
        h.stage = cfg.stage;
        h.targetWidth = cfg.heroWidth;
        h.hitboxR = cfg.hitboxR;
        h.maxSpeed = cfg.maxSpeed;
        h.squash = 1.42;
        h.invuln = Math.max(h.invuln, 1.5);
        this.sound.playGrow();
        this._spawnConfetti(h.x, h.y, 36);
        this.cb.onToast(cfg.stage === 2 ? 'ROŚNIESZ! ETAP 2 — ZJADAJ SKALARY!' : 'KRÓLOWA RAFY! ETAP 3 — ZJADAJ BARAKUDY!');
        break;
      }
    }

    if (pct >= 1.0 && this.mode === 'playing') {
      this.mode = 'celebrating';
      this.celebrateTimer = 1.25;
      this.sound.setPlaying(false);
      this.sound.playVictory();
      this._spawnConfetti(h.x, h.y, 55);
      this.cb.onToast('KRÓLOWA PAPIEROWEJ RAFY!');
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
      this._spawnConfetti(h.x, h.y, 16);
      this._popup(h.x, h.y - 26, 'TARCZA OCHRONIŁA!', '#7ef9ff', 1.15);
      return;
    }

    h.hearts--;
    h.heartsLost++;
    h.combo = 0;
    h.surgeLevel = 0;
    h.surgeProgress = 0;
    this.screenShake = 11;

    // Comic impact starburst right at collision so you ALWAYS clearly see what happened!
    const midX = (h.x + srcX) * 0.5;
    const midY = (h.y + srcY) * 0.5;
    this.impactBursts.push({ x: midX, y: midY, label: shortMsg, life: 0.95, maxLife: 0.95 });
    this._spawnConfetti(h.x, h.y, 22);

    if (h.hearts <= 0) {
      // Dramatic hit-stop + 1.55s dizzy belly-up defeat animation before Game Over screen!
      this.mode = 'dying';
      this.hitStop = 0.16;
      this.dyingTimer = 1.55;
      this.defeatCause = longCause || shortMsg;
      h.squash = 1.38;
      h.invuln = 0;
      this.sound.setPlaying(false);
      this.sound.playDefeat();
      this._emitHud();
      return;
    }

    h.invuln = 2.2;
    this.sound.playHurt();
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
            this._popup(h.x, h.y - 24, 'TARCZA!', '#7ef9ff', 1.1);
          } else {
            h.stunTimer = 1.45;
            h.invuln = 1.6;
            const ang = Math.atan2(h.y - j.y, h.x - j.x);
            h.vx = Math.cos(ang) * 260;
            h.vy = Math.sin(ang) * 220;
            this.sound.playZap();
            this._popup(h.x, h.y - 26, 'BZZZT! PARALIŻ!', '#e2c2ff', 1.15);
          }
        }
      }
    }
  }

  _updateClam(dt) {
    const c = this.clam;
    const h = this.hero;
    c.springVel += ((1 - c.spring) * 140 - c.springVel * 11) * dt;
    c.spring += c.springVel * dt;
    c.timer -= dt;

    if (c.state === 'closed' && c.timer <= 0) {
      c.state = 'open';
      c.timer = LEVEL_1.timers.clamOpenTime;
      c.pearlTaken = false;
      c.isGold = Math.random() < 0.28;
      c.spring = 1.24;
    } else if (c.state === 'open' && c.timer <= 0) {
      c.state = 'warning';
      c.timer = LEVEL_1.timers.clamWarnTime;
    } else if (c.state === 'warning' && c.timer <= 0) {
      c.state = 'closed';
      c.timer = LEVEL_1.timers.clamClosedTime;
      c.spring = 0.80;
      if (this.mode === 'playing') {
        this.sound.playClamSnap();
        if (Math.hypot(h.x - c.x, h.y - (c.y - 38)) < h.hitboxR + 30) {
          this._hurtHero(c.x, c.y - 40, 'KLAP! MAŁŻA!', 'Zatrzasnęła Cię Papierowa Małża!');
        }
      }
    }

    if (this.mode === 'playing' && (c.state === 'open' || c.state === 'warning') && !c.pearlTaken) {
      if (Math.hypot(h.x - c.x, h.y - (c.y - 42)) < h.hitboxR + 34) {
        c.pearlTaken = true;
        c.spring = 1.18;
        h.stats.pearls++;
        const pts = c.isGold ? 400 : 150;
        h.score += pts;
        h.mass += c.isGold ? 5.0 : 2.5;
        this.sound.playPearl(c.isGold);
        this._spawnConfetti(c.x, c.y - 45, c.isGold ? 30 : 18);
        this._popup(c.x, c.y - 72, c.isGold ? 'ZŁOTA PERŁA +400!' : 'PERŁA +150!', '#ffe066', 1.3);

        if (c.isGold) {
          h.surgeLevel = Math.max(1, h.surgeLevel);
          h.surgeTimer = LEVEL_1.surgeDuration;
          this.cb.onToast('ZŁOTA PERŁA! ZŁOTA FALA!');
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
      if (b.y < -45) {
        this.bonuses.splice(i, 1);
        continue;
      }
      if (this.mode === 'playing' && Math.hypot(h.x - b.x, h.y - b.y) < h.hitboxR + b.r) {
        this.bonuses.splice(i, 1);
        this.sound.playBonus();
        this._spawnConfetti(b.x, b.y, 18);
        if (b.kind === 'shield') {
          h.shield = true;
          this._popup(b.x, b.y - 16, 'TARCZA!', '#7ef9ff', 1.2);
          this.cb.onToast('TARCZA-BĄBELEK AKTYWNA!');
        } else if (b.kind === 'magnet') {
          h.magnetTimer = 6.5;
          this._popup(b.x, b.y - 16, 'MAGNES ORIGAMI!', '#ff8fa3', 1.2);
          this.cb.onToast('MAGNES NA ORIGAMI! (6s)');
        } else {
          h.score += 200;
          h.mass += 2.6;
          this._popup(b.x, b.y - 16, 'GWIAZDKA +200!', '#ffe066', 1.25);
          this._checkGrowthAndVictory();
        }
      }
    }
  }

  _emitHud() {
    const h = this.hero;
    const stageCfg = LEVEL_1.stages[h.stage - 1];
    this.cb.onHud({
      score: h.score,
      hearts: h.hearts,
      stageName: stageCfg.name,
      growthPct: Math.min(100, (h.mass / LEVEL_1.targetMass) * 100),
      surgePct: Math.min(100, h.surgeProgress * 100),
      surgeLevel: h.surgeLevel,
      combo: h.combo,
      shield: h.shield,
      magnetSec: Math.ceil(h.magnetTimer)
    });
  }
}

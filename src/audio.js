// Handcrafted Web Audio API Marimba Music + Tactile Craft SFX (100% offline)

export class SoundStudio {
  constructor() {
    this.ctx = null;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.musicTimer = 0;
    this.stepIdx = 0;
    this.playing = false;
    this.tempoMult = 1.0;
    this.theme = 'world1'; // 'world1' | 'world2'
  }

  setTheme(theme) {
    this.theme = theme || 'world1';
  }

  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setPlaying(active, surgeLevel = 0) {
    this.playing = active;
    this.tempoMult = surgeLevel >= 2 ? 1.42 : surgeLevel === 1 ? 1.24 : 1.0;
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    return this.musicEnabled;
  }

  toggleSfx() {
    this.sfxEnabled = !this.sfxEnabled;
    return this.sfxEnabled;
  }

  _tone(freq, endFreq, dur, type = 'triangle', vol = 0.08, delay = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t + dur);
    }
    gain.gain.setValueAtTime(0.0008, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  updateMusic(dt) {
    if (!this.playing || !this.musicEnabled || !this.ctx || this.ctx.state !== 'running') return;
    const stepDur = (this.theme === 'world4' ? 0.24 : this.theme === 'world3' ? 0.23 : this.theme === 'world2' ? 0.20 : 0.21) / this.tempoMult;
    this.musicTimer -= dt;
    if (this.musicTimer > 0) return;
    this.musicTimer += stepDur;

    // Celebratory Fever percussion groove during Golden (x2) & Rainbow (x3) Wave!
    if (this.tempoMult > 1.15) {
      const fv = this.stepIdx % 4;
      if (fv === 1 || fv === 3) {
        this._tone(fv === 3 ? 1760 : 1320, fv === 3 ? 1180 : 920, 0.028, 'triangle', 0.018);
      }
      if (this.tempoMult > 1.3 && fv === 2) {
        this._tone(2093, 2637, 0.055, 'sine', 0.013);
      }
    }

    if (this.theme === 'world4') {
      // Fairytale Royal Harp & Crystal Bells 3/4 Waltz (G-Major / Lydian 18-step cycle!)
      const harp = [
        392.0, 493.88, 587.33, 783.99, 659.25, 587.33,
        440.0, 587.33, 739.99, 880.0, 739.99, 587.33,
        392.0, 493.88, 659.25, 987.77, 880.0, 783.99
      ];
      const waltzBass = [
        196.0, 293.66, 293.66, 246.94, 329.63, 329.63,
        220.0, 293.66, 293.66, 146.83, 293.66, 293.66,
        196.0, 293.66, 293.66, 196.0, 246.94, 293.66
      ];
      const i = this.stepIdx % harp.length;
      this.stepIdx++;
      const m = harp[i];
      const pitch = this.tempoMult > 1.3 ? m * 1.122 : m;
      this._tone(pitch, pitch * 1.002, 0.26, 'triangle', 0.034);
      if (i % 3 === 0) {
        // Shimmering fairytale glockenspiel bell on beat 1 of each 3/4 bar
        this._tone(pitch * 2, pitch * 2.004, 0.24, 'sine', 0.015, 0.008);
      }
      const b = waltzBass[i];
      this._tone(b, b * 0.994, i % 3 === 0 ? 0.34 : 0.16, 'sine', i % 3 === 0 ? 0.036 : 0.020);
      return;
    }

    if (this.theme === 'world3') {
      // Ethereal Underwater Music-Box Celesta + Crystal Bell Chimes (E minor / pentatonic shimmer)
      const box = [659.25, 0, 783.99, 987.77, 1174.66, 0, 987.77, 783.99, 739.99, 0, 987.77, 880.0, 659.25, 0, 587.33, 0];
      const pad = [164.81, 0, 0, 0, 196.0, 0, 0, 0, 146.83, 0, 0, 0, 123.47, 0, 164.81, 0];
      const i = this.stepIdx % box.length;
      this.stepIdx++;
      const m = box[i];
      if (m > 0) {
        const pitch = this.tempoMult > 1.3 ? m * 1.122 : m;
        this._tone(pitch, pitch * 1.003, 0.28, 'sine', 0.032);
        this._tone(pitch * 2, pitch * 2.005, 0.14, 'sine', 0.011, 0.01);
      }
      const p = pad[i];
      if (p > 0) this._tone(p, p * 0.995, 0.42, 'sine', 0.028);
      if (i % 4 === 3) {
        const bell = (i === 7 || i === 15) ? 1975.53 : 1567.98;
        this._tone(bell, bell * 1.002, 0.18, 'sine', 0.012);
      }
      return;
    }

    if (this.theme === 'world2') {
      // Jaunty Pirate D-Dorian Kalimba + rhythmic Wooden Claves
      const kalimba = [293.66, 0, 349.23, 440.0, 523.25, 0, 440.0, 392.0, 349.23, 0, 329.63, 293.66, 392.0, 440.0, 523.25, 0];
      const bass = [146.83, 0, 0, 0, 174.61, 0, 0, 0, 130.81, 0, 0, 0, 164.81, 0, 146.83, 0];
      const i = this.stepIdx % kalimba.length;
      this.stepIdx++;
      const m = kalimba[i];
      if (m > 0) {
        const pitch = this.tempoMult > 1.3 ? m * 1.122 : m;
        this._tone(pitch, pitch * 0.996, 0.16, 'sine', 0.042);
        this._tone(pitch * 2, pitch * 1.99, 0.065, 'triangle', 0.016);
      }
      const b = bass[i];
      if (b > 0) this._tone(b, b * 0.98, 0.23, 'triangle', 0.036);
      // Syncopated wooden claves click on beats 2, 5, 7
      const beat = i % 8;
      if (beat === 2 || beat === 5 || beat === 7) {
        this._tone(1620, 1080, 0.026, 'sine', 0.024);
      }
      return;
    }

    const melody = [523.25, 0, 659.25, 587.33, 783.99, 0, 659.25, 523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 0, 659.25, 587.33];
    const bass = [130.81, 0, 0, 0, 196.0, 0, 0, 0, 146.83, 0, 0, 0, 196.0, 0, 164.81, 0];
    const i = this.stepIdx % melody.length;
    this.stepIdx++;

    const m = melody[i];
    if (m > 0) {
      const pitch = this.tempoMult > 1.3 ? m * 1.122 : m;
      this._tone(pitch, pitch * 0.995, 0.16, 'sine', 0.036);
      this._tone(pitch * 2, pitch * 1.99, 0.07, 'triangle', 0.014);
    }
    const b = bass[i];
    if (b > 0) {
      this._tone(b, b * 0.98, 0.22, 'triangle', 0.032);
    }
  }

  playChomp(combo = 1, isBig = false) {
    if (!this.sfxEnabled) return;
    this.unlock();
    const base = (isBig ? 270 : 390) + Math.min(combo, 10) * 40;
    this._tone(base, base * 1.55, 0.10, 'triangle', isBig ? 0.12 : 0.095);
    this._tone(base * 0.6, base * 0.9, 0.06, 'sine', 0.06, 0.02);
  }

  playDash() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(240, 560, 0.13, 'sine', 0.08);
    this._tone(620, 320, 0.09, 'triangle', 0.035, 0.02);
  }

  playGrow() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [392.0, 493.88, 587.33, 783.99, 1046.5].forEach((f, i) => {
      this._tone(f, f * 1.03, 0.22, 'triangle', 0.095, i * 0.06);
    });
  }

  playSurge(isRainbow = false) {
    if (!this.sfxEnabled) return;
    this.unlock();
    const notes = isRainbow ? [587.33, 739.99, 880, 1174.66, 1479.98] : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this._tone(f, f * 1.02, 0.28, 'sine', 0.09, i * 0.055));
  }

  playPearl(isGold = false) {
    if (!this.sfxEnabled) return;
    this.unlock();
    const notes = isGold ? [659.25, 880, 1046.5, 1318.5, 1567.98] : [659.25, 987.77, 1318.5];
    notes.forEach((f, i) => this._tone(f, f * 1.01, 0.30, 'sine', 0.09, i * 0.055));
  }

  playWarn() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(165, 145, 0.14, 'sawtooth', 0.055, 0);
    this._tone(165, 135, 0.18, 'sawtooth', 0.06, 0.17);
  }

  playPuff() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(180, 420, 0.14, 'sine', 0.09);
  }

  playZap() {
    if (!this.sfxEnabled) return;
    this.unlock();
    for (let i = 0; i < 4; i++) {
      this._tone(520 + (i % 2) * 260, 340, 0.06, 'square', 0.04, i * 0.055);
    }
  }

  playClamSnap() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(290, 95, 0.09, 'triangle', 0.11);
  }

  playHurt() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(280, 95, 0.24, 'sawtooth', 0.08);
    this._tone(190, 75, 0.26, 'triangle', 0.09, 0.04);
  }

  playDefeat() {
    if (!this.sfxEnabled) return;
    this.unlock();
    // Comical descending cartoon slide + sad marimba cadence
    this._tone(340, 120, 0.28, 'sawtooth', 0.075, 0);
    [392.0, 349.23, 311.13, 261.63].forEach((f, i) => {
      this._tone(f, f * 0.94, i === 3 ? 0.45 : 0.20, 'triangle', 0.085, 0.18 + i * 0.18);
    });
  }

  playBonus() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [523.25, 659.25, 987.77].forEach((f, i) => this._tone(f, f * 1.03, 0.20, 'sine', 0.085, i * 0.05));
  }

  playCrabSnap() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(420, 190, 0.055, 'triangle', 0.08, 0);
    this._tone(480, 220, 0.055, 'triangle', 0.08, 0.075);
  }

  playCurrentSwoosh() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(260, 620, 0.24, 'sine', 0.055, 0);
    this._tone(390, 780, 0.22, 'triangle', 0.035, 0.05);
  }

  playChestOpen() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(220, 310, 0.12, 'triangle', 0.08, 0);
    [587.33, 783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => {
      this._tone(f, f * 1.02, 0.24, 'sine', 0.075, 0.08 + i * 0.048);
    });
  }

  playButtonPickup() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(880, 1318.5, 0.11, 'sine', 0.085, 0);
  }

  playBuyCraft() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this._tone(f, f * 1.02, 0.16, 'triangle', 0.09, i * 0.055);
    });
  }

  playBadgeUnlock() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      this._tone(f, f * 1.01, 0.24, 'sine', 0.09, i * 0.07);
    });
  }

  playWaveUp() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [440, 554.37, 659.25, 880].forEach((f, i) => {
      this._tone(f, f * 1.02, 0.20, 'triangle', 0.085, i * 0.065);
    });
  }

  playMineBoom() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(160, 42, 0.34, 'sawtooth', 0.12, 0);
    this._tone(240, 58, 0.28, 'triangle', 0.11, 0.03);
    this._tone(520, 180, 0.14, 'square', 0.05, 0.02);
  }

  playEelLunge() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(260, 640, 0.14, 'sawtooth', 0.065, 0);
    this._tone(520, 210, 0.12, 'triangle', 0.07, 0.08);
  }

  playInkPuff() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(190, 88, 0.22, 'sine', 0.08, 0);
    this._tone(310, 140, 0.18, 'triangle', 0.05, 0.04);
  }

  playInkClear() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [440, 659.25, 987.77].forEach((f, i) => this._tone(f, f * 1.06, 0.15, 'sine', 0.08, i * 0.04));
  }

  playFireflyChime() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(1046.5, 1318.5, 0.14, 'sine', 0.065, 0);
    this._tone(1567.98, 1975.53, 0.18, 'sine', 0.045, 0.035);
  }

  playAnglerSnap() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(210, 82, 0.13, 'sawtooth', 0.08, 0);
    this._tone(340, 140, 0.09, 'triangle', 0.075, 0.04);
  }

  playAuroraSwell() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => {
      this._tone(f, f * 1.015, 0.34, 'sine', 0.065, i * 0.048);
    });
  }

  playSwordDash() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(980, 1860, 0.14, 'triangle', 0.075, 0);
    this._tone(620, 320, 0.16, 'sawtooth', 0.045, 0.03);
  }

  playEmpressAscend() {
    if (!this.sfxEnabled) return;
    this.unlock();
    [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => {
      this._tone(f, f * 1.01, 0.38, 'triangle', 0.095, i * 0.065);
      this._tone(f * 2, f * 2.01, 0.22, 'sine', 0.035, i * 0.065 + 0.015);
    });
  }

  playGrandFinaleFanfare() {
    if (!this.sfxEnabled) return;
    this.unlock();
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5, 1567.98];
    fanfare.forEach((f, i) => {
      const dur = i === fanfare.length - 1 ? 0.85 : 0.24;
      this._tone(f, f * 1.008, dur, 'triangle', 0.105, i * 0.095);
      this._tone(f * 0.5, f * 0.5, dur, 'sine', 0.05, i * 0.095);
    });
  }

  playNearMiss() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(820, 1480, 0.095, 'sine', 0.075, 0);
    this._tone(1568, 2093, 0.12, 'triangle', 0.045, 0.03);
  }

  playPageFlip() {
    if (!this.sfxEnabled) return;
    this.unlock();
    this._tone(360, 740, 0.075, 'triangle', 0.045, 0);
    this._tone(620, 410, 0.065, 'sine', 0.032, 0.04);
  }

  playVictory() {
    if (!this.sfxEnabled) return;
    this.unlock();
    const notes = [523.25, 587.33, 659.25, 783.99, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this._tone(f, f * 1.01, i === 6 ? 0.55 : 0.18, 'triangle', 0.10, i * 0.095));
  }
}

// Entry point for Papierowa Rafa — Poziom 1 (PWA + Standalone Build)

import { LOGICAL_W, LOGICAL_H } from './levels/level1.js';
import { SoundStudio } from './audio.js';
import { InputController } from './input.js';
import { ReefWorld } from './entities.js';
import { PapercraftRenderer } from './renderer.js';
import { setupPwaUpdates, APP_VERSION } from './pwa-update.js';

const BEST_SCORE_KEY = 'papierowa_rafa_l1_best_v1';

const DEFAULT_ASSETS = {
  paper_bg: './assets/paper_bg.webp',
  paper_hero: './assets/paper_hero.webp',
  paper_shark: './assets/paper_shark.webp',
  paper_origami_pink: './assets/paper_origami_pink.webp',
  paper_origami_yellow: './assets/paper_origami_yellow.webp',
  paper_origami_mint: './assets/paper_origami_mint.webp',
  paper_origami_lavender: './assets/paper_origami_lavender.webp',
  paper_angelfish: './assets/paper_angelfish.webp',
  paper_barracuda: './assets/paper_barracuda.webp',
  paper_puffer_calm: './assets/paper_puffer_calm.webp',
  paper_puffer_puff: './assets/paper_puffer_puff.webp',
  paper_jellyfish: './assets/paper_jellyfish.webp',
  paper_clam_open: './assets/paper_clam_open.webp',
  paper_clam_closed: './assets/paper_clam_closed.webp',
  paper_icon: './assets/paper_icon.webp'
};

function getBestScore() {
  try {
    return parseInt(localStorage.getItem(BEST_SCORE_KEY) || '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score) {
  const best = Math.max(getBestScore(), score);
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(best));
  } catch {
    // ignore restricted storage
  }
  return best;
}

export function bootGame(embeddedAssets = null) {
  const assets = embeddedAssets || DEFAULT_ASSETS;

  const canvas = document.getElementById('gameCanvas');
  const hudTop = document.getElementById('hudTop');
  const hudHearts = document.getElementById('hudHearts');
  const hudScore = document.getElementById('hudScore');
  const hudStageName = document.getElementById('hudStageName');
  const hudSurgeText = document.getElementById('hudSurgeText');
  const hudGrowthFill = document.getElementById('hudGrowthFill');
  const hudSurgeFill = document.getElementById('hudSurgeFill');
  const hudActiveBuffs = document.getElementById('hudActiveBuffs');
  const bannerToast = document.getElementById('bannerToast');
  const touchJoyBase = document.getElementById('touchJoyBase');
  const touchJoyKnob = document.getElementById('touchJoyKnob');
  const touchDashBtn = document.getElementById('touchDashBtn');

  let world = null;
  let input = null;

  function setTouchControlsActive(active) {
    touchJoyBase.classList.toggle('active-play', active);
    touchDashBtn.classList.toggle('active-play', active);
    if (!active && input) input.resetTouchJoystick();
  }

  const overlayTitle = document.getElementById('overlayTitle');
  const overlayPause = document.getElementById('overlayPause');
  const overlayEnd = document.getElementById('overlayEnd');
  const titleBestScore = document.getElementById('titleBestScore');
  const titleIcon = document.getElementById('titleIcon');

  if (titleIcon && assets.paper_icon) titleIcon.src = assets.paper_icon;
  if (titleBestScore) titleBestScore.textContent = String(getBestScore());

  const sound = new SoundStudio();
  const renderer = new PapercraftRenderer(canvas, assets);

  let toastTimer = null;
  function showToast(msg) {
    bannerToast.textContent = msg;
    bannerToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => bannerToast.classList.remove('show'), 2200);
  }

  // Automatic PWA update lifecycle (skipped in embedded single-file preview)
  const versionBadge = document.getElementById('appVersionBadge');
  const checkUpdateBtn = document.getElementById('btnCheckUpdate');
  if (!embeddedAssets) {
    setupPwaUpdates({
      bannerEl: document.getElementById('updateBanner'),
      applyBtn: document.getElementById('btnApplyUpdate'),
      dismissBtn: document.getElementById('btnDismissUpdate'),
      checkBtn: checkUpdateBtn,
      versionEl: versionBadge,
      onToast: showToast
    });
  } else {
    if (versionBadge) versionBadge.textContent = `v${APP_VERSION}`;
    if (checkUpdateBtn) checkUpdateBtn.style.display = 'none';
  }

  function showEndModal(isVictory, data) {
    const best = saveBestScore(data.score);
    if (titleBestScore) titleBestScore.textContent = String(best);
    document.getElementById('endTitle').textContent = isVictory ? 'Poziom 1 Ukończony!' : 'Koniec Przygody!';
    document.getElementById('endStars').textContent = isVictory
      ? ('⭐'.repeat(data.stars) + '☆'.repeat(3 - data.stars))
      : '💫🐠💫';
    document.getElementById('endSubtitle').textContent = isVictory
      ? (data.stars === 3 ? 'Absolutna Królowa Papierowej Rafy!' : 'Świetne pływanie! Spróbuj zdobyć 3 gwiazdki!')
      : (data.causeText || 'Rafa była dziś groźna — spróbuj jeszcze raz!');
    document.getElementById('statScore').textContent = String(data.score);
    document.getElementById('statBest').textContent = String(best);
    document.getElementById('statOrigami').textContent = String(data.stats.origami);
    document.getElementById('statMedium').textContent = String(data.stats.medium);
    document.getElementById('statLarge').textContent = String(data.stats.large);
    document.getElementById('statPearls').textContent = `${data.stats.pearls} / x${data.maxCombo}`;
    overlayEnd.classList.remove('hidden');
    setTouchControlsActive(false);
  }

  world = new ReefWorld(sound, {
    onToast: showToast,
    onHud(h) {
      hudHearts.textContent = '♥'.repeat(Math.max(0, h.hearts)) + '♡'.repeat(Math.max(0, 3 - h.hearts));
      hudScore.textContent = String(h.score);
      hudStageName.textContent = h.stageName;
      hudGrowthFill.style.width = `${h.growthPct.toFixed(1)}%`;
      hudSurgeFill.style.width = `${h.surgePct.toFixed(1)}%`;
      hudSurgeText.textContent = h.surgeLevel >= 2
        ? 'TĘCZOWA FALA x3!'
        : h.surgeLevel === 1
          ? 'ZŁOTA FALA x2!'
          : (h.combo > 1 ? `KOMBO x${h.combo}` : 'ZŁOTA FALA');

      const buffs = [];
      if (h.shield) buffs.push('<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#8ef5ff;">🛡️ Tarcza</span>');
      if (h.magnetSec > 0) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#ffd6e4;">🧲 ${h.magnetSec}s</span>`);
      hudActiveBuffs.innerHTML = buffs.join('');
    },
    onVictory: (data) => showEndModal(true, data),
    onGameOver: (data) => showEndModal(false, data)
  });

  function startLevel() {
    sound.unlock();
    overlayTitle.classList.add('hidden');
    overlayPause.classList.add('hidden');
    overlayEnd.classList.add('hidden');
    hudTop.style.display = 'flex';
    setTouchControlsActive(true);
    syncViewport();
    world.reset('playing');
    showToast('POZIOM 1: ZJADAJ ORIGAMI!');
  }

  function togglePause() {
    if (world.mode === 'playing') {
      world.mode = 'paused';
      sound.setPlaying(false);
      overlayPause.classList.remove('hidden');
      setTouchControlsActive(false);
    } else if (world.mode === 'paused') {
      world.mode = 'playing';
      overlayPause.classList.add('hidden');
      setTouchControlsActive(true);
    }
  }

  input = new InputController(
    canvas,
    LOGICAL_W,
    LOGICAL_H,
    { joyBase: touchJoyBase, joyKnob: touchJoyKnob, dashBtn: touchDashBtn },
    () => world.triggerDash(),
    togglePause
  );

  function syncViewport() {
    const appEl = document.getElementById('app');
    const cw = Math.max(320, appEl.clientWidth || window.innerWidth);
    const ch = Math.max(240, appEl.clientHeight || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let logW, logH;
    if (cw >= ch) {
      logH = 720;
      logW = Math.round(Math.max(880, Math.min(1640, 720 * (cw / ch))));
    } else {
      logW = 720;
      logH = Math.round(Math.max(820, Math.min(1560, 720 * (ch / cw))));
    }

    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    renderer.ctx.setTransform(canvas.width / logW, 0, 0, canvas.height / logH, 0, 0);
    world.resize(logW, logH);
    input.resize(logW, logH);
  }

  window.addEventListener('resize', syncViewport);
  window.addEventListener('orientationchange', () => setTimeout(syncViewport, 120));
  syncViewport();
  world.reset('title');

  document.getElementById('btnPlay').addEventListener('click', startLevel);
  document.getElementById('btnResume').addEventListener('click', togglePause);
  document.getElementById('btnPauseRestart').addEventListener('click', startLevel);
  document.getElementById('btnPlayAgain').addEventListener('click', startLevel);
  document.getElementById('btnBackMenu').addEventListener('click', () => {
    overlayEnd.classList.add('hidden');
    hudTop.style.display = 'none';
    setTouchControlsActive(false);
    world.reset('title');
    overlayTitle.classList.remove('hidden');
  });
  document.getElementById('btnPause').addEventListener('click', togglePause);

  document.getElementById('btnToggleMusic').addEventListener('click', (e) => {
    sound.unlock();
    const on = sound.toggleMusic();
    e.currentTarget.textContent = on ? '🎵' : '🔇';
    e.currentTarget.style.opacity = on ? '1' : '0.55';
  });
  document.getElementById('btnToggleSfx').addEventListener('click', (e) => {
    sound.unlock();
    const on = sound.toggleSfx();
    e.currentTarget.textContent = on ? '🔊' : '🔈';
    e.currentTarget.style.opacity = on ? '1' : '0.55';
  });
  document.getElementById('btnToggleStopMotion').addEventListener('click', (e) => {
    renderer.stopMotion = !renderer.stopMotion;
    e.currentTarget.style.background = renderer.stopMotion ? 'rgba(234, 120, 40, 0.92)' : '';
    showToast(renderer.stopMotion ? 'TRYB STOP-MOTION (15 FPS)' : 'TRYB PŁYNNY (60 FPS)');
  });

  let lastTs = performance.now();
  function loop(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    const sample = input.sample();
    world.update(dt, sample);
    renderer.render(world, input);
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}

if (typeof window !== 'undefined' && !window.__SKIP_AUTO_BOOT__) {
  bootGame(window.__EMBEDDED_ASSETS__ || null);
}

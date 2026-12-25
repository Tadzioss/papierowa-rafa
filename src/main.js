// Entry point for Papierowa Rafa — World 1 (Levels 1–3, Campaign Map, Persistent Save, PWA + Standalone Build)

import { LOGICAL_W, LOGICAL_H, WORLD_1_LEVELS, getLevelById } from './levels/world1.js';
import { SaveStore } from './storage.js';
import { SoundStudio } from './audio.js';
import { InputController } from './input.js';
import { ReefWorld } from './entities.js';
import { PapercraftRenderer } from './renderer.js';
import { setupPwaUpdates, APP_VERSION } from './pwa-update.js';

const DEFAULT_ASSETS = {
  paper_bg: './assets/paper_bg.webp',
  paper_hero: './assets/paper_hero.webp',
  paper_shark: './assets/paper_shark.webp',
  paper_hammerhead: './assets/paper_hammerhead.webp',
  paper_crab: './assets/paper_crab.webp',
  paper_chest_closed: './assets/paper_chest_closed.webp',
  paper_chest_open: './assets/paper_chest_open.webp',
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

export function bootGame(embeddedAssets = null) {
  const assets = embeddedAssets || DEFAULT_ASSETS;
  const store = new SaveStore();

  const canvas = document.getElementById('gameCanvas');
  const hudTop = document.getElementById('hudTop');
  const hudLevelBadge = document.getElementById('hudLevelBadge');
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

  const overlayTitle = document.getElementById('overlayTitle');
  const overlayPause = document.getElementById('overlayPause');
  const overlayEnd = document.getElementById('overlayEnd');
  const titleIcon = document.getElementById('titleIcon');
  const walletStars = document.getElementById('walletStars');
  const walletButtons = document.getElementById('walletButtons');
  const campaignMap = document.getElementById('campaignMap');
  const settingsDrawer = document.getElementById('settingsDrawer');
  const btnToggleSettings = document.getElementById('btnToggleSettings');
  const btnPrefHaptics = document.getElementById('btnPrefHaptics');
  const btnPrefLeftHanded = document.getElementById('btnPrefLeftHanded');
  const btnPauseHaptics = document.getElementById('btnPauseHaptics');
  const btnPauseLeftHanded = document.getElementById('btnPauseLeftHanded');
  const pauseLevelSub = document.getElementById('pauseLevelSub');
  const btnNextLevel = document.getElementById('btnNextLevel');
  const btnPlayAgain = document.getElementById('btnPlayAgain');

  const btnToggleMusic = document.getElementById('btnToggleMusic');
  const btnToggleSfx = document.getElementById('btnToggleSfx');
  const btnToggleStopMotion = document.getElementById('btnToggleStopMotion');

  if (titleIcon && assets.paper_icon) titleIcon.src = assets.paper_icon;

  const sound = new SoundStudio();
  sound.musicEnabled = store.data.prefs.music !== false;
  sound.sfxEnabled = store.data.prefs.sfx !== false;

  const renderer = new PapercraftRenderer(canvas, assets);
  renderer.stopMotion = !!store.data.prefs.stopMotion;

  let world = null;
  let input = null;
  let currentLevelId = 'level1';
  let pendingNextLevelId = null;

  function setTouchControlsActive(active) {
    touchJoyBase.classList.toggle('active-play', active);
    touchDashBtn.classList.toggle('active-play', active);
    if (!active && input) input.resetTouchJoystick();
  }

  let toastTimer = null;
  function showToast(msg) {
    bannerToast.textContent = msg;
    bannerToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => bannerToast.classList.remove('show'), 2300);
  }

  function syncPrefsUI() {
    const p = store.data.prefs;
    document.body.classList.toggle('left-handed', !!p.leftHanded);

    const hapText = `📳 Wibracje: ${p.haptics ? 'WŁ' : 'WYŁ'}`;
    const leftText = `✋ Układ leworęczny: ${p.leftHanded ? 'WŁ' : 'WYŁ'}`;
    const leftShort = `✋ Leworęczny: ${p.leftHanded ? 'WŁ' : 'WYŁ'}`;

    if (btnPrefHaptics) {
      btnPrefHaptics.textContent = hapText;
      btnPrefHaptics.classList.toggle('active', !!p.haptics);
    }
    if (btnPauseHaptics) {
      btnPauseHaptics.textContent = hapText;
      btnPauseHaptics.classList.toggle('active', !!p.haptics);
    }
    if (btnPrefLeftHanded) {
      btnPrefLeftHanded.textContent = leftText;
      btnPrefLeftHanded.classList.toggle('active', !!p.leftHanded);
    }
    if (btnPauseLeftHanded) {
      btnPauseLeftHanded.textContent = leftShort;
      btnPauseLeftHanded.classList.toggle('active', !!p.leftHanded);
    }

    if (btnToggleMusic) {
      btnToggleMusic.textContent = sound.musicEnabled ? '🎵' : '🔇';
      btnToggleMusic.style.opacity = sound.musicEnabled ? '1' : '0.55';
    }
    if (btnToggleSfx) {
      btnToggleSfx.textContent = sound.sfxEnabled ? '🔊' : '🔈';
      btnToggleSfx.style.opacity = sound.sfxEnabled ? '1' : '0.55';
    }
    if (btnToggleStopMotion) {
      btnToggleStopMotion.style.background = renderer.stopMotion ? 'rgba(234, 120, 40, 0.92)' : '';
    }
  }

  function toggleHapticsPref() {
    const next = !store.data.prefs.haptics;
    store.setPref('haptics', next);
    syncPrefsUI();
    if (next) store.vibrate(18);
    showToast(next ? 'WIBRACJE WŁĄCZONE' : 'WIBRACJE WYŁĄCZONE');
  }

  function toggleLeftHandedPref() {
    const next = !store.data.prefs.leftHanded;
    store.setPref('leftHanded', next);
    syncPrefsUI();
    store.vibrate(14);
    showToast(next ? 'UKŁAD LEWORĘCZNY: JOYSTICK PO PRAWEJ' : 'UKŁAD STANDARDOWY: JOYSTICK PO LEWEJ');
  }

  function renderCampaignHub() {
    if (walletStars) walletStars.textContent = `${store.getTotalStars()}/${store.getMaxStars()}`;
    if (walletButtons) walletButtons.textContent = String(store.data.buttons || 0);
    if (!campaignMap) return;

    campaignMap.innerHTML = '';
    for (const lv of WORLD_1_LEVELS) {
      const progress = store.getLevel(lv.id);
      const locked = !progress.unlocked;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `level-card${locked ? ' locked' : ''}${progress.completed ? ' completed' : ''}`;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-disabled', locked ? 'true' : 'false');

      const starsStr = locked
        ? '🔒'
        : ('⭐'.repeat(progress.stars || 0) + '☆'.repeat(3 - (progress.stars || 0)));

      const chipsHtml = lv.badges
        .map((b) => `<span class="level-chip">${b}</span>`)
        .join('');

      const bestText = locked
        ? `Ukończ Poziom ${lv.num - 1}`
        : progress.bestScore > 0
          ? `Rekord: ${progress.bestScore}`
          : 'Nowy poziom';

      const ctaText = locked
        ? '🔒 Zablok.'
        : progress.completed
          ? '↻ Zagraj'
          : '▶ Zagraj';

      card.innerHTML = `
        <div>
          <div class="level-card-top">
            <span class="level-num-pill">Poziom ${lv.num}</span>
            <span class="level-stars">${starsStr}</span>
          </div>
          <h3 class="level-name" style="margin-top:6px;">${lv.shortName}</h3>
          <p class="level-desc" style="margin-top:4px;">${lv.tagline}</p>
        </div>
        <div>
          <div class="level-chips">${chipsHtml}</div>
          <div class="level-card-footer">
            <span class="level-best">${bestText}</span>
            <span class="level-play-tag">${ctaText}</span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (locked) {
          store.vibrate([15, 20, 15]);
          showToast(`UKOŃCZ NAJPIERW POZIOM ${lv.num - 1}!`);
          return;
        }
        startLevel(lv.id);
      });

      campaignMap.appendChild(card);
    }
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
    const lv = getLevelById(data.levelId || currentLevelId);
    const earned = data.buttonsEarned || 0;
    const best = store.recordRun(
      lv.id,
      data.score,
      isVictory,
      isVictory ? data.stars : 0,
      earned,
      data.nextLevelId || null
    );
    renderCampaignHub();

    document.getElementById('endTitle').textContent = isVictory
      ? `Poziom ${lv.num} Ukończony!`
      : 'Koniec Przygody!';

    document.getElementById('endStars').textContent = isVictory
      ? ('⭐'.repeat(data.stars) + '☆'.repeat(3 - data.stars))
      : '💫🐠💫';

    if (isVictory) {
      if (!data.nextLevelId) {
        document.getElementById('endSubtitle').textContent = data.stars === 3
          ? 'Mistrzyni całego Świata 1! Perfekcyjny wynik!'
          : 'Ukończyłeś wszystkie 3 poziomy Słonecznej Rafy!';
      } else {
        document.getElementById('endSubtitle').textContent = data.stars === 3
          ? 'Absolutna Królowa Rafy! Odblokowano kolejny poziom!'
          : 'Świetne pływanie! Kolejny poziom jest już otwarty!';
      }
    } else {
      document.getElementById('endSubtitle').textContent =
        data.causeText || 'Rafa była dziś groźna — spróbuj jeszcze raz!';
    }

    document.getElementById('statScore').textContent = String(data.score);
    document.getElementById('statBest').textContent = String(best);
    document.getElementById('statButtons').textContent = `+${earned}`;
    document.getElementById('statOrigami').textContent = String(data.stats.origami);
    document.getElementById('statMedium').textContent = String(data.stats.medium);
    document.getElementById('statLarge').textContent = String(data.stats.large);
    document.getElementById('statPearls').textContent = `${data.stats.pearls} / x${data.maxCombo}`;

    pendingNextLevelId = isVictory && data.nextLevelId ? data.nextLevelId : null;
    if (btnNextLevel) {
      if (pendingNextLevelId) {
        const nextLv = getLevelById(pendingNextLevelId);
        btnNextLevel.textContent = `▶ Poziom ${nextLv.num}: ${nextLv.shortName}`;
        btnNextLevel.classList.remove('hidden');
        if (btnPlayAgain) btnPlayAgain.classList.add('secondary');
      } else {
        btnNextLevel.classList.add('hidden');
        if (btnPlayAgain) btnPlayAgain.classList.remove('secondary');
      }
    }

    overlayEnd.classList.remove('hidden');
    setTouchControlsActive(false);
  }

  world = new ReefWorld(sound, store, {
    onToast: showToast,
    onHud(h) {
      if (hudLevelBadge) hudLevelBadge.textContent = `P${h.levelNum || 1}`;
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
      if (h.inCurrent) buffs.push('<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#fff2a8;">💨 Prąd!</span>');
      hudActiveBuffs.innerHTML = buffs.join('');
    },
    onVictory: (data) => showEndModal(true, data),
    onGameOver: (data) => showEndModal(false, data)
  });

  function startLevel(levelId = currentLevelId) {
    const lv = getLevelById(levelId);
    currentLevelId = lv.id;
    sound.unlock();
    overlayTitle.classList.add('hidden');
    overlayPause.classList.add('hidden');
    overlayEnd.classList.add('hidden');
    hudTop.style.display = 'flex';
    setTouchControlsActive(true);
    syncViewport();
    world.reset('playing', lv);
    if (pauseLevelSub) pauseLevelSub.textContent = `${lv.title} — chwila oddechu na rafie.`;
    showToast(lv.introToast);
  }

  function returnToMap() {
    sound.setPlaying(false);
    overlayPause.classList.add('hidden');
    overlayEnd.classList.add('hidden');
    hudTop.style.display = 'none';
    setTouchControlsActive(false);
    world.reset('title', getLevelById(currentLevelId));
    renderCampaignHub();
    overlayTitle.classList.remove('hidden');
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

  syncPrefsUI();
  syncViewport();
  world.reset('title', WORLD_1_LEVELS[0]);
  renderCampaignHub();

  if (btnToggleSettings && settingsDrawer) {
    btnToggleSettings.addEventListener('click', () => {
      const open = settingsDrawer.classList.toggle('hidden') === false;
      btnToggleSettings.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  if (btnPrefHaptics) btnPrefHaptics.addEventListener('click', toggleHapticsPref);
  if (btnPauseHaptics) btnPauseHaptics.addEventListener('click', toggleHapticsPref);
  if (btnPrefLeftHanded) btnPrefLeftHanded.addEventListener('click', toggleLeftHandedPref);
  if (btnPauseLeftHanded) btnPauseLeftHanded.addEventListener('click', toggleLeftHandedPref);

  document.getElementById('btnResume').addEventListener('click', togglePause);
  document.getElementById('btnPauseRestart').addEventListener('click', () => startLevel(currentLevelId));
  document.getElementById('btnPauseMap').addEventListener('click', returnToMap);
  if (btnNextLevel) {
    btnNextLevel.addEventListener('click', () => {
      if (pendingNextLevelId) startLevel(pendingNextLevelId);
    });
  }
  if (btnPlayAgain) btnPlayAgain.addEventListener('click', () => startLevel(currentLevelId));
  document.getElementById('btnBackMenu').addEventListener('click', returnToMap);
  document.getElementById('btnPause').addEventListener('click', togglePause);

  btnToggleMusic.addEventListener('click', () => {
    sound.unlock();
    const on = sound.toggleMusic();
    store.setPref('music', on);
    syncPrefsUI();
  });
  btnToggleSfx.addEventListener('click', () => {
    sound.unlock();
    const on = sound.toggleSfx();
    store.setPref('sfx', on);
    syncPrefsUI();
  });
  btnToggleStopMotion.addEventListener('click', () => {
    renderer.stopMotion = !renderer.stopMotion;
    store.setPref('stopMotion', renderer.stopMotion);
    syncPrefsUI();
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

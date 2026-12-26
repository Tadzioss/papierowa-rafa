// Entry point for Paper Reef / Papierowa Rafa — Bilingual PL/EN, 18 Workshop Accessories, 66 Badges, Endless 2.0 & PWA v2.4.0

import { tr, getLang, setLang, resolveLang, tWorld, tLevel, tHero, tAccessory, tAtlas, tBadge, tCraftRank, applyStaticI18n } from './i18n.js';
import { LOGICAL_W, LOGICAL_H, ENDLESS_CONFIG } from './levels/world1.js';
import { WORLDS_META, findLevelById } from './levels/world4.js';
import { HERO_SKINS, ACCESSORIES, ATLAS_SPECIES, BADGES, getHeroById, getAccessoryById, getBadgeById, isAccessoryUnlocked, getCraftRank } from './meta.js';
import { SaveStore } from './storage.js';
import { SoundStudio } from './audio.js';
import { InputController } from './input.js';
import { drawArticulatedFish } from './animator.js';
import { ReefWorld } from './entities.js';
import { PapercraftRenderer } from './renderer.js';
import { setupPwaUpdates, APP_VERSION } from './pwa-update.js';

const DEFAULT_ASSETS = {
  paper_bg: './assets/paper_bg.webp',
  paper_bg_world2: './assets/paper_bg_world2.webp',
  paper_bg_world3: './assets/paper_bg_world3.webp',
  paper_bg_world4: './assets/paper_bg_world4.webp',
  paper_map_world1: './assets/paper_map_world1.webp',
  paper_map_world2: './assets/paper_map_world2.webp',
  paper_map_world3: './assets/paper_map_world3.webp',
  paper_map_world4: './assets/paper_map_world4.webp',
  paper_hero: './assets/paper_hero.webp',
  paper_hero_betta: './assets/paper_hero_betta.webp',
  paper_hero_whale: './assets/paper_hero_whale.webp',
  paper_hero_bead: './assets/paper_hero_bead.webp',
  paper_hero_ninja: './assets/paper_hero_ninja.webp',
  paper_shark: './assets/paper_shark.webp',
  paper_hammerhead: './assets/paper_hammerhead.webp',
  paper_crab: './assets/paper_crab.webp',
  paper_chest_closed: './assets/paper_chest_closed.webp',
  paper_chest_open: './assets/paper_chest_open.webp',
  paper_eel: './assets/paper_eel.webp',
  paper_mine: './assets/paper_mine.webp',
  paper_manta: './assets/paper_manta.webp',
  paper_octopus: './assets/paper_octopus.webp',
  paper_firefly: './assets/paper_firefly.webp',
  paper_angler: './assets/paper_angler.webp',
  paper_glow_jelly: './assets/paper_glow_jelly.webp',
  paper_koi: './assets/paper_koi.webp',
  paper_lace_jelly: './assets/paper_lace_jelly.webp',
  paper_swordfish: './assets/paper_swordfish.webp',
  paper_shark_king: './assets/paper_shark_king.webp',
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

  // Auto-detect device language (PL on Polish devices, EN elsewhere), respecting explicit user choice!
  setLang(resolveLang(store.data.prefs.lang));
  applyStaticI18n();

  const canvas = document.getElementById('gameCanvas');
  const hudTop = document.getElementById('hudTop');
  const hudLevelBadge = document.getElementById('hudLevelBadge');
  const hudHearts = document.getElementById('hudHearts');
  const hudScore = document.getElementById('hudScore');
  const hudStageName = document.getElementById('hudStageName');
  const hudSurgeText = document.getElementById('hudSurgeText');
  const hudGrowthFill = document.getElementById('hudGrowthFill');
  const growthMarker1 = document.getElementById('growthMarker1');
  const growthMarker2 = document.getElementById('growthMarker2');
  const growthMarker3 = document.getElementById('growthMarker3');
  const hudSurgeFill = document.getElementById('hudSurgeFill');
  const hudActiveBuffs = document.getElementById('hudActiveBuffs');
  const bannerToast = document.getElementById('bannerToast');
  const touchJoyBase = document.getElementById('touchJoyBase');
  const touchJoyKnob = document.getElementById('touchJoyKnob');
  const touchDashBtn = document.getElementById('touchDashBtn');

  const overlayTitle = document.getElementById('overlayTitle');
  const overlayWorkshop = document.getElementById('overlayWorkshop');
  const overlayAtlas = document.getElementById('overlayAtlas');
  const overlayEndless = document.getElementById('overlayEndless');
  const overlayPause = document.getElementById('overlayPause');
  const overlayEnd = document.getElementById('overlayEnd');
  const overlayCredits = document.getElementById('overlayCredits');

  const titleIcon = document.getElementById('titleIcon');
  const hubWorldSubtitle = document.getElementById('hubWorldSubtitle');
  const btnWorld1 = document.getElementById('btnWorld1');
  const btnWorld2 = document.getElementById('btnWorld2');
  const btnWorld3 = document.getElementById('btnWorld3');
  const btnWorld4 = document.getElementById('btnWorld4');
  const w1TabLabel = document.getElementById('w1TabLabel');
  const w2TabLabel = document.getElementById('w2TabLabel');
  const w3TabLabel = document.getElementById('w3TabLabel');
  const w4TabLabel = document.getElementById('w4TabLabel');
  const w1StarsChip = document.getElementById('w1StarsChip');
  const w2StarsChip = document.getElementById('w2StarsChip');
  const w3StarsChip = document.getElementById('w3StarsChip');
  const w4StarsChip = document.getElementById('w4StarsChip');
  const reefMapStage = document.getElementById('reefMapStage');
  const reefMapImg = document.getElementById('reefMapImg');
  const mapHeroPin = document.getElementById('mapHeroPin');
  const mapHeroPinImg = document.getElementById('mapHeroPinImg');
  const mapNodesLayer = document.getElementById('mapNodesLayer');
  const mapTrailShadow1 = document.getElementById('mapTrailShadow1');
  const mapTrail1 = document.getElementById('mapTrail1');
  const mapTrailShadow2 = document.getElementById('mapTrailShadow2');
  const mapTrail2 = document.getElementById('mapTrail2');
  const dockTitle = document.getElementById('dockTitle');
  const dockBest = document.getElementById('dockBest');
  const dockDesc = document.getElementById('dockDesc');
  const dockChips = document.getElementById('dockChips');
  const btnPlaySelected = document.getElementById('btnPlaySelected');

  const walletStars = document.getElementById('walletStars');
  const walletButtons = document.getElementById('walletButtons');
  const hubBadgeCount = document.getElementById('hubBadgeCount');
  const settingsDrawer = document.getElementById('settingsDrawer');
  const btnToggleLang = document.getElementById('btnToggleLang');
  const btnToggleSettings = document.getElementById('btnToggleSettings');
  const btnPrefHaptics = document.getElementById('btnPrefHaptics');
  const btnPrefLeftHanded = document.getElementById('btnPrefLeftHanded');
  const btnPrefLang = document.getElementById('btnPrefLang');
  const btnPauseHaptics = document.getElementById('btnPauseHaptics');
  const btnPauseLeftHanded = document.getElementById('btnPauseLeftHanded');
  const btnPauseLang = document.getElementById('btnPauseLang');
  const pauseLevelSub = document.getElementById('pauseLevelSub');
  const btnShowCredits = document.getElementById('btnShowCredits');
  const btnHubCredits = document.getElementById('btnHubCredits');
  const btnNextLevel = document.getElementById('btnNextLevel');
  const btnPlayAgain = document.getElementById('btnPlayAgain');
  const endBadgesBanner = document.getElementById('endBadgesBanner');

  // Grand Finale Credits elements
  const creditsHeroImg = document.getElementById('creditsHeroImg');
  const creditsHeroName = document.getElementById('creditsHeroName');
  const creditsKingRibbon = document.getElementById('creditsKingRibbon');
  const credStars = document.getElementById('credStars');
  const credAtlas = document.getElementById('credAtlas');
  const credBadges = document.getElementById('credBadges');
  const credButtons = document.getElementById('credButtons');

  // Workshop elements
  const workshopStars = document.getElementById('workshopStars');
  const workshopButtons = document.getElementById('workshopButtons');
  const workshopPreviewCanvas = document.getElementById('workshopPreviewCanvas');
  const workshopPreviewCtx = workshopPreviewCanvas ? workshopPreviewCanvas.getContext('2d') : null;
  const previewHeroName = document.getElementById('previewHeroName');
  const previewHeroPerk = document.getElementById('previewHeroPerk');
  const previewHeroDesc = document.getElementById('previewHeroDesc');
  const workshopPreviewTag = document.getElementById('workshopPreviewTag');
  const tabShopHeroes = document.getElementById('tabShopHeroes');
  const tabShopAccessories = document.getElementById('tabShopAccessories');
  const workshopFilterRow = document.getElementById('workshopFilterRow');
  const workshopGrid = document.getElementById('workshopGrid');

  // Atlas & 66 Badges elements
  const atlasSubtitle = document.getElementById('atlasSubtitle');
  const tabAtlasSpecies = document.getElementById('tabAtlasSpecies');
  const tabAtlasBadges = document.getElementById('tabAtlasBadges');
  const badgeRankBanner = document.getElementById('badgeRankBanner');
  const badgeFilterRow = document.getElementById('badgeFilterRow');
  const atlasContentGrid = document.getElementById('atlasContentGrid');

  // Endless elements
  const endlessLeaderboard = document.getElementById('endlessLeaderboard');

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

  function getWorldMeta(worldId) {
    return WORLDS_META.find((w) => w.id === worldId) || WORLDS_META[0];
  }

  function getHighestUnlockedInWorld(worldId) {
    const wm = getWorldMeta(worldId);
    let bestId = wm.levels[0].id;
    for (const lv of wm.levels) {
      if (store.getLevel(lv.id).unlocked) bestId = lv.id;
    }
    return bestId;
  }

  // Default to the latest world the player unlocked by clearing the previous world's finale!
  let activeWorldId = store.getLevel('level9').completed
    ? 'world4'
    : store.getLevel('level6').completed
      ? 'world3'
      : store.getLevel('level3').completed
        ? 'world2'
        : 'world1';
  let selectedLevelId = getHighestUnlockedInWorld(activeWorldId);
  let currentLevelId = selectedLevelId;
  let pendingNextLevelId = null;
  let lastHeroPinX = findLevelById(selectedLevelId).mapPos.x;
  let workshopTab = 'heroes';       // 'heroes' | 'accessories'
  let workshopAccFilter = 'all';    // 'all' | 'buttons' | 'stars' | 'badge'
  let previewAccessoryId = null;    // live Try-On accessory in Workshop preview porthole
  let atlasTab = 'species';         // 'species' | 'badges'
  let badgeFilter = 'all';          // 'all' | 'todo' | 'done' | 'campaign' | 'skill' | 'endless' | 'collection'
  let workshopOpen = false;
  let previewPhase = 0;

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
    toastTimer = setTimeout(() => bannerToast.classList.remove('show'), 2400);
  }

  function syncEquippedMapSprite() {
    const heroSkin = getHeroById(store.data.equippedHero);
    if (mapHeroPinImg && assets[heroSkin.assetKey]) {
      mapHeroPinImg.src = assets[heroSkin.assetKey];
    }
    if (world) world.applyEquippedCosmetics();
  }

  function syncPrefsUI() {
    const p = store.data.prefs;
    document.body.classList.toggle('left-handed', !!p.leftHanded);

    const onOff = (b) => (b ? tr('hub.on') : tr('hub.off'));
    const hapText = tr('hub.hapticsLabel', { state: onOff(p.haptics) });
    const leftText = tr('hub.leftHandedFull', { state: onOff(p.leftHanded) });
    const leftShort = tr('hub.leftHandedShort', { state: onOff(p.leftHanded) });
    const langCode = getLang().toUpperCase();
    const langFull = tr('hub.langPref', { label: tr('hub.langName') });

    if (btnToggleLang) btnToggleLang.textContent = `🌐 ${langCode}`;
    if (btnPrefLang) btnPrefLang.textContent = langFull;
    if (btnPauseLang) btnPauseLang.textContent = langFull;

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
    showToast(next ? tr('toast.hapticsOn') : tr('toast.hapticsOff'));
  }

  function toggleLeftHandedPref() {
    const next = !store.data.prefs.leftHanded;
    store.setPref('leftHanded', next);
    syncPrefsUI();
    store.vibrate(14);
    showToast(next ? tr('toast.leftOn') : tr('toast.leftOff'));
  }

  function updateHeroPinPosition(lv) {
    if (!mapHeroPin || !lv?.mapPos) return;
    const isRightSide = lv.mapPos.x > 50;
    const targetX = isRightSide ? lv.mapPos.x - 12.5 : lv.mapPos.x + 12.5;
    const targetY = lv.mapPos.y - 3.5;
    if (targetX < lastHeroPinX - 1) mapHeroPin.classList.add('face-left');
    else if (targetX > lastHeroPinX + 1) mapHeroPin.classList.remove('face-left');
    else mapHeroPin.classList.toggle('face-left', !isRightSide);
    lastHeroPinX = targetX;
    mapHeroPin.style.left = `${targetX}%`;
    mapHeroPin.style.top = `${targetY}%`;
  }

  function renderSelectedDock() {
    const lv = findLevelById(selectedLevelId);
    if (!lv || lv.isEndless) return;
    const lvTxt = tLevel(lv);
    const prog = store.getLevel(lv.id);
    const locked = !prog.unlocked;

    if (dockTitle) dockTitle.textContent = lvTxt.title;
    if (dockBest) {
      dockBest.textContent = locked
        ? tr('hub.dockLocked', { prev: lv.num - 1 })
        : prog.bestScore > 0
          ? tr('hub.dockBest', { score: prog.bestScore })
          : tr('hub.dockNew');
    }
    if (dockDesc) dockDesc.textContent = lvTxt.tagline;
    if (dockChips) {
      dockChips.innerHTML = lvTxt.badges.map((b) => `<span class="level-chip">${b}</span>`).join('');
    }
    if (btnPlaySelected) {
      btnPlaySelected.disabled = locked;
      btnPlaySelected.textContent = locked
        ? tr('hub.playLocked')
        : prog.completed
          ? tr('hub.playLevel', { num: lv.num })
          : tr('hub.playLevelNew', { num: lv.num });
    }
    updateHeroPinPosition(lv);
  }

  function renderReefMap() {
    const wm = getWorldMeta(activeWorldId);
    if (hubWorldSubtitle) hubWorldSubtitle.textContent = tWorld(wm).subtitle;
    if (reefMapImg && assets[wm.mapKey]) reefMapImg.src = assets[wm.mapKey];

    if (w1TabLabel) w1TabLabel.textContent = tWorld(WORLDS_META[0]).tabLabel;
    if (w2TabLabel) w2TabLabel.textContent = tWorld(WORLDS_META[1]).tabLabel;
    if (w3TabLabel) w3TabLabel.textContent = tWorld(WORLDS_META[2]).tabLabel;
    if (w4TabLabel) w4TabLabel.textContent = tWorld(WORLDS_META[3]).tabLabel;

    if (walletStars) walletStars.textContent = `${store.getTotalStars()}/${store.getMaxStars()}`;
    if (workshopStars) workshopStars.textContent = `${store.getTotalStars()}/${store.getMaxStars()}`;
    if (walletButtons) walletButtons.textContent = String(store.data.buttons || 0);
    if (workshopButtons) workshopButtons.textContent = String(store.data.buttons || 0);

    if (w1StarsChip) w1StarsChip.textContent = `${store.getWorldStars(['level1', 'level2', 'level3'])}/9⭐`;
    if (w2StarsChip) w2StarsChip.textContent = `${store.getWorldStars(['level4', 'level5', 'level6'])}/9⭐`;
    if (w3StarsChip) w3StarsChip.textContent = `${store.getWorldStars(['level7', 'level8', 'level9'])}/9⭐`;
    if (w4StarsChip) w4StarsChip.textContent = `${store.getWorldStars(['level10', 'level11', 'level12'])}/9⭐`;
    if (btnWorld1) {
      btnWorld1.classList.toggle('active', activeWorldId === 'world1');
      btnWorld1.setAttribute('aria-selected', activeWorldId === 'world1' ? 'true' : 'false');
    }
    if (btnWorld2) {
      btnWorld2.classList.toggle('active', activeWorldId === 'world2');
      btnWorld2.setAttribute('aria-selected', activeWorldId === 'world2' ? 'true' : 'false');
    }
    if (btnWorld3) {
      btnWorld3.classList.toggle('active', activeWorldId === 'world3');
      btnWorld3.setAttribute('aria-selected', activeWorldId === 'world3' ? 'true' : 'false');
    }
    if (btnWorld4) {
      btnWorld4.classList.toggle('active', activeWorldId === 'world4');
      btnWorld4.setAttribute('aria-selected', activeWorldId === 'world4' ? 'true' : 'false');
    }
    if (btnHubCredits) {
      btnHubCredits.classList.toggle('hidden', !store.getLevel('level12').completed);
    }

    const earnedBadges = Object.keys(store.data.badges || {}).length;
    if (hubBadgeCount) hubBadgeCount.textContent = `${earnedBadges}/${BADGES.length}`;

    syncEquippedMapSprite();

    // Update stitched SVG trails for the active world
    if (wm.trails[0]) {
      if (mapTrailShadow1) mapTrailShadow1.setAttribute('d', wm.trails[0].dShadow);
      if (mapTrail1) {
        mapTrail1.setAttribute('d', wm.trails[0].d);
        mapTrail1.classList.toggle('unlocked', !!store.getLevel(wm.trails[0].id).unlocked);
      }
    }
    if (wm.trails[1]) {
      if (mapTrailShadow2) mapTrailShadow2.setAttribute('d', wm.trails[1].dShadow);
      if (mapTrail2) {
        mapTrail2.setAttribute('d', wm.trails[1].d);
        mapTrail2.classList.toggle('unlocked', !!store.getLevel(wm.trails[1].id).unlocked);
      }
    }

    if (!mapNodesLayer) return;
    mapNodesLayer.innerHTML = '';

    for (const lv of wm.levels) {
      const lvTxt = tLevel(lv);
      const prog = store.getLevel(lv.id);
      const locked = !prog.unlocked;
      const isSelected = lv.id === selectedLevelId;

      const node = document.createElement('button');
      node.type = 'button';
      node.className = `map-node${locked ? ' locked' : ''}${prog.completed ? ' completed' : ''}${isSelected ? ' selected' : ''}`;
      node.style.left = `${lv.mapPos.x}%`;
      node.style.top = `${lv.mapPos.y}%`;
      node.setAttribute('role', 'listitem');
      node.setAttribute('aria-label', `${lvTxt.title}${locked ? tr('hub.lockedSuffix') : ''}`);

      const starsText = locked
        ? '🔒'
        : ('⭐'.repeat(prog.stars || 0) + '☆'.repeat(3 - (prog.stars || 0)));

      const spriteSrc = assets[lv.iconKey] || assets.paper_origami_pink;

      node.innerHTML = `
        <span class="map-node-stars">${starsText}</span>
        <span class="map-node-medallion">
          <img class="map-node-sprite" src="${spriteSrc}" alt="" />
        </span>
        <span class="map-node-label">${lv.num}. ${lvTxt.shortName}</span>
      `;

      node.addEventListener('click', () => {
        if (selectedLevelId === lv.id) {
          if (locked) {
            store.vibrate([15, 20, 15]);
            showToast(tr('hub.unlockPrevToast', { prev: lv.num - 1 }));
          } else {
            startLevel(lv.id);
          }
          return;
        }
        selectedLevelId = lv.id;
        store.vibrate(10);
        for (const child of mapNodesLayer.children) child.classList.remove('selected');
        node.classList.add('selected');
        renderSelectedDock();
      });

      mapNodesLayer.appendChild(node);
    }

    renderSelectedDock();
  }

  function switchWorld(worldId) {
    if (activeWorldId === worldId) return;
    activeWorldId = worldId;
    selectedLevelId = getHighestUnlockedInWorld(worldId);
    store.vibrate(12);
    sound.unlock();
    sound.playPageFlip();
    if (reefMapStage) {
      reefMapStage.classList.remove('page-flip');
      void reefMapStage.offsetWidth;
      reefMapStage.classList.add('page-flip');
    }
    if (world && world.mode === 'title') {
      world.reset('title', findLevelById(selectedLevelId));
    }
    renderReefMap();
  }

  // ---------- Craft Workshop (5 Fish & 18 Animated Accessories) ----------
  function renderWorkshop() {
    const totalStars = store.getTotalStars();
    const maxStars = store.getMaxStars();
    if (workshopStars) workshopStars.textContent = `${totalStars}/${maxStars}`;
    if (workshopButtons) workshopButtons.textContent = String(store.data.buttons || 0);
    if (walletButtons) walletButtons.textContent = String(store.data.buttons || 0);

    const activeHero = getHeroById(store.data.equippedHero);
    const activeHeroTxt = tHero(activeHero);
    const shownAccId = previewAccessoryId || store.data.equippedAccessory || 'none';
    const shownAcc = getAccessoryById(shownAccId);
    if (previewHeroName) {
      previewHeroName.textContent = shownAcc.id !== 'none'
        ? `${activeHeroTxt.name} + ${shownAcc.icon}`
        : activeHeroTxt.name;
    }
    if (previewHeroPerk) previewHeroPerk.textContent = activeHeroTxt.perkLabel;
    if (previewHeroDesc) previewHeroDesc.textContent = activeHeroTxt.perkDesc;
    if (workshopPreviewTag) {
      if (previewAccessoryId) {
        workshopPreviewTag.textContent = tr('workshop.tryingBanner', { name: tAccessory(shownAcc).name });
        workshopPreviewTag.classList.remove('hidden');
      } else {
        workshopPreviewTag.classList.add('hidden');
      }
    }

    if (tabShopHeroes) tabShopHeroes.classList.toggle('active', workshopTab === 'heroes');
    if (tabShopAccessories) tabShopAccessories.classList.toggle('active', workshopTab === 'accessories');
    if (workshopFilterRow) workshopFilterRow.classList.toggle('hidden', workshopTab !== 'accessories');
    if (!workshopGrid) return;

    workshopGrid.innerHTML = '';
    const coins = store.data.buttons || 0;

    if (workshopTab === 'heroes') {
      for (const hero of HERO_SKINS) {
        const hTxt = tHero(hero);
        const owned = store.data.unlockedHeroes.includes(hero.id);
        const equipped = store.data.equippedHero === hero.id;
        const canAfford = coins >= hero.cost;

        const card = document.createElement('div');
        card.className = `shop-card${equipped ? ' equipped' : ''}`;
        const btnCls = equipped ? 'equipped' : owned ? 'owned' : canAfford ? '' : 'cant-afford';
        const btnLabel = equipped
          ? tr('workshop.heroEquipped')
          : owned
            ? tr('workshop.heroEquip')
            : canAfford
              ? tr('workshop.heroBuy', { cost: hero.cost })
              : `🔒 ${hero.cost} 🟡`;

        card.innerHTML = `
          <div>
            <div class="shop-card-head">
              <img class="shop-card-thumb" src="${assets[hero.assetKey] || ''}" alt="${hTxt.name}" />
              <div>
                <h4 class="shop-card-title">${hTxt.name}</h4>
                <span class="shop-card-perk">${hTxt.perkLabel}</span>
              </div>
            </div>
            <p class="shop-card-desc" style="margin-top:5px;">${hTxt.perkDesc}</p>
          </div>
          <button type="button" class="shop-action-btn ${btnCls}">${btnLabel}</button>
        `;

        card.querySelector('button').addEventListener('click', () => {
          if (equipped) return;
          const res = store.buyOrEquipHero(hero.id, hero.cost);
          if (!res.ok) {
            store.vibrate([15, 20, 15]);
            showToast(tr('workshop.needButtons', { cost: hero.cost }));
            return;
          }
          sound.unlock();
          if (res.bought) {
            sound.playBuyCraft();
            store.vibrate([18, 20, 26]);
            showToast(tr('workshop.stitchedToast', { name: hTxt.name.toUpperCase() }));
          } else {
            sound.playButtonPickup();
            store.vibrate(12);
          }
          if (res.newBadges.length > 0) {
            sound.playBadgeUnlock();
            showToast(tr('workshop.badgeToast', { name: tBadge(res.newBadges[0]).name, reward: res.newBadges[0].reward }));
          }
          renderReefMap();
          renderWorkshop();
        });

        workshopGrid.appendChild(card);
      }
      return;
    }

    // 4 Accessory Unlock-Path Filter Chips
    const matchAccFilter = (acc, f) => {
      if (f === 'all') return true;
      return (acc.unlockType || 'buttons') === f;
    };

    if (workshopFilterRow) {
      const filters = [
        { id: 'all', key: 'workshop.filterAll' },
        { id: 'buttons', key: 'workshop.filterButtons' },
        { id: 'stars', key: 'workshop.filterStars' },
        { id: 'badge', key: 'workshop.filterBadge' }
      ];
      workshopFilterRow.innerHTML = '';
      for (const f of filters) {
        const count = ACCESSORIES.reduce((n, a) => (
          a.id !== 'none' && matchAccFilter(a, f.id) ? n + 1 : n
        ), 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `badge-filter-pill${workshopAccFilter === f.id ? ' active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', workshopAccFilter === f.id ? 'true' : 'false');
        btn.textContent = `${tr(f.key)} (${count})`;
        btn.addEventListener('click', () => {
          if (workshopAccFilter === f.id) return;
          workshopAccFilter = f.id;
          store.vibrate(8);
          renderWorkshop();
        });
        workshopFilterRow.appendChild(btn);
      }
    }

    const filteredAccs = ACCESSORIES.filter((a) => matchAccFilter(a, workshopAccFilter));
    for (const acc of filteredAccs) {
      const aTxt = tAccessory(acc);
      const unlockType = acc.unlockType || 'buttons';
      const owned = isAccessoryUnlocked(acc, store.data, store);
      const equipped = store.data.equippedAccessory === acc.id;
      const isTrying = previewAccessoryId === acc.id;
      const canBuy = unlockType === 'buttons' && coins >= acc.cost;
      const reqBadge = unlockType === 'badge' ? getBadgeById(acc.badgeId) : null;
      const reqBadgeName = reqBadge ? tBadge(reqBadge).name : '';

      let perkCls = '';
      let perkText = '';
      let progHtml = '';
      if (unlockType === 'free') {
        perkText = tr('workshop.free');
      } else if (unlockType === 'buttons') {
        perkText = `${acc.cost} 🟡`;
      } else if (unlockType === 'stars') {
        perkCls = ' star';
        perkText = owned
          ? tr('workshop.starUnlockedPill', { req: acc.starsReq })
          : tr('workshop.starReqPill', { req: acc.starsReq });
        if (!owned) {
          const cur = Math.min(acc.starsReq, totalStars);
          const pct = Math.min(100, Math.round((cur / Math.max(1, acc.starsReq)) * 100));
          progHtml = `
            <div class="badge-prog-wrap">
              <div class="badge-prog-track"><div class="badge-prog-fill" style="width:${pct}%"></div></div>
              <span class="badge-prog-txt">${cur}/${acc.starsReq} ⭐</span>
            </div>
          `;
        }
      } else if (unlockType === 'badge') {
        perkCls = ' badge';
        perkText = owned
          ? tr('workshop.badgeUnlockedPill')
          : tr('workshop.badgeReqPill', { name: reqBadgeName });
        if (!owned && reqBadge && typeof reqBadge.progress === 'function') {
          const pair = reqBadge.progress(store.data, store);
          if (Array.isArray(pair) && pair.length >= 2) {
            const target = Math.max(1, Math.floor(pair[1] || 1));
            const cur = Math.min(target, Math.max(0, Math.floor(pair[0] || 0)));
            const pct = Math.min(100, Math.round((cur / target) * 100));
            progHtml = `
              <div class="badge-prog-wrap">
                <div class="badge-prog-track"><div class="badge-prog-fill" style="width:${pct}%"></div></div>
                <span class="badge-prog-txt">${cur}/${target}</span>
              </div>
            `;
          }
        }
      }

      const card = document.createElement('div');
      const typeCls = unlockType === 'stars' ? ' unlock-stars' : unlockType === 'badge' ? ' unlock-badge' : '';
      card.className = `shop-card${typeCls}${equipped ? ' equipped' : ''}${isTrying ? ' previewing' : ''}`;

      const btnCls = equipped
        ? 'equipped'
        : owned
          ? 'owned'
          : canBuy
            ? ''
            : 'cant-afford';
      const btnLabel = equipped
        ? tr('workshop.accEquipped')
        : owned
          ? tr('workshop.accEquip')
          : unlockType === 'stars'
            ? tr('workshop.lockStarsBtn', { cur: Math.min(acc.starsReq, totalStars), req: acc.starsReq })
            : unlockType === 'badge'
              ? tr('workshop.lockBadgeBtn')
              : canBuy
                ? tr('workshop.accBuy', { cost: acc.cost })
                : `🔒 ${acc.cost} 🟡`;

      const showTryBtn = !owned && acc.id !== 'none';
      const tryBtnHtml = showTryBtn
        ? `<button type="button" class="shop-try-btn${isTrying ? ' active' : ''}" data-try="1">${tr('workshop.tryOnBtn')}</button>`
        : '';

      card.innerHTML = `
        <div>
          <div class="shop-card-head">
            <div class="shop-card-emoji">${acc.icon}</div>
            <div>
              <h4 class="shop-card-title">${aTxt.name}</h4>
              <span class="shop-card-perk${perkCls}">${perkText}</span>
            </div>
          </div>
          <p class="shop-card-desc" style="margin-top:5px;">${aTxt.desc}</p>
          ${progHtml}
        </div>
        <div class="shop-card-actions">
          <button type="button" class="shop-action-btn ${btnCls}" data-act="1">${btnLabel}</button>
          ${tryBtnHtml}
        </div>
      `;

      const tryBtn = card.querySelector('[data-try="1"]');
      if (tryBtn) {
        tryBtn.addEventListener('click', () => {
          previewAccessoryId = previewAccessoryId === acc.id ? null : acc.id;
          store.vibrate(8);
          renderWorkshop();
        });
      }

      card.querySelector('[data-act="1"]').addEventListener('click', () => {
        if (equipped) return;
        const res = store.buyOrEquipAccessory(acc.id);
        if (!res.ok) {
          previewAccessoryId = acc.id;
          store.vibrate([15, 20, 15]);
          if (res.reason === 'stars') {
            showToast(tr('workshop.needStars', { req: res.req, cur: res.cur }));
          } else if (res.reason === 'badge') {
            showToast(tr('workshop.needBadge', { name: reqBadgeName }));
          } else {
            showToast(tr('workshop.needButtons', { cost: acc.cost }));
          }
          renderWorkshop();
          return;
        }
        previewAccessoryId = null;
        sound.unlock();
        if (res.bought) {
          sound.playBuyCraft();
          store.vibrate([18, 20, 26]);
          showToast(tr('workshop.accToast', { name: aTxt.name.toUpperCase() }));
        } else {
          sound.playButtonPickup();
          store.vibrate(12);
        }
        if (res.newBadges.length > 0) {
          sound.playBadgeUnlock();
          showToast(tr('workshop.badgeToast', { name: tBadge(res.newBadges[0]).name, reward: res.newBadges[0].reward }));
        }
        renderReefMap();
        renderWorkshop();
      });

      workshopGrid.appendChild(card);
    }
  }

  function renderWorkshopPreview(dt) {
    if (!workshopOpen || !workshopPreviewCtx || !workshopPreviewCanvas) return;
    previewPhase += dt * 4.2;
    const ctx = workshopPreviewCtx;
    const W = workshopPreviewCanvas.width;
    const H = workshopPreviewCanvas.height;
    ctx.clearRect(0, 0, W, H);

    // Subtle rising craft bubbles inside preview porthole
    ctx.fillStyle = 'rgba(255, 255, 255, 0.30)';
    for (let i = 0; i < 6; i++) {
      const bx = 28 + i * 48 + Math.sin(previewPhase * 0.6 + i) * 6;
      const by = H - (((previewPhase * 18 + i * 31) % (H + 16)));
      ctx.beginPath();
      ctx.arc(bx, by, 3 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    const heroSkin = getHeroById(store.data.equippedHero);
    const img = renderer.img[heroSkin.assetKey] || renderer.img.paper_hero;
    const sil = renderer.sil[heroSkin.assetKey] || renderer.sil.paper_hero;
    drawArticulatedFish(ctx, img, sil, {
      x: W * 0.5,
      y: H * 0.56 + Math.sin(previewPhase * 0.65) * 6,
      width: 146,
      flipAngle: 0,
      rot: Math.sin(previewPhase * 0.5) * 0.06,
      swimPhase: previewPhase * 1.45,
      waveAmp: 0.085,
      waveFreq: 4.5,
      strips: 8,
      depth: 0.7,
      shadowPx: 10,
      eyePos: heroSkin.eyePos,
      hatAnchor: heroSkin.hatAnchor,
      scarfAnchor: heroSkin.scarfAnchor,
      accessory: previewAccessoryId || store.data.equippedAccessory || 'none',
      t: previewPhase * 0.25
    });
  }

  // ---------- Cutout Atlas & 66 Felt Badges ----------
  function renderAtlasModal() {
    if (tabAtlasSpecies) tabAtlasSpecies.classList.toggle('active', atlasTab === 'species');
    if (tabAtlasBadges) tabAtlasBadges.classList.toggle('active', atlasTab === 'badges');

    const seenCount = ATLAS_SPECIES.filter((s) => !!store.data.atlas?.[s.id]?.seen).length;
    const badgeMap = store.data.badges || {};
    const badgeCount = Object.keys(badgeMap).length;
    if (atlasSubtitle) {
      atlasSubtitle.textContent = tr('atlas.subCounts', {
        seen: seenCount,
        totalSp: ATLAS_SPECIES.length,
        badges: badgeCount,
        totalBadges: BADGES.length
      });
    }

    const showBadgesUI = atlasTab === 'badges';
    if (badgeRankBanner) badgeRankBanner.classList.toggle('hidden', !showBadgesUI);
    if (badgeFilterRow) badgeFilterRow.classList.toggle('hidden', !showBadgesUI);

    if (!atlasContentGrid) return;
    atlasContentGrid.innerHTML = '';

    if (atlasTab === 'species') {
      for (const sp of ATLAS_SPECIES) {
        const spTxt = tAtlas(sp);
        const entry = store.data.atlas?.[sp.id];
        const seen = !!entry?.seen;
        const eaten = entry?.eaten || 0;

        const card = document.createElement('div');
        card.className = `atlas-card${seen ? '' : ' unseen'}`;
        const eatenBadge = seen && sp.canEat ? `<span class="atlas-tag">${tr('atlas.eatenTag', { count: eaten })}</span>` : '';

        card.innerHTML = `
          <img class="atlas-thumb" src="${assets[sp.assetKey] || ''}" alt="${seen ? spTxt.name : '?'}" />
          <div class="atlas-meta">
            <h4 class="atlas-name">${seen ? spTxt.name : tr('atlas.unseenName')}</h4>
            <div class="atlas-tags">
              <span class="atlas-tag">${spTxt.tierLabel}</span>
              ${eatenBadge}
            </div>
            <p class="atlas-fact">${seen ? spTxt.funFact : tr('atlas.unseenFact')}</p>
          </div>
        `;
        atlasContentGrid.appendChild(card);
      }
      return;
    }

    // Craft Rank Banner
    if (badgeRankBanner) {
      const rank = getCraftRank(badgeCount);
      const rankPct = Math.min(100, Math.round((badgeCount / Math.max(1, BADGES.length)) * 100));
      badgeRankBanner.innerHTML = `
        <span>${tr('atlas.rankBanner', { icon: rank.icon, rank: tCraftRank(rank), earned: badgeCount, total: BADGES.length })}</span>
        <div class="badge-rank-bar"><div class="badge-rank-bar-fill" style="width:${rankPct}%"></div></div>
      `;
    }

    // 7 Category / Status Filter Chips
    const matchFilter = (b, f) => {
      const earned = !!badgeMap[b.id];
      if (f === 'all') return true;
      if (f === 'todo') return !earned;
      if (f === 'done') return earned;
      return (b.cat || 'campaign') === f;
    };

    if (badgeFilterRow) {
      const filters = [
        { id: 'all', key: 'atlas.filterAll' },
        { id: 'todo', key: 'atlas.filterTodo' },
        { id: 'done', key: 'atlas.filterDone' },
        { id: 'campaign', key: 'atlas.filterCampaign' },
        { id: 'skill', key: 'atlas.filterSkill' },
        { id: 'endless', key: 'atlas.filterEndless' },
        { id: 'collection', key: 'atlas.filterCollection' }
      ];
      badgeFilterRow.innerHTML = '';
      for (const f of filters) {
        const count = BADGES.reduce((acc, b) => acc + (matchFilter(b, f.id) ? 1 : 0), 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `badge-filter-pill${badgeFilter === f.id ? ' active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', badgeFilter === f.id ? 'true' : 'false');
        btn.textContent = `${tr(f.key)} (${count})`;
        btn.addEventListener('click', () => {
          if (badgeFilter === f.id) return;
          badgeFilter = f.id;
          store.vibrate(8);
          renderAtlasModal();
        });
        badgeFilterRow.appendChild(btn);
      }
    }

    const filtered = BADGES.filter((b) => matchFilter(b, badgeFilter));
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'grid-column:1 / -1; text-align:center; padding:18px 8px; color:#5e7987; font-size:13px; font-weight:800;';
      empty.textContent = tr('atlas.emptyFilter');
      atlasContentGrid.appendChild(empty);
      return;
    }

    const tierKeys = {
      bronze: 'atlas.tierBronze',
      silver: 'atlas.tierSilver',
      gold: 'atlas.tierGold',
      diamond: 'atlas.tierDiamond'
    };

    for (const b of filtered) {
      const bTxt = tBadge(b);
      const earned = !!badgeMap[b.id];
      const tier = b.tier || 'bronze';
      const tierLabel = tr(tierKeys[tier] || 'atlas.tierBronze');

      let progHtml = '';
      if (!earned && typeof b.progress === 'function') {
        const pair = b.progress(store.data, store);
        if (Array.isArray(pair) && pair.length >= 2) {
          const target = Math.max(1, Math.floor(pair[1] || 1));
          const cur = Math.min(target, Math.max(0, Math.floor(pair[0] || 0)));
          const pPct = Math.min(100, Math.round((cur / target) * 100));
          progHtml = `
            <div class="badge-prog-wrap">
              <div class="badge-prog-track"><div class="badge-prog-fill" style="width:${pPct}%"></div></div>
              <span class="badge-prog-txt">${cur}/${target}</span>
            </div>
          `;
        }
      }

      const card = document.createElement('div');
      card.className = `badge-card tier-${tier}${earned ? ' earned' : ''}`;
      card.innerHTML = `
        <div class="badge-patch">${earned ? b.icon : '🔒'}</div>
        <div class="atlas-meta">
          <div class="badge-head-row">
            <h4 class="atlas-name">${bTxt.name}</h4>
            <span class="badge-tier-pill tier-${tier}">${tierLabel}</span>
          </div>
          <p class="atlas-fact">${bTxt.desc}</p>
          ${progHtml}
        </div>
        <div class="badge-reward">${earned ? '✓' : `+${b.reward} 🟡`}</div>
      `;
      atlasContentGrid.appendChild(card);
    }
  }

  // ---------- Endless Feast 2.0 (Top 5) ----------
  function renderEndlessModal() {
    if (!endlessLeaderboard) return;
    const rows = store.data.endlessTop5 || [];
    if (rows.length === 0) {
      endlessLeaderboard.innerHTML = `
        <div class="lb-row" style="justify-content:center; color:#5e7987;">
          ${tr('endless.emptyLb')}
        </div>
      `;
      return;
    }

    const medals = ['🥇', '🥈', '🥉', '4.', '5.'];
    endlessLeaderboard.innerHTML = rows.map((r, idx) => {
      const hero = getHeroById(r.heroId);
      const waveTxt = (r.prestige || 1) > 1
        ? tr('endless.wavePrestigeLabel', { n: r.wave || 1, p: r.prestige })
        : tr('endless.waveLabel', { n: r.wave || 1 });
      return `
        <div class="lb-row${idx === 0 ? ' top1' : ''}">
          <div class="lb-left">
            <span style="min-width:24px;">${medals[idx] || `${idx + 1}.`}</span>
            <img class="lb-hero-mini" src="${assets[hero.assetKey] || ''}" alt="" />
            <span>${waveTxt}</span>
          </div>
          <strong style="color:#c8561e; font-variant-numeric:tabular-nums;">${tr('endless.ptsUnit', { score: r.score })}</strong>
        </div>
      `;
    }).join('');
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

  function renderCreditsModal() {
    const activeHero = getHeroById(store.data.equippedHero);
    const activeHeroTxt = tHero(activeHero);
    const activeAcc = getAccessoryById(store.data.equippedAccessory);
    if (creditsHeroImg && assets[activeHero.assetKey]) {
      creditsHeroImg.src = assets[activeHero.assetKey];
    }
    if (creditsHeroName) {
      creditsHeroName.textContent = activeAcc.id !== 'none'
        ? `${activeHeroTxt.name} ${activeAcc.icon}`
        : activeHeroTxt.name;
    }
    const chomps = store.data.totals?.kingChomps || 0;
    if (creditsKingRibbon) {
      creditsKingRibbon.textContent = chomps > 0
        ? tr('credits.ribbonKing', { n: chomps })
        : tr('credits.ribbonCastle');
    }
    const seenCount = ATLAS_SPECIES.filter((s) => !!store.data.atlas?.[s.id]?.seen).length;
    const badgeCount = Object.keys(store.data.badges || {}).length;
    if (credStars) credStars.textContent = `${store.getTotalStars()}/${store.getMaxStars()}`;
    if (credAtlas) credAtlas.textContent = `${seenCount}/${ATLAS_SPECIES.length}`;
    if (credBadges) credBadges.textContent = `${badgeCount}/${BADGES.length}`;
    if (credButtons) credButtons.textContent = String(store.data.buttons || 0);
  }

  function openCreditsModal() {
    hideAllHubSubmodals();
    overlayEnd.classList.add('hidden');
    overlayTitle.classList.add('hidden');
    renderCreditsModal();
    sound.unlock();
    sound.playGrandFinaleFanfare();
    store.vibrate([20, 25, 20, 25, 45]);
    if (overlayCredits) overlayCredits.classList.remove('hidden');
  }

  function showEndModal(isVictory, data) {
    const isEnd = !!data.isEndless;
    const earned = data.buttonsEarned || 0;
    let best = data.score;
    let newBadges = [];
    let endlessRank = null;
    const lv = isEnd ? ENDLESS_CONFIG : findLevelById(data.levelId || currentLevelId);

    if (isEnd) {
      const res = store.recordEndlessRun(data.score, data.wave || 1, data.heroId, earned, data.runMeta);
      best = res.bestScore;
      endlessRank = res.rank;
      newBadges = res.newBadges;
    } else {
      const res = store.recordRun(
        lv.id,
        data.score,
        isVictory,
        isVictory ? data.stars : 0,
        earned,
        data.nextLevelId || null,
        data.runMeta
      );
      best = res.bestScore;
      newBadges = res.newBadges;
      if (isVictory && data.nextLevelId) {
        selectedLevelId = data.nextLevelId;
        activeWorldId = findLevelById(data.nextLevelId).worldId || activeWorldId;
      }
    }

    renderReefMap();

    if (isEnd) {
      document.getElementById('endTitle').textContent = (data.prestige || 1) > 1
        ? tr('end.endlessTitlePrestige', { wave: data.wave || 1, p: data.prestige })
        : tr('end.endlessTitle', { wave: data.wave || 1 });
      document.getElementById('endStars').textContent = endlessRank
        ? tr('end.top5', { rank: endlessRank })
        : '♾️🐠♾️';
      document.getElementById('endSubtitle').textContent =
        data.causeText || tr('end.endlessDefaultSub');
    } else {
      document.getElementById('endTitle').textContent = isVictory
        ? (lv.isGrandFinale ? tr('end.grandFinaleComplete') : tr('end.levelComplete', { num: lv.num }))
        : tr('end.gameOver');
      document.getElementById('endStars').textContent = isVictory
        ? ('⭐'.repeat(data.stars) + '☆'.repeat(3 - data.stars))
        : '💫🐠💫';

      if (isVictory) {
        if (lv.id === 'level3') {
          document.getElementById('endSubtitle').textContent = data.stars === 3 ? tr('end.w1Win3') : tr('end.w1Win');
        } else if (lv.id === 'level6') {
          document.getElementById('endSubtitle').textContent = data.stars === 3 ? tr('end.w2Win3') : tr('end.w2Win');
        } else if (lv.id === 'level9') {
          document.getElementById('endSubtitle').textContent = data.stars === 3 ? tr('end.w3Win3') : tr('end.w3Win');
        } else if (lv.id === 'level12') {
          document.getElementById('endSubtitle').textContent = data.kingChomped ? tr('end.w4WinKing') : tr('end.w4Win');
        } else {
          document.getElementById('endSubtitle').textContent = data.stars === 3 ? tr('end.stdWin3') : tr('end.stdWin');
        }
      } else {
        document.getElementById('endSubtitle').textContent =
          data.causeText || tr('end.defeatDefault');
      }
    }

    if (endBadgesBanner) {
      if (newBadges.length > 0) {
        sound.playBadgeUnlock();
        const totalBonus = newBadges.reduce((acc, b) => acc + (b.reward || 0), 0);
        const names = newBadges.map((b) => `${b.icon} ${tBadge(b).name}`).join(' • ');
        endBadgesBanner.textContent = tr('end.newBadgeBanner', { names, bonus: totalBonus });
        endBadgesBanner.classList.remove('hidden');
      } else {
        endBadgesBanner.classList.add('hidden');
      }
    }

    document.getElementById('statScore').textContent = String(data.score);
    document.getElementById('statBest').textContent = String(best);
    document.getElementById('statButtons').textContent = `+${earned}`;
    document.getElementById('statOrigami').textContent = String(data.stats.origami);
    document.getElementById('statMedium').textContent = String(data.stats.medium);
    document.getElementById('statLarge').textContent = String(data.stats.large);
    document.getElementById('statPearls').textContent = `${data.stats.pearls} / x${data.maxCombo}`;

    const isFinaleWin = !isEnd && isVictory && !!lv.isGrandFinale;
    if (btnShowCredits) {
      btnShowCredits.classList.toggle('hidden', !isFinaleWin);
    }

    const nextCandidate = !isEnd && isVictory
      ? (data.nextLevelId || (lv.id === 'level3' ? 'level4' : lv.id === 'level6' ? 'level7' : lv.id === 'level9' ? 'level10' : null))
      : null;
    pendingNextLevelId = nextCandidate;
    if (btnNextLevel) {
      if (pendingNextLevelId) {
        const nextLv = findLevelById(pendingNextLevelId);
        const nextName = tLevel(nextLv).shortName;
        btnNextLevel.textContent = lv.id === 'level3'
          ? tr('end.btnNextW2', { name: nextName })
          : lv.id === 'level6'
            ? tr('end.btnNextW3', { name: nextName })
            : lv.id === 'level9'
              ? tr('end.btnNextW4', { name: nextName })
              : tr('end.btnNextStd', { num: nextLv.num, name: nextName });
        btnNextLevel.classList.remove('hidden');
        if (btnPlayAgain) btnPlayAgain.classList.add('secondary');
      } else {
        btnNextLevel.classList.add('hidden');
        if (btnPlayAgain) btnPlayAgain.classList.toggle('secondary', isFinaleWin);
      }
    }

    overlayEnd.classList.remove('hidden');
    setTouchControlsActive(false);
  }

  // Zero-thrash diffed HUD state cache (eliminates 120Hz DOM/innerHTML churn on high-refresh phones!)
  const hudCache = {
    badgeKey: '',
    heartsKey: '',
    score: -1,
    stageName: '',
    growthStep: -1,
    surgeStep: -1,
    surgeText: '',
    lastCombo: 0,
    buffsKey: ''
  };

  function toggleLanguagePref() {
    const next = getLang() === 'pl' ? 'en' : 'pl';
    store.setPref('lang', next);
    setLang(next);
    applyStaticI18n();
    hudCache.badgeKey = '';
    hudCache.stageName = '';
    hudCache.surgeText = '';
    hudCache.buffsKey = '';
    syncPrefsUI();
    renderReefMap();
    if (workshopOpen) renderWorkshop();
    if (overlayAtlas && !overlayAtlas.classList.contains('hidden')) renderAtlasModal();
    if (overlayEndless && !overlayEndless.classList.contains('hidden')) renderEndlessModal();
    if (overlayCredits && !overlayCredits.classList.contains('hidden')) renderCreditsModal();
    if (world) {
      const activeLv = world.level || findLevelById(currentLevelId);
      if (pauseLevelSub && activeLv) {
        pauseLevelSub.textContent = tr('pause.subLevel', { title: tLevel(activeLv).title });
      }
      world._emitHud();
    }
    store.vibrate(12);
    showToast(tr('toast.langSwitched'));
  }

  world = new ReefWorld(sound, store, {
    onToast: showToast,
    onHud(h) {
      const badgeKey = h.isEndless
        ? ((h.prestige || 1) > 1
          ? tr('hud.wavePrestige', { wave: h.wave || 1, p: h.prestige })
          : tr('hud.waveShort', { wave: h.wave || 1 }))
        : tr('hud.levelShort', { num: h.levelNum || 1 });
      if (hudCache.badgeKey !== badgeKey) {
        hudCache.badgeKey = badgeKey;
        if (hudLevelBadge) {
          hudLevelBadge.textContent = badgeKey;
          hudLevelBadge.classList.toggle('endless', !!h.isEndless);
        }
      }
      const maxH = h.maxHearts || 3;
      const heartsKey = `${h.hearts}/${maxH}`;
      if (hudCache.heartsKey !== heartsKey) {
        hudCache.heartsKey = heartsKey;
        hudHearts.textContent = '♥'.repeat(Math.max(0, h.hearts)) + '♡'.repeat(Math.max(0, maxH - h.hearts));
      }
      if (hudCache.score !== h.score) {
        hudCache.score = h.score;
        hudScore.textContent = String(h.score);
      }
      if (hudCache.stageName !== h.stageName) {
        hudCache.stageName = h.stageName;
        hudStageName.textContent = h.stageName;
      }
      const gStep = Math.round(h.growthPct * 2);
      if (hudCache.growthStep !== gStep) {
        hudCache.growthStep = gStep;
        hudGrowthFill.style.transform = `scaleX(${(gStep / 200).toFixed(3)})`;
      }
      const sStep = Math.round(h.surgePct);
      if (hudCache.surgeStep !== sStep) {
        hudCache.surgeStep = sStep;
        hudSurgeFill.style.transform = `scaleX(${(sStep / 100).toFixed(3)})`;
      }
      const sText = h.surgeLevel >= 2
        ? tr('hud.rainbowWaveX3')
        : h.surgeLevel === 1
          ? tr('hud.goldenWaveX2')
          : (h.combo > 1 ? tr('hud.combo', { n: h.combo }) : tr('hud.goldenWave'));
      if (hudCache.surgeText !== sText) {
        hudCache.surgeText = sText;
        hudSurgeText.textContent = sText;
      }
      if (h.combo > hudCache.lastCombo && h.combo > 1 && hudSurgeText) {
        hudSurgeText.classList.remove('combo-pop');
        void hudSurgeText.offsetWidth;
        hudSurgeText.classList.add('combo-pop');
      }
      hudCache.lastCombo = h.combo;

      const prestigeVal = h.isEndless ? (h.prestige || 1) : 1;
      const buffsKey = `${getLang()}|${prestigeVal}|${h.shield ? 1 : 0}|${h.magnetSec}|${h.lightBoostSec || 0}|${h.inCurrent ? 1 : 0}`;
      if (hudCache.buffsKey !== buffsKey) {
        hudCache.buffsKey = buffsKey;
        const buffs = [];
        if (prestigeVal > 1) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:900; color:#ffe066;">${tr('hud.prestige', { p: prestigeVal })}</span>`);
        if (h.shield) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#8ef5ff;">${tr('hud.shield')}</span>`);
        if (h.magnetSec > 0) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#ffd6e4;">🧲 ${h.magnetSec}s</span>`);
        if (h.lightBoostSec > 0) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#9af9ff;">💡 ${h.lightBoostSec}s</span>`);
        if (h.inCurrent) buffs.push(`<span class="felt-pill" style="padding:4px 8px; font-size:11px; font-weight:800; color:#fff2a8;">${tr('hud.current')}</span>`);
        hudActiveBuffs.innerHTML = buffs.join('');
      }
    },
    onVictory: (data) => showEndModal(true, data),
    onGameOver: (data) => showEndModal(false, data)
  });

  function hideAllHubSubmodals() {
    workshopOpen = false;
    previewAccessoryId = null;
    if (overlayWorkshop) overlayWorkshop.classList.add('hidden');
    if (overlayAtlas) overlayAtlas.classList.add('hidden');
    if (overlayEndless) overlayEndless.classList.add('hidden');
    if (overlayCredits) overlayCredits.classList.add('hidden');
  }

  function syncGrowthTrackMarkers(lv) {
    if (!growthMarker1 || !growthMarker2) return;
    if (lv && lv.hasStage4) {
      growthMarker1.style.left = '22%';
      growthMarker2.style.left = '48%';
      if (growthMarker3) {
        growthMarker3.style.left = '74%';
        growthMarker3.classList.remove('hidden');
      }
    } else {
      growthMarker1.style.left = '32%';
      growthMarker2.style.left = '68%';
      if (growthMarker3) growthMarker3.classList.add('hidden');
    }
  }

  function startLevel(levelId = selectedLevelId) {
    const lv = levelId === 'endless' ? ENDLESS_CONFIG : findLevelById(levelId);
    const lvTxt = tLevel(lv);
    currentLevelId = lv.id;
    if (!lv.isEndless) {
      selectedLevelId = lv.id;
      activeWorldId = lv.worldId || 'world1';
    }
    sound.unlock();
    hideAllHubSubmodals();
    overlayTitle.classList.add('hidden');
    overlayPause.classList.add('hidden');
    overlayEnd.classList.add('hidden');
    syncGrowthTrackMarkers(lv);
    hudTop.style.display = 'flex';
    setTouchControlsActive(true);
    syncViewport();
    world.reset('playing', lv);
    if (pauseLevelSub) pauseLevelSub.textContent = tr('pause.subLevel', { title: lvTxt.title });
    showToast(lvTxt.introToast);
  }

  function returnToMap() {
    sound.setPlaying(false);
    hideAllHubSubmodals();
    overlayPause.classList.add('hidden');
    overlayEnd.classList.add('hidden');
    hudTop.style.display = 'none';
    setTouchControlsActive(false);
    world.reset('title', findLevelById(selectedLevelId));
    renderReefMap();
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
    const isCoarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);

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
  world.reset('title', findLevelById(selectedLevelId));
  renderReefMap();

  btnWorld1?.addEventListener('click', () => switchWorld('world1'));
  btnWorld2?.addEventListener('click', () => switchWorld('world2'));
  btnWorld3?.addEventListener('click', () => switchWorld('world3'));
  btnWorld4?.addEventListener('click', () => switchWorld('world4'));

  btnShowCredits?.addEventListener('click', openCreditsModal);
  btnHubCredits?.addEventListener('click', openCreditsModal);
  document.getElementById('btnCloseCredits')?.addEventListener('click', returnToMap);
  document.getElementById('btnCreditsEndless')?.addEventListener('click', () => startLevel('endless'));

  if (btnPlaySelected) {
    btnPlaySelected.addEventListener('click', () => {
      const lv = findLevelById(selectedLevelId);
      if (!store.getLevel(lv.id).unlocked) {
        store.vibrate([15, 20, 15]);
        showToast(tr('hub.unlockPrevToast', { prev: lv.num - 1 }));
        return;
      }
      startLevel(lv.id);
    });
  }

  // Hub Submodal Open/Close Listeners
  document.getElementById('btnOpenWorkshop')?.addEventListener('click', () => {
    hideAllHubSubmodals();
    workshopOpen = true;
    renderWorkshop();
    overlayWorkshop?.classList.remove('hidden');
  });
  document.getElementById('btnCloseWorkshop')?.addEventListener('click', () => {
    workshopOpen = false;
    previewAccessoryId = null;
    overlayWorkshop?.classList.add('hidden');
  });
  tabShopHeroes?.addEventListener('click', () => { workshopTab = 'heroes'; previewAccessoryId = null; renderWorkshop(); });
  tabShopAccessories?.addEventListener('click', () => { workshopTab = 'accessories'; renderWorkshop(); });

  document.getElementById('btnOpenAtlas')?.addEventListener('click', () => {
    hideAllHubSubmodals();
    renderAtlasModal();
    overlayAtlas?.classList.remove('hidden');
  });
  document.getElementById('btnCloseAtlas')?.addEventListener('click', () => {
    overlayAtlas?.classList.add('hidden');
  });
  tabAtlasSpecies?.addEventListener('click', () => { atlasTab = 'species'; renderAtlasModal(); });
  tabAtlasBadges?.addEventListener('click', () => { atlasTab = 'badges'; renderAtlasModal(); });

  document.getElementById('btnOpenEndless')?.addEventListener('click', () => {
    hideAllHubSubmodals();
    renderEndlessModal();
    overlayEndless?.classList.remove('hidden');
  });
  document.getElementById('btnCloseEndless')?.addEventListener('click', () => {
    overlayEndless?.classList.add('hidden');
  });
  document.getElementById('btnStartEndless')?.addEventListener('click', () => startLevel('endless'));

  if (btnToggleSettings && settingsDrawer) {
    btnToggleSettings.addEventListener('click', () => {
      const open = settingsDrawer.classList.toggle('hidden') === false;
      btnToggleSettings.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  btnToggleLang?.addEventListener('click', toggleLanguagePref);
  btnPrefLang?.addEventListener('click', toggleLanguagePref);
  btnPauseLang?.addEventListener('click', toggleLanguagePref);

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
    showToast(renderer.stopMotion ? tr('toast.stopMotionOn') : tr('toast.stopMotionOff'));
  });

  let lastTs = performance.now();
  let bgThrottleAccum = 0;

  function loop(ts) {
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    if (workshopOpen) {
      renderWorkshopPreview(dt);
    }

    if (world.mode === 'paused' || world.mode === 'victory' || world.mode === 'gameover') {
      requestAnimationFrame(loop);
      return;
    }
    if (world.mode === 'title') {
      bgThrottleAccum += dt;
      if (bgThrottleAccum < 0.042) {
        requestAnimationFrame(loop);
        return;
      }
      const stepDt = Math.min(0.05, bgThrottleAccum);
      bgThrottleAccum = 0;
      world.update(stepDt, input.sample());
      renderer.render(world, input);
      requestAnimationFrame(loop);
      return;
    }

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

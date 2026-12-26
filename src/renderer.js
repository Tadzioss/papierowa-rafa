// Layered 2.5D Papercraft Shadowbox Renderer (Worlds 1-4 + Zero-Lag Quarter-Res OLED Lightmap)

import {
  buildShadowSilhouette,
  buildRadialLightCanvas,
  drawArticulatedFish,
  drawArticulatedJellyfish,
  drawAnimatedPufferfish,
  drawAnimatedClam,
  drawAnimatedCrab,
  drawRibbonCurrent,
  drawAnimatedTreasureChest,
  drawGoldenButton,
  drawPortholeAndEel,
  drawYarnMine,
  drawAnimatedOctopus,
  drawTissueInkCloud,
  drawAbyssFireflySparkles,
  drawAuroraRibbons,
  drawAnglerLureGlow,
  drawRoyalStainedGlassRays,
  drawSwordfishGlint,
  drawEmpressRoyalAura,
  drawBossTargetCrown,
  drawImpactStarburst,
  drawTissueSunbeams,
  drawTopScallopedWaves,
  drawBeadStrings,
  drawDeepBackgroundSilhouettes,
  drawForegroundBiomeFrame,
  drawShadowboxFrame,
  drawSurgeFeverBorder,
  drawDashAfterimages,
  drawPopUpShockwaves,
  drawNewlyEdibleTag,
  drawStickerPopup,
  drawPomPomUrchin,
  drawBonusBubble,
  drawEdgeWarning,
  drawDangerPip,
  drawCraftCursor
} from './animator.js';
import { tr } from './i18n.js';

export class PapercraftRenderer {
  constructor(canvas, assetsMap) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.img = {};
    this.sil = {};
    this.stopMotion = false;
    this._initLightResources();
    this._loadAssets(assetsMap);
  }

  _initLightResources() {
    // Quarter-res offscreen lightmap (320x180 = 16x fewer pixels than 1280x720!) + pre-baked radial discs
    this.lightW = 320;
    this.lightH = 180;
    this.lightCanvas = document.createElement('canvas');
    this.lightCanvas.width = this.lightW;
    this.lightCanvas.height = this.lightH;
    this.lightCtx = this.lightCanvas.getContext('2d');

    this.lightCutout = buildRadialLightCanvas(128, 'rgba(255, 255, 255, 1)', 'rgba(255, 255, 255, 0.52)');
    this.glowCyan = buildRadialLightCanvas(96, 'rgba(92, 248, 255, 0.72)', 'rgba(62, 210, 255, 0.22)');
    this.glowAmber = buildRadialLightCanvas(96, 'rgba(255, 226, 118, 0.85)', 'rgba(255, 168, 52, 0.24)');
    this.glowPink = buildRadialLightCanvas(96, 'rgba(255, 108, 228, 0.68)', 'rgba(176, 82, 255, 0.20)');
  }

  _loadAssets(assetsMap) {
    const skipSil = new Set([
      'paper_bg', 'paper_bg_world2', 'paper_bg_world3', 'paper_bg_world4',
      'paper_icon',
      'paper_map_world1', 'paper_map_world2', 'paper_map_world3', 'paper_map_world4'
    ]);
    for (const [key, src] of Object.entries(assetsMap)) {
      const im = new Image();
      im.onload = () => {
        if (!skipSil.has(key)) {
          this.sil[key] = buildShadowSilhouette(im);
        }
      };
      im.src = src;
      this.img[key] = im;
    }
  }

  _renderAbyssLighting(ctx, world, W, H, t) {
    const darkness = world.level?.darkness || 0;
    if (darkness <= 0 || !this.lightCtx) return;

    const h = world.hero;
    const aurora = world.auroraLevel || 0;
    const effDark = Math.max(0.08, darkness * (1 - aurora * 0.84));

    const lctx = this.lightCtx;
    const lw = this.lightW;
    const lh = this.lightH;
    const sx = lw / W;
    const sy = lh / H;

    // 1. Fill low-res dark indigo velvet veil
    lctx.globalCompositeOperation = 'source-over';
    lctx.clearRect(0, 0, lw, lh);
    lctx.fillStyle = `rgba(5, 8, 28, ${effDark.toFixed(3)})`;
    lctx.fillRect(0, 0, lw, lh);

    // 2. Punch smooth soft holes using pre-baked radial lightCutout (zero per-frame gradients!)
    lctx.globalCompositeOperation = 'destination-out';
    const punch = (wx, wy, rad) => {
      const cx = wx * sx;
      const cy = wy * sy;
      const rx = rad * sx;
      const ry = rad * sy;
      lctx.drawImage(this.lightCutout, cx - rx, cy - ry, rx * 2, ry * 2);
    };

    const boostExtra = h.lightBoost > 0 ? (92 * Math.min(1, h.lightBoost * 0.8 + 0.25)) : 0;
    const heroLightR = (195 + h.stage * 28) * (h.lightBonus || 1) + boostExtra + aurora * 240;
    punch(h.x, h.y, heroLightR);

    // Soft glowing bottom-corner openings for World 3 neon pleated sea anemones!
    punch(76, H - 62, 128);
    punch(W - 80, H - 62, 128);

    for (const f of world.fish) {
      if (f.kind === 'firefly') {
        punch(f.x, f.y, 92);
      } else if (f.kind === 'angler') {
        punch(f.lureX ?? f.x, f.lureY ?? f.y, 114);
        punch(f.x, f.y, 76);
      }
    }
    for (const j of world.jellies) {
      if (j.isGlow) punch(j.x, j.y, 118 + Math.sin(j.phase) * 14);
    }
    if (world.clam && (world.clam.state === 'open' || world.clam.state === 'warning')) {
      punch(world.clam.x, world.clam.y - 36, 115);
    }
    if (world.chest && world.chest.state === 'open') {
      punch(world.chest.x, world.chest.y - 30, 130);
    }
    for (const btn of world.goldButtons) punch(btn.x, btn.y, 68);
    for (const b of world.bonuses) punch(b.x, b.y, 78);
    for (const cur of world.currents) {
      if (cur.state === 'active') punch(W * 0.5, cur.y, 210);
    }

    // 3. Single bilinear-filtered blit of quarter-res lightmap onto main canvas!
    lctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(this.lightCanvas, 0, 0, W, H);

    // 4. Additive neon OLED glow pass (fast hardware 'lighter' blend, ZERO shadowBlur, ZERO multiply!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Hero warm/cyan tissue glow
    const hGlow = (h.surgeLevel > 0 || h.lightBoost > 0) ? this.glowAmber : this.glowCyan;
    const hRad = h.width * (h.lightBoost > 0 ? 1.15 : 0.85);
    ctx.globalAlpha = h.lightBoost > 0 ? 0.52 : 0.32;
    ctx.drawImage(hGlow, h.x - hRad, h.y - hRad, hRad * 2, hRad * 2);

    // Firefly & Anglerfish lantern glows (capped so drawImage budget stays super low!)
    let ffDrawn = 0;
    ctx.globalAlpha = 0.65;
    for (const f of world.fish) {
      if (f.kind === 'firefly' && ffDrawn < 10) {
        ffDrawn++;
        const r = 34 + Math.sin(t * 5.0 + (f.glowPhase || 0)) * 5;
        ctx.drawImage(this.glowCyan, f.x - r, f.y - r, r * 2, r * 2);
      } else if (f.kind === 'angler') {
        drawAnglerLureGlow(ctx, this.glowAmber, f, t);
      }
    }

    // Neon Lantern Jellyfish magenta pulse halos
    ctx.globalAlpha = 0.50;
    for (const j of world.jellies) {
      if (j.isGlow) {
        const jr = 46 + Math.sin(j.phase) * 8;
        ctx.drawImage(this.glowPink, j.x - jr, j.y - jr * 1.15, jr * 2, jr * 2);
      }
    }

    // Aurora Borealis tissue-paper ribbons when Złota / Tęczowa Fala illuminates the abyss!
    if (aurora > 0.02) {
      ctx.globalAlpha = 1;
      drawAuroraRibbons(ctx, W, H, t, aurora);
    }

    ctx.restore();
  }

  render(world, input) {
    const ctx = this.ctx;
    const W = world.W;
    const H = world.H;
    const h = world.hero;

    const t = this.stopMotion ? Math.floor(world.time * 15) / 15 : world.time;
    const parX = -(h.x / W - 0.5);
    const parY = -(h.y / H - 0.5);
    const shadowPx = 14;
    const isAbyss = (world.level?.darkness || 0) > 0;
    const isRoyal = !!world.level?.royalShimmer;
    const worldId = world.level?.worldId || 'world1';

    ctx.save();
    if (world.screenShake > 0.2) {
      ctx.translate((Math.random() - 0.5) * world.screenShake, (Math.random() - 0.5) * world.screenShake);
    }

    // 1. Handmade Layered Papercraft Backdrop (Worlds 1-4!)
    const bgKey = world.level?.bgKey || 'paper_bg';
    const bg = this.img[bgKey] || this.img.paper_bg;
    if (bg && bg.complete && bg.naturalWidth) {
      const coverScale = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.07;
      const bw = bg.naturalWidth * coverScale;
      const bh = bg.naturalHeight * coverScale;
      ctx.drawImage(bg, (W - bw) / 2 + parX * 24, (H - bh) / 2 + parY * 14, bw, bh);
    } else {
      ctx.fillStyle = isAbyss ? '#0a1230' : isRoyal ? '#7ab8be' : '#3d8a96';
      ctx.fillRect(0, 0, W, H);
    }

    // 1b. Deep-Background Vellum Silhouettes (2.5D far parallax behind sunbeams!)
    drawDeepBackgroundSilhouettes(ctx, worldId, W, H, t, parX);

    // 2. Ambient Light Layer (Sunbeams W1-2 / Abyss Sparkles W3 / Stained-Glass Vellum Rays W4)
    if (isAbyss) {
      drawAbyssFireflySparkles(ctx, W, H, t, parX);
    } else if (isRoyal) {
      drawRoyalStainedGlassRays(ctx, W, H, t, parX);
    } else {
      drawTissueSunbeams(ctx, W, H, t, parX);
    }

    // 3. Flowing Satin Ribbon Currents
    for (const cur of world.currents) {
      drawRibbonCurrent(ctx, cur, W, t);
    }

    // 4. World 2 Ship Portholes & Emerging Shoelace Eels
    if (world.portholes) {
      for (const ph of world.portholes) {
        drawPortholeAndEel(ctx, this.img.paper_eel, this.sil.paper_eel, ph, t);
      }
    }

    // 5. Swinging Glass-Bead Bubble Strings
    drawBeadStrings(ctx, W, t, parX);

    // 6. Seabed Props: Animated Pearl Clam & Corrugated Treasure Chest
    if (world.chest) {
      drawAnimatedTreasureChest(
        ctx,
        this.img.paper_chest_open, this.sil.paper_chest_open,
        this.img.paper_chest_closed, this.sil.paper_chest_closed,
        {
          x: world.chest.x + parX * 10,
          y: world.chest.y + parY * 6,
          width: world.chest.width,
          state: world.chest.state,
          spring: world.chest.spring,
          shadowPx,
          t
        }
      );
    }

    drawAnimatedClam(
      ctx,
      this.img.paper_clam_open, this.sil.paper_clam_open,
      this.img.paper_clam_closed, this.sil.paper_clam_closed,
      {
        x: world.clam.x + parX * 10,
        y: world.clam.y + parY * 6,
        width: world.clam.width,
        state: world.clam.state,
        isGold: world.clam.isGold,
        spring: world.clam.spring,
        pearlTaken: world.clam.pearlTaken,
        shadowPx,
        t
      }
    );

    // 7. World 2 Tethered Yarn-Ball Sea Mines
    if (world.mines) {
      for (const m of world.mines) {
        drawYarnMine(ctx, this.img.paper_mine, this.sil.paper_mine, m, H, t);
      }
    }

    // 8. Midground Predators: Sharks, Hammerheads, Shark King Boss, Barracudas, Mantas, Anglerfish & Swordfish
    const isBigFish = (k) => (
      k === 'shark' || k === 'hammerhead' || k === 'shark_king' ||
      k === 'barracuda' || k === 'manta' || k === 'angler' || k === 'swordfish'
    );
    for (const f of world.fish) {
      if (!isBigFish(f.kind)) continue;
      drawArticulatedFish(ctx, this.img[f.key], this.sil[f.key], {
        x: f.x, y: f.y, width: f.width,
        flipAngle: f.flipAngle, rot: f.rot,
        swimPhase: f.swimPhase,
        waveAmp: f.kind === 'manta' ? 0.115 : f.kind === 'hammerhead' ? 0.105 : f.kind === 'swordfish' ? 0.092 : f.kind === 'angler' ? 0.082 : (f.kind === 'shark' || f.kind === 'shark_king') ? 0.068 : 0.09,
        waveFreq: f.kind === 'manta' ? 3.5 : f.kind === 'hammerhead' ? 5.2 : f.kind === 'swordfish' ? 5.6 : f.kind === 'angler' ? 4.4 : (f.kind === 'shark' || f.kind === 'shark_king') ? 3.8 : 5.0,
        chomp: f.chomp, depth: f.depth, shadowPx,
        strips: (f.kind === 'manta' || f.kind === 'angler') ? 7 : 8,
        fleeing: f.fleeing, t
      });
      if (f.kind === 'swordfish' && f.windupTimer > 0) {
        drawSwordfishGlint(ctx, f, world.time);
      }
      if (f.kind === 'shark_king' && h.stage >= 4 && world.mode === 'playing') {
        drawBossTargetCrown(ctx, f.x, f.y - f.hitboxR - 22, world.time, tr('game.bossCrown'));
      }
    }

    // 9. Origami Schools, Fireflies, Golden Koi, Angelfish & Pom-Pom Puffers
    for (const f of world.fish) {
      if (isBigFish(f.kind)) continue;
      if (f.kind === 'puffer') {
        drawAnimatedPufferfish(
          ctx,
          this.img.paper_puffer_calm, this.sil.paper_puffer_calm,
          this.img.paper_puffer_puff, this.sil.paper_puffer_puff,
          {
            x: f.x, y: f.y, width: f.width,
            flipAngle: f.flipAngle, rot: f.rot,
            swimPhase: f.swimPhase,
            puffAmount: f.puffAmount,
            puffSpring: f.puffSpring,
            shadowPx, depth: f.depth, t
          }
        );
      } else {
        const tiny = f.kind === 'origami' || f.kind === 'firefly' || f.kind === 'koi';
        drawArticulatedFish(ctx, this.img[f.key], this.sil[f.key], {
          x: f.x, y: f.y, width: f.width,
          flipAngle: f.flipAngle, rot: f.rot,
          swimPhase: f.swimPhase,
          waveAmp: tiny ? 0.115 : 0.085,
          waveFreq: tiny ? 5.6 : 4.4,
          chomp: f.chomp, depth: f.depth, shadowPx,
          strips: tiny ? 4 : 7,
          fleeing: f.fleeing, t
        });
      }
    }

    // 10. World 2/4 Knit-Glove Octopuses
    if (world.octopuses) {
      for (const oct of world.octopuses) {
        drawAnimatedOctopus(ctx, this.img.paper_octopus, this.sil.paper_octopus, oct, t);
      }
    }

    // 11. Scuttling & Hopping Kraby-Spinacze
    for (const c of world.crabs) {
      drawAnimatedCrab(ctx, this.img.paper_crab, this.sil.paper_crab, {
        x: c.x, y: c.y, groundY: c.groundY,
        width: c.width, phase: c.phase,
        squash: c.squash, hopping: c.hopping, shadowPx
      });
    }

    // 12. Articulated Jellyfish (Crocheted W1-2 / Neon Glow W3 / Royal Ivory Lace W4!)
    for (const j of world.jellies) {
      const jKey = j.key || 'paper_jellyfish';
      drawArticulatedJellyfish(ctx, this.img[jKey] || this.img.paper_jellyfish, this.sil[jKey] || this.sil.paper_jellyfish, {
        x: j.x, y: j.y, width: j.width, phase: j.phase, shadowPx
      });
    }

    // 13. Spinning Shiny Golden Craft Buttons & Wobbling Bonus Bubbles
    for (const btn of world.goldButtons) {
      drawGoldenButton(ctx, btn, t);
    }
    for (const b of world.bonuses) {
      drawBonusBubble(ctx, b, t);
    }

    // 14. Equipped Playable Hero Craft Fish + Pop-Up Shockwaves + Dash Afterimages + Expressive Button Eyes!
    const isDefeated = world.mode === 'dying' || world.mode === 'gameover';
    const heroKey = h.assetKey || 'paper_hero';
    if (world.shockwaves && world.shockwaves.length > 0) {
      drawPopUpShockwaves(ctx, world.shockwaves);
    }
    if (world.afterimages && world.afterimages.length > 0) {
      drawDashAfterimages(ctx, this.img[heroKey] || this.img.paper_hero, this.sil[heroKey] || this.sil.paper_hero, world.afterimages);
    }
    if (!isDefeated && h.stage >= 4) {
      drawEmpressRoyalAura(ctx, h, t);
    }
    const invulnAlpha = (!isDefeated && h.invuln > 0) ? (0.55 + 0.45 * Math.sin(world.time * 28)) : 1.0;
    drawArticulatedFish(ctx, this.img[heroKey] || this.img.paper_hero, this.sil[heroKey] || this.sil.paper_hero, {
      x: h.x, y: h.y, width: h.width,
      flipAngle: h.flipAngle, rot: h.rot, squash: h.squash,
      swimPhase: h.swimPhase, waveAmp: isDefeated ? 0.04 : 0.09, waveFreq: 4.8,
      chomp: h.chomp, depth: 1.15, shadowPx,
      alpha: invulnAlpha, strips: 8,
      surgeGlow: h.surgeLevel,
      shield: h.shield,
      magnet: h.magnetTimer > 0,
      stunned: h.stunTimer,
      blinking: h.blink > 0,
      startled: h.startle,
      dizzy: isDefeated,
      eyePos: h.eyePos,
      lookX: h.lookX || 0,
      lookY: h.lookY || 0,
      wideEye: h.wideEye || 0,
      happyEye: h.chomp > 0.52 && !isDefeated,
      hatAnchor: h.hatAnchor,
      scarfAnchor: h.scarfAnchor,
      accessory: h.accessory,
      t
    });

    // 15. World 2/4 Crinkled Black Tissue-Paper Ink Clouds (shattered by ZRYW!)
    if (world.inkClouds) {
      for (const cl of world.inkClouds) {
        drawTissueInkCloud(ctx, cl, t);
      }
    }

    // 16. Unique Reactive Foreground Biome Frame (W1 Kelp+Starfish, W2 Hull+Rope, W3 Neon Anemones, W4 Lace Arch+Stars) & Urchin
    drawForegroundBiomeFrame(ctx, worldId, W, H, t, parX, h);
    const urchinX = W * (world.chest ? 0.13 : 0.24) + parX * 20;
    drawPomPomUrchin(ctx, urchinX, H - 96 + parY * 8, h.x, h.y, t);

    // 17. Top Drifting Scalloped Paper Waves
    drawTopScallopedWaves(ctx, W, t, parX);

    // 18. Rising Glass Bubbles (Batched into 2 single paths -> 0 per-bubble save/restore!)
    if (world.bubbles.length > 0) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      for (const b of world.bubbles) {
        ctx.moveTo(b.x + b.r, b.y);
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      for (const b of world.bubbles) {
        const sr = b.r * 0.28;
        const sx = b.x - b.r * 0.3;
        const sy = b.y - b.r * 0.3;
        ctx.moveTo(sx + sr, sy);
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // 18b. World 3 Zero-Lag OLED Dynamic Velvet Lightmap + Neon Halos + Aurora Ribbons!
    if (isAbyss) {
      this._renderAbyssLighting(ctx, world, W, H, t);
    }

    // 18c. Lightweight Diegetic Danger Pip ("!") over nearby non-edible creatures + 2.2s Newly-Edible Tag ("😋 ZJEDZ!" / "😋 EAT!")
    if (world.mode === 'playing') {
      const warnRange = 285;
      for (const f of world.fish) {
        const isDanger = f.tier > h.stage || (f.kind === 'puffer' && f.puffed);
        if (!isDanger) continue;
        const dist = Math.hypot(f.x - h.x, f.y - h.y);
        if (dist < warnRange) {
          drawDangerPip(ctx, f.x, f.y - f.hitboxR - 14, 1 - dist / warnRange, world.time);
        }
      }
      for (const c of world.crabs) {
        if (c.tier <= h.stage) continue;
        const dist = Math.hypot(c.x - h.x, c.y - h.y);
        if (dist < warnRange) {
          drawDangerPip(ctx, c.x, c.y - c.hitboxR - 18, 1 - dist / warnRange, world.time);
        }
      }
      if (world.octopuses) {
        for (const o of world.octopuses) {
          if (o.tier <= h.stage) continue;
          const dist = Math.hypot(o.x - h.x, o.y - h.y);
          if (dist < warnRange) {
            drawDangerPip(ctx, o.x, o.y - o.hitboxR - 20, 1 - dist / warnRange, world.time);
          }
        }
      }
      if (world.portholes && h.stage < 3) {
        for (const ph of world.portholes) {
          if (ph.extend <= 0.25) continue;
          const ex = ph.x + ph.dir * (ph.extend * (ph.eelWidth * 0.85));
          const dist = Math.hypot(ex - h.x, ph.y - h.y);
          if (dist < warnRange) {
            drawDangerPip(ctx, ex, ph.y - 34, 1 - dist / warnRange, world.time);
          }
        }
      }

      if (h.newTierGlowTimer > 0 && h.newTierStage >= 2) {
        const tagAlpha = Math.min(1, h.newTierGlowTimer * 1.4);
        const tagLabel = tr('game.edibleNow');
        let tagCount = 0;
        for (const f of world.fish) {
          if (tagCount >= 6) break;
          if (f.tier !== h.newTierStage || (f.kind === 'puffer' && f.puffed)) continue;
          if (f.x < 30 || f.x > W - 30) continue;
          drawNewlyEdibleTag(ctx, f.x, f.y - f.hitboxR - 18, tagAlpha, world.time, tagLabel);
          tagCount++;
        }
        for (const c of world.crabs) {
          if (tagCount >= 6) break;
          if (c.tier !== h.newTierStage) continue;
          drawNewlyEdibleTag(ctx, c.x, c.y - c.hitboxR - 22, tagAlpha, world.time, tagLabel);
          tagCount++;
        }
        if (world.octopuses) {
          for (const o of world.octopuses) {
            if (tagCount >= 6) break;
            if (o.tier !== h.newTierStage) continue;
            drawNewlyEdibleTag(ctx, o.x, o.y - o.hitboxR - 24, tagAlpha, world.time, tagLabel);
            tagCount++;
          }
        }
      }
    }

    // 19. Tumbling 3D Paper-Punch Confetti
    for (const c of world.confetti) {
      const a = Math.max(0, c.life / c.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.scale(Math.cos(c.flip), 1);
      ctx.fillStyle = c.col;
      const s = c.size;
      if (c.shape === 0) {
        ctx.fillRect(-s / 2, -s / 2, s, s * 0.75);
      } else if (c.shape === 1) {
        ctx.beginPath(); ctx.moveTo(0, -s * 0.65); ctx.lineTo(s * 0.65, s * 0.55); ctx.lineTo(-s * 0.65, s * 0.55); ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, s * 0.48, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 20. Comic Craft Impact Starbursts
    for (const ib of world.impactBursts) {
      drawImpactStarburst(ctx, ib);
    }

    // 21. Edge Warning Badges ("!" before Whale Shark, Hammerhead, or Barracuda)
    for (const w of world.warnings) {
      drawEdgeWarning(ctx, w, W, world.time);
    }

    // 22. Bouncy Paper-Sticker Score Popups
    if (world.popups.length > 0) {
      for (const p of world.popups) {
        drawStickerPopup(ctx, p);
      }
    }

    // 23. Shadowbox Stitched Card-Mat Frame + Full-Screen Golden (x2) / Rainbow (x3) Wave Fever Border!
    drawShadowboxFrame(ctx, W, H, worldId);
    if (world.mode === 'playing' && h.surgeLevel > 0) {
      drawSurgeFeverBorder(ctx, W, H, h.surgeLevel, world.time);
    }

    // 24. Soft dusk vignette during defeat sequence
    if (world.mode === 'dying') {
      const p = Math.min(1, (1.55 - world.dyingTimer) / 0.5);
      ctx.fillStyle = `rgba(22, 26, 44, ${0.28 * p})`;
      ctx.fillRect(0, 0, W, H);
    }

    // 25. Desktop Pointer Cursor
    if (world.mode === 'playing' && input.mode === 'pointer' && !input.isTouch && input.pointerActive) {
      drawCraftCursor(ctx, input.cursorX, input.cursorY, h.dashCd <= 0, world.time);
    }

    ctx.restore();
  }
}

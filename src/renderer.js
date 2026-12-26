// Layered 2.5D Papercraft Shadowbox Renderer (World 1: Levels 1-3)

import {
  buildShadowSilhouette,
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
  drawImpactStarburst,
  drawTissueSunbeams,
  drawTopScallopedWaves,
  drawBeadStrings,
  drawForegroundFeltKelp,
  drawPomPomUrchin,
  drawBonusBubble,
  drawEdgeWarning,
  drawCraftCursor
} from './animator.js';

export class PapercraftRenderer {
  constructor(canvas, assetsMap) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.img = {};
    this.sil = {};
    this.stopMotion = false;
    this._loadAssets(assetsMap);
  }

  _loadAssets(assetsMap) {
    const skipSil = new Set(['paper_bg', 'paper_bg_world2', 'paper_icon', 'paper_map_world1', 'paper_map_world2']);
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

  render(world, input) {
    const ctx = this.ctx;
    const W = world.W;
    const H = world.H;
    const h = world.hero;

    const t = this.stopMotion ? Math.floor(world.time * 15) / 15 : world.time;
    const parX = -(h.x / W - 0.5);
    const parY = -(h.y / H - 0.5);
    const shadowPx = 14;

    ctx.save();
    if (world.screenShake > 0.2) {
      ctx.translate((Math.random() - 0.5) * world.screenShake, (Math.random() - 0.5) * world.screenShake);
    }

    // 1. Handmade Layered Papercraft Backdrop (World 1 Reef OR World 2 Shipwreck!)
    const bgKey = world.level?.bgKey || 'paper_bg';
    const bg = this.img[bgKey] || this.img.paper_bg;
    if (bg && bg.complete && bg.naturalWidth) {
      const coverScale = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.07;
      const bw = bg.naturalWidth * coverScale;
      const bh = bg.naturalHeight * coverScale;
      ctx.drawImage(bg, (W - bw) / 2 + parX * 24, (H - bh) / 2 + parY * 14, bw, bh);
    } else {
      ctx.fillStyle = '#3d8a96';
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Breathing Crinkled Tissue-Paper Sunbeams
    drawTissueSunbeams(ctx, W, H, t, parX);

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

    // 8. Midground Whale Sharks, Swift Hammerhead Sharks, Barracudas & Kite Mantas
    for (const f of world.fish) {
      if (f.kind !== 'shark' && f.kind !== 'hammerhead' && f.kind !== 'barracuda' && f.kind !== 'manta') continue;
      drawArticulatedFish(ctx, this.img[f.key], this.sil[f.key], {
        x: f.x, y: f.y, width: f.width,
        flipAngle: f.flipAngle, rot: f.rot,
        swimPhase: f.swimPhase,
        waveAmp: f.kind === 'manta' ? 0.115 : f.kind === 'hammerhead' ? 0.105 : f.kind === 'shark' ? 0.065 : 0.09,
        waveFreq: f.kind === 'manta' ? 3.5 : f.kind === 'hammerhead' ? 5.2 : f.kind === 'shark' ? 3.8 : 5.0,
        chomp: f.chomp, depth: f.depth, shadowPx,
        strips: f.kind === 'manta' ? 7 : 8,
        fleeing: f.fleeing, t
      });
    }

    // 9. Origami Schools, Striped Angelfish, and Dual-State Inflating Pom-Pom Puffers
    for (const f of world.fish) {
      if (f.kind === 'shark' || f.kind === 'hammerhead' || f.kind === 'barracuda' || f.kind === 'manta') continue;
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
        drawArticulatedFish(ctx, this.img[f.key], this.sil[f.key], {
          x: f.x, y: f.y, width: f.width,
          flipAngle: f.flipAngle, rot: f.rot,
          swimPhase: f.swimPhase,
          waveAmp: f.kind === 'origami' ? 0.115 : 0.085,
          waveFreq: f.kind === 'origami' ? 5.6 : 4.4,
          chomp: f.chomp, depth: f.depth, shadowPx,
          strips: f.kind === 'origami' ? 5 : 7,
          fleeing: f.fleeing, t
        });
      }
    }

    // 10. World 2 Knit-Glove Octopuses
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

    // 12. Articulated Crocheted Ribbon Jellyfish
    for (const j of world.jellies) {
      drawArticulatedJellyfish(ctx, this.img.paper_jellyfish, this.sil.paper_jellyfish, {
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

    // 14. Equipped Playable Hero Craft Fish + Live Animated Accessory
    const isDefeated = world.mode === 'dying' || world.mode === 'gameover';
    const invulnAlpha = (!isDefeated && h.invuln > 0) ? (0.55 + 0.45 * Math.sin(world.time * 28)) : 1.0;
    const heroKey = h.assetKey || 'paper_hero';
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
      hatAnchor: h.hatAnchor,
      scarfAnchor: h.scarfAnchor,
      accessory: h.accessory,
      t
    });

    // 15. World 2 Crinkled Black Tissue-Paper Ink Clouds (shattered by ZRYW!)
    if (world.inkClouds) {
      for (const cl of world.inkClouds) {
        drawTissueInkCloud(ctx, cl, t);
      }
    }

    // 16. Foreground Swaying Felt Kelp & Pom-Pom Urchin (shifts gracefully when Treasure Chest is present!)
    drawForegroundFeltKelp(ctx, W, H, t, parX);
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

    // 15. Tumbling 3D Paper-Punch Confetti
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

    // 16. Comic Craft Impact Starbursts
    for (const ib of world.impactBursts) {
      drawImpactStarburst(ctx, ib);
    }

    // 17. Edge Warning Badges ("!" before Whale Shark, Hammerhead, or Barracuda)
    for (const w of world.warnings) {
      drawEdgeWarning(ctx, w, W, world.time);
    }

    // 18. Floating Score Popups
    if (world.popups.length > 0) {
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(24, 52, 68, 0.52)';
      for (const p of world.popups) {
        const a = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = a;
        ctx.font = `900 ${Math.round(16 * p.scale)}px system-ui, sans-serif`;
        ctx.strokeText(p.text, p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;
    }

    // 19. Soft dusk vignette during defeat sequence
    if (world.mode === 'dying') {
      const p = Math.min(1, (1.55 - world.dyingTimer) / 0.5);
      ctx.fillStyle = `rgba(22, 26, 44, ${0.28 * p})`;
      ctx.fillRect(0, 0, W, H);
    }

    // 20. Desktop Pointer Cursor
    if (world.mode === 'playing' && input.mode === 'pointer' && !input.isTouch && input.pointerActive) {
      drawCraftCursor(ctx, input.cursorX, input.cursorY, h.dashCd <= 0, world.time);
    }

    ctx.restore();
  }
}

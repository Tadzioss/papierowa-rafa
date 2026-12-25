// Layered 2.5D Papercraft Shadowbox Renderer

import {
  buildShadowSilhouette,
  createCardstockPattern,
  drawArticulatedFish,
  drawArticulatedJellyfish,
  drawAnimatedPufferfish,
  drawAnimatedClam,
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
    this.ctx = canvas.getContext('2d');
    this.img = {};
    this.sil = {};
    this.stopMotion = false;
    this.cardPattern = createCardstockPattern(this.ctx);
    this._loadAssets(assetsMap);
  }

  _loadAssets(assetsMap) {
    for (const [key, src] of Object.entries(assetsMap)) {
      const im = new Image();
      im.onload = () => {
        if (key !== 'paper_bg' && key !== 'paper_icon') {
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

    // 1. Handmade Layered Papercraft Backdrop (object-fit: cover + 1.07x parallax zoom)
    const bg = this.img.paper_bg;
    if (bg && bg.complete && bg.naturalWidth) {
      const coverScale = Math.max(W / bg.naturalWidth, H / bg.naturalHeight) * 1.07;
      const bw = bg.naturalWidth * coverScale;
      const bh = bg.naturalHeight * coverScale;
      ctx.drawImage(bg, (W - bw) / 2 + parX * 24, (H - bh) / 2 + parY * 14, bw, bh);
    } else {
      ctx.fillStyle = '#82cbd4';
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Breathing Crinkled Yellow Tissue-Paper Sunbeams
    drawTissueSunbeams(ctx, W, H, t, parX);

    // 3. Swinging Glass-Bead Bubble Strings
    drawBeadStrings(ctx, W, t, parX);

    // 4. Animated Hinged Paper Clam on seabed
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

    // 5. Midground Whale Sharks & Barracudas
    for (const f of world.fish) {
      if (f.kind !== 'shark' && f.kind !== 'barracuda') continue;
      drawArticulatedFish(ctx, this.img[f.key], this.sil[f.key], {
        x: f.x, y: f.y, width: f.width,
        flipAngle: f.flipAngle, rot: f.rot,
        swimPhase: f.swimPhase,
        waveAmp: f.kind === 'shark' ? 0.065 : 0.09,
        waveFreq: f.kind === 'shark' ? 3.8 : 5.0,
        chomp: f.chomp, depth: f.depth, shadowPx,
        fleeing: f.fleeing, t
      });
    }

    // 6. Origami Schools, Striped Angelfish, and Dual-State Inflating Pom-Pom Puffers
    for (const f of world.fish) {
      if (f.kind === 'shark' || f.kind === 'barracuda') continue;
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
          strips: f.kind === 'origami' ? 10 : 14,
          fleeing: f.fleeing, t
        });
      }
    }

    // 7. Articulated Crocheted Ribbon Jellyfish
    for (const j of world.jellies) {
      drawArticulatedJellyfish(ctx, this.img.paper_jellyfish, this.sil.paper_jellyfish, {
        x: j.x, y: j.y, width: j.width, phase: j.phase, shadowPx
      });
    }

    // 8. Wobbling Bonus Bubbles
    for (const b of world.bonuses) {
      drawBonusBubble(ctx, b, t);
    }

    // 9. Hero Stitched Felt Clownfish (with dizzy X-stitch eye & stars during defeat!)
    const isDefeated = world.mode === 'dying' || world.mode === 'gameover';
    const invulnAlpha = (!isDefeated && h.invuln > 0) ? (0.55 + 0.45 * Math.sin(world.time * 28)) : 1.0;
    drawArticulatedFish(ctx, this.img.paper_hero, this.sil.paper_hero, {
      x: h.x, y: h.y, width: h.width,
      flipAngle: h.flipAngle, rot: h.rot, squash: h.squash,
      swimPhase: h.swimPhase, waveAmp: isDefeated ? 0.04 : 0.09, waveFreq: 4.8,
      chomp: h.chomp, depth: 1.15, shadowPx,
      alpha: invulnAlpha, strips: 14,
      surgeGlow: h.surgeLevel,
      shield: h.shield,
      magnet: h.magnetTimer > 0,
      stunned: h.stunTimer,
      blinking: h.blink > 0,
      startled: h.startle,
      dizzy: isDefeated,
      t
    });

    // 10. Foreground Swaying Stitched Felt Kelp & Googly-Eyed Pom-Pom Urchin
    drawForegroundFeltKelp(ctx, W, H, t, parX);
    drawPomPomUrchin(ctx, W * 0.24 + parX * 20, H - 96 + parY * 8, h.x, h.y, t);

    // 11. Top Drifting Scalloped Paper Waves
    drawTopScallopedWaves(ctx, W, t, parX);

    // 12. Rising Glass Bubbles
    for (const b of world.bubbles) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 13. Tumbling 3D Paper-Punch Confetti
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

    // 14. Comic Craft Impact Starbursts (shows clearly what caught/poked you!)
    for (const ib of world.impactBursts) {
      drawImpactStarburst(ctx, ib);
    }

    // 15. Edge Warning Badges ("!" before Shark / Barracuda)
    for (const w of world.warnings) {
      drawEdgeWarning(ctx, w, W, world.time);
    }

    // 16. Floating Score Popups
    for (const p of world.popups) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.font = `900 ${Math.round(16 * p.scale)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(24, 52, 68, 0.52)';
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    // 17. Dramatic soft crimson-dusk vignette during defeat sequence
    if (world.mode === 'dying') {
      const p = Math.min(1, (1.55 - world.dyingTimer) / 0.5);
      const vg = ctx.createRadialGradient(h.x, h.y, W * 0.14, h.x, h.y, Math.max(W, H) * 0.75);
      vg.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vg.addColorStop(1, `rgba(26, 28, 46, ${0.42 * p})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }

    // 18. Desktop Pointer Cursor
    if (world.mode === 'playing' && input.mode === 'pointer' && !input.isTouch && input.pointerActive) {
      drawCraftCursor(ctx, input.cursorX, input.cursorY, h.dashCd <= 0, world.time);
    }

    // 19. Subtle unifying cardstock fiber grain
    if (this.cardPattern) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.10;
      ctx.fillStyle = this.cardPattern;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    ctx.restore();
  }
}

// Articulated 2.5D Papercraft Animation Engine
// Every creature, kelp frond, wave, bead string, clam, and urchin moves organically!

export function buildShadowSilhouette(img) {
  if (!img || !img.complete || !img.naturalWidth) return null;
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const cx = c.getContext('2d');
  cx.drawImage(img, 0, 0);
  cx.globalCompositeOperation = 'source-in';
  cx.fillStyle = '#153b50';
  cx.fillRect(0, 0, c.width, c.height);
  return c;
}

export function createCardstockPattern(ctx) {
  const tile = document.createElement('canvas');
  tile.width = 160;
  tile.height = 160;
  const tctx = tile.getContext('2d');
  const data = tctx.createImageData(160, 160);
  for (let i = 0; i < data.data.length; i += 4) {
    const v = 240 + Math.floor((Math.random() - 0.5) * 18);
    data.data[i] = v;
    data.data[i + 1] = v - 2;
    data.data[i + 2] = v - 5;
    data.data[i + 3] = 255;
  }
  tctx.putImageData(data, 0, 0);
  return ctx.createPattern(tile, 'repeat');
}

// ---------- 1. Articulated Multi-Strip Swimming Fish + 3D Card-Flip + Synced Shadow ----------
export function drawArticulatedFish(ctx, img, sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const {
    x, y, width, flipAngle = 0, rot = 0, squash = 1,
    swimPhase = 0, waveAmp = 0.085, waveFreq = 4.6,
    chomp = 0, depth = 1.0, shadowPx = 14,
    alpha = 1.0, strips = 14, surgeGlow = 0,
    shield = false, magnet = false, stunned = 0,
    blinking = false, startled = 0, fleeing = false,
    dizzy = false,
    t = 0
  } = opts;

  const h = width * (img.naturalHeight / img.naturalWidth);
  const cosF = Math.cos(flipAngle);
  const flipX = Math.abs(cosF) < 0.07 ? (cosF >= 0 ? 0.07 : -0.07) : cosF;
  const sx = flipX * squash;
  const sy = 1 / Math.sqrt(Math.max(0.55, squash));

  const renderStrips = (sourceImg) => {
    const sw = sourceImg.width / strips;
    const dw = width / strips;
    const overlap = 1.5;
    const breathY = 1 + Math.sin(swimPhase * 0.5) * 0.018;

    for (let i = 0; i < strips; i++) {
      const u = (i + 0.5) / strips;
      const tailFactor = Math.pow(Math.max(0, 1 - u), 1.48);
      const dy = Math.sin(swimPhase - (1 - u) * waveFreq) * (h * waveAmp) * tailFactor;

      let dx = 0;
      let stripH = h * breathY;
      if (chomp > 0.02 && u > 0.72) {
        const noseT = (u - 0.72) / 0.28;
        dx += chomp * width * 0.045 * noseT;
        stripH *= 1 + chomp * 0.08 * noseT;
      }

      const srcX = i * sw;
      const dstX = -width * 0.5 + i * dw + dx;
      const dstY = -stripH * 0.5 + dy;
      ctx.drawImage(
        sourceImg,
        srcX, 0, Math.min(sw + 0.6, sourceImg.width - srcX), sourceImg.height,
        dstX - overlap * 0.4, dstY, dw + overlap, stripH
      );
    }
  };

  // 1a. Synchronized articulated directional cast shadow
  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.22 * alpha;
    ctx.translate(x + shadowPx * depth * 0.72, y + shadowPx * depth * 1.05);
    ctx.rotate(rot);
    ctx.scale(sx * 1.01, sy * 1.01);
    renderStrips(sil);
    ctx.restore();
  }

  // 1b. Golden / Rainbow Wave Surge Aura behind Hero
  if (surgeGlow > 0.05) {
    ctx.save();
    const r = width * (0.64 + Math.sin(t * 10) * 0.04);
    const g = ctx.createRadialGradient(x, y, width * 0.16, x, y, r);
    g.addColorStop(0, surgeGlow > 1.2 ? 'rgba(255, 110, 180, 0.45)' : 'rgba(255, 224, 102, 0.42)');
    g.addColorStop(0.6, 'rgba(126, 249, 255, 0.22)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 1c. Magnet pulsing paper-wave rings
  if (magnet) {
    ctx.save();
    for (let k = 0; k < 2; k++) {
      const p = ((t * 1.4 + k * 0.5) % 1);
      ctx.strokeStyle = `rgba(255, 232, 130, ${(1 - p) * 0.65})`;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(x, y, width * (0.55 + p * 0.95), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 1d. Main Articulated Felt/Cardstock Sprite
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot + (stunned > 0 ? Math.sin(t * 28) * 0.14 : 0));
  ctx.scale(sx, sy);
  renderStrips(img);

  // Live animated felt chomp snap crescent at mouth
  if (chomp > 0.15 && !dizzy) {
    ctx.fillStyle = 'rgba(125, 38, 28, 0.72)';
    ctx.beginPath();
    ctx.ellipse(width * 0.39, h * 0.08, width * 0.075 * chomp, h * 0.085 * chomp, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cute crossed X-stitch dizzy button eye during defeat tumble!
  if (dizzy) {
    const ex = width * 0.275;
    const ey = -h * 0.055;
    const er = width * 0.076;
    ctx.fillStyle = '#241b1c';
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff9e6';
    ctx.lineWidth = Math.max(2.2, width * 0.025);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - er * 0.52, ey - er * 0.52);
    ctx.lineTo(ex + er * 0.52, ey + er * 0.52);
    ctx.moveTo(ex + er * 0.52, ey - er * 0.52);
    ctx.lineTo(ex - er * 0.52, ey + er * 0.52);
    ctx.stroke();
  } else if (blinking) {
    // Periodic stitched blink eyelid
    ctx.fillStyle = '#f39237';
    ctx.beginPath();
    ctx.arc(width * 0.275, -h * 0.055, width * 0.075, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3d2212';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(width * 0.275, -h * 0.03, width * 0.05, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // Cardstock thickness glint mid 3D card-flip
  const edge = Math.abs(Math.sin(flipAngle));
  if (edge > 0.45) {
    ctx.fillStyle = `rgba(255, 252, 236, ${(edge - 0.45) * 0.55})`;
    ctx.fillRect(-width * 0.45, -h * 0.45, width * 0.9, h * 0.9);
  }
  ctx.restore();

  // 1e. Wobbling Shield Bubble
  if (shield) {
    ctx.save();
    const wobX = 1 + Math.sin(t * 6.5) * 0.035;
    const wobY = 1 - Math.sin(t * 6.5) * 0.035;
    ctx.translate(x, y);
    ctx.scale(wobX, wobY);
    const sr = width * 0.56;
    const sg = ctx.createRadialGradient(-sr * 0.25, -sr * 0.25, sr * 0.1, 0, 0, sr);
    sg.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    sg.addColorStop(0.7, 'rgba(130, 235, 255, 0.16)');
    sg.addColorStop(1, 'rgba(130, 235, 255, 0.55)');
    ctx.fillStyle = sg;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, sr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath();
    ctx.ellipse(-sr * 0.32, -sr * 0.32, sr * 0.18, sr * 0.1, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 1f. Orbiting stitched stars when stunned or knocked out!
  if (stunned > 0 || dizzy) {
    ctx.save();
    for (let s = 0; s < 3; s++) {
      const a = t * 5.6 + (s * Math.PI * 2) / 3;
      const sxp = x + Math.cos(a) * width * 0.38;
      const syp = y - h * 0.44 + Math.sin(a) * 11;
      drawMiniFeltStar(ctx, sxp, syp, dizzy ? 9 : 7.5, s % 2 === 0 ? '#ffe066' : '#ff9ebb');
    }
    ctx.restore();
  }

  // 1g. Startled red paper "!" or fleeing sweat-drop
  if (startled > 0.2 && !dizzy) {
    ctx.save();
    ctx.font = '900 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = 4;
    ctx.strokeText('!', x, y - h * 0.52);
    ctx.fillStyle = '#ff5252';
    ctx.fillText('!', x, y - h * 0.52);
    ctx.restore();
  } else if (fleeing) {
    ctx.save();
    const dropY = y - h * 0.36 + Math.sin(t * 14) * 3;
    const dropX = x - Math.sign(cosF || 1) * width * 0.22;
    ctx.fillStyle = '#e0f7ff';
    ctx.strokeStyle = '#3b8ba3';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(dropX, dropY - 7);
    ctx.quadraticCurveTo(dropX + 5, dropY + 2, dropX, dropY + 5);
    ctx.quadraticCurveTo(dropX - 5, dropY + 2, dropX, dropY - 7);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

// ---------- Comic Craft Impact Starburst (for Defeat / Big Hit!) ----------
export function drawImpactStarburst(ctx, burst) {
  const prog = 1 - burst.life / burst.maxLife;
  const scale = prog < 0.22 ? (prog / 0.22) * 1.18 : (1.18 - (prog - 0.22) * 0.25);
  const alpha = Math.max(0, Math.min(1, (burst.life / burst.maxLife) * 1.4));
  const spikes = 12;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(burst.x, burst.y);
  ctx.rotate(prog * 0.45);
  ctx.scale(scale, scale);

  // Soft cast shadow
  ctx.fillStyle = 'rgba(20, 46, 62, 0.25)';
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 74 : 42;
    const a = (i * Math.PI) / spikes;
    const px = Math.cos(a) * r + 5;
    const py = Math.sin(a) * r + 7;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Coral-red & warm yellow cutout comic burst
  ctx.fillStyle = '#ff6b6b';
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 74 : 42;
    const a = (i * Math.PI) / spikes;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 54 : 30;
    const a = (i * Math.PI) / spikes + 0.14;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([6, 4]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Clear comic impact label (unrotated so it is 100% readable!)
  ctx.rotate(-prog * 0.45);
  ctx.font = '900 18px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#ffffff';
  ctx.strokeText(burst.label, 0, 0);
  ctx.fillStyle = '#c92a2a';
  ctx.fillText(burst.label, 0, 0);
  ctx.restore();
}

// ---------- 2. Articulated Crocheted Jellyfish (Pulsing Bell + Flowing Yarn Ribbons) ----------
export function drawArticulatedJellyfish(ctx, img, sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const { x, y, width, phase = 0, shadowPx = 14, depth = 0.9 } = opts;
  const h = width * (img.naturalHeight / img.naturalWidth);
  const rows = 14;

  const renderRows = (sourceImg) => {
    const sh = sourceImg.height / rows;
    const dh = h / rows;
    const overlap = 1.5;
    const bellPulse = Math.sin(phase);

    for (let j = 0; j < rows; j++) {
      const v = (j + 0.5) / rows;
      let rowW = width;
      let dx = 0;
      let dy = 0;

      if (v < 0.44) {
        const bellFactor = Math.sin((v / 0.44) * Math.PI);
        rowW = width * (1 + bellPulse * 0.13 * bellFactor);
        dy = -bellPulse * 5 * (1 - v);
      } else {
        const tentT = (v - 0.40) / 0.60;
        dx = Math.sin(phase * 1.35 - tentT * 5.2) * (13 * tentT * tentT + 3 * tentT);
        rowW = width * (1 - bellPulse * 0.04 * (1 - tentT));
      }

      const srcY = j * sh;
      const dstY = -h * 0.5 + j * dh + dy;
      ctx.drawImage(
        sourceImg,
        0, srcY, sourceImg.width, Math.min(sh + 0.6, sourceImg.height - srcY),
        -rowW * 0.5 + dx, dstY - overlap * 0.4, rowW, dh + overlap
      );
    }
  };

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.translate(x + shadowPx * depth * 0.65, y + shadowPx * depth * 0.95);
    ctx.rotate(Math.sin(phase * 0.6) * 0.07);
    renderRows(sil);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(phase * 0.6) * 0.07);
  renderRows(img);
  ctx.restore();
}

// ---------- 3. Dual-State Elastic Inflating Pom-Pom Pufferfish ----------
export function drawAnimatedPufferfish(ctx, calmImg, calmSil, puffImg, puffSil, opts) {
  const {
    x, y, width, flipAngle = 0, rot = 0,
    swimPhase = 0, puffAmount = 0, puffSpring = 1,
    shadowPx = 14, depth = 0.95, t = 0
  } = opts;

  if (puffAmount < 0.42) {
    drawArticulatedFish(ctx, calmImg, calmSil, {
      x, y, width, flipAngle, rot,
      squash: puffSpring * (1 + Math.sin(swimPhase * 0.7) * 0.03),
      swimPhase, waveAmp: 0.075, waveFreq: 4.2,
      depth, shadowPx, strips: 12, t
    });
    return;
  }

  if (!puffImg || !puffImg.complete || !puffImg.naturalWidth) return;
  const h = width * (puffImg.naturalHeight / puffImg.naturalWidth);
  const cosF = Math.cos(flipAngle);
  const flipX = Math.abs(cosF) < 0.08 ? (cosF >= 0 ? 0.08 : -0.08) : cosF;
  const quiver = Math.sin(t * 36) * 0.045;
  const sx = flipX * puffSpring * (1 + Math.sin(t * 14) * 0.035);
  const sy = (1 / Math.sqrt(Math.max(0.65, puffSpring))) * (1 - Math.sin(t * 14) * 0.035);

  ctx.save();
  ctx.strokeStyle = `rgba(255, 92, 92, ${0.42 + Math.sin(t * 12) * 0.2})`;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.arc(x, y, width * 0.56 + Math.sin(t * 10) * 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  if (puffSil) {
    ctx.save();
    ctx.globalAlpha = 0.24;
    ctx.translate(x + shadowPx * depth * 0.75, y + shadowPx * depth * 1.05);
    ctx.rotate(rot + quiver);
    ctx.scale(sx, sy);
    ctx.drawImage(puffSil, -width / 2, -h / 2, width, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot + quiver);
  ctx.scale(sx, sy);
  ctx.drawImage(puffImg, -width / 2, -h / 2, width, h);
  ctx.restore();
}

// ---------- 4. Hinged Animated Paper Clam with Rotating Button Pearl ----------
export function drawAnimatedClam(ctx, openImg, openSil, closedImg, closedSil, opts) {
  const { x, y, width, state, isGold, spring = 1, pearlTaken = false, shadowPx = 12, t = 0 } = opts;
  const isOpen = state === 'open' || state === 'warning';
  const img = isOpen ? openImg : closedImg;
  const sil = isOpen ? openSil : closedSil;
  if (!img || !img.complete || !img.naturalWidth) return;

  const h = width * (img.naturalHeight / img.naturalWidth);
  const rattleX = state === 'warning' ? Math.sin(t * 48) * 4.5 : 0;
  const rattleRot = state === 'warning' ? Math.sin(t * 44) * 0.06 : Math.sin(t * 1.8) * 0.015;
  const breath = 1 + Math.sin(t * 2.4) * 0.02;
  const sx = spring * breath;
  const sy = (1 / Math.sqrt(Math.max(0.65, spring))) * (2 - breath);

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.translate(x + rattleX + shadowPx * 0.5, y + shadowPx * 0.65);
    ctx.rotate(rattleRot);
    ctx.scale(sx, sy);
    ctx.drawImage(sil, -width / 2, -h * 0.85, width, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x + rattleX, y);
  ctx.rotate(rattleRot);
  ctx.scale(sx, sy);
  ctx.drawImage(img, -width / 2, -h * 0.85, width, h);

  if (isOpen && !pearlTaken) {
    const px = 0;
    const py = -h * 0.28;
    const pulse = 0.78 + 0.22 * Math.sin(t * 5.2);
    const glowR = isGold ? 46 * pulse : 34 * pulse;
    const g = ctx.createRadialGradient(px, py, 4, px, py, glowR);
    if (isGold) {
      g.addColorStop(0, 'rgba(255, 240, 120, 0.92)');
      g.addColorStop(0.45, 'rgba(255, 196, 60, 0.55)');
      g.addColorStop(1, 'rgba(255, 220, 90, 0)');
    } else {
      g.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      g.addColorStop(0.5, 'rgba(210, 248, 255, 0.28)');
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, glowR, 0, Math.PI * 2);
    ctx.fill();

    if (isGold) {
      ctx.fillStyle = 'rgba(255, 206, 52, 0.72)';
      ctx.beginPath();
      ctx.arc(px, py, width * 0.125, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(px - 8, py - 8);
    ctx.rotate(t * 2.4);
    drawMiniFeltStar(ctx, 0, 0, 7 * pulse, isGold ? '#fff8cc' : '#ffffff');
    ctx.restore();
  }

  if (state === 'warning') {
    ctx.font = '900 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = 3.5;
    ctx.strokeText('!', 0, -h * 0.92);
    ctx.fillStyle = '#ff5252';
    ctx.fillText('!', 0, -h * 0.92);
  }
  ctx.restore();
}

// ---------- 5. Living Diorama Props ----------
export function drawTissueSunbeams(ctx, W, H, t, parX) {
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sway = Math.sin(t * 0.85 + i * 1.2) * 20;
    const xTop = W * (0.66 + i * 0.085) + parX * 14;
    const xBot = xTop - 220 + sway + parX * 5;
    const alpha = 0.075 + Math.sin(t * 1.1 + i) * 0.028;
    const grad = ctx.createLinearGradient(xTop, 0, xBot, H * 0.82);
    grad.addColorStop(0, `rgba(255, 244, 168, ${alpha * 1.8})`);
    grad.addColorStop(1, 'rgba(255, 244, 168, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(xTop, 0);
    ctx.lineTo(xTop + 56, 0);
    ctx.lineTo(xBot + 115, H * 0.82);
    ctx.lineTo(xBot, H * 0.82);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawTopScallopedWaves(ctx, W, t, parX) {
  const rows = [
    { y: 20, r: 44, col: '#5cb3c4', sp: 16, par: 12 },
    { y: 4, r: 38, col: '#84cedb', sp: -20, par: 20 }
  ];
  for (const row of rows) {
    ctx.save();
    ctx.shadowColor = 'rgba(14, 52, 70, 0.24)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = row.col;
    const step = row.r * 1.5;
    const shift = ((t * row.sp) % step + step) % step;
    ctx.beginPath();
    ctx.moveTo(-step * 2, 0);
    for (let x = -step * 2; x <= W + step * 2; x += step) {
      ctx.arc(x + shift + parX * row.par, row.y, row.r, 0, Math.PI, false);
    }
    ctx.lineTo(W + step * 2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function drawBeadStrings(ctx, W, t, parX) {
  const strings = [
    { xRatio: 0.09, count: 6, phase: 0.2 },
    { xRatio: 0.25, count: 5, phase: 1.5 },
    { xRatio: 0.76, count: 6, phase: 2.7 },
    { xRatio: 0.91, count: 5, phase: 4.1 }
  ];
  for (const bs of strings) {
    const bx = W * bs.xRatio + parX * 18;
    const sway = Math.sin(t * 1.55 + bs.phase) * 11;
    const topY = 44;
    const len = 24 + bs.count * 20;

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bx, topY);
    ctx.quadraticCurveTo(bx + sway * 0.5, topY + len * 0.55, bx + sway, topY + len);
    ctx.stroke();

    for (let i = 1; i <= bs.count; i++) {
      const f = i / bs.count;
      const x = bx + sway * f * f;
      const y = topY + len * f;
      const r = 4.6 + (i % 2) * 1.6;
      ctx.fillStyle = 'rgba(20, 56, 74, 0.16)';
      ctx.beginPath(); ctx.arc(x + 4, y + 6, r, 0, Math.PI * 2); ctx.fill();
      const bg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0.6, x, y, r);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(0.45, i % 2 === 0 ? 'rgba(210, 246, 255, 0.88)' : 'rgba(255, 224, 242, 0.84)');
      bg.addColorStop(1, 'rgba(130, 195, 215, 0.55)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

export function drawForegroundFeltKelp(ctx, W, H, t, parX) {
  const fronds = [
    { x: 48, h: 175, w: 22, col: '#5c9c58', phase: 0.0 },
    { x: 96, h: 130, w: 18, col: '#74b56a', phase: 1.4 },
    { x: W - 52, h: 182, w: 22, col: '#5c9c58', phase: 2.3 },
    { x: W - 104, h: 138, w: 18, col: '#74b56a', phase: 3.5 }
  ];
  for (const f of fronds) {
    const bx = f.x + parX * 26;
    const by = H + 12;
    const sway1 = Math.sin(t * 1.55 + f.phase) * 18;
    const sway2 = Math.sin(t * 1.55 + f.phase + 0.9) * 30;

    ctx.save();
    ctx.shadowColor = 'rgba(14, 46, 62, 0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = f.col;
    ctx.beginPath();
    ctx.moveTo(bx - f.w * 0.55, by);
    ctx.bezierCurveTo(
      bx - f.w * 0.7 + sway1, by - f.h * 0.38,
      bx - f.w * 0.4 + sway2, by - f.h * 0.72,
      bx + sway2, by - f.h
    );
    ctx.bezierCurveTo(
      bx + f.w * 0.45 + sway2, by - f.h * 0.72,
      bx + f.w * 0.75 + sway1, by - f.h * 0.38,
      bx + f.w * 0.55, by
    );
    ctx.closePath();
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(255, 252, 238, 0.82)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(bx, by - 6);
    ctx.bezierCurveTo(bx + sway1 * 0.9, by - f.h * 0.38, bx + sway2 * 0.9, by - f.h * 0.72, bx + sway2 * 0.96, by - f.h + 10);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
}

export function drawPomPomUrchin(ctx, ux, uy, heroX, heroY, t) {
  ctx.save();
  ctx.translate(ux, uy);
  ctx.fillStyle = 'rgba(18, 48, 64, 0.24)';
  ctx.beginPath(); ctx.ellipse(7, 15, 36, 20, 0, 0, Math.PI * 2); ctx.fill();

  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    const len = 30 + (i % 3) * 5 + Math.sin(t * 3.0 + i) * 2.2;
    ctx.strokeStyle = i % 2 === 0 ? '#dcc2a6' : '#c7a98a';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    ctx.stroke();
  }
  const cg = ctx.createRadialGradient(-4, -5, 2, 0, 0, 19);
  cg.addColorStop(0, '#edd8c0'); cg.addColorStop(1, '#ba9979');
  ctx.fillStyle = cg;
  ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();

  const ang = Math.atan2(heroY - uy, heroX - ux);
  for (const ox of [-8.5, 9.5]) {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#9aa8b2';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(ox, -2, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#18181b';
    ctx.beginPath(); ctx.arc(ox + Math.cos(ang) * 3.5, -2 + Math.sin(ang) * 3.5, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ox + Math.cos(ang) * 3.5 - 1.3, -3.3 + Math.sin(ang) * 3.5, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawMiniFeltStar(ctx, x, y, r, color = '#ffd54f') {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(a) * rad;
    const py = Math.sin(a) * rad;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawBonusBubble(ctx, b, t) {
  ctx.save();
  ctx.translate(b.x, b.y);
  const wobX = 1 + Math.sin(t * 5.2 + b.phase) * 0.06;
  const wobY = 1 - Math.sin(t * 5.2 + b.phase) * 0.06;
  ctx.scale(wobX, wobY);

  ctx.fillStyle = 'rgba(18, 52, 68, 0.16)';
  ctx.beginPath(); ctx.arc(8, 12, b.r, 0, Math.PI * 2); ctx.fill();

  const bg = ctx.createRadialGradient(-b.r * 0.3, -b.r * 0.3, 3, 0, 0, b.r);
  bg.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  bg.addColorStop(0.55, b.kind === 'shield' ? 'rgba(126, 238, 255, 0.38)'
    : b.kind === 'magnet' ? 'rgba(255, 180, 210, 0.42)'
    : 'rgba(255, 236, 138, 0.45)');
  bg.addColorStop(1, 'rgba(255, 255, 255, 0.65)');
  ctx.fillStyle = bg;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.rotate(Math.sin(t * 3.2 + b.phase) * 0.22);
  if (b.kind === 'star') {
    drawMiniFeltStar(ctx, 0, 0, 15, '#ffd54f');
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 2]);
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.stroke();
  } else if (b.kind === 'shield') {
    ctx.fillStyle = '#48cae4';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -13); ctx.lineTo(12, -8); ctx.lineTo(10, 4); ctx.quadraticCurveTo(0, 15, 0, 15);
    ctx.quadraticCurveTo(0, 15, -10, 4); ctx.lineTo(-12, -8); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else {
    ctx.strokeStyle = '#ff595e';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(0, 2, 9, Math.PI, 0, false);
    ctx.moveTo(-9, 2); ctx.lineTo(-9, 10);
    ctx.moveTo(9, 2); ctx.lineTo(9, 10);
    ctx.stroke();
    ctx.fillStyle = '#e0e7ef';
    ctx.fillRect(-12.5, 8, 7, 5);
    ctx.fillRect(5.5, 8, 7, 5);
  }
  ctx.restore();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.beginPath(); ctx.ellipse(-b.r * 0.36, -b.r * 0.36, 6, 3.5, -0.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawEdgeWarning(ctx, w, W, t) {
  const pulse = 1 + Math.sin(t * 20) * 0.14;
  const x = w.side === 'left' ? 42 : W - 42;
  const y = w.y;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  ctx.fillStyle = 'rgba(18, 42, 56, 0.32)';
  ctx.beginPath(); ctx.arc(4, 6, 24, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = w.kind === 'hammerhead' ? '#00a8b5' : w.kind === 'shark' ? '#e63946' : '#f77f00';
  ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 26px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', 0, 1);

  const dir = w.side === 'left' ? 1 : -1;
  ctx.fillStyle = '#fffdf7';
  ctx.beginPath();
  ctx.moveTo(dir * 32, 0);
  ctx.lineTo(dir * 22, -7);
  ctx.lineTo(dir * 22, 7);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ---------- 8. Animated Scuttling & Hopping Krab-Spinacz ----------
export function drawAnimatedCrab(ctx, img, sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const { x, y, groundY, width, phase = 0, squash = 1, hopping = false, shadowPx = 12 } = opts;
  const h = width * (img.naturalHeight / img.naturalWidth);
  const rows = 10;
  const rock = Math.sin(phase * 2.2) * (hopping ? 0.16 : 0.095);
  const sx = squash;
  const sy = 1 / Math.sqrt(Math.max(0.6, squash));

  const renderCrabRows = (sourceImg) => {
    const sh = sourceImg.height / rows;
    const dh = h / rows;
    const overlap = 1.4;
    for (let j = 0; j < rows; j++) {
      const v = (j + 0.5) / rows;
      let dx = 0;
      let dy = 0;
      if (v < 0.36) {
        // Clothespin claws playfully bob & snap!
        dy = Math.sin(phase * 5.2) * 3.2 * (1 - v);
        dx = Math.sin(phase * 4.0) * 2.4;
      } else if (v > 0.66) {
        // Little cardstock legs tip-tap horizontally in marching cadence!
        const legT = (v - 0.66) / 0.34;
        dx = Math.sin(phase * 7.5 + j * 1.4) * (5.5 * legT);
      }
      const srcY = j * sh;
      ctx.drawImage(
        sourceImg,
        0, srcY, sourceImg.width, Math.min(sh + 0.6, sourceImg.height - srcY),
        -width * 0.5 + dx, -h * 0.5 + j * dh + dy - overlap * 0.4, width, dh + overlap
      );
    }
  };

  // Ground shadow shrinks smoothly when crab hops into the water!
  const heightAbove = Math.max(0, groundY - y);
  const shScale = Math.max(0.42, 1 - heightAbove / 220);
  ctx.save();
  ctx.fillStyle = `rgba(18, 48, 64, ${0.24 * shScale})`;
  ctx.beginPath();
  ctx.ellipse(x + 4, groundY + h * 0.36, width * 0.42 * shScale, 11 * shScale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.translate(x + shadowPx * 0.55, y + shadowPx * 0.8);
    ctx.rotate(rock);
    ctx.scale(sx, sy);
    renderCrabRows(sil);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rock);
  ctx.scale(sx, sy);
  renderCrabRows(img);
  ctx.restore();
}

// ---------- 9. Flowing Satin & Crepe-Paper Ribbon Current (Prąd Wstążkowy!) ----------
export function drawRibbonCurrent(ctx, cur, W, t) {
  const { y, height, dir, state, alpha = 1 } = cur;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  if (state === 'warning') {
    // Soft pulsing stitched guide stream before current rushes in!
    const pulse = 0.35 + 0.25 * Math.sin(t * 14);
    ctx.strokeStyle = `rgba(255, 250, 224, ${pulse})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -t * 95 * dir;
    for (const off of [-height * 0.28, 0, height * 0.28]) {
      ctx.beginPath();
      ctx.moveTo(0, y + off);
      ctx.lineTo(W, y + off);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }

  // 3 flowing wavy satin ribbons with stitched centers and racing directional chevrons!
  const ribbons = [
    { offY: -height * 0.27, amp: 11, w: 22, col: 'rgba(134, 240, 245, 0.34)', spd: 190, ph: 0 },
    { offY: 0, amp: 13, w: 28, col: 'rgba(255, 236, 140, 0.32)', spd: 250, ph: 1.7 },
    { offY: height * 0.27, amp: 10, w: 20, col: 'rgba(255, 178, 198, 0.30)', spd: 210, ph: 3.2 }
  ];

  for (const rb of ribbons) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = rb.col;
    ctx.lineWidth = rb.w;
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 28) {
      const wy = y + rb.offY + Math.sin(x * 0.011 - t * 4.5 * dir + rb.ph) * rb.amp;
      x === -20 ? ctx.moveTo(x, wy) : ctx.lineTo(x, wy);
    }
    ctx.stroke();

    // Fine white hand-sewn stitch line dancing along each satin ribbon!
    ctx.strokeStyle = 'rgba(255, 253, 244, 0.58)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([8, 8]);
    ctx.lineDashOffset = -t * rb.spd * dir;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Flowing directional paper chevrons (» » »)
  const step = 135;
  const shift = ((t * 230 * dir) % step + step) % step;
  ctx.fillStyle = 'rgba(255, 253, 240, 0.65)';
  ctx.font = '900 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const ch = dir > 0 ? '»' : '«';
  for (let x = -step; x <= W + step; x += step) {
    const px = x + shift;
    const py = y + Math.sin(px * 0.011 - t * 4.5 * dir) * 10;
    ctx.fillText(ch, px, py);
  }
  ctx.restore();
}

// ---------- 10. Animated Corrugated-Cardboard Treasure Chest ----------
export function drawAnimatedTreasureChest(ctx, openImg, openSil, closedImg, closedSil, opts) {
  const { x, y, width, state, spring = 1, shadowPx = 12, t = 0 } = opts;
  const isOpen = state === 'open';
  const img = isOpen ? openImg : closedImg;
  const sil = isOpen ? openSil : closedSil;
  if (!img || !img.complete || !img.naturalWidth) return;

  const h = width * (img.naturalHeight / img.naturalWidth);
  const rattle = state === 'rattling' ? Math.sin(t * 42) * 4.2 : 0;
  const rot = state === 'rattling' ? Math.sin(t * 36) * 0.055 : Math.sin(t * 1.6) * 0.012;
  const breath = 1 + Math.sin(t * 2.2) * 0.018;
  const sx = spring * breath;
  const sy = (1 / Math.sqrt(Math.max(0.65, spring))) * (2 - breath);

  // Warm golden tissue-paper glow radiating behind chest when open or rattling!
  if (isOpen || state === 'rattling') {
    const pulse = 0.78 + 0.22 * Math.sin(t * 6);
    const r = (isOpen ? 76 : 44) * pulse;
    const g = ctx.createRadialGradient(x, y - h * 0.45, 8, x, y - h * 0.45, r);
    g.addColorStop(0, 'rgba(255, 238, 120, 0.75)');
    g.addColorStop(0.55, 'rgba(255, 198, 70, 0.25)');
    g.addColorStop(1, 'rgba(255, 220, 90, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y - h * 0.45, r, 0, Math.PI * 2); ctx.fill();
  }

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.translate(x + rattle + shadowPx * 0.5, y + shadowPx * 0.65);
    ctx.rotate(rot);
    ctx.scale(sx, sy);
    ctx.drawImage(sil, -width / 2, -h * 0.88, width, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x + rattle, y);
  ctx.rotate(rot);
  ctx.scale(sx, sy);
  ctx.drawImage(img, -width / 2, -h * 0.88, width, h);
  ctx.restore();
}

// ---------- 11. Spinning 3D Shiny Golden Craft Button Collectible ----------
export function drawGoldenButton(ctx, btn, t) {
  const spin = Math.cos(t * 4.5 + btn.phase);
  const scaleX = Math.abs(spin) < 0.16 ? (spin >= 0 ? 0.16 : -0.16) : spin;
  const r = btn.r;

  ctx.save();
  ctx.translate(btn.x, btn.y);

  // Twinkling halo
  const g = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.9);
  g.addColorStop(0, 'rgba(255, 242, 140, 0.65)');
  g.addColorStop(1, 'rgba(255, 220, 90, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2); ctx.fill();

  // Cast shadow
  ctx.save();
  ctx.translate(5, 7);
  ctx.scale(scaleX, 1);
  ctx.fillStyle = 'rgba(18, 48, 64, 0.22)';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Golden 4-hole craft button
  ctx.scale(scaleX, 1);
  const bg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 1, 0, 0, r);
  bg.addColorStop(0, '#fff7c2');
  bg.addColorStop(0.5, '#ffd43b');
  bg.addColorStop(1, '#d99316');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#9c640c';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Inner rim & 4 button holes + X thread stitch
  ctx.strokeStyle = 'rgba(255, 250, 210, 0.78)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#7f4f08';
  for (const [hx, hy] of [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]]) {
    ctx.beginPath(); ctx.arc(hx, hy, 1.7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-3.5, -3.5); ctx.lineTo(3.5, 3.5);
  ctx.moveTo(3.5, -3.5); ctx.lineTo(-3.5, 3.5);
  ctx.stroke();
  ctx.restore();
}

export function drawCraftCursor(ctx, x, y, dashReady, t) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(t * 1.4);
  ctx.strokeStyle = dashReady ? 'rgba(255, 252, 236, 0.85)' : 'rgba(255, 210, 140, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, dashReady ? 14 : 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Articulated 2.5D Papercraft Animation Engine (Mobile-Optimized: Zero shadowBlur, Pre-Baked Sprites, Adaptive Strips)
// Every creature, kelp frond, wave, bead string, clam, crab, chest, and urchin moves organically at 60/120 FPS!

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

export function createCardstockPattern() {
  // Texture is already baked into photographed paper_bg & felt sprites; skip full-screen multiply pass on mobile!
  return null;
}

// ---------- Pre-Baked Tiny Offscreen Craft Sprites (Eliminates ~40 createRadialGradient calls/frame!) ----------
const _spriteCache = {
  beadBlue: null,
  beadPink: null,
  glowGold: null,
  glowPink: null,
  glowWhite: null,
  goldButton: null
};

function _makeOffscreen(size, drawFn) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  drawFn(c.getContext('2d'), size);
  return c;
}

function _getBeadSprite(isBlue) {
  const key = isBlue ? 'beadBlue' : 'beadPink';
  if (!_spriteCache[key]) {
    _spriteCache[key] = _makeOffscreen(24, (cx, sz) => {
      const r = sz * 0.44;
      const mid = sz * 0.5;
      const g = cx.createRadialGradient(mid - r * 0.3, mid - r * 0.3, 0.6, mid, mid, r);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, isBlue ? 'rgba(210, 246, 255, 0.90)' : 'rgba(255, 224, 242, 0.88)');
      g.addColorStop(1, 'rgba(130, 195, 215, 0.55)');
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(mid, mid, r, 0, Math.PI * 2);
      cx.fill();
    });
  }
  return _spriteCache[key];
}

function _getGlowSprite(kind) {
  const key = kind === 'pink' ? 'glowPink' : kind === 'white' ? 'glowWhite' : 'glowGold';
  if (!_spriteCache[key]) {
    _spriteCache[key] = _makeOffscreen(96, (cx, sz) => {
      const mid = sz * 0.5;
      const g = cx.createRadialGradient(mid, mid, 4, mid, mid, mid);
      if (kind === 'pink') {
        g.addColorStop(0, 'rgba(255, 110, 180, 0.50)');
        g.addColorStop(0.58, 'rgba(126, 249, 255, 0.24)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else if (kind === 'white') {
        g.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
        g.addColorStop(0.5, 'rgba(210, 248, 255, 0.28)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      } else {
        g.addColorStop(0, 'rgba(255, 236, 110, 0.78)');
        g.addColorStop(0.5, 'rgba(255, 196, 60, 0.32)');
        g.addColorStop(1, 'rgba(255, 220, 90, 0)');
      }
      cx.fillStyle = g;
      cx.beginPath();
      cx.arc(mid, mid, mid, 0, Math.PI * 2);
      cx.fill();
    });
  }
  return _spriteCache[key];
}

function _getGoldenButtonSprite() {
  if (!_spriteCache.goldButton) {
    _spriteCache.goldButton = _makeOffscreen(48, (cx, sz) => {
      const mid = sz * 0.5;
      const r = 18;
      const bg = cx.createRadialGradient(mid - r * 0.3, mid - r * 0.3, 1.5, mid, mid, r);
      bg.addColorStop(0, '#fff7c2');
      bg.addColorStop(0.5, '#ffd43b');
      bg.addColorStop(1, '#d99316');
      cx.fillStyle = bg;
      cx.strokeStyle = '#9c640c';
      cx.lineWidth = 2;
      cx.beginPath();
      cx.arc(mid, mid, r, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();

      cx.strokeStyle = 'rgba(255, 250, 210, 0.8)';
      cx.lineWidth = 1.6;
      cx.beginPath();
      cx.arc(mid, mid, r * 0.72, 0, Math.PI * 2);
      cx.stroke();

      cx.fillStyle = '#7f4f08';
      for (const [hx, hy] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) {
        cx.beginPath();
        cx.arc(mid + hx, mid + hy, 2, 0, Math.PI * 2);
        cx.fill();
      }
      cx.strokeStyle = '#fffdf7';
      cx.lineWidth = 1.8;
      cx.beginPath();
      cx.moveTo(mid - 4.2, mid - 4.2); cx.lineTo(mid + 4.2, mid + 4.2);
      cx.moveTo(mid + 4.2, mid - 4.2); cx.lineTo(mid - 4.2, mid + 4.2);
      cx.stroke();
    });
  }
  return _spriteCache.goldButton;
}

// ---------- 5 Animated Handcrafted Accessories (Zero gradients, zero shadowBlur -> 120 FPS safe!) ----------
export function drawHeroAccessory(ctx, accessory, width, h, anchors, swimPhase, t) {
  if (!accessory || accessory === 'none') return;
  const hat = anchors?.hatAnchor || { x: 0.16, y: -0.34 };
  const eye = anchors?.eyePos || { x: 0.275, y: -0.055 };
  const scarf = anchors?.scarfAnchor || { x: 0.12, y: 0.08 };
  const bob = Math.sin(swimPhase * 0.9) * (h * 0.025);
  const tilt = Math.sin(swimPhase * 0.8) * 0.08;

  ctx.save();
  if (accessory === 'crown') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const cw = width * 0.28;
    const ch = h * 0.28;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.08);
    // Cast shadow on forehead
    ctx.fillStyle = 'rgba(20, 46, 62, 0.24)';
    ctx.fillRect(-cw * 0.48, 2, cw * 0.96, 4);
    // Corrugated gold paper crown
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#b57612';
    ctx.lineWidth = Math.max(1.5, width * 0.016);
    ctx.beginPath();
    ctx.moveTo(-cw * 0.5, 2);
    ctx.lineTo(-cw * 0.56, -ch * 0.85);
    ctx.lineTo(-cw * 0.18, -ch * 0.32);
    ctx.lineTo(0, -ch * 1.05);
    ctx.lineTo(cw * 0.18, -ch * 0.32);
    ctx.lineTo(cw * 0.56, -ch * 0.85);
    ctx.lineTo(cw * 0.5, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Stitched jewel dots
    ctx.fillStyle = '#ff6b81';
    ctx.beginPath(); ctx.arc(0, -ch * 0.25, cw * 0.10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#72efdd';
    ctx.beginPath();
    ctx.arc(-cw * 0.30, -ch * 0.22, cw * 0.075, 0, Math.PI * 2);
    ctx.arc(cw * 0.30, -ch * 0.22, cw * 0.075, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'pirate') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const hw = width * 0.44;
    const hh = h * 0.32;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.06);
    // Folded newspaper dark felt tricorn hat
    ctx.fillStyle = '#33414d';
    ctx.strokeStyle = '#1d2730';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.beginPath();
    ctx.moveTo(-hw * 0.55, 4);
    ctx.quadraticCurveTo(0, -hh * 1.35, hw * 0.55, 4);
    ctx.quadraticCurveTo(0, hh * 0.22, -hw * 0.55, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White stitched hat seam
    ctx.strokeStyle = 'rgba(255, 250, 236, 0.82)';
    ctx.lineWidth = Math.max(1.2, width * 0.012);
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-hw * 0.42, 0);
    ctx.quadraticCurveTo(0, -hh * 0.92, hw * 0.42, 0);
    ctx.stroke();
    ctx.setLineDash([]);
    // Cute golden button emblem in center
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(0, -hh * 0.35, hw * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#33414d';
    ctx.beginPath();
    ctx.arc(-hw * 0.03, -hh * 0.36, hw * 0.025, 0, Math.PI * 2);
    ctx.arc(hw * 0.03, -hh * 0.36, hw * 0.025, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'bow') {
    const cx = width * (hat.x - 0.02);
    const cy = h * (hat.y + 0.04) + bob;
    const bw = width * 0.28;
    const bh = h * 0.20;
    ctx.translate(cx, cy);
    ctx.rotate(-0.18 + Math.sin(swimPhase * 1.2) * 0.10);
    ctx.fillStyle = '#ff6b9d';
    ctx.strokeStyle = '#c23b6b';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    // Left & right felt loops
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-bw * 0.58, -bh * 0.72, -bw * 0.52, bh * 0.12);
    ctx.quadraticCurveTo(-bw * 0.48, bh * 0.72, 0, 0);
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(bw * 0.58, -bh * 0.72, bw * 0.52, bh * 0.12);
    ctx.quadraticCurveTo(bw * 0.48, bh * 0.72, 0, 0);
    ctx.fill();
    ctx.stroke();
    // Center white stitched knot button
    ctx.fillStyle = '#fff9e6';
    ctx.beginPath();
    ctx.arc(0, 0, bw * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (accessory === 'glasses') {
    const ex = width * eye.x;
    const ey = h * eye.y;
    const r = width * 0.095;
    // Frame arms
    ctx.strokeStyle = '#2d3a45';
    ctx.lineWidth = Math.max(2, width * 0.022);
    ctx.beginPath();
    ctx.moveTo(ex - r * 2.1, ey - r * 0.15);
    ctx.lineTo(ex - r, ey);
    ctx.stroke();
    // Round tinted button-lens spectacle over eye
    ctx.fillStyle = 'rgba(26, 48, 66, 0.72)';
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = Math.max(2.2, width * 0.024);
    ctx.beginPath();
    ctx.arc(ex, ey, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Gloss reflection slash
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - r * 0.45, ey - r * 0.35);
    ctx.lineTo(ex - r * 0.05, ey - r * 0.55);
    ctx.stroke();
  } else if (accessory === 'scarf') {
    const sxp = width * scarf.x;
    const syp = h * scarf.y;
    const wave1 = Math.sin(swimPhase * 1.15) * (h * 0.08);
    const wave2 = Math.cos(swimPhase * 1.15 - 0.8) * (h * 0.10);
    const sw = width * 0.32;
    const sh = h * 0.12;
    // Flowing striped yarn scarf tails trailing backward!
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#d93b48';
    ctx.lineWidth = Math.max(5, sh * 0.95);
    ctx.beginPath();
    ctx.moveTo(sxp, syp);
    ctx.quadraticCurveTo(sxp - sw * 0.55, syp + wave1, sxp - sw, syp + sh * 0.5 + wave2);
    ctx.stroke();
    // Cream yarn dashes along scarf tail
    ctx.strokeStyle = '#fff6dc';
    ctx.lineWidth = Math.max(3, sh * 0.52);
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(sxp - 2, syp);
    ctx.quadraticCurveTo(sxp - sw * 0.55, syp + wave1, sxp - sw * 0.96, syp + sh * 0.5 + wave2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Cozy wrapped neck collar
    ctx.fillStyle = '#e84552';
    ctx.strokeStyle = '#9e2430';
    ctx.lineWidth = Math.max(1.3, width * 0.013);
    ctx.beginPath();
    ctx.ellipse(sxp, syp, width * 0.07, h * 0.24, 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (accessory === 'beret') {
    const cx = width * (hat.x - 0.02);
    const cy = h * hat.y + bob;
    const bw = width * 0.40;
    const bh = h * 0.20;
    ctx.translate(cx, cy);
    ctx.rotate(tilt - 0.14);
    // Cast shadow
    ctx.fillStyle = 'rgba(20, 46, 62, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 2, bw * 0.42, bh * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    // Little top stem
    ctx.strokeStyle = '#6e1629';
    ctx.lineWidth = Math.max(2, width * 0.022);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-bw * 0.04, -bh * 0.85);
    ctx.quadraticCurveTo(bw * 0.06, -bh * 1.38, bw * 0.16, -bh * 1.18 + Math.sin(swimPhase * 1.4) * 2);
    ctx.stroke();
    // Puffy burgundy felt beret dome
    ctx.fillStyle = '#a8233e';
    ctx.strokeStyle = '#6e1629';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.beginPath();
    ctx.moveTo(-bw * 0.46, 0);
    ctx.quadraticCurveTo(-bw * 0.56, -bh * 0.95, 0, -bh * 0.98);
    ctx.quadraticCurveTo(bw * 0.58, -bh * 0.85, bw * 0.48, 0);
    ctx.quadraticCurveTo(0, bh * 0.22, -bw * 0.46, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cream dashed stitch & golden button pin
    ctx.strokeStyle = 'rgba(255, 245, 224, 0.78)';
    ctx.lineWidth = Math.max(1.1, width * 0.011);
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-bw * 0.36, -bh * 0.22);
    ctx.quadraticCurveTo(0, -bh * 0.65, bw * 0.36, -bh * 0.22);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffd43b';
    ctx.beginPath();
    ctx.arc(bw * 0.22, -bh * 0.35, bw * 0.085, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'tophat') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const hw = width * 0.32;
    const hh = h * 0.38;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.09);
    // Curved brim
    ctx.fillStyle = '#25323d';
    ctx.strokeStyle = '#121a21';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.beginPath();
    ctx.ellipse(0, 1, hw * 0.68, hh * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Tall cardstock cylinder
    ctx.beginPath();
    ctx.moveTo(-hw * 0.44, 0);
    ctx.lineTo(-hw * 0.50, -hh * 0.96);
    ctx.quadraticCurveTo(0, -hh * 1.06, hw * 0.50, -hh * 0.96);
    ctx.lineTo(hw * 0.44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Golden satin ribbon band
    ctx.fillStyle = '#f5be3b';
    ctx.fillRect(-hw * 0.45, -hh * 0.26, hw * 0.90, hh * 0.18);
    // Subtle white paper edge stitch
    ctx.strokeStyle = 'rgba(255, 252, 240, 0.55)';
    ctx.lineWidth = Math.max(1.1, width * 0.011);
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(-hw * 0.36, -hh * 0.86);
    ctx.lineTo(hw * 0.36, -hh * 0.86);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (accessory === 'flower') {
    const cx = width * (hat.x + 0.01);
    const cy = h * (hat.y + 0.03) + bob;
    const r = width * 0.13;
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(swimPhase * 0.75) * 0.14);
    // Mint felt leaf behind blossom
    ctx.fillStyle = '#52c498';
    ctx.strokeStyle = '#2c8260';
    ctx.lineWidth = Math.max(1.2, width * 0.012);
    ctx.beginPath();
    ctx.ellipse(-r * 0.95, r * 0.35, r * 0.72, r * 0.36, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // 5 coral-pink felt petals
    ctx.fillStyle = '#ff85a2';
    ctx.strokeStyle = '#cc4b6d';
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.52, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Stitched sunny yellow center button
    ctx.fillStyle = '#ffe066';
    ctx.strokeStyle = '#c48914';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.40, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#a86b08';
    ctx.beginPath();
    ctx.arc(-r * 0.12, 0, r * 0.08, 0, Math.PI * 2);
    ctx.arc(r * 0.12, 0, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'sailor') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const sw = width * 0.38;
    const sh = h * 0.26;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.05);
    // Fluttering navy ribbon tail behind cap
    const rWave = Math.sin(swimPhase * 1.45) * (sh * 0.28);
    ctx.strokeStyle = '#265c96';
    ctx.lineWidth = Math.max(3, width * 0.032);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-sw * 0.35, -sh * 0.08);
    ctx.quadraticCurveTo(-sw * 0.72, -sh * 0.12 + rWave, -sw * 0.98, sh * 0.18 - rWave * 0.6);
    ctx.stroke();
    // Crisp white origami sailor cap body
    ctx.fillStyle = '#fffdf7';
    ctx.strokeStyle = '#7393ab';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.moveTo(-sw * 0.45, 2);
    ctx.lineTo(-sw * 0.34, -sh * 0.92);
    ctx.quadraticCurveTo(0, -sh * 1.12, sw * 0.34, -sh * 0.92);
    ctx.lineTo(sw * 0.45, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Folded upturned brim cuff
    ctx.fillStyle = '#eef5f9';
    ctx.beginPath();
    ctx.roundRect(-sw * 0.50, -sh * 0.34, sw * 1.0, sh * 0.36, 4);
    ctx.fill();
    ctx.stroke();
    // Navy stripe & gold anchor dot
    ctx.fillStyle = '#265c96';
    ctx.fillRect(-sw * 0.46, -sh * 0.20, sw * 0.92, sh * 0.11);
    ctx.fillStyle = '#ffd43b';
    ctx.beginPath();
    ctx.arc(0, -sh * 0.60, sw * 0.08, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'snorkel') {
    const ex = width * eye.x;
    const ey = h * eye.y;
    const r = width * 0.105;
    // Striped bent snorkel tube rising behind mask
    const tx = ex - r * 1.55;
    const ty = ey + r * 0.85;
    const topY = ey - h * 0.48;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#ff6b4a';
    ctx.lineWidth = Math.max(4.5, width * 0.048);
    ctx.beginPath();
    ctx.moveTo(ex + r * 0.35, ty);
    ctx.quadraticCurveTo(tx, ty, tx, ey - r * 0.2);
    ctx.lineTo(tx - r * 0.25, topY);
    ctx.stroke();
    // Crisp white stripes along tube
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = Math.max(2.4, width * 0.025);
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(tx, ey);
    ctx.lineTo(tx - r * 0.22, topY + 3);
    ctx.stroke();
    ctx.setLineDash([]);
    // 2 tiny animated air bubbles rising from snorkel tip!
    ctx.fillStyle = 'rgba(210, 248, 255, 0.85)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1;
    for (let k = 0; k < 2; k++) {
      const p = ((t * 1.6 + k * 0.5) % 1);
      const bx = tx - r * 0.25 + Math.sin(p * 6 + k) * 3;
      const by = topY - 4 - p * (h * 0.26);
      ctx.globalAlpha = (1 - p) * 0.9;
      ctx.beginPath();
      ctx.arc(bx, by, Math.max(1.8, width * 0.018 * (0.7 + p * 0.5)), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Diving mask strap + aqua cardstock lens frame
    ctx.strokeStyle = '#1b5f75';
    ctx.lineWidth = Math.max(2.2, width * 0.022);
    ctx.beginPath();
    ctx.moveTo(ex - r * 2.2, ey);
    ctx.lineTo(ex - r, ey);
    ctx.stroke();
    ctx.fillStyle = 'rgba(116, 236, 255, 0.45)';
    ctx.strokeStyle = '#2596b5';
    ctx.lineWidth = Math.max(2.6, width * 0.028);
    ctx.beginPath();
    ctx.roundRect(ex - r * 1.05, ey - r * 0.82, r * 2.1, r * 1.64, r * 0.55);
    ctx.fill();
    ctx.stroke();
    // Gloss slash
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.moveTo(ex - r * 0.5, ey - r * 0.35);
    ctx.lineTo(ex + r * 0.1, ey - r * 0.52);
    ctx.stroke();
  } else if (accessory === 'headphones') {
    const cx = width * (hat.x - 0.05);
    const cy = h * (hat.y + 0.06) + bob * 0.6;
    const earX = width * (eye.x - 0.20);
    const earY = h * (eye.y + 0.04);
    const beat = 1 + Math.sin(swimPhase * 1.8) * 0.09;
    // Soft stitched headband curving over head
    ctx.strokeStyle = '#6849b8';
    ctx.lineWidth = Math.max(3.6, width * 0.040);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(earX, earY);
    ctx.quadraticCurveTo(cx - width * 0.04, cy - h * 0.24, cx + width * 0.10, cy - h * 0.02);
    ctx.stroke();
    ctx.strokeStyle = '#e5dbff';
    ctx.lineWidth = Math.max(1.2, width * 0.012);
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(earX, earY - 2);
    ctx.quadraticCurveTo(cx - width * 0.04, cy - h * 0.22, cx + width * 0.08, cy - h * 0.02);
    ctx.stroke();
    ctx.setLineDash([]);
    // Pulsing plushie pom-pom earcup!
    const er = width * 0.105 * beat;
    ctx.fillStyle = '#ff6b9d';
    ctx.strokeStyle = '#b53063';
    ctx.lineWidth = Math.max(1.6, width * 0.016);
    ctx.beginPath();
    ctx.arc(earX, earY, er, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.arc(earX, earY, er * 0.46, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'wizard') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const ww = width * 0.44;
    const wh = h * 0.56;
    const tipSway = Math.sin(swimPhase * 1.1) * (ww * 0.18);
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.06);
    // Wide stitched brim
    ctx.fillStyle = '#2d2d6b';
    ctx.strokeStyle = '#181845';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.beginPath();
    ctx.ellipse(0, 2, ww * 0.58, wh * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Pointed bent tissue-paper wizard cone
    ctx.beginPath();
    ctx.moveTo(-ww * 0.36, 0);
    ctx.quadraticCurveTo(-ww * 0.18, -wh * 0.62, -ww * 0.14 + tipSway, -wh * 1.05);
    ctx.quadraticCurveTo(ww * 0.16, -wh * 0.58, ww * 0.36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Golden ribbon band
    ctx.fillStyle = '#f5be3b';
    ctx.beginPath();
    ctx.roundRect(-ww * 0.35, -wh * 0.16, ww * 0.70, wh * 0.13, 3);
    ctx.fill();
    // Twinkling golden paper star dots on cone
    const tw = 0.65 + 0.35 * Math.sin(t * 5.5);
    ctx.fillStyle = '#ffe066';
    for (const [sx, sy, sr] of [[-ww * 0.08, -wh * 0.48, ww * 0.085], [ww * 0.10, -wh * 0.34, ww * 0.06], [-ww * 0.12 + tipSway * 0.6, -wh * 0.76, ww * 0.055]]) {
      ctx.globalAlpha = tw;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sr);
      ctx.lineTo(sx + sr * 0.35, sy - sr * 0.35);
      ctx.lineTo(sx + sr, sy);
      ctx.lineTo(sx + sr * 0.35, sy + sr * 0.35);
      ctx.lineTo(sx, sy + sr);
      ctx.lineTo(sx - sr * 0.35, sy + sr * 0.35);
      ctx.lineTo(sx - sr, sy);
      ctx.lineTo(sx - sr * 0.35, sy - sr * 0.35);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  } else if (accessory === 'celestial_halo') {
    const cx = width * (hat.x - 0.01);
    const cy = h * (hat.y - 0.24) + Math.sin(t * 3.2) * (h * 0.045);
    const rx = width * 0.23;
    const ry = h * 0.085;
    // Soft pre-baked gold halo glow (zero gradients!)
    const gIm = _getGlowSprite('gold');
    if (gIm) {
      ctx.globalAlpha = 0.58 + Math.sin(t * 4) * 0.12;
      ctx.drawImage(gIm, cx - rx * 1.45, cy - rx * 0.85, rx * 2.9, rx * 1.7);
      ctx.globalAlpha = 1;
    }
    // Stitched golden foil ring
    ctx.strokeStyle = '#b57612';
    ctx.lineWidth = Math.max(4.4, width * 0.042);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ffe566';
    ctx.lineWidth = Math.max(2.6, width * 0.026);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    // 3 orbiting paper stars
    ctx.fillStyle = '#fffdf0';
    for (let k = 0; k < 3; k++) {
      const a = t * 2.4 + (k * Math.PI * 2) / 3;
      const sx = cx + Math.cos(a) * (rx * 1.18);
      const sy = cy + Math.sin(a) * (ry * 1.35);
      const sr = width * 0.045;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sr);
      ctx.lineTo(sx + sr * 0.35, sy - sr * 0.35);
      ctx.lineTo(sx + sr, sy);
      ctx.lineTo(sx + sr * 0.35, sy + sr * 0.35);
      ctx.lineTo(sx, sy + sr);
      ctx.lineTo(sx - sr * 0.35, sy + sr * 0.35);
      ctx.lineTo(sx - sr, sy);
      ctx.lineTo(sx - sr * 0.35, sy - sr * 0.35);
      ctx.closePath();
      ctx.fill();
    }
  } else if (accessory === 'abyss_lantern') {
    const bx = width * (hat.x + 0.03);
    const by = h * (hat.y + 0.04) + bob * 0.5;
    const sway = Math.sin(swimPhase * 1.15) * (width * 0.045);
    const lx = bx + width * 0.32 + sway;
    const ly = by - h * 0.14 + Math.cos(swimPhase * 1.15) * (h * 0.04);
    // Curved dark-teal wire stalk arching over forehead
    ctx.strokeStyle = '#1b4f66';
    ctx.lineWidth = Math.max(2.4, width * 0.024);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + width * 0.20, by - h * 0.42, lx, ly);
    ctx.stroke();
    // Pre-baked soft cyan/white glow aura (zero gradients!)
    const gIm = _getGlowSprite('white');
    const pulse = 0.85 + Math.sin(t * 5.2) * 0.15;
    const gr = width * 0.24 * pulse;
    if (gIm) {
      ctx.globalAlpha = 0.78;
      ctx.drawImage(gIm, lx - gr, ly - gr, gr * 2, gr * 2);
      ctx.globalAlpha = 1;
    }
    // Glowing tissue-paper lantern bead
    const br = width * 0.068;
    ctx.fillStyle = '#72f5ff';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.arc(lx, ly, br, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(lx - br * 0.25, ly - br * 0.25, br * 0.34, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'royal_cape') {
    const sxp = width * scarf.x;
    const syp = h * (scarf.y - 0.16);
    const cw = width * 0.50;
    const ch = h * 0.42;
    const w1 = Math.sin(swimPhase * 1.15) * (h * 0.09);
    const w2 = Math.cos(swimPhase * 1.15 - 0.9) * (h * 0.11);
    // Billowing crimson felt royal mantle
    ctx.fillStyle = '#c9263e';
    ctx.strokeStyle = '#7d1223';
    ctx.lineWidth = Math.max(1.6, width * 0.016);
    ctx.beginPath();
    ctx.moveTo(sxp, syp);
    ctx.quadraticCurveTo(sxp - cw * 0.52, syp - ch * 0.32 + w1, sxp - cw, syp - ch * 0.06 + w2);
    ctx.lineTo(sxp - cw * 0.92, syp + ch * 0.56 + w2);
    ctx.quadraticCurveTo(sxp - cw * 0.46, syp + ch * 0.40 + w1, sxp - width * 0.04, syp + ch * 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White stitched ermine hem trim along trailing edge
    ctx.strokeStyle = '#fffdf5';
    ctx.lineWidth = Math.max(3.4, width * 0.036);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sxp - cw * 0.98, syp - ch * 0.04 + w2);
    ctx.lineTo(sxp - cw * 0.90, syp + ch * 0.54 + w2);
    ctx.stroke();
    ctx.strokeStyle = '#2d3748';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.setLineDash([2, 5]);
    ctx.beginPath();
    ctx.moveTo(sxp - cw * 0.96, syp + w2);
    ctx.lineTo(sxp - cw * 0.91, syp + ch * 0.48 + w2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Golden button clasp at collar
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#a3650d';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.arc(sxp, syp + h * 0.05, width * 0.052, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (accessory === 'shark_fin') {
    const cx = width * (hat.x - 0.02);
    const cy = h * hat.y + bob;
    const fw = width * 0.32;
    const fh = h * 0.38;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.04);
    // Sapphire cardboard shark-fin trophy rising from imperial crown!
    ctx.fillStyle = '#2e75a8';
    ctx.strokeStyle = '#184466';
    ctx.lineWidth = Math.max(1.6, width * 0.016);
    ctx.beginPath();
    ctx.moveTo(-fw * 0.36, -fh * 0.16);
    ctx.quadraticCurveTo(-fw * 0.04, -fh * 1.12, fw * 0.26, -fh * 1.02);
    ctx.quadraticCurveTo(fw * 0.08, -fh * 0.52, fw * 0.34, -fh * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Stitched highlight along fin edge
    ctx.strokeStyle = 'rgba(235, 250, 255, 0.8)';
    ctx.lineWidth = Math.max(1.1, width * 0.011);
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(-fw * 0.18, -fh * 0.30);
    ctx.quadraticCurveTo(0, -fh * 0.85, fw * 0.16, -fh * 0.86);
    ctx.stroke();
    ctx.setLineDash([]);
    // Golden crown base + crimson ruby jewel
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#a8690e';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.roundRect(-fw * 0.52, -fh * 0.24, fw * 1.04, fh * 0.26, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff4769';
    ctx.beginPath();
    ctx.arc(0, -fh * 0.11, fw * 0.11, 0, Math.PI * 2);
    ctx.fill();
  } else if (accessory === 'prism_wings') {
    const wx = width * (scarf.x - 0.12);
    const wy = h * (scarf.y - 0.18);
    const flap = Math.sin(swimPhase * 2.1) * 0.32;
    const ww = width * 0.38;
    const wh = h * 0.44;
    ctx.translate(wx, wy);
    // Back pastel pink origami wing
    ctx.save();
    ctx.rotate(-0.35 + flap * 0.7);
    ctx.fillStyle = 'rgba(255, 140, 206, 0.84)';
    ctx.strokeStyle = '#c43b84';
    ctx.lineWidth = Math.max(1.3, width * 0.013);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-ww * 0.95, -wh * 0.65);
    ctx.lineTo(-ww * 0.52, wh * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Front iridescent cyan-gold folded origami wing
    ctx.save();
    ctx.rotate(-0.15 - flap);
    ctx.fillStyle = 'rgba(116, 245, 255, 0.88)';
    ctx.strokeStyle = '#248ca8';
    ctx.lineWidth = Math.max(1.4, width * 0.014);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-ww * 1.08, -wh * 0.92);
    ctx.lineTo(-ww * 0.84, -wh * 0.14);
    ctx.lineTo(-ww * 0.42, wh * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Origami crease fold + gold accent triangle
    ctx.fillStyle = 'rgba(255, 224, 102, 0.72)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-ww * 0.62, -wh * 0.56);
    ctx.lineTo(-ww * 0.48, -wh * 0.10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = Math.max(1.1, width * 0.011);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-ww * 0.96, -wh * 0.82);
    ctx.stroke();
    ctx.restore();
  } else if (accessory === 'diamond_tiara') {
    const cx = width * hat.x;
    const cy = h * hat.y + bob;
    const tw = width * 0.34;
    const th = h * 0.32;
    ctx.translate(cx, cy);
    ctx.rotate(tilt + 0.07);
    // Soft diamond twinkle aura (pre-baked sprite, 0 gradients!)
    const gIm = _getGlowSprite('white');
    if (gIm) {
      const gr = tw * (0.65 + Math.sin(t * 5) * 0.08);
      ctx.globalAlpha = 0.65;
      ctx.drawImage(gIm, -gr, -th * 0.55 - gr * 0.7, gr * 2, gr * 1.4);
      ctx.globalAlpha = 1;
    }
    // Silver mirrored-foil tiara silhouette
    ctx.fillStyle = '#e8f7ff';
    ctx.strokeStyle = '#5092bd';
    ctx.lineWidth = Math.max(1.5, width * 0.015);
    ctx.beginPath();
    ctx.moveTo(-tw * 0.52, 2);
    ctx.lineTo(-tw * 0.56, -th * 0.62);
    ctx.lineTo(-tw * 0.26, -th * 0.28);
    ctx.lineTo(0, -th * 1.08);
    ctx.lineTo(tw * 0.26, -th * 0.28);
    ctx.lineTo(tw * 0.56, -th * 0.62);
    ctx.lineTo(tw * 0.52, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Faceted icy-blue diamond centerpiece
    ctx.fillStyle = '#72f0ff';
    ctx.strokeStyle = '#2d6fa3';
    ctx.lineWidth = Math.max(1.2, width * 0.012);
    ctx.beginPath();
    ctx.moveTo(0, -th * 0.82);
    ctx.lineTo(tw * 0.13, -th * 0.44);
    ctx.lineTo(0, -th * 0.14);
    ctx.lineTo(-tw * 0.13, -th * 0.44);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Alternating sparkle star glints
    const sp1 = 0.5 + 0.5 * Math.sin(t * 6.5);
    const sp2 = 0.5 + 0.5 * Math.cos(t * 6.5);
    ctx.fillStyle = '#ffffff';
    for (const [sx, sy, a] of [[-tw * 0.42, -th * 0.68, sp1], [tw * 0.42, -th * 0.68, sp2], [0, -th * 1.10, 0.85]]) {
      const sr = tw * 0.11 * (0.6 + a * 0.5);
      ctx.globalAlpha = 0.4 + a * 0.6;
      ctx.beginPath();
      ctx.moveTo(sx, sy - sr);
      ctx.lineTo(sx + sr * 0.3, sy - sr * 0.3);
      ctx.lineTo(sx + sr, sy);
      ctx.lineTo(sx + sr * 0.3, sy + sr * 0.3);
      ctx.lineTo(sx, sy + sr);
      ctx.lineTo(sx - sr * 0.3, sy + sr * 0.3);
      ctx.lineTo(sx - sr, sy);
      ctx.lineTo(sx - sr * 0.3, sy - sr * 0.3);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// ---------- 1. Articulated Multi-Strip Swimming Fish + 3D Card-Flip + Synced Shadow ----------
export function drawArticulatedFish(ctx, img, sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const {
    x, y, width, flipAngle = 0, rot = 0, squash = 1,
    swimPhase = 0, waveAmp = 0.085, waveFreq = 4.6,
    chomp = 0, depth = 1.0, shadowPx = 14,
    alpha = 1.0, strips = 8, surgeGlow = 0,
    shield = false, magnet = false, stunned = 0,
    blinking = false, startled = 0, fleeing = false,
    dizzy = false,
    eyePos = null,
    lookX = 0,
    lookY = 0,
    wideEye = 0,
    happyEye = false,
    hatAnchor = null,
    scarfAnchor = null,
    accessory = 'none',
    t = 0
  } = opts;

  const h = width * (img.naturalHeight / img.naturalWidth);
  const cosF = Math.cos(flipAngle);
  const flipX = Math.abs(cosF) < 0.07 ? (cosF >= 0 ? 0.07 : -0.07) : cosF;
  const chompStretch = 1 + chomp * 0.04;
  const sx = flipX * squash * chompStretch;
  const sy = (1 / Math.sqrt(Math.max(0.55, squash))) * (1 + chomp * 0.025);

  // Continuous affine-sheared swimming mesh: adjacent strips connect corner-to-corner with ZERO stair-steps or gaps,
  // while keeping the fish's head/face 100% solid and uncut!
  const renderStrips = (sourceImg, count) => {
    const breathY = 1 + Math.sin(swimPhase * 0.5) * 0.018;
    const stripH = h * breathY;
    const srcH = sourceImg.height;
    const srcW = sourceImg.width;
    const headSplit = (waveAmp > 0.105 && waveFreq < 4.0) ? 0.86 : 0.68;
    const tailStrips = Math.max(3, count - 1);

    const waveY = (u) => {
      if (u >= headSplit) return 0;
      const k = (headSplit - u) / headSplit;
      return Math.sin(swimPhase - (1 - u) * waveFreq) * (h * waveAmp) * (k * k);
    };

    const pad = 0.85;
    const srcPad = pad * (srcW / Math.max(1, width));

    for (let i = 0; i < tailStrips; i++) {
      const u0 = (i / tailStrips) * headSplit;
      const u1 = ((i + 1) / tailStrips) * headSplit;
      const dstX0 = -width * 0.5 + u0 * width;
      const dw = (u1 - u0) * width;
      const y0 = waveY(u0);
      const y1 = waveY(u1);
      const skewY = (y1 - y0) / Math.max(0.001, dw);
      const srcX0 = u0 * srcW;
      const srcSliceW = Math.min((u1 - u0) * srcW + srcPad, srcW - srcX0);

      ctx.save();
      ctx.transform(1, skewY, 0, 1, dstX0, y0);
      ctx.drawImage(
        sourceImg,
        srcX0, 0, srcSliceW, srcH,
        0, -stripH * 0.5, dw + pad, stripH
      );
      ctx.restore();
    }

    // Unbroken head segment (u = headSplit..1.0) joins flush at y = 0 with zero slope (k^2 ease)!
    const headSrcX = headSplit * srcW;
    const headDstX = -width * 0.5 + headSplit * width;
    const headDstW = (1 - headSplit) * width;
    ctx.drawImage(
      sourceImg,
      headSrcX, 0, srcW - headSrcX, srcH,
      headDstX, -stripH * 0.5, headDstW, stripH
    );
  };

  // 1a. Fast Directional Cast Shadow (4 strips on Hero/Sharks, 1 crisp tilted pass on smaller fish -> -65% draw calls!)
  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.21 * alpha;
    ctx.translate(x + shadowPx * depth * 0.72, y + shadowPx * depth * 1.05);
    if (width >= 150) {
      ctx.rotate(rot);
      ctx.scale(sx * 1.01, sy * 1.01);
      renderStrips(sil, 4);
    } else {
      ctx.rotate(rot + Math.sin(swimPhase) * 0.045);
      ctx.scale(sx * 1.01, sy * 1.01);
      ctx.drawImage(sil, -width * 0.5, -h * 0.5, width, h);
    }
    ctx.restore();
  }

  // 1b. Golden / Rainbow Wave Surge Aura behind Hero (pre-baked glow sprite!)
  if (surgeGlow > 0.05) {
    const glowIm = _getGlowSprite(surgeGlow > 1.2 ? 'pink' : 'gold');
    if (glowIm) {
      const r = width * (0.68 + Math.sin(t * 10) * 0.04);
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.drawImage(glowIm, x - r, y - r, r * 2, r * 2);
      ctx.restore();
    }
  }

  // 1c. Magnet pulsing paper-wave rings
  if (magnet) {
    ctx.save();
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    for (let k = 0; k < 2; k++) {
      const p = ((t * 1.4 + k * 0.5) % 1);
      ctx.strokeStyle = `rgba(255, 232, 130, ${(1 - p) * 0.65})`;
      ctx.beginPath();
      ctx.arc(x, y, width * (0.55 + p * 0.95), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 1d. Main Articulated Felt/Cardstock Sprite
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot + (stunned > 0 ? Math.sin(t * 28) * 0.14 : 0));
  ctx.scale(sx, sy);
  renderStrips(img, strips);

  const ep = eyePos || { x: 0.275, y: -0.055 };

  if (chomp > 0.15 && !dizzy) {
    ctx.fillStyle = 'rgba(125, 38, 28, 0.72)';
    ctx.beginPath();
    ctx.ellipse(width * 0.39, h * 0.08, width * 0.075 * chomp, h * 0.085 * chomp, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  if (dizzy) {
    const ex = width * ep.x;
    const ey = h * ep.y;
    const er = width * 0.074;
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
    const ex = width * ep.x;
    const ey = h * ep.y;
    ctx.fillStyle = 'rgba(255, 240, 218, 0.88)';
    ctx.beginPath();
    ctx.arc(ex, ey, width * 0.068, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3d2212';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ex, ey + h * 0.015, width * 0.048, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (happyEye && eyePos) {
    // Joyful curved happy-chomp felt eye squint!
    const ex = width * ep.x;
    const ey = h * ep.y;
    const er = width * 0.062;
    ctx.fillStyle = 'rgba(255, 242, 220, 0.84)';
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#2d1c14';
    ctx.lineWidth = Math.max(2.2, width * 0.024);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ex, ey + er * 0.25, er * 0.68, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  } else if (eyePos && (Math.abs(lookX) > 0.04 || Math.abs(lookY) > 0.04 || wideEye > 0.12)) {
    // Expressive glossy button-eye tracking snacks or widening nervously at nearby predators!
    const ex = width * ep.x;
    const ey = h * ep.y;
    const er = width * (0.056 + wideEye * 0.018);
    ctx.fillStyle = '#fffdf8';
    ctx.strokeStyle = 'rgba(38, 28, 22, 0.55)';
    ctx.lineWidth = Math.max(1.2, width * 0.012);
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const px = ex + Math.max(-1, Math.min(1, lookX)) * (er * 0.36);
    const py = ey + Math.max(-1, Math.min(1, lookY)) * (er * 0.36);
    const pr = er * (wideEye > 0.35 ? 0.54 : 0.62);
    ctx.fillStyle = '#1b1d24';
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();

    // Specular button-glass glint
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(px - pr * 0.32, py - pr * 0.34, Math.max(1.2, pr * 0.32), 0, Math.PI * 2);
    ctx.fill();
  }

  // Animated Craft Head/Neck Accessory (moves, tilts & 3D-flips organically with the fish!)
  if (accessory && accessory !== 'none') {
    drawHeroAccessory(ctx, accessory, width, h, { eyePos: ep, hatAnchor, scarfAnchor }, swimPhase, t);
  }

  const edge = Math.abs(Math.sin(flipAngle));
  if (edge > 0.45) {
    ctx.fillStyle = `rgba(255, 252, 236, ${(edge - 0.45) * 0.55})`;
    ctx.fillRect(-width * 0.45, -h * 0.45, width * 0.9, h * 0.9);
  }
  ctx.restore();

  // 1e. Wobbling Shield Bubble (zero per-frame gradient!)
  if (shield) {
    ctx.save();
    const wobX = 1 + Math.sin(t * 6.5) * 0.035;
    const wobY = 1 - Math.sin(t * 6.5) * 0.035;
    ctx.translate(x, y);
    ctx.scale(wobX, wobY);
    const sr = width * 0.56;
    ctx.fillStyle = 'rgba(130, 235, 255, 0.24)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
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

// ---------- 2. Articulated Jellyfish (1 Unbroken Pulsing Bell + 10 Seamless Affine-Sheared Tentacle Strips!) ----------
export function drawArticulatedJellyfish(ctx, img, sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const { x, y, width, phase = 0, shadowPx = 14, depth = 0.9 } = opts;
  const h = width * (img.naturalHeight / img.naturalWidth);
  const bellPulse = Math.sin(phase);
  const tilt = Math.sin(phase * 0.6) * 0.07;
  const bellScaleX = 1 + bellPulse * 0.075;
  const bellScaleY = 1 - bellPulse * 0.055;
  const tipScaleX = 1 - bellPulse * 0.03;

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.19;
    ctx.translate(x + shadowPx * depth * 0.65, y + shadowPx * depth * 0.95);
    ctx.rotate(tilt);
    ctx.scale(bellScaleX, bellScaleY);
    ctx.drawImage(sil, -width * 0.5, -h * 0.5, width, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);

  const bellSplit = 0.375;
  const ySplit = -h * 0.5 + h * bellSplit;
  const tentH = h * (1 - bellSplit);
  const rows = 10;
  const dh = tentH / rows;
  const srcH = img.height;
  const srcW = img.width;
  const srcTentStart = srcH * bellSplit;
  const srcTentH = srcH - srcTentStart;
  const srcRowH = srcTentH / rows;
  const amp = width * 0.13;

  const waveX = (tNorm) => Math.sin(phase * 1.35 - tNorm * 3.8) * (amp * tNorm * tNorm);

  // 2a. Flowing Tentacles drawn FIRST as 10 continuous affine-sheared strips (0 stair-steps, 0 gaps!)
  for (let j = 0; j < rows; j++) {
    const t0 = j / rows;
    const t1 = (j + 1) / rows;
    const x0 = waveX(t0);
    const x1 = waveX(t1);
    const y0 = ySplit + j * dh;
    const skewX = (x1 - x0) / Math.max(0.001, dh);
    const tMid = (t0 + t1) * 0.5;
    const rowW = width * (bellScaleX + (tipScaleX - bellScaleX) * tMid);
    const pad = j < rows - 1 ? 0.9 : 0;
    const srcPad = pad * (srcH / Math.max(1, h));
    const srcY0 = srcTentStart + j * srcRowH;
    const srcSliceH = Math.min(srcRowH + srcPad, srcH - srcY0);

    ctx.save();
    ctx.transform(1, 0, skewX, 1, x0, y0);
    ctx.drawImage(
      img,
      0, srcY0, srcW, srcSliceH,
      -rowW * 0.5, 0, rowW, dh + pad
    );
    ctx.restore();
  }

  // 2b. Unbroken Bell Cap + Cute Face drawn ON TOP anchored flush at ySplit (impossible to split or crack!)
  const bellDstW = width * bellScaleX;
  const bellDstH = h * bellSplit * bellScaleY;
  const bellBleed = 1.0;
  const bellSrcH = Math.min(srcTentStart + bellBleed * (srcH / Math.max(1, h)), srcH);
  ctx.drawImage(
    img,
    0, 0, srcW, bellSrcH,
    -bellDstW * 0.5, ySplit - bellDstH, bellDstW, bellDstH + bellBleed
  );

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
      depth, shadowPx, strips: 6, t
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
  ctx.setLineDash([]);
  ctx.restore();

  if (puffSil) {
    ctx.save();
    ctx.globalAlpha = 0.22;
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
    ctx.globalAlpha = 0.24;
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
    const py = -h * 0.28;
    const pulse = 0.78 + 0.22 * Math.sin(t * 5.2);
    const glowR = isGold ? 46 * pulse : 34 * pulse;
    const glowIm = _getGlowSprite(isGold ? 'gold' : 'white');
    if (glowIm) ctx.drawImage(glowIm, -glowR, py - glowR, glowR * 2, glowR * 2);

    if (isGold) {
      ctx.fillStyle = 'rgba(255, 206, 52, 0.72)';
      ctx.beginPath();
      ctx.arc(0, py, width * 0.125, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(-8, py - 8);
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

// ---------- 5. Living Diorama Props (Zero shadowBlur, Zero Per-Frame Gradients!) ----------
export function drawTissueSunbeams(ctx, W, H, t, parX) {
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const sway = Math.sin(t * 0.85 + i * 1.2) * 20;
    const xTop = W * (0.66 + i * 0.085) + parX * 14;
    const xBot = xTop - 220 + sway + parX * 5;
    const alpha = 0.065 + Math.sin(t * 1.1 + i) * 0.022;
    ctx.fillStyle = `rgba(255, 245, 175, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(xTop, 0);
    ctx.lineTo(xTop + 56, 0);
    ctx.lineTo(xBot + 115, H * 0.78);
    ctx.lineTo(xBot, H * 0.78);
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
    const step = row.r * 1.5;
    const shift = ((t * row.sp) % step + step) % step;
    const offsetX = shift + parX * row.par;

    // Crisp zero-blur paper-cutout drop shadow (20x faster than shadowBlur on mobile Skia!)
    ctx.fillStyle = 'rgba(14, 52, 70, 0.18)';
    ctx.beginPath();
    ctx.moveTo(-step * 2, 0);
    for (let x = -step * 2; x <= W + step * 2; x += step) {
      ctx.arc(x + offsetX, row.y + 6, row.r, 0, Math.PI, false);
    }
    ctx.lineTo(W + step * 2, 0);
    ctx.closePath();
    ctx.fill();

    // Main scalloped paper wave
    ctx.fillStyle = row.col;
    ctx.beginPath();
    ctx.moveTo(-step * 2, 0);
    for (let x = -step * 2; x <= W + step * 2; x += step) {
      ctx.arc(x + offsetX, row.y, row.r, 0, Math.PI, false);
    }
    ctx.lineTo(W + step * 2, 0);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawBeadStrings(ctx, W, t, parX) {
  const strings = [
    { xRatio: 0.09, count: 6, phase: 0.2 },
    { xRatio: 0.25, count: 5, phase: 1.5 },
    { xRatio: 0.76, count: 6, phase: 2.7 },
    { xRatio: 0.91, count: 5, phase: 4.1 }
  ];
  const blueIm = _getBeadSprite(true);
  const pinkIm = _getBeadSprite(false);

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (const bs of strings) {
    const bx = W * bs.xRatio + parX * 18;
    const sway = Math.sin(t * 1.55 + bs.phase) * 11;
    const topY = 44;
    const len = 24 + bs.count * 20;
    ctx.moveTo(bx, topY);
    ctx.quadraticCurveTo(bx + sway * 0.5, topY + len * 0.55, bx + sway, topY + len);
  }
  ctx.stroke();

  // Batched shadows for all beads in 1 path
  ctx.fillStyle = 'rgba(20, 56, 74, 0.15)';
  ctx.beginPath();
  for (const bs of strings) {
    const bx = W * bs.xRatio + parX * 18;
    const sway = Math.sin(t * 1.55 + bs.phase) * 11;
    const topY = 44;
    const len = 24 + bs.count * 20;
    for (let i = 1; i <= bs.count; i++) {
      const f = i / bs.count;
      const x = bx + sway * f * f;
      const y = topY + len * f;
      const r = 4.6 + (i % 2) * 1.6;
      ctx.moveTo(x + 4 + r, y + 6);
      ctx.arc(x + 4, y + 6, r, 0, Math.PI * 2);
    }
  }
  ctx.fill();

  // Pre-baked glass bead sprites (0 gradient allocations!)
  for (const bs of strings) {
    const bx = W * bs.xRatio + parX * 18;
    const sway = Math.sin(t * 1.55 + bs.phase) * 11;
    const topY = 44;
    const len = 24 + bs.count * 20;
    for (let i = 1; i <= bs.count; i++) {
      const f = i / bs.count;
      const x = bx + sway * f * f;
      const y = topY + len * f;
      const r = 4.6 + (i % 2) * 1.6;
      const im = i % 2 === 0 ? blueIm : pinkIm;
      if (im) ctx.drawImage(im, x - r * 1.15, y - r * 1.15, r * 2.3, r * 2.3);
    }
  }
  ctx.restore();
}

export function drawForegroundFeltKelp(ctx, W, H, t, parX) {
  const fronds = [
    { x: 48, h: 175, w: 22, col: '#5c9c58', phase: 0.0 },
    { x: 96, h: 130, w: 18, col: '#74b56a', phase: 1.4 },
    { x: W - 52, h: 182, w: 22, col: '#5c9c58', phase: 2.3 },
    { x: W - 104, h: 138, w: 18, col: '#74b56a', phase: 3.5 }
  ];
  ctx.save();
  for (const f of fronds) {
    const bx = f.x + parX * 26;
    const by = H + 12;
    const sway1 = Math.sin(t * 1.55 + f.phase) * 18;
    const sway2 = Math.sin(t * 1.55 + f.phase + 0.9) * 30;

    // Zero-blur crisp cutout paper drop shadow
    ctx.fillStyle = 'rgba(14, 46, 62, 0.22)';
    ctx.beginPath();
    ctx.moveTo(bx - f.w * 0.55 + 6, by + 6);
    ctx.bezierCurveTo(
      bx - f.w * 0.7 + sway1 + 6, by - f.h * 0.38 + 6,
      bx - f.w * 0.4 + sway2 + 6, by - f.h * 0.72 + 6,
      bx + sway2 + 6, by - f.h + 6
    );
    ctx.bezierCurveTo(
      bx + f.w * 0.45 + sway2 + 6, by - f.h * 0.72 + 6,
      bx + f.w * 0.75 + sway1 + 6, by - f.h * 0.38 + 6,
      bx + f.w * 0.55 + 6, by + 6
    );
    ctx.closePath();
    ctx.fill();

    // Felt frond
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

    // Hand-sewn center stitch
    ctx.strokeStyle = 'rgba(255, 252, 238, 0.82)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(bx, by - 6);
    ctx.bezierCurveTo(bx + sway1 * 0.9, by - f.h * 0.38, bx + sway2 * 0.9, by - f.h * 0.72, bx + sway2 * 0.96, by - f.h + 10);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawPomPomUrchin(ctx, ux, uy, heroX, heroY, t) {
  ctx.save();
  ctx.translate(ux, uy);
  ctx.fillStyle = 'rgba(18, 48, 64, 0.24)';
  ctx.beginPath();
  ctx.ellipse(7, 15, 36, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Batched 2-pass spines (2 strokes instead of 34!)
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  for (let parity = 0; parity < 2; parity++) {
    ctx.strokeStyle = parity === 0 ? '#dcc2a6' : '#c7a98a';
    ctx.beginPath();
    for (let i = parity; i < 30; i += 2) {
      const a = (i / 30) * Math.PI * 2;
      const len = 30 + (i % 3) * 5 + Math.sin(t * 3.0 + i) * 2.2;
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    }
    ctx.stroke();
  }

  ctx.fillStyle = '#d8bc9d';
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ecd8c2';
  ctx.beginPath();
  ctx.arc(-4, -5, 11, 0, Math.PI * 2);
  ctx.fill();

  const ang = Math.atan2(heroY - uy, heroX - ux);
  const px = Math.cos(ang) * 3.5;
  const py = Math.sin(ang) * 3.5;
  for (const ox of [-8.5, 9.5]) {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#9aa8b2';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(ox, -2, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#18181b';
    ctx.beginPath(); ctx.arc(ox + px, -2 + py, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(ox + px - 1.3, -3.3 + py, 1.4, 0, Math.PI * 2); ctx.fill();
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

  ctx.fillStyle = b.kind === 'shield' ? 'rgba(126, 238, 255, 0.42)'
    : b.kind === 'magnet' ? 'rgba(255, 180, 210, 0.44)'
    : 'rgba(255, 236, 138, 0.48)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  ctx.save();
  ctx.rotate(Math.sin(t * 3.2 + b.phase) * 0.22);
  if (b.kind === 'star') {
    drawMiniFeltStar(ctx, 0, 0, 15, '#ffd54f');
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 2]);
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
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

  ctx.fillStyle = w.kind === 'shark_king' ? '#d49a1a' : w.kind === 'hammerhead' ? '#00a8b5' : w.kind === 'shark' ? '#e63946' : '#f77f00';
  ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#ffffff';
  ctx.font = w.kind === 'shark_king' ? '900 20px system-ui, sans-serif' : '900 26px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(w.kind === 'shark_king' ? '👑' : '!', 0, 1);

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

// ---------- 8. Animated Scuttling & Hopping Krab-Spinacz (1 Unbroken Expressive Cutout + Shrinking Shadow!) ----------
export function drawAnimatedCrab(ctx, img, _sil, opts) {
  if (!img || !img.complete || !img.naturalWidth) return;
  const { x, y, groundY, width, phase = 0, squash = 1, hopping = false } = opts;
  const h = width * (img.naturalHeight / img.naturalWidth);
  const waddle = Math.sin(phase * 3.4);
  const rock = waddle * (hopping ? 0.16 : 0.115);
  const stepBob = hopping ? 0 : -Math.abs(waddle) * 4.5;
  const breath = 1 + Math.sin(phase * 2.2) * 0.025;
  const sx = squash * breath;
  const sy = (1 / Math.sqrt(Math.max(0.6, squash))) * (2 - breath);
  const shearX = hopping ? 0 : waddle * 0.048;

  // Ground shadow shrinks smoothly when crab hops into the water!
  const heightAbove = Math.max(0, groundY - y);
  const shScale = Math.max(0.42, 1 - heightAbove / 220);
  ctx.fillStyle = `rgba(18, 48, 64, ${0.25 * shScale})`;
  ctx.beginPath();
  ctx.ellipse(x + 4, groundY + h * 0.36, width * 0.42 * shScale, 11 * shScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y + stepBob);
  ctx.rotate(rock);
  ctx.transform(1, 0, shearX, 1, 0, 0);
  ctx.scale(sx, sy);
  ctx.drawImage(img, -width * 0.5, -h * 0.5, width, h);
  ctx.restore();
}

// ---------- 9. Flowing Satin & Crepe-Paper Ribbon Current (Prąd Wstążkowy!) ----------
export function drawRibbonCurrent(ctx, cur, W, t) {
  const { y, height, dir, state, alpha = 1 } = cur;
  if (alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = alpha;

  if (state === 'warning') {
    const pulse = 0.35 + 0.25 * Math.sin(t * 14);
    ctx.strokeStyle = `rgba(255, 250, 224, ${pulse})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -t * 95 * dir;
    ctx.beginPath();
    for (const off of [-height * 0.28, 0, height * 0.28]) {
      ctx.moveTo(0, y + off);
      ctx.lineTo(W, y + off);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    return;
  }

  const ribbons = [
    { offY: -height * 0.27, amp: 11, w: 22, col: 'rgba(134, 240, 245, 0.34)', spd: 190, ph: 0 },
    { offY: 0, amp: 13, w: 28, col: 'rgba(255, 236, 140, 0.32)', spd: 250, ph: 1.7 },
    { offY: height * 0.27, amp: 10, w: 20, col: 'rgba(255, 178, 198, 0.30)', spd: 210, ph: 3.2 }
  ];

  ctx.lineCap = 'round';
  for (const rb of ribbons) {
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 44) {
      const wy = y + rb.offY + Math.sin(x * 0.011 - t * 4.5 * dir + rb.ph) * rb.amp;
      x === -20 ? ctx.moveTo(x, wy) : ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = rb.col;
    ctx.lineWidth = rb.w;
    ctx.setLineDash([]);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 253, 244, 0.58)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([8, 8]);
    ctx.lineDashOffset = -t * rb.spd * dir;
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const step = 145;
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

  if (isOpen || state === 'rattling') {
    const glowIm = _getGlowSprite('gold');
    if (glowIm) {
      const pulse = 0.78 + 0.22 * Math.sin(t * 6);
      const r = (isOpen ? 76 : 44) * pulse;
      ctx.drawImage(glowIm, x - r, y - h * 0.45 - r, r * 2, r * 2);
    }
  }

  if (sil) {
    ctx.save();
    ctx.globalAlpha = 0.24;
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

// ---------- 11. Spinning 3D Shiny Golden Craft Button Collectible (Pre-Baked Sprite!) ----------
export function drawGoldenButton(ctx, btn, t) {
  const spin = Math.cos(t * 4.5 + btn.phase);
  const scaleX = Math.abs(spin) < 0.16 ? (spin >= 0 ? 0.16 : -0.16) : spin;
  const r = btn.r;
  const glowIm = _getGlowSprite('gold');
  const btnIm = _getGoldenButtonSprite();

  ctx.save();
  ctx.translate(btn.x, btn.y);
  if (glowIm) ctx.drawImage(glowIm, -r * 1.8, -r * 1.8, r * 3.6, r * 3.6);

  ctx.fillStyle = 'rgba(18, 48, 64, 0.22)';
  ctx.beginPath();
  ctx.ellipse(5, 7, Math.max(2, r * Math.abs(scaleX)), r, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(scaleX, 1);
  if (btnIm) {
    ctx.drawImage(btnIm, -r * 1.32, -r * 1.32, r * 2.64, r * 2.64);
  }
  ctx.restore();
}

// ---------- 12. World 2: Ship Porthole + Slithering Shoelace Eel (Węgorz-Sznurówka) ----------
export function drawPortholeAndEel(ctx, eelImg, eelSil, ph, t) {
  const r = 36;
  ctx.save();
  ctx.translate(ph.x, ph.y);

  // Corrugated cardboard porthole drop shadow
  ctx.fillStyle = 'rgba(14, 38, 52, 0.28)';
  ctx.beginPath();
  ctx.arc(5, 7, r + 6, 0, Math.PI * 2);
  ctx.fill();

  // Outer brass-cardboard rim
  ctx.fillStyle = '#9c6e3b';
  ctx.strokeStyle = '#5c3c1b';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, r + 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Dark shipwreck cabin hole
  ctx.fillStyle = '#122630';
  ctx.beginPath();
  ctx.arc(0, 0, r - 3, 0, Math.PI * 2);
  ctx.fill();

  // 6 tiny brass button rivets around porthole rim
  ctx.fillStyle = '#e5bd6a';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * (r + 1.5), Math.sin(a) * (r + 1.5), 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Telegraphing: glowing golden button eyes blinking inside the dark porthole!
  if (ph.state === 'peeking') {
    const pulse = 0.55 + 0.45 * Math.sin(t * 15);
    ctx.strokeStyle = `rgba(255, 214, 72, ${0.35 + pulse * 0.5})`;
    ctx.lineWidth = 2.4;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, r + 11 + pulse * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const ex = ph.dir * 7 + Math.sin(t * 9) * 2;
    const blinkH = Math.sin(t * 11) > 0.88 ? 1.5 : 5.2;
    ctx.fillStyle = '#ffe066';
    ctx.beginPath();
    ctx.ellipse(ex - 7, -4, 5.2, blinkH, 0, 0, Math.PI * 2);
    ctx.ellipse(ex + 7, -4, 5.2, blinkH, 0, 0, Math.PI * 2);
    ctx.fill();
    if (blinkH > 2) {
      ctx.fillStyle = '#1b1d24';
      ctx.beginPath();
      ctx.arc(ex - 6 + ph.dir * 1.5, -4, 2.2, 0, Math.PI * 2);
      ctx.arc(ex + 8 + ph.dir * 1.5, -4, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Continuous 10-strip affine-sheared slithering Shoelace Eel emerging smoothly from porthole!
  if (ph.extend > 0.04 && eelImg && eelImg.complete && eelImg.naturalWidth) {
    const ew = ph.eelWidth || 174;
    const eh = ew * (eelImg.naturalHeight / eelImg.naturalWidth);
    const outX = ph.x + ph.dir * (ph.extend * (ew * 0.72));
    const outY = ph.y + Math.sin(t * 8 + ph.phase) * 6 * ph.extend;

    const drawEelBody = (srcImg, alpha, ox, oy) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(ox, oy);
      ctx.scale(ph.dir, 1);
      const visibleFrac = Math.min(1, ph.extend * 1.15);
      const uStart = Math.max(0, 1 - visibleFrac);
      const span = 1 - uStart;
      if (span <= 0.01) {
        ctx.restore();
        return;
      }
      const strips = Math.max(4, Math.round(span * 10));
      const srcW = srcImg.width;
      const srcH = srcImg.height;
      const waveY = (u) => Math.sin(t * 9.5 - u * 5.2 + ph.phase) * (eh * 0.125) * (1 - u * 0.45);

      for (let i = 0; i < strips; i++) {
        const u0 = uStart + (i / strips) * span;
        const u1 = uStart + ((i + 1) / strips) * span;
        const dstX0 = -ew * 0.5 + u0 * ew;
        const dw = (u1 - u0) * ew;
        const y0 = waveY(u0);
        const y1 = waveY(u1);
        const skewY = (y1 - y0) / Math.max(0.001, dw);
        const pad = i < strips - 1 ? 0.85 : 0;
        const srcPad = pad * (srcW / Math.max(1, ew));
        const srcX0 = u0 * srcW;
        const srcSliceW = Math.min((u1 - u0) * srcW + srcPad, srcW - srcX0);

        ctx.save();
        ctx.transform(1, skewY, 0, 1, dstX0, y0);
        ctx.drawImage(
          srcImg,
          srcX0, 0, srcSliceW, srcH,
          0, -eh * 0.5, dw + pad, eh
        );
        ctx.restore();
      }
      ctx.restore();
    };

    if (eelSil) drawEelBody(eelSil, 0.22, outX + 7, outY + 10);
    drawEelBody(eelImg, 1.0, outX, outY);
  }
}

// ---------- 13. World 2: Tethered Yarn-Ball Sea Mine on Cut-Paper Chain (Mina z Włóczki) ----------
export function drawYarnMine(ctx, mineImg, mineSil, mine, H, t) {
  if (!mineImg || !mineImg.complete || !mineImg.naturalWidth) return;
  const x = mine.x;
  const y = mine.y;
  const w = mine.width;
  const h = w * (mineImg.naturalHeight / mineImg.naturalWidth);

  // Swinging cut-paper chain links anchored to seabed
  const anchorX = mine.anchorX;
  const anchorY = H - 18;
  const links = 7;
  ctx.save();
  ctx.strokeStyle = '#705841';
  ctx.lineWidth = 3.2;
  for (let i = 0; i < links; i++) {
    const f = (i + 0.5) / links;
    const lx = anchorX + (x - anchorX) * f + Math.sin(t * 2.4 + mine.phase + f * 3) * (4 * Math.sin(f * Math.PI));
    const ly = anchorY + (y + h * 0.42 - anchorY) * f;
    ctx.fillStyle = i % 2 === 0 ? '#c2a683' : '#9c7f5e';
    ctx.beginPath();
    ctx.ellipse(lx, ly, 4.5, 8.5, 0.12 * Math.sin(t * 2 + i), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Danger proximity dashed stitch ring
  if (mine.warn > 0.05) {
    ctx.strokeStyle = `rgba(255, 86, 86, ${0.35 + mine.warn * 0.55})`;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.arc(x, y, mine.hitboxR + 12 + Math.sin(t * 18) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  const rot = Math.sin(t * 1.9 + mine.phase) * 0.14;
  const pulse = 1 + Math.sin(t * 3.5 + mine.phase) * 0.025 + mine.warn * 0.06;

  if (mineSil) {
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.translate(x + 8, y + 11);
    ctx.rotate(rot);
    ctx.scale(pulse, pulse);
    ctx.drawImage(mineSil, -w * 0.5, -h * 0.5, w, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(pulse, pulse);
  ctx.drawImage(mineImg, -w * 0.5, -h * 0.5, w, h);
  ctx.restore();
}

// ---------- 14. World 2/4: Knit-Glove Octopus (1 Unbroken Elastic Plushie Pulse + Gentle Shear Sway!) ----------
export function drawAnimatedOctopus(ctx, octImg, octSil, oct, t) {
  if (!octImg || !octImg.complete || !octImg.naturalWidth) return;
  const w = oct.width;
  const h = w * (octImg.naturalHeight / octImg.naturalWidth);
  const pulse = Math.sin(oct.phase);
  const bobRot = Math.sin(oct.phase * 0.7) * 0.085;
  const puffSq = oct.puffWindup > 0 ? (1 + Math.sin(t * 28) * 0.09) : 1;
  const pumpX = (1 + pulse * 0.068) * puffSq;
  const pumpY = (1 - pulse * 0.055) / Math.sqrt(puffSq);
  const sx = (oct.facing < 0 ? -1 : 1) * pumpX;
  const sy = pumpY;
  const shearX = Math.sin(oct.phase * 0.85) * 0.062;

  if (octSil) {
    ctx.save();
    ctx.globalAlpha = 0.21;
    ctx.translate(oct.x + 8, oct.y + 11);
    ctx.rotate(bobRot);
    ctx.transform(1, 0, shearX, 1, 0, 0);
    ctx.scale(sx, sy);
    ctx.drawImage(octSil, -w * 0.5, -h * 0.5, w, h);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(oct.x, oct.y);
  ctx.rotate(bobRot);
  ctx.transform(1, 0, shearX, 1, 0, 0);
  ctx.scale(sx, sy);
  ctx.drawImage(octImg, -w * 0.5, -h * 0.5, w, h);
  ctx.restore();
}

// ---------- 15. World 2: Crinkled Black Tissue-Paper Ink Cloud (Shattered by ZRYW/Dash!) ----------
export function drawTissueInkCloud(ctx, cloud, t) {
  const fade = Math.min(1, cloud.life / 1.1) * Math.min(1, (cloud.maxLife - cloud.life) * 3.5 + 0.25);
  if (fade <= 0.02) return;
  const r = cloud.r;

  ctx.save();
  ctx.globalAlpha = fade * 0.86;
  ctx.translate(cloud.x, cloud.y);

  // Layered rotating crinkled charcoal tissue-paper lobes (zero blur, crisp craft look!)
  const lobes = [
    { ox: -r * 0.34, oy: -r * 0.16, rad: r * 0.62, col: '#1c202c' },
    { ox: r * 0.32, oy: -r * 0.12, rad: r * 0.58, col: '#232838' },
    { ox: -r * 0.16, oy: r * 0.26, rad: r * 0.56, col: '#181c26' },
    { ox: r * 0.22, oy: r * 0.24, rad: r * 0.52, col: '#262c3d' },
    { ox: 0, oy: 0, rad: r * 0.68, col: '#1e2230' }
  ];

  for (let i = 0; i < lobes.length; i++) {
    const lb = lobes[i];
    const wob = Math.sin(t * 2.2 + cloud.phase + i * 1.3) * 5;
    ctx.fillStyle = lb.col;
    ctx.beginPath();
    ctx.arc(lb.ox + wob, lb.oy - wob * 0.5, lb.rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle stitched dark-violet paper crease ring + ZRYW hint when fresh
  ctx.strokeStyle = 'rgba(182, 160, 214, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  if (cloud.heroNear) {
    ctx.globalAlpha = fade;
    ctx.font = '900 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe066';
    ctx.fillText('💨 ZRYW!', 0, 4);
  }
  ctx.restore();
}

// ---------- 16. World 3: Pre-Baked Soft Light Discs, Aurora Tissue Ribbons & Abyss Sparkles ----------
// Called ONCE at renderer init (zero per-frame gradient allocation!)
export function buildRadialLightCanvas(size, innerColor, midColor) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  const half = size * 0.5;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.45, midColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export function drawAbyssFireflySparkles(ctx, W, H, t, parX) {
  ctx.save();
  // Batched into 2 flat fills (zero per-mote save/restore or blur!)
  const cols = ['rgba(120, 248, 255, 0.42)', 'rgba(255, 224, 128, 0.36)'];
  for (let group = 0; group < 2; group++) {
    ctx.fillStyle = cols[group];
    ctx.beginPath();
    for (let i = group; i < 16; i += 2) {
      const mx = ((i * 197 + t * (12 + (i % 4) * 5) + parX * 16) % (W + 40)) - 20;
      const my = 70 + ((i * 131 + Math.sin(t * 1.4 + i) * 34 + H) % (H - 160));
      const r = 1.8 + (i % 3) * 0.85 + Math.sin(t * 3.2 + i * 1.7) * 0.6;
      ctx.moveTo(mx + r, my);
      ctx.arc(mx, my, Math.max(0.8, r), 0, Math.PI * 2);
    }
    ctx.fill();
  }
  ctx.restore();
}

export function drawAuroraRibbons(ctx, W, H, t, intensity) {
  if (intensity <= 0.02) return;
  const bands = [
    { yBase: H * 0.20, amp: 34, freq: 0.0045, speed: 1.25, h: 74, fill: 'rgba(72, 242, 255, 0.22)', stitch: 'rgba(182, 255, 255, 0.48)' },
    { yBase: H * 0.36, amp: 40, freq: 0.0038, speed: -1.05, h: 86, fill: 'rgba(248, 102, 226, 0.20)', stitch: 'rgba(255, 198, 246, 0.44)' },
    { yBase: H * 0.54, amp: 30, freq: 0.0052, speed: 1.45, h: 68, fill: 'rgba(255, 214, 96, 0.18)', stitch: 'rgba(255, 242, 176, 0.44)' }
  ];

  ctx.save();
  ctx.globalAlpha = Math.min(1, intensity);
  const steps = 10;
  for (let b = 0; b < bands.length; b++) {
    const bd = bands[b];
    ctx.fillStyle = bd.fill;
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const px = (s / steps) * W;
      const py = bd.yBase + Math.sin(px * bd.freq + t * bd.speed + b * 1.8) * bd.amp;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    for (let s = steps; s >= 0; s--) {
      const px = (s / steps) * W;
      const py = bd.yBase + bd.h + Math.sin(px * bd.freq + t * bd.speed + b * 1.8 + 0.7) * (bd.amp * 0.75);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = bd.stitch;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    for (let s = 0; s <= steps; s++) {
      const px = (s / steps) * W;
      const py = bd.yBase + bd.h * 0.45 + Math.sin(px * bd.freq + t * bd.speed + b * 1.8) * bd.amp;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
}

export function drawAnglerLureGlow(ctx, glowAmber, f, t) {
  const lx = f.lureX ?? f.x;
  const ly = f.lureY ?? f.y;
  const pulse = 1 + Math.sin(t * 7.5 + (f.lurePhase || 0)) * 0.18 + (f.lungeTimer > 0 ? 0.35 : 0);
  const rad = 42 * pulse;
  if (glowAmber) {
    ctx.drawImage(glowAmber, lx - rad, ly - rad, rad * 2, rad * 2);
  }
  ctx.fillStyle = f.lungeTimer > 0 ? 'rgba(255, 252, 210, 0.95)' : 'rgba(255, 236, 150, 0.85)';
  ctx.beginPath();
  ctx.arc(lx, ly, 4.8 * pulse, 0, Math.PI * 2);
  ctx.fill();
}

// ---------- 17. Diegetic Danger Pip ("!" over nearby non-edible predators — zero blur, zero gradients!) ----------
export function drawDangerPip(ctx, x, y, closeness, t) {
  const alpha = Math.min(1, closeness * 1.45);
  if (alpha <= 0.05) return;
  const bob = Math.sin(t * 9.5) * 2.5;
  const sc = 0.88 + Math.sin(t * 9.5) * 0.08;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y + bob);
  ctx.scale(sc, sc);
  ctx.fillStyle = '#e63946';
  ctx.strokeStyle = '#fff9ee';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', 0, 0.8);
  ctx.restore();
}

// ---------- 18. World 4: Pastel Stained-Glass Vellum Rays, Swordfish Glint & Stage 4 Empress Royal Aura ----------
export function drawRoyalStainedGlassRays(ctx, W, H, t, parX) {
  const rays = [
    { x: W * 0.24, w: 120, col: 'rgba(255, 224, 178, 0.14)', ph: 0.2 },
    { x: W * 0.44, w: 155, col: 'rgba(255, 198, 228, 0.13)', ph: 1.5 },
    { x: W * 0.64, w: 135, col: 'rgba(190, 248, 255, 0.14)', ph: 2.7 },
    { x: W * 0.80, w: 110, col: 'rgba(255, 236, 152, 0.14)', ph: 4.1 }
  ];
  ctx.save();
  for (const r of rays) {
    const sway = Math.sin(t * 0.7 + r.ph) * 28 + parX * 22;
    ctx.fillStyle = r.col;
    ctx.beginPath();
    ctx.moveTo(r.x - r.w * 0.35 + sway * 0.4, 0);
    ctx.lineTo(r.x + r.w * 0.35 + sway * 0.4, 0);
    ctx.lineTo(r.x + r.w * 0.95 + sway, H);
    ctx.lineTo(r.x - r.w * 0.95 + sway, H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawSwordfishGlint(ctx, f, t) {
  const dir = Math.cos(f.flipAngle) >= 0 ? 1 : -1;
  const gx = f.x + dir * (f.width * 0.48);
  const gy = f.y;
  const r = 16 + Math.sin(t * 28) * 5;
  ctx.save();
  ctx.translate(gx, gy);
  ctx.rotate(t * 6);
  ctx.fillStyle = '#fff9d6';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.28;
    const a = (i * Math.PI) / 4;
    i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawEmpressRoyalAura(ctx, hero, t) {
  const rx = hero.width * 0.62;
  const ry = hero.width * 0.42;
  ctx.save();
  ctx.translate(hero.x, hero.y);
  ctx.fillStyle = 'rgba(255, 224, 108, 0.14)';
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 232, 132, 0.72)';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * (0.96 + Math.sin(t * 4.5) * 0.03), ry * (0.96 + Math.cos(t * 4.5) * 0.03), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // 4 orbiting golden craft diamond sparkles
  ctx.fillStyle = '#ffe57f';
  for (let i = 0; i < 4; i++) {
    const a = t * 2.2 + (i * Math.PI) / 2;
    const sx = Math.cos(a) * rx * 1.04;
    const sy = Math.sin(a) * ry * 1.04;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 6);
    ctx.lineTo(sx + 4.5, sy);
    ctx.lineTo(sx, sy + 6);
    ctx.lineTo(sx - 4.5, sy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawBossTargetCrown(ctx, x, y, tNow, label = '👑 SCHRUP GO!') {
  const bob = Math.sin(tNow * 7.5) * 4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.fillStyle = 'rgba(214, 152, 22, 0.92)';
  ctx.strokeStyle = '#fff9e6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-56, -13, 112, 24, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fffdf7';
  ctx.font = '900 12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 0);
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

// =========================================================================
// 19. v2.2.0 MEGA VISUAL & JUICE POLISH (Zero shadowBlur, Zero gradients!)
// =========================================================================

// 19a. Deep-Background Vellum Silhouettes (dreamy 2.5D parallax behind sunbeams!)
export function drawDeepBackgroundSilhouettes(ctx, worldId, W, H, t, parX) {
  ctx.save();
  const isAbyss = worldId === 'world3';
  const isRoyal = worldId === 'world4';
  const isWreck = worldId === 'world2';

  // Distant slow giant silhouette gliding across the far depth layer
  const cycle = (t * 16) % (W + 520);
  const gx = cycle - 260 + parX * 7;
  const gy = H * (isWreck ? 0.30 : 0.26) + Math.sin(t * 0.45) * 16;

  ctx.fillStyle = isAbyss
    ? 'rgba(82, 218, 255, 0.085)'
    : isRoyal
      ? 'rgba(255, 240, 200, 0.14)'
      : isWreck
        ? 'rgba(24, 52, 68, 0.11)'
        : 'rgba(22, 74, 92, 0.10)';

  ctx.save();
  ctx.translate(gx, gy);
  if (isAbyss) {
    // Distant giant glowing lantern jellyfish silhouette
    const p = Math.sin(t * 1.4) * 5;
    ctx.beginPath();
    ctx.arc(0, 0, 44 + p * 0.4, Math.PI, 0);
    ctx.quadraticCurveTo(38, 12, 0, 8);
    ctx.quadraticCurveTo(-38, 12, -(44 + p * 0.4), 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(130, 245, 255, 0.08)';
    ctx.lineWidth = 3;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(k * 12, 8);
      ctx.quadraticCurveTo(k * 14 + Math.sin(t * 1.8 + k) * 12, 46, k * 10 - Math.sin(t * 1.6 + k) * 14, 86);
      ctx.stroke();
    }
  } else if (isWreck) {
    // Distant gliding kite-manta silhouette
    const wing = Math.sin(t * 1.8) * 10;
    ctx.beginPath();
    ctx.moveTo(72, 0);
    ctx.quadraticCurveTo(10, -48 - wing, -34, -10);
    ctx.lineTo(-96, -2);
    ctx.lineTo(-96, 4);
    ctx.lineTo(-34, 12);
    ctx.quadraticCurveTo(10, 48 + wing, 72, 0);
    ctx.closePath();
    ctx.fill();
  } else {
    // Majestic slow background whale silhouette (World 1 & World 4)
    const tail = Math.sin(t * 1.35) * 12;
    ctx.beginPath();
    ctx.moveTo(105, -6);
    ctx.bezierCurveTo(96, -42, 16, -46, -48, -14);
    ctx.lineTo(-98, -28 + tail);
    ctx.lineTo(-82, 0 + tail * 0.6);
    ctx.lineTo(-102, 24 + tail);
    ctx.lineTo(-48, 14);
    ctx.bezierCurveTo(14, 34, 94, 28, 105, -6);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Tiny cluster of 5 distant origami cutouts drifting slowly the opposite way
  const sxBase = W - ((t * 24 + 220) % (W + 240)) + 120 + parX * 9;
  const syBase = H * 0.56;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const fx = sxBase + (i - 2) * 26 + Math.sin(t * 1.2 + i) * 6;
    const fy = syBase + ((i % 2) * 20 - 10) + Math.cos(t * 1.5 + i * 1.3) * 8;
    ctx.moveTo(fx - 12, fy);
    ctx.lineTo(fx + 5, fy - 7);
    ctx.lineTo(fx + 12, fy - 4);
    ctx.lineTo(fx + 12, fy + 4);
    ctx.lineTo(fx + 5, fy + 7);
    ctx.closePath();
  }
  ctx.fill();
  ctx.restore();
}

// Helper: calculate smooth reactive bend offset away from the swimming/dashing hero!
function _heroPushOffset(fx, fy, hero, radius = 195) {
  if (!hero) return 0;
  const dx = fx - hero.x;
  const dy = fy - hero.y;
  const d = Math.hypot(dx, dy);
  if (d >= radius || d < 1) return 0;
  const k = 1 - d / radius;
  const boost = hero.dashTimer > 0 ? 1.85 : 1.0;
  const pushDir = dx >= 0 ? 1 : -1;
  return pushDir * k * k * 42 * boost;
}

function _drawStitchedStarfish(ctx, x, y, r, col, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = 'rgba(14, 42, 58, 0.22)';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    i === 0 ? ctx.moveTo(Math.cos(a) * rad + 3, Math.sin(a) * rad + 4) : ctx.lineTo(Math.cos(a) * rad + 3, Math.sin(a) * rad + 4);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = col;
  ctx.strokeStyle = 'rgba(255, 248, 232, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    i === 0 ? ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad) : ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#fff9e6';
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// 19b. Unique Reactive Biome Foreground Frames per World (W1 Kelp+Starfish, W2 Hull+Rope, W3 Neon Anemones, W4 Lace Arch+Hanging Stars!)
export function drawForegroundBiomeFrame(ctx, worldId, W, H, t, parX, hero = null) {
  ctx.save();

  if (worldId === 'world2') {
    // WORLD 2: Jagged corrugated-cardboard shipwreck hull corners + reactive swaying yarn rope & cardboard anchor!
    const drawPlankCorner = (isLeft) => {
      const sign = isLeft ? 1 : -1;
      const baseX = isLeft ? (-8 + parX * 22) : (W + 8 + parX * 22);
      const planks = [
        { y: H - 150, len: 92, h: 36, tilt: isLeft ? 0.16 : -0.16, col: '#7d502b' },
        { y: H - 102, len: 126, h: 40, tilt: isLeft ? 0.08 : -0.08, col: '#966338' },
        { y: H - 52, len: 162, h: 48, tilt: isLeft ? 0.02 : -0.02, col: '#694020' }
      ];
      for (const pl of planks) {
        ctx.save();
        ctx.translate(baseX, pl.y);
        ctx.rotate(pl.tilt);
        // Shadow
        ctx.fillStyle = 'rgba(12, 26, 36, 0.28)';
        ctx.fillRect(isLeft ? 4 : -pl.len - 4, 6, pl.len, pl.h);
        // Corrugated plank body
        ctx.fillStyle = pl.col;
        ctx.strokeStyle = '#4a2b14';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(sign * pl.len, 0);
        ctx.lineTo(sign * (pl.len - 12), pl.h * 0.38);
        ctx.lineTo(sign * (pl.len + 4), pl.h * 0.68);
        ctx.lineTo(sign * (pl.len - 10), pl.h);
        ctx.lineTo(0, pl.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Corrugated cardboard flute lines
        ctx.strokeStyle = 'rgba(255, 224, 180, 0.18)';
        ctx.lineWidth = 1.4;
        for (let r = 14; r < pl.len - 12; r += 14) {
          ctx.beginPath();
          ctx.moveTo(sign * r, 3);
          ctx.lineTo(sign * r, pl.h - 3);
          ctx.stroke();
        }
        // Stitched wooden nail button
        ctx.fillStyle = '#e8c48e';
        ctx.beginPath();
        ctx.arc(sign * 22, pl.h * 0.5, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };
    drawPlankCorner(true);
    drawPlankCorner(false);

    // Reactive swaying braided yarn rope & cute cardboard anchor on top-left
    const rx = 86 + parX * 26;
    const ropeLen = 148;
    const push = _heroPushOffset(rx, ropeLen * 0.65, hero, 210);
    const sway = Math.sin(t * 1.4) * 14 + push;
    ctx.strokeStyle = '#d9b37c';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(rx, 0);
    ctx.quadraticCurveTo(rx + sway * 0.45, ropeLen * 0.55, rx + sway, ropeLen);
    ctx.stroke();
    ctx.strokeStyle = '#8c6232';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Mini stitched cardboard anchor at rope tip
    ctx.save();
    ctx.translate(rx + sway, ropeLen + 6);
    ctx.rotate(-sway * 0.008);
    ctx.strokeStyle = '#4f5d6b';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -4); ctx.lineTo(0, 22);
    ctx.moveTo(-10, 4); ctx.lineTo(10, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 12, 13, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    return;
  }

  if (worldId === 'world3') {
    // WORLD 3: Neon pleated tissue-paper sea anemones (sway away from hero & pop brightly in the OLED abyss!)
    const tufts = [
      { x: 46, h: 152, w: 18, col: '#33e6ff', tip: '#d4fcff', phase: 0.2 },
      { x: 88, h: 118, w: 15, col: '#ff5ce1', tip: '#ffd6fa', phase: 1.5 },
      { x: 126, h: 92, w: 13, col: '#5cffc4', tip: '#dcfff2', phase: 2.7 },
      { x: W - 48, h: 158, w: 18, col: '#ff5ce1', tip: '#ffd6fa', phase: 0.9 },
      { x: W - 92, h: 122, w: 15, col: '#33e6ff', tip: '#d4fcff', phase: 2.1 },
      { x: W - 130, h: 94, w: 13, col: '#5cffc4', tip: '#dcfff2', phase: 3.4 }
    ];
    for (const f of tufts) {
      const bx = f.x + parX * 26;
      const by = H + 10;
      const push = _heroPushOffset(bx, by - f.h * 0.55, hero, 200);
      const sway1 = Math.sin(t * 2.1 + f.phase) * 14 + push * 0.45;
      const sway2 = Math.sin(t * 2.1 + f.phase + 0.9) * 24 + push;

      ctx.fillStyle = f.col;
      ctx.globalAlpha = 0.86;
      ctx.beginPath();
      ctx.moveTo(bx - f.w * 0.5, by);
      ctx.bezierCurveTo(bx - f.w * 0.6 + sway1, by - f.h * 0.4, bx - f.w * 0.35 + sway2, by - f.h * 0.78, bx + sway2, by - f.h);
      ctx.bezierCurveTo(bx + f.w * 0.35 + sway2, by - f.h * 0.78, bx + f.w * 0.6 + sway1, by - f.h * 0.4, bx + f.w * 0.5, by);
      ctx.closePath();
      ctx.fill();

      // Glowing glass-bead anemone tip
      ctx.globalAlpha = 1;
      ctx.fillStyle = f.tip;
      ctx.beginPath();
      ctx.arc(bx + sway2, by - f.h, 5.5 + Math.sin(t * 4.5 + f.phase) * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (worldId === 'world4') {
    // WORLD 4: Royal Ivory Crocheted Lace Palace Valance Arch + 4 Reactive Hanging Gold-Foil Stars!
    const archY = 38;
    // Left & right draped lace corner curtains
    const drawLaceCorner = (isLeft) => {
      const sx = isLeft ? 1 : -1;
      const ox = isLeft ? (parX * 14) : (W + parX * 14);
      ctx.fillStyle = 'rgba(255, 248, 232, 0.86)';
      ctx.strokeStyle = '#dfaa32';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, 0);
      ctx.lineTo(ox + sx * 210, 0);
      ctx.quadraticCurveTo(ox + sx * 125, archY + 26, ox + sx * 52, archY + 84);
      ctx.quadraticCurveTo(ox + sx * 22, archY + 110, ox, archY + 148);
      ctx.closePath();
      ctx.fill();
      ctx.setLineDash([5, 4]);
      ctx.stroke();
      ctx.setLineDash([]);
    };
    drawLaceCorner(true);
    drawLaceCorner(false);

    // 4 reactive hanging golden foil stars on stitched palace threads
    const stars = [
      { x: 64, len: 112, ph: 0.4 },
      { x: 138, len: 74, ph: 1.8 },
      { x: W - 138, len: 78, ph: 2.9 },
      { x: W - 64, len: 116, ph: 4.1 }
    ];
    for (const st of stars) {
      const sx = st.x + parX * 22;
      const push = _heroPushOffset(sx, st.len, hero, 185);
      const sw = Math.sin(t * 1.7 + st.ph) * 9 + push * 0.7;
      ctx.strokeStyle = 'rgba(235, 188, 66, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.quadraticCurveTo(sx + sw * 0.5, st.len * 0.55, sx + sw, st.len);
      ctx.stroke();
      ctx.setLineDash([]);
      drawMiniFeltStar(ctx, sx + sw, st.len + 6, 9.5 + Math.sin(t * 4 + st.ph) * 1.2, '#ffe066');
    }

    // Cream & gold-tipped royal corner fronds at bottom
    const royalFronds = [
      { x: 46, h: 146, w: 20, col: '#f5e4bc', phase: 0.3 },
      { x: W - 48, h: 152, w: 20, col: '#f5e4bc', phase: 2.1 }
    ];
    for (const f of royalFronds) {
      const bx = f.x + parX * 26;
      const by = H + 10;
      const push = _heroPushOffset(bx, by - f.h * 0.55, hero, 195);
      const sw1 = Math.sin(t * 1.45 + f.phase) * 14 + push * 0.45;
      const sw2 = Math.sin(t * 1.45 + f.phase + 0.8) * 24 + push;
      ctx.fillStyle = f.col;
      ctx.strokeStyle = '#d9a12b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx - f.w * 0.5, by);
      ctx.bezierCurveTo(bx - f.w * 0.65 + sw1, by - f.h * 0.4, bx - f.w * 0.35 + sw2, by - f.h * 0.75, bx + sw2, by - f.h);
      ctx.bezierCurveTo(bx + f.w * 0.35 + sw2, by - f.h * 0.75, bx + f.w * 0.65 + sw1, by - f.h * 0.4, bx + f.w * 0.5, by);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // WORLD 1 (Default): Reactive felt kelp fronds + 2 hand-stitched coral starfish!
  const fronds = [
    { x: 48, h: 175, w: 22, col: '#5c9c58', phase: 0.0 },
    { x: 96, h: 130, w: 18, col: '#74b56a', phase: 1.4 },
    { x: W - 52, h: 182, w: 22, col: '#5c9c58', phase: 2.3 },
    { x: W - 104, h: 138, w: 18, col: '#74b56a', phase: 3.5 }
  ];
  for (const f of fronds) {
    const bx = f.x + parX * 26;
    const by = H + 12;
    const push = _heroPushOffset(bx, by - f.h * 0.55, hero, 200);
    const sway1 = Math.sin(t * 1.55 + f.phase) * 18 + push * 0.48;
    const sway2 = Math.sin(t * 1.55 + f.phase + 0.9) * 30 + push;

    ctx.fillStyle = 'rgba(14, 46, 62, 0.22)';
    ctx.beginPath();
    ctx.moveTo(bx - f.w * 0.55 + 6, by + 6);
    ctx.bezierCurveTo(
      bx - f.w * 0.7 + sway1 + 6, by - f.h * 0.38 + 6,
      bx - f.w * 0.4 + sway2 + 6, by - f.h * 0.72 + 6,
      bx + sway2 + 6, by - f.h + 6
    );
    ctx.bezierCurveTo(
      bx + f.w * 0.45 + sway2 + 6, by - f.h * 0.72 + 6,
      bx + f.w * 0.75 + sway1 + 6, by - f.h * 0.38 + 6,
      bx + f.w * 0.55 + 6, by + 6
    );
    ctx.closePath();
    ctx.fill();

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

    ctx.strokeStyle = 'rgba(255, 250, 232, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(bx, by - 10);
    ctx.quadraticCurveTo(bx + sway1 * 0.7, by - f.h * 0.48, bx + sway2 * 0.9, by - f.h * 0.9);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  _drawStitchedStarfish(ctx, 74 + parX * 24, H - 30, 22, '#ff7f6b', -0.2 + Math.sin(t * 1.1) * 0.04);
  _drawStitchedStarfish(ctx, W - 78 + parX * 24, H - 28, 20, '#ffae4f', 0.25 + Math.cos(t * 1.2) * 0.04);
  ctx.restore();
}

// 19c. Subtle Shadowbox Stitched Card-Mat Frame (gives physical diorama-box feel!)
export function drawShadowboxFrame(ctx, W, H, worldId) {
  ctx.save();
  const frameCol = worldId === 'world3'
    ? 'rgba(6, 12, 34, 0.36)'
    : worldId === 'world2'
      ? 'rgba(54, 32, 16, 0.26)'
      : worldId === 'world4'
        ? 'rgba(218, 174, 78, 0.22)'
        : 'rgba(18, 56, 72, 0.20)';
  const stitchCol = worldId === 'world3'
    ? 'rgba(128, 244, 255, 0.26)'
    : worldId === 'world4'
      ? 'rgba(255, 240, 182, 0.42)'
      : 'rgba(255, 249, 230, 0.28)';

  // Thin shadowbox edge lip
  ctx.strokeStyle = frameCol;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, W - 10, H - 10);

  // Delicate inner hand-stitched craft crease
  ctx.strokeStyle = stitchCol;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([10, 8]);
  ctx.strokeRect(11, 11, W - 22, H - 22);
  ctx.setLineDash([]);
  ctx.restore();
}

// 19d. Golden (x2) & Rainbow (x3) Wave Fever Border around the screen!
export function drawSurgeFeverBorder(ctx, W, H, surgeLevel, t) {
  if (surgeLevel <= 0) return;
  const isRainbow = surgeLevel >= 2;
  const pulse = 0.55 + Math.sin(t * (isRainbow ? 11 : 7)) * 0.25;
  const hue = (t * 145) % 360;
  const col = isRainbow
    ? `hsla(${hue.toFixed(0)}, 96%, 68%, ${(0.55 * pulse + 0.22).toFixed(3)})`
    : `rgba(255, 214, 72, ${(0.52 * pulse + 0.20).toFixed(3)})`;
  const innerCol = isRainbow
    ? `hsla(${((hue + 90) % 360).toFixed(0)}, 96%, 78%, 0.85)`
    : 'rgba(255, 248, 200, 0.82)';

  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = isRainbow ? 12 : 9;
  ctx.strokeRect(6, 6, W - 12, H - 12);

  ctx.strokeStyle = innerCol;
  ctx.lineWidth = 2.6;
  ctx.setLineDash([12, 8]);
  ctx.lineDashOffset = -t * (isRainbow ? 95 : 60);
  ctx.strokeRect(14, 14, W - 28, H - 28);
  ctx.setLineDash([]);
  ctx.restore();
}

// 19e. Paper Dash Afterimage Trail (max 3–4 lightweight echoes behind dashing hero!)
export function drawDashAfterimages(ctx, img, sil, afterimages) {
  if (!afterimages || afterimages.length === 0) return;
  const src = sil || img;
  if (!src || !src.complete && !src.width) return;
  const aspect = (img && img.naturalWidth) ? (img.naturalHeight / img.naturalWidth) : 0.72;
  ctx.save();
  for (const a of afterimages) {
    const prog = Math.max(0, a.life / a.maxLife);
    const w = a.width * (0.90 + prog * 0.12);
    const h = w * aspect;
    const cosF = Math.cos(a.flipAngle);
    const flipX = Math.abs(cosF) < 0.08 ? (cosF >= 0 ? 0.08 : -0.08) : cosF;
    ctx.save();
    ctx.globalAlpha = prog * 0.32;
    ctx.translate(a.x, a.y);
    ctx.rotate(a.rot);
    ctx.scale(flipX, 1);
    ctx.drawImage(img && img.complete && img.naturalWidth ? img : src, -w * 0.5, -h * 0.5, w, h);
    ctx.restore();
  }
  ctx.restore();
}

// 19f. Expanding Pop-Up Growth Shockwave Rings (Stage 2 / 3 / 4 celebration!)
export function drawPopUpShockwaves(ctx, shockwaves) {
  if (!shockwaves || shockwaves.length === 0) return;
  ctx.save();
  for (const sw of shockwaves) {
    const p = 1 - Math.max(0, sw.life / sw.maxLife);
    const r = 34 + p * sw.maxR;
    const alpha = Math.max(0, 1 - p);
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = sw.color || '#ffe066';
    ctx.lineWidth = Math.max(2, (1 - p) * 10);
    ctx.setLineDash([14, 8]);
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = alpha * 0.55;
    ctx.strokeStyle = '#fffdf7';
    ctx.lineWidth = Math.max(1.5, (1 - p) * 4);
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, r * 0.86, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
}

// 19g. Brief Newly-Edible Emerald Tag ("😋 ZJEDZ!" / "😋 EAT!") after leveling up!
export function drawNewlyEdibleTag(ctx, x, y, alpha, t, label) {
  if (alpha <= 0.04) return;
  const bob = Math.sin(t * 10) * 3.5;
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.translate(x, y + bob);
  ctx.fillStyle = 'rgba(46, 174, 114, 0.92)';
  ctx.strokeStyle = '#fffdf7';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-38, -11, 76, 21, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fffdf7';
  ctx.font = '900 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 0, 0.5);
  ctx.restore();
}

// 19h. Bouncy Paper-Sticker Score Popup (overshoot pop-in + white die-cut sticker outline!)
export function drawStickerPopup(ctx, p) {
  const age = p.maxLife - p.life;
  // Springy pop-in curve: 0 -> 1.28 -> 1.0 over first 0.16s!
  const popScale = age < 0.09
    ? 0.45 + (age / 0.09) * 0.83
    : age < 0.18
      ? 1.28 - ((age - 0.09) / 0.09) * 0.28
      : 1.0;
  const alpha = Math.max(0, Math.min(1, (p.life / p.maxLife) * 1.45));
  const fs = Math.round(16 * p.scale);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(p.x, p.y);
  ctx.scale(popScale, popScale);
  ctx.font = `900 ${fs}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  // Crisp outer white die-cut sticker border
  ctx.lineWidth = 6.5;
  ctx.strokeStyle = '#fffdf7';
  ctx.strokeText(p.text, 0, 0);

  // Inner craft ink rim for high contrast on bright backgrounds
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = 'rgba(28, 56, 72, 0.72)';
  ctx.strokeText(p.text, 0, 0);

  ctx.fillStyle = p.color;
  ctx.fillText(p.text, 0, 0);
  ctx.restore();
}


import { WEDDING_DATA } from '../data/weddingData';

/**
 * Renders the personalised Nimantran Patra to a 1080×1920 canvas
 * (Instagram Story / WhatsApp size) and returns a PNG Blob.
 */
const W = 1080;
const H = 1920;
const C = {
  sindoor: '#8E141C',
  deep: '#5E0B10',
  velvet: '#3E060A',
  ivory: '#FBF6EE',
  gold: '#B88A2E',
  goldLight: '#E4C77B',
};

const SCRIPT = '"Great Vibes", cursive';
const SERIF = '"Cormorant Garamond", Georgia, serif';
const SANS = 'Manrope, system-ui, sans-serif';
const BENGALI = '"Noto Serif Bengali", serif';

async function ensureFonts() {
  if (!document.fonts?.load) return;
  await Promise.all([
    document.fonts.load(`150px ${SCRIPT}`),
    document.fonts.load(`600 72px ${SERIF}`),
    document.fonts.load(`italic 400 44px ${SERIF}`),
    document.fonts.load(`600 30px ${SANS}`),
    document.fonts.load(`600 34px ${BENGALI}`),
  ]).catch(() => {});
}

function loadSvgImage(relUrl) {
  return new Promise((resolve) => {
    if (!relUrl || typeof Image === 'undefined') {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = new URL(relUrl, document.baseURI).href;
  });
}

/** Centered text with manual letter-spacing (canvas letterSpacing isn't universal). */
function spaced(ctx, text, x, y, spacing) {
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = x - total / 2;
  const prev = ctx.textAlign;
  ctx.textAlign = 'left';
  chars.forEach((ch, i) => {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + spacing;
  });
  ctx.textAlign = prev;
}

/** Wrap text into lines that fit maxWidth, shrinking font down to minSize first. */
function fitLines(ctx, text, maxWidth, font, size, minSize, maxLines = 2) {
  let s = size;
  while (s >= minSize) {
    ctx.font = font(s);
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= maxWidth)) {
      return { lines, size: s };
    }
    s -= 4;
  }
  ctx.font = font(minSize);
  const t = text.length > 40 ? `${text.slice(0, 38)}…` : text;
  return { lines: [t], size: minSize };
}

function drawMandala(ctx, cx, cy, r, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = `rgba(228, 199, 123, ${alpha})`;
  ctx.lineWidth = 2;
  [1, 0.78, 0.54].forEach((k, i) => {
    ctx.beginPath();
    ctx.setLineDash(i === 1 ? [] : [8, 10]);
    ctx.arc(0, 0, r * k, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 8);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.9);
    ctx.quadraticCurveTo(r * 0.12, -r * 0.62, 0, -r * 0.34);
    ctx.quadraticCurveTo(-r * 0.12, -r * 0.62, 0, -r * 0.9);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawCornerKolka(ctx, x, y, sx, sy) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(0, 12);
  ctx.quadraticCurveTo(0, 0, 12, 0);
  ctx.lineTo(56, 0);
  ctx.stroke();

  ctx.fillStyle = 'rgba(228, 199, 123, 0.28)';
  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.bezierCurveTo(28, 14, 36, 20, 40, 30);
  ctx.bezierCurveTo(28, 32, 18, 26, 14, 14);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.bezierCurveTo(14, 28, 20, 36, 30, 40);
  ctx.bezierCurveTo(32, 28, 26, 18, 14, 14);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = C.goldLight;
  ctx.beginPath();
  ctx.arc(13, 13, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCrest(ctx, cx, cy, coupleImg) {
  ctx.save();
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, cy, 78, 86, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([5, 6]);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(251, 246, 238, 0.72)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, 66, 74, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Laurel sprigs
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 2;
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.moveTo(cx + dir * 94, cy);
    ctx.bezierCurveTo(cx + dir * 144, cy - 26, cx + dir * 184, cy - 6, cx + dir * 224, cy);
    ctx.bezierCurveTo(cx + dir * 184, cy + 8, cx + dir * 144, cy + 22, cx + dir * 94, cy);
    ctx.stroke();
    [118, 154, 190].forEach((d, i) => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * d, cy - 4);
      ctx.quadraticCurveTo(cx + dir * (d - 10), cy - 34 + i * 3, cx + dir * (d + 8), cy - 40 + i * 2);
      ctx.stroke();
    });
  });

  ctx.fillStyle = C.goldLight;
  [-98, 98].forEach((dy) => {
    ctx.beginPath();
    ctx.arc(cx, cy + dy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (coupleImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = C.ivory;
    ctx.fillRect(cx - 62, cy - 62, 124, 124);
    ctx.drawImage(coupleImg, 20, 10, 472, 420, cx - 62, cy - 62, 124, 124);
    ctx.restore();
  } else {
    ctx.fillStyle = C.ivory;
    ctx.font = `600 42px ${SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    spaced(ctx, WEDDING_DATA.couple.monogram, cx, cy + 2, 4);
  }
  ctx.restore();
}

function dashedRule(ctx, y, x1 = 150, x2 = W - 150) {
  ctx.save();
  ctx.strokeStyle = 'rgba(228, 199, 123, 0.55)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([10, 9]);
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.fillStyle = C.goldLight;
  ctx.translate(W / 2, y);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();
}

export async function renderPassBlob({ name = 'Our Honoured Guest' } = {}) {
  const ev = WEDDING_DATA.events[0];
  const [_, qrImg, coupleImg] = await Promise.all([
    ensureFonts(),
    loadSvgImage(ev.qrUrl),
    loadSvgImage('./couple-namaskar.webp'),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Rich Velvet Maroon gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, C.sindoor);
  bg.addColorStop(0.55, C.deep);
  bg.addColorStop(1, C.velvet);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 540, 40, W / 2, 540, 760);
  glow.addColorStop(0, 'rgba(228, 199, 123, 0.22)');
  glow.addColorStop(1, 'rgba(228, 199, 123, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  drawMandala(ctx, W / 2, 540, 460, 0.12);
  drawMandala(ctx, W / 2, H + 110, 500, 0.08);

  // Subtle cotton paper grain
  for (let i = 0; i < 8500; i++) {
    const a = Math.random() * 0.055;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,240,220,${a})` : `rgba(30,0,0,${a})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
  }

  // Outer double hairline & corner Kolkata Kolka engravings
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 46, W - 92, H - 92);
  ctx.strokeStyle = 'rgba(228, 199, 123, 0.45)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(64, 64, W - 128, H - 128);

  drawCornerKolka(ctx, 78, 78, 1, 1);
  drawCornerKolka(ctx, W - 78, 78, -1, 1);
  drawCornerKolka(ctx, 78, H - 78, 1, -1);
  drawCornerKolka(ctx, W - 78, H - 78, -1, -1);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  drawCrest(ctx, W / 2, 200, coupleImg);

  ctx.fillStyle = C.goldLight;
  ctx.font = `600 28px ${SANS}`;
  spaced(ctx, 'NIMANTRAN PATRA', W / 2, 344, 8);

  ctx.fillStyle = 'rgba(228, 199, 123, 0.88)';
  ctx.font = `600 24px ${BENGALI}`;
  ctx.fillText(`॥ শুভ বিবাহ ॥ · ${WEDDING_DATA.couple.omMantraEn.toUpperCase()}`, W / 2, 392);

  // Couple Names (Sayanee first)
  ctx.fillStyle = C.ivory;
  ctx.shadowColor = 'rgba(0,0,0,0.3)';
  ctx.shadowBlur = 12;
  ctx.font = `146px ${SCRIPT}`;
  ctx.fillText(WEDDING_DATA.couple.bride, W / 2, 535);
  ctx.font = `104px ${SCRIPT}`;
  ctx.fillStyle = C.goldLight;
  ctx.fillText('&', W / 2, 622);
  ctx.font = `146px ${SCRIPT}`;
  ctx.fillStyle = C.ivory;
  ctx.fillText(WEDDING_DATA.couple.groom, W / 2, 740);
  ctx.shadowBlur = 0;

  ctx.fillStyle = C.goldLight;
  ctx.font = `600 28px ${BENGALI}`;
  ctx.fillText(WEDDING_DATA.couple.bengaliNames, W / 2, 804);

  // Recessed Zari Guest Plaque
  const guestName = (name || '').trim() || 'Our Honoured Guest';
  const fitted = fitLines(ctx, guestName, W - 320, (s) => `600 ${s}px ${SERIF}`, 76, 48, 2);
  const plaqueTop = 850;
  const plaqueH = 190 + (fitted.lines.length - 1) * fitted.size * 1.05;

  ctx.fillStyle = 'rgba(251, 246, 238, 0.08)';
  ctx.fillRect(118, plaqueTop, W - 236, plaqueH);
  ctx.strokeStyle = 'rgba(228, 199, 123, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(118, plaqueTop, W - 236, plaqueH);
  ctx.strokeStyle = 'rgba(228, 199, 123, 0.28)';
  ctx.lineWidth = 1;
  ctx.strokeRect(128, plaqueTop + 10, W - 256, plaqueH - 20);

  ctx.fillStyle = C.goldLight;
  ctx.font = `600 24px ${SANS}`;
  spaced(ctx, 'WITH WARMEST INVITATION TO', W / 2, plaqueTop + 60, 7);

  ctx.fillStyle = C.ivory;
  ctx.font = `600 ${fitted.size}px ${SERIF}`;
  let y = plaqueTop + 132;
  fitted.lines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += fitted.size * 1.06;
  });

  // Ceremony Date & Venue Block
  const cy = plaqueTop + plaqueH + 74;
  dashedRule(ctx, cy - 34);

  ctx.fillStyle = C.goldLight;
  ctx.font = `600 24px ${SANS}`;
  spaced(ctx, 'SHUBHO BIYE · VENUE', W / 2, cy + 16, 6);

  ctx.fillStyle = C.ivory;
  ctx.font = `600 50px ${SERIF}`;
  ctx.fillText(ev.date, W / 2, cy + 84);

  ctx.fillStyle = C.goldLight;
  ctx.font = `italic 500 38px ${SERIF}`;
  ctx.fillText(`${ev.time}  ·  ${ev.muhurat}`, W / 2, cy + 138);

  ctx.fillStyle = C.ivory;
  ctx.font = `600 34px ${SANS}`;
  spaced(ctx, `${ev.venue} · ${ev.city}`.toUpperCase(), W / 2, cy + 206, 4);

  if (ev.address) {
    ctx.fillStyle = 'rgba(251, 246, 238, 0.86)';
    ctx.font = `italic 400 28px ${SERIF}`;
    ctx.fillText(ev.address, W / 2, cy + 254);
  }

  // Embedded Venue QR Seal
  if (qrImg) {
    const qSize = 148;
    const qx = W / 2 - qSize / 2;
    const qy = cy + 292;
    ctx.fillStyle = C.ivory;
    ctx.fillRect(qx - 12, qy - 12, qSize + 24, qSize + 24);
    ctx.strokeStyle = C.gold;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(qx - 12, qy - 12, qSize + 24, qSize + 24);
    ctx.drawImage(qrImg, qx, qy, qSize, qSize);

    ctx.fillStyle = C.goldLight;
    ctx.font = `600 20px ${SANS}`;
    spaced(ctx, 'SCAN FOR LOCATION', W / 2, qy + qSize + 44, 5);
  }

  // Footer
  ctx.fillStyle = C.goldLight;
  ctx.font = `600 26px ${SANS}`;
  spaced(ctx, WEDDING_DATA.couple.hashtag.toUpperCase(), W / 2, H - 134, 6);
  ctx.fillStyle = 'rgba(251, 246, 238, 0.82)';
  ctx.font = `italic 400 34px ${SERIF}`;
  ctx.fillText('We cannot wait to celebrate with you', W / 2, H - 90);

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

export function passFileName(name) {
  const slug = name.trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 40) || 'Guest';
  return `Nimantran-Patra-${slug}.png`;
}

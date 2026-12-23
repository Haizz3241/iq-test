/**
 * Generates PWA icons and the Open Graph cover into public/.
 * Usage: npm run icons
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const iconsDir = path.join(publicDir, 'icons');

const COLORS = {
  paper: '#F4F0E8',
  surface: '#FCFAF5',
  ink: '#12151F',
  accent: '#F2542D',
  lime: '#C8F169',
  line: '#DCD5C6',
};

function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/** Draws the IQ Test mark (2x2 grid, accent bottom-right) centered at (cx, cy). */
function drawMark(ctx, cx, cy, size, { plate = true, radius = 0.24 } = {}) {
  if (plate) {
    roundedRect(ctx, cx - size / 2, cy - size / 2, size, size, size * radius);
    ctx.fillStyle = COLORS.ink;
    ctx.fill();
  }
  const inner = size * 0.6;
  const left = cx - inner / 2;
  const top = cy - inner / 2;
  const gap = inner * 0.1;
  const cell = (inner - gap) / 2;
  const r = cell * 0.26;
  const cells = [
    [0, 0, COLORS.surface],
    [1, 0, COLORS.surface],
    [0, 1, COLORS.surface],
    [1, 1, COLORS.accent],
  ];
  for (const [col, row, color] of cells) {
    roundedRect(ctx, left + col * (cell + gap), top + row * (cell + gap), cell, cell, r);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

async function savePng(canvas, filePath) {
  const buffer = await canvas.encode('png');
  await writeFile(filePath, buffer);
  console.log('wrote', path.relative(root, filePath), `${canvas.width}x${canvas.height}`);
}

async function makeStandardIcon(size, fileName) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const margin = size * 0.035;
  drawMark(ctx, size / 2, size / 2, size - margin * 2, { plate: true, radius: 0.235 });
  await savePng(canvas, path.join(iconsDir, fileName));
}

async function makeMaskableIcon(size, fileName) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = COLORS.ink;
  ctx.fillRect(0, 0, size, size);
  // Keep the mark inside the central 80% safe zone (maskable icons get cropped).
  drawMark(ctx, size / 2, size / 2, size * 0.66, { plate: false });
  await savePng(canvas, path.join(iconsDir, fileName));
}

async function makeAppleIcon(size, fileName) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = COLORS.ink;
  ctx.fillRect(0, 0, size, size);
  drawMark(ctx, size / 2, size / 2, size * 0.72, { plate: false });
  await savePng(canvas, path.join(iconsDir, fileName));
}

function drawDots(ctx, width, height, offsetX = 0) {
  ctx.save();
  ctx.fillStyle = 'rgba(18,21,31,0.12)';
  for (let y = 30; y < height; y += 28) {
    for (let x = offsetX; x < width; x += 28) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawMiniCell(ctx, x, y, size, { shape, fill, accent = false }) {
  roundedRect(ctx, x, y, size, size, size * 0.18);
  ctx.fillStyle = COLORS.surface;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = COLORS.line;
  ctx.stroke();

  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = size * 0.26;
  ctx.save();
  ctx.strokeStyle = COLORS.ink;
  ctx.fillStyle = COLORS.ink;
  ctx.lineWidth = size * 0.05;
  ctx.lineJoin = 'round';
  if (shape === 'circle') {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    if (fill === 'solid') ctx.fill();
    else ctx.stroke();
  } else if (shape === 'square') {
    ctx.beginPath();
    ctx.rect(cx - r, cy - r, r * 2, r * 2);
    if (fill === 'solid') ctx.fill();
    else ctx.stroke();
  } else if (shape === 'triangle') {
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 1.08);
    ctx.lineTo(cx + r * 1.08, cy + r * 0.86);
    ctx.lineTo(cx - r * 1.08, cy + r * 0.86);
    ctx.closePath();
    if (fill === 'stripe') {
      ctx.save();
      ctx.clip();
      ctx.fillStyle = COLORS.surface;
      ctx.fillRect(cx - r * 1.2, cy - r * 1.2, r * 2.4, r * 2.4);
      ctx.strokeStyle = accent ? COLORS.accent : COLORS.ink;
      ctx.lineWidth = size * 0.055;
      for (let i = -3; i <= 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(cx - r * 1.3 + i * r * 0.42, cy + r * 1.3);
        ctx.lineTo(cx + r * 0.3 + i * r * 0.42, cy - r * 1.3);
        ctx.stroke();
      }
      ctx.restore();
    } else if (fill === 'solid') {
      ctx.fill();
    } else {
      ctx.stroke();
    }
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

async function makeOgCover() {
  const W = 1200;
  const H = 630;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, W, H);
  drawDots(ctx, W, H, 14);

  // Left: brand + headline
  drawMark(ctx, 106, 94, 68, { plate: true, radius: 0.24 });
  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 38px "Segoe UI", Arial, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('IQ Test', 154, 92);

  ctx.fillStyle = COLORS.ink;
  ctx.font = '800 72px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Quanto è affilato', 58, 232);
  ctx.fillStyle = COLORS.accent;
  ctx.fillText('il tuo ragionamento?', 58, 312);
  ctx.fillStyle = COLORS.ink;
  ctx.fillRect(60, 362, 420, 8);

  ctx.fillStyle = '#5E6370';
  ctx.font = '600 25px "Segoe UI", Arial, sans-serif';
  ctx.fillText('30 domande originali · 4 aree cognitive · 25 minuti', 60, 422);
  ctx.fillText('9 lingue · report scaricabile · PWA offline', 60, 458);

  // Pill badge
  roundedRect(ctx, 58, 510, 384, 58, 29);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();
  ctx.fillStyle = COLORS.paper;
  ctx.font = '700 23px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Nessuna registrazione  →', 88, 540);

  // Right: card stack
  ctx.save();
  ctx.translate(890, 318);
  ctx.rotate(-0.09);
  roundedRect(ctx, -190, -255, 380, 380, 46);
  ctx.fillStyle = COLORS.lime;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(884, 318);
  ctx.rotate(-0.025);
  roundedRect(ctx, -196, -236, 392, 472, 38);
  ctx.fillStyle = COLORS.surface;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = COLORS.line;
  ctx.stroke();

  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 24px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Matrici logiche', -166, -190);
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath();
  ctx.arc(158, -198, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(132, -198, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = COLORS.line;
  ctx.beginPath();
  ctx.arc(106, -198, 8, 0, Math.PI * 2);
  ctx.fill();

  const cells = [
    { shape: 'circle', fill: 'solid' },
    { shape: 'square', fill: 'outline' },
    { shape: 'triangle', fill: 'stripe', accent: true },
    { shape: 'square', fill: 'outline' },
    { shape: 'triangle', fill: 'stripe', accent: true },
    { shape: 'circle', fill: 'solid' },
    { shape: 'triangle', fill: 'stripe', accent: true },
    { shape: 'circle', fill: 'solid' },
    null,
  ];
  const boardX = -166;
  const boardY = -156;
  const cellSize = 100;
  const gap = 16;
  cells.forEach((cellSpec, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = boardX + col * (cellSize + gap);
    const y = boardY + row * (cellSize + gap);
    if (!cellSpec) {
      roundedRect(ctx, x, y, cellSize, cellSize, 18);
      ctx.fillStyle = COLORS.paper;
      ctx.fill();
      ctx.setLineDash([9, 7]);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#A9A293';
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#858995';
      ctx.font = '700 46px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', x + cellSize / 2, y + cellSize / 2 + 2);
      ctx.textAlign = 'left';
    } else {
      drawMiniCell(ctx, x, y, cellSize, cellSpec);
    }
  });

  ctx.fillStyle = COLORS.ink;
  ctx.font = '700 23px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Scegli la figura che completa la matrice', -166, 206);
  ctx.restore();

  await savePng(canvas, path.join(publicDir, 'og-cover.png'));
}

async function main() {
  await mkdir(iconsDir, { recursive: true });
  await makeStandardIcon(192, 'icon-192.png');
  await makeStandardIcon(512, 'icon-512.png');
  await makeMaskableIcon(512, 'icon-maskable-512.png');
  await makeAppleIcon(180, 'apple-touch-icon.png');
  await makeOgCover();
}

await main();

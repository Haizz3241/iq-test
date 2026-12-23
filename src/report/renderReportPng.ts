import { CATEGORY_IDS } from '../data/questions';
import type { Locale, Messages } from '../i18n';
import {
  formatInteger,
  formatLocalDateTime,
  formatPercent,
  formatPercentValue,
  interpolate,
  localeDirection,
} from '../i18n';
import type { AssessmentResult } from '../scoring/engine';
import type { StoredAttempt } from '../storage/persistence';
import { triggerBlobDownload } from './exportReport';

export const PNG_WIDTH = 1200;
export const PNG_HEIGHT = 1500;

const COLORS = {
  paper: '#F4F0E8',
  surface: '#FCFAF5',
  ink: '#12151F',
  inkSoft: '#606572',
  border: '#DBD4C6',
  cardText: '#F6F1E7',
  cardMuted: '#A8B1C1',
  accent: '#F2542D',
  peach: '#FFB38A',
  gauge: ['#4F6BED', '#2E9E97', '#E9B13C', '#F2542D', '#D9436B'],
} as const;

const FONT_SANS = '"Manrope Variable", "Manrope", "Segoe UI", Tahoma, "Noto Sans Arabic", "Microsoft YaHei", "Yu Gothic", sans-serif';
const FONT_DISPLAY = '"Space Grotesk Variable", "Space Grotesk", "Manrope Variable", "Segoe UI", Tahoma, "Noto Sans Arabic", "Microsoft YaHei", "Yu Gothic", sans-serif';

interface TextOptions {
  readonly font: string;
  readonly color: string;
  readonly align?: CanvasTextAlign;
  readonly rtl?: boolean;
  readonly maxWidth?: number;
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawText(
  ctx: CanvasRenderingContext2D,
  value: string,
  x: number,
  y: number,
  options: TextOptions,
): void {
  ctx.save();
  ctx.font = options.font;
  ctx.fillStyle = options.color;
  ctx.textAlign = options.align ?? 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = options.rtl ? 'rtl' : 'ltr';
  if (options.maxWidth !== undefined) {
    ctx.fillText(value, x, y, options.maxWidth);
  } else {
    ctx.fillText(value, x, y);
  }
  ctx.restore();
}

const CJK_PATTERN = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, font: string): string[] {
  ctx.save();
  ctx.font = font;
  const lines: string[] = [];
  const paragraphs = text.split('\n');
  for (const paragraph of paragraphs) {
    if (CJK_PATTERN.test(paragraph) && !paragraph.includes(' ')) {
      let line = '';
      for (const char of Array.from(paragraph)) {
        const next = line + char;
        if (ctx.measureText(next).width > maxWidth && line.length > 0) {
          lines.push(line);
          line = char;
        } else {
          line = next;
        }
      }
      if (line) lines.push(line);
      continue;
    }
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
  }
  ctx.restore();
  return lines.length > 0 ? lines : [''];
}

function drawBrandMark(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  ctx.save();
  roundedRect(ctx, x, y, 52, 52, 15);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();
  const cells: readonly [number, number, string][] = [
    [10, 10, COLORS.surface],
    [28, 10, COLORS.surface],
    [10, 28, COLORS.surface],
    [28, 28, COLORS.accent],
  ];
  for (const [dx, dy, color] of cells) {
    roundedRect(ctx, x + dx, y + dy, 14, 14, 4);
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}

export interface ReportPngInput {
  readonly attempt: StoredAttempt;
  readonly result: AssessmentResult;
  readonly locale: Locale;
  readonly messages: Messages;
  readonly generatedAt?: number;
}

export async function renderReportCardToCanvas(input: ReportPngInput): Promise<HTMLCanvasElement> {
  const { result, locale, messages, attempt } = input;
  const generatedAt = input.generatedAt ?? Date.now();
  const isRtl = localeDirection(locale) === 'rtl';
  const r = messages.results;

  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
      await Promise.all([
        document.fonts.load(`700 80px ${FONT_DISPLAY}`),
        document.fonts.load(`600 28px ${FONT_SANS}`),
        document.fonts.load(`500 24px ${FONT_SANS}`),
      ]);
    } catch {
      // Fonts are an enhancement; system fallbacks keep the card readable.
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = PNG_WIDTH;
  canvas.height = PNG_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable');
  }

  const W = PNG_WIDTH;
  const PAD = 72;
  const CONTENT_W = W - PAD * 2;
  const left = PAD;
  const right = W - PAD;

  // Paper background
  ctx.fillStyle = COLORS.paper;
  ctx.fillRect(0, 0, W, PNG_HEIGHT);

  // Header
  drawBrandMark(ctx, left, 56);
  drawText(ctx, messages.brand.name, left + 68, 96, {
    font: `700 40px ${FONT_DISPLAY}`,
    color: COLORS.ink,
  });
  drawText(ctx, r.eyebrow, right, 94, {
    font: `600 24px ${FONT_SANS}`,
    color: COLORS.inkSoft,
    align: 'right',
    rtl: isRtl,
  });

  // Dark score card
  const cardX = left;
  const cardY = 140;
  const cardW = CONTENT_W;
  const cardH = 600;
  roundedRect(ctx, cardX, cardY, cardW, cardH, 44);
  ctx.fillStyle = COLORS.ink;
  ctx.fill();

  // Decorative corner circles (kept subtle)
  ctx.save();
  roundedRect(ctx, cardX, cardY, cardW, cardH, 44);
  ctx.clip();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath();
  ctx.arc(isRtl ? cardX + 40 : cardX + cardW - 40, cardY + 32, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const innerPad = 56;
  const primaryEdge = isRtl ? cardX + cardW - innerPad : cardX + innerPad;
  const primaryAlign: CanvasTextAlign = isRtl ? 'right' : 'left';
  const secondaryEdge = isRtl ? cardX + innerPad : cardX + cardW - innerPad;
  const secondaryBlockW = 430;
  const secondaryStart = isRtl ? secondaryEdge : secondaryEdge - secondaryBlockW;
  const secondaryEnd = secondaryStart + secondaryBlockW;

  // Primary block: estimated IQ + CI
  drawText(ctx, r.scoreLabel, primaryEdge, cardY + 76, {
    font: `600 26px ${FONT_SANS}`,
    color: COLORS.peach,
    align: primaryAlign,
    rtl: isRtl,
  });

  const iqDisplay = result.estimable && result.iq !== null ? formatInteger(result.iq, locale) : '—';
  drawText(ctx, iqDisplay, primaryEdge, cardY + 300, {
    font: `700 190px ${FONT_DISPLAY}`,
    color: COLORS.cardText,
    align: primaryAlign,
    maxWidth: 520,
  });

  if (result.estimable && result.iqConfidenceInterval) {
    drawText(ctx, r.ciLabel, primaryEdge, cardY + 382, {
      font: `600 23px ${FONT_SANS}`,
      color: COLORS.cardMuted,
      align: primaryAlign,
      rtl: isRtl,
    });
    const ciText = `${formatInteger(result.iqConfidenceInterval[0], locale)}–${formatInteger(result.iqConfidenceInterval[1], locale)}`;
    drawText(ctx, ciText, primaryEdge, cardY + 448, {
      font: `700 48px ${FONT_DISPLAY}`,
      color: COLORS.cardText,
      align: primaryAlign,
    });
  } else {
    drawText(ctx, r.scoreNotAvailable, primaryEdge, cardY + 382, {
      font: `600 27px ${FONT_SANS}`,
      color: COLORS.cardMuted,
      align: primaryAlign,
      rtl: isRtl,
    });
  }

  // Secondary block: percentile + gauge + scale note
  drawText(ctx, r.percentileLabel, secondaryEnd, cardY + 76, {
    font: `600 26px ${FONT_SANS}`,
    color: COLORS.peach,
    align: 'right',
    rtl: isRtl,
  });
  if (result.percentile !== null) {
    const percentileText = formatInteger(result.percentile, locale);
    const percentileFont = `700 78px ${FONT_DISPLAY}`;
    const suffix = '/ 100';
    const suffixFont = `600 28px ${FONT_SANS}`;
    ctx.save();
    ctx.font = percentileFont;
    const numberWidth = ctx.measureText(percentileText).width;
    ctx.font = suffixFont;
    const suffixWidth = ctx.measureText(suffix).width;
    ctx.restore();
    if (isRtl) {
      drawText(ctx, percentileText, secondaryEnd, cardY + 172, {
        font: percentileFont,
        color: COLORS.cardText,
        align: 'right',
      });
      drawText(ctx, suffix, secondaryEnd - numberWidth - 10, cardY + 172, {
        font: suffixFont,
        color: COLORS.cardMuted,
        align: 'right',
      });
    } else {
      drawText(ctx, percentileText, secondaryEnd - suffixWidth - 12, cardY + 172, {
        font: percentileFont,
        color: COLORS.cardText,
        align: 'right',
      });
      drawText(ctx, suffix, secondaryEnd, cardY + 172, {
        font: suffixFont,
        color: COLORS.cardMuted,
        align: 'right',
      });
    }
  } else {
    drawText(ctx, '—', secondaryEnd, cardY + 172, {
      font: `700 78px ${FONT_DISPLAY}`,
      color: COLORS.cardText,
      align: 'right',
    });
  }

  const gaugeY = cardY + 242;
  const gaugeH = 18;
  const gaugeW = secondaryBlockW;
  const gaugeX = secondaryStart;
  roundedRect(ctx, gaugeX, gaugeY, gaugeW, gaugeH, 9);
  ctx.fillStyle = '#252C3B';
  ctx.fill();
  const segments = isRtl ? [...COLORS.gauge].reverse() : [...COLORS.gauge];
  const gap = 6;
  const segW = (gaugeW - gap * (segments.length - 1)) / segments.length;
  segments.forEach((color, index) => {
    const x = gaugeX + index * (segW + gap);
    roundedRect(ctx, x, gaugeY, segW, gaugeH, 9);
    ctx.fillStyle = color;
    ctx.fill();
  });
  if (result.estimable && result.iq !== null) {
    const fraction = Math.min(1, Math.max(0, (result.iq - 55) / (145 - 55)));
    const markerX = isRtl ? gaugeX + gaugeW - fraction * gaugeW : gaugeX + fraction * gaugeW;
    ctx.beginPath();
    ctx.arc(markerX, gaugeY + gaugeH / 2, 16, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.cardText;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = COLORS.ink;
    ctx.stroke();
  }
  drawText(ctx, '55', isRtl ? gaugeX + gaugeW : gaugeX, gaugeY + 58, {
    font: `600 22px ${FONT_SANS}`,
    color: COLORS.cardMuted,
    align: isRtl ? 'right' : 'left',
  });
  drawText(ctx, '100', gaugeX + gaugeW / 2, gaugeY + 58, {
    font: `600 22px ${FONT_SANS}`,
    color: COLORS.cardMuted,
    align: 'center',
  });
  drawText(ctx, '145', isRtl ? gaugeX : gaugeX + gaugeW, gaugeY + 58, {
    font: `600 22px ${FONT_SANS}`,
    color: COLORS.cardMuted,
    align: isRtl ? 'left' : 'right',
  });

  const noteFont = `500 22px ${FONT_SANS}`;
  const noteLines = wrapText(ctx, r.scaleNote, secondaryBlockW, noteFont).slice(0, 2);
  noteLines.forEach((line, index) => {
    drawText(ctx, line, isRtl ? secondaryEnd : secondaryStart, gaugeY + 116 + index * 32, {
      font: noteFont,
      color: COLORS.cardMuted,
      align: isRtl ? 'right' : 'left',
      rtl: isRtl,
    });
  });

  if (attempt.timedOut) {
    const noticeFont = `600 20px ${FONT_SANS}`;
    const noticeLines = wrapText(ctx, r.timedOutNotice, secondaryBlockW, noticeFont).slice(0, 2);
    noticeLines.forEach((line, index) => {
      drawText(ctx, line, isRtl ? secondaryEnd : secondaryStart, cardY + 500 + index * 28, {
        font: noticeFont,
        color: COLORS.peach,
        align: isRtl ? 'right' : 'left',
        rtl: isRtl,
      });
    });
  }

  // Metric boxes
  const metrics = [
    {
      label: r.metrics.raw,
      value: interpolate(r.metrics.rawValue, { correct: result.rawScore, total: result.totalQuestions }),
    },
    {
      label: r.metrics.accuracy,
      value: interpolate(r.metrics.accuracyValue, { percent: formatPercentValue(result.accuracy, locale) }),
    },
    {
      label: r.metrics.answered,
      value: interpolate(r.metrics.answeredValue, { answered: result.answeredCount, total: result.totalQuestions }),
    },
  ];
  const boxGap = 24;
  const boxW = (CONTENT_W - boxGap * 2) / 3;
  const boxY = 780;
  const boxH = 136;
  metrics.forEach((metric, index) => {
    const bx = left + index * (boxW + boxGap);
    roundedRect(ctx, bx, boxY, boxW, boxH, 26);
    ctx.fillStyle = COLORS.surface;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = COLORS.border;
    ctx.stroke();
    const textX = isRtl ? bx + boxW - 26 : bx + 26;
    const align: CanvasTextAlign = isRtl ? 'right' : 'left';
    drawText(ctx, metric.label, textX, boxY + 50, {
      font: `600 22px ${FONT_SANS}`,
      color: COLORS.inkSoft,
      align,
      rtl: isRtl,
      maxWidth: boxW - 52,
    });
    drawText(ctx, metric.value, textX, boxY + 104, {
      font: `700 38px ${FONT_DISPLAY}`,
      color: COLORS.ink,
      align,
      maxWidth: boxW - 52,
    });
  });

  // Categories
  drawText(ctx, r.categoriesTitle, isRtl ? right : left, 986, {
    font: `700 28px ${FONT_DISPLAY}`,
    color: COLORS.ink,
    align: isRtl ? 'right' : 'left',
    rtl: isRtl,
  });
  const rowsTop = 1014;
  const rowH = 64;
  CATEGORY_IDS.forEach((categoryId, index) => {
    const category = result.categoryBreakdown[categoryId];
    const y = rowsTop + index * rowH;
    const name = messages.home.categories[categoryId].name;
    const valueText = `${category.correct}/${category.total}  ·  ${formatPercent(category.accuracy, locale)}`;
    drawText(ctx, name, isRtl ? right : left, y + 18, {
      font: `600 24px ${FONT_SANS}`,
      color: COLORS.ink,
      align: isRtl ? 'right' : 'left',
      rtl: isRtl,
      maxWidth: CONTENT_W - 170,
    });
    drawText(ctx, valueText, isRtl ? left : right, y + 18, {
      font: `600 22px ${FONT_SANS}`,
      color: COLORS.inkSoft,
      align: isRtl ? 'left' : 'right',
    });
    const barY = y + 32;
    const barH = 13;
    roundedRect(ctx, left, barY, CONTENT_W, barH, 7);
    ctx.fillStyle = '#E4DED2';
    ctx.fill();
    const fillW = Math.max(0, Math.min(1, category.accuracy)) * CONTENT_W;
    if (fillW > 0) {
      const fillX = isRtl ? right - fillW : left;
      roundedRect(ctx, fillX, barY, fillW, barH, 7);
      ctx.fillStyle = category.accuracy >= 0.75 ? COLORS.ink : COLORS.accent;
      ctx.fill();
    }
  });

  // Divider + disclaimer + footer
  const dividerY = 1298;
  ctx.beginPath();
  ctx.moveTo(left, dividerY);
  ctx.lineTo(right, dividerY);
  ctx.lineWidth = 2;
  ctx.strokeStyle = COLORS.border;
  ctx.stroke();

  const disclaimerFont = `500 20px ${FONT_SANS}`;
  const disclaimerLines = wrapText(ctx, messages.footer.disclaimer, CONTENT_W, disclaimerFont).slice(0, 3);
  disclaimerLines.forEach((line, index) => {
    drawText(ctx, line, isRtl ? right : left, dividerY + 34 + index * 29, {
      font: disclaimerFont,
      color: COLORS.inkSoft,
      align: isRtl ? 'right' : 'left',
      rtl: isRtl,
    });
  });

  const footerY = 1448;
  drawText(ctx, `${messages.brand.name} · ${result.modelVersion} · v${result.bankVersion}`, isRtl ? right : left, footerY, {
    font: `600 18px ${FONT_SANS}`,
    color: COLORS.inkSoft,
    align: isRtl ? 'right' : 'left',
    rtl: isRtl,
  });
  drawText(ctx, formatLocalDateTime(generatedAt, locale), isRtl ? left : right, footerY, {
    font: `600 18px ${FONT_SANS}`,
    color: COLORS.inkSoft,
    align: isRtl ? 'left' : 'right',
    rtl: isRtl,
  });

  return canvas;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Unable to encode PNG'));
    }, 'image/png');
  });
}

export async function renderReportPngBlob(input: ReportPngInput): Promise<Blob> {
  const canvas = await renderReportCardToCanvas(input);
  return canvasToPngBlob(canvas);
}

export async function downloadReportPng(input: ReportPngInput): Promise<void> {
  const blob = await renderReportPngBlob(input);
  const date = new Date(input.attempt.completedAt);
  const pad = (n: number): string => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
  triggerBlobDownload(blob, `iq-test-report-${stamp}.png`);
}

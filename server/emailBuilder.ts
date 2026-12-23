import { CATEGORY_IDS } from '../src/data/questions';
import type { Locale } from '../src/i18n/config';
import { localeDirection } from '../src/i18n/config';
import type { EmailReportPayload } from '../src/report/emailPayload';
import { EMAIL_COPY, type EmailCopy } from './emailTemplates';

export interface BuiltEmail {
  readonly to: string;
  readonly subject: string;
  readonly html: string;
  readonly text: string;
  readonly locale: Locale;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatInteger(value: number, locale: Locale): string {
  return new Intl.NumberFormat(`${locale}-u-nu-latn`, { maximumFractionDigits: 0 }).format(value);
}

function formatPercent(ratio: number, locale: Locale): string {
  return new Intl.NumberFormat(`${locale}-u-nu-latn`, { style: 'percent', maximumFractionDigits: 0 }).format(ratio);
}

function formatPercentile(value: number, locale: Locale): string {
  return new Intl.NumberFormat(`${locale}-u-nu-latn`, { maximumFractionDigits: 1 }).format(value);
}

interface EmailView {
  readonly scoreValue: string;
  readonly ciValue: string | null;
  readonly percentileValue: string | null;
  readonly rawValue: string;
  readonly accuracyValue: string;
  readonly answeredValue: string;
  readonly categories: readonly { name: string; value: string; percent: string; width: number }[];
  readonly timedOut: boolean;
  readonly estimable: boolean;
}

function buildView(payload: EmailReportPayload, copy: EmailCopy): EmailView {
  const { report, locale } = payload;
  const categories = CATEGORY_IDS.map((id) => {
    const category = report.categories.find((item) => item.id === id);
    const correct = category?.correct ?? 0;
    const total = category?.total ?? 0;
    const accuracy = category?.accuracy ?? 0;
    return {
      name: copy.categories[id],
      value: `${formatInteger(correct, locale)}/${formatInteger(total, locale)}`,
      percent: formatPercent(accuracy, locale),
      width: Math.round(Math.min(1, Math.max(0, accuracy)) * 100),
    };
  });

  return {
    scoreValue:
      report.estimable && report.estimatedIq !== null
        ? formatInteger(report.estimatedIq, locale)
        : '—',
    ciValue:
      report.estimable && report.confidenceInterval95
        ? `${formatInteger(report.confidenceInterval95[0], locale)}–${formatInteger(report.confidenceInterval95[1], locale)}`
        : null,
    percentileValue:
      report.estimable && report.percentile !== null ? `${formatPercentile(report.percentile, locale)} / 100` : null,
    rawValue: `${formatInteger(report.rawScore, locale)} / ${formatInteger(report.totalQuestions, locale)}`,
    accuracyValue: formatPercent(report.accuracy, locale),
    answeredValue: `${formatInteger(report.answeredCount, locale)} / ${formatInteger(report.totalQuestions, locale)}`,
    categories,
    timedOut: report.timedOut,
    estimable: report.estimable,
  };
}

export function buildEmailText(payload: EmailReportPayload): string {
  const copy = EMAIL_COPY[payload.locale];
  const view = buildView(payload, copy);
  const lines: string[] = [
    copy.title,
    '',
    copy.intro,
    '',
    `${copy.scoreLabel}: ${view.scoreValue}`,
  ];
  if (view.ciValue) lines.push(`${copy.ciLabel}: ${view.ciValue}`);
  if (view.percentileValue) lines.push(`${copy.percentileLabel}: ${view.percentileValue}`);
  if (!view.estimable) lines.push(copy.notEstimable);
  lines.push('');
  lines.push(`${copy.rawLabel}: ${view.rawValue}`);
  lines.push(`${copy.accuracyLabel}: ${view.accuracyValue}`);
  lines.push(`${copy.answeredLabel}: ${view.answeredValue}`);
  if (view.timedOut) {
    lines.push('');
    lines.push(copy.timedOutNote);
  }
  lines.push('');
  lines.push(copy.categoriesLabel);
  for (const category of view.categories) {
    lines.push(`- ${category.name}: ${category.value} (${category.percent})`);
  }
  lines.push('');
  lines.push(copy.disclaimer);
  lines.push(copy.footer);
  return lines.join('\n');
}

export function buildEmailHtml(payload: EmailReportPayload): string {
  const copy = EMAIL_COPY[payload.locale];
  const view = buildView(payload, copy);
  const rtl = localeDirection(payload.locale) === 'rtl';
  const align = rtl ? 'right' : 'left';
  const fontStack =
    "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Roboto,Helvetica,Arial,sans-serif";

  const categoryRows = view.categories
    .map(
      (category) => `
            <tr>
              <td style="padding:10px 0 4px;font-size:14px;font-weight:700;color:#12151F;text-align:${align};">${escapeHtml(category.name)}</td>
              <td style="padding:10px 0 4px;font-size:13px;color:#606572;text-align:${rtl ? 'left' : 'right'};white-space:nowrap;">${escapeHtml(category.value)} · ${escapeHtml(category.percent)}</td>
            </tr>
            <tr>
              <td colspan="2" style="padding:0 0 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#E8E2D6;border-radius:6px;">
                  <tr>
                    <td width="${category.width}%" style="height:8px;line-height:8px;font-size:0;background:#F2542D;border-radius:6px;">&nbsp;</td>
                    <td style="height:8px;line-height:8px;font-size:0;">&nbsp;</td>
                  </tr>
                </table>
              </td>
            </tr>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${payload.locale}" dir="${rtl ? 'rtl' : 'ltr'}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>${escapeHtml(copy.subject)}</title>
  </head>
  <body style="margin:0;padding:0;background:#F4F0E8;color:#12151F;font-family:${fontStack};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(copy.preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F4F0E8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#FCFAF5;border:1px solid #DBD4C6;border-radius:24px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 18px;text-align:${align};">
                <div style="font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#606572;font-weight:700;">IQ Test</div>
                <h1 style="margin:10px 0 8px;font-size:26px;line-height:1.2;color:#12151F;font-weight:800;text-align:${align};">${escapeHtml(copy.title)}</h1>
                <p style="margin:0;font-size:15px;line-height:1.55;color:#3B404D;text-align:${align};">${escapeHtml(copy.intro)}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#12151F;border-radius:20px;">
                  <tr>
                    <td style="padding:24px 26px;text-align:${align};">
                      <div style="font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#FFB38A;">${escapeHtml(copy.scoreLabel)}</div>
                      <div style="font-size:64px;line-height:1.05;font-weight:800;color:#F6F1E7;margin:6px 0 12px;direction:ltr;text-align:${align};">${escapeHtml(view.scoreValue)}</div>
                      ${
                        view.ciValue
                          ? `<div style="font-size:13px;color:#A8B1C1;margin:0 0 2px;text-align:${align};">${escapeHtml(copy.ciLabel)}</div>
                      <div style="font-size:22px;font-weight:800;color:#F6F1E7;direction:ltr;text-align:${align};">${escapeHtml(view.ciValue)}</div>`
                          : `<div style="font-size:14px;line-height:1.5;color:#FFB38A;text-align:${align};">${escapeHtml(copy.notEstimable)}</div>`
                      }
                      ${
                        view.percentileValue
                          ? `<div style="font-size:13px;color:#A8B1C1;margin:14px 0 2px;text-align:${align};">${escapeHtml(copy.percentileLabel)}</div>
                      <div style="font-size:18px;font-weight:700;color:#F6F1E7;direction:ltr;text-align:${align};">${escapeHtml(view.percentileValue)}</div>`
                          : ''
                      }
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px 0;text-align:${align};">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td width="33%" style="padding:0 4px;vertical-align:top;">
                      <div style="background:#F4F0E8;border-radius:14px;padding:14px 12px;text-align:${align};">
                        <div style="font-size:12px;color:#606572;font-weight:600;">${escapeHtml(copy.rawLabel)}</div>
                        <div style="font-size:20px;font-weight:800;color:#12151F;margin-top:4px;direction:ltr;text-align:${align};">${escapeHtml(view.rawValue)}</div>
                      </div>
                    </td>
                    <td width="33%" style="padding:0 4px;vertical-align:top;">
                      <div style="background:#F4F0E8;border-radius:14px;padding:14px 12px;text-align:${align};">
                        <div style="font-size:12px;color:#606572;font-weight:600;">${escapeHtml(copy.accuracyLabel)}</div>
                        <div style="font-size:20px;font-weight:800;color:#12151F;margin-top:4px;direction:ltr;text-align:${align};">${escapeHtml(view.accuracyValue)}</div>
                      </div>
                    </td>
                    <td width="33%" style="padding:0 4px;vertical-align:top;">
                      <div style="background:#F4F0E8;border-radius:14px;padding:14px 12px;text-align:${align};">
                        <div style="font-size:12px;color:#606572;font-weight:600;">${escapeHtml(copy.answeredLabel)}</div>
                        <div style="font-size:20px;font-weight:800;color:#12151F;margin-top:4px;direction:ltr;text-align:${align};">${escapeHtml(view.answeredValue)}</div>
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            ${
              view.timedOut
                ? `<tr><td style="padding:16px 28px 0;"><p style="margin:0;padding:12px 14px;border-radius:12px;background:#FFF0E8;color:#8A3418;font-size:13px;line-height:1.5;text-align:${align};">${escapeHtml(copy.timedOutNote)}</p></td></tr>`
                : ''
            }
            <tr>
              <td style="padding:22px 28px 6px;text-align:${align};">
                <h2 style="margin:0 0 6px;font-size:16px;color:#12151F;font-weight:800;text-align:${align};">${escapeHtml(copy.categoriesLabel)}</h2>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${categoryRows}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 28px 26px;text-align:${align};">
                <p style="margin:0 0 12px;font-size:12px;line-height:1.6;color:#606572;text-align:${align};">${escapeHtml(copy.disclaimer)}</p>
                <p style="margin:0;font-size:11px;line-height:1.5;color:#7A7F8B;text-align:${align};">${escapeHtml(copy.footer)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildReportEmail(payload: EmailReportPayload): BuiltEmail {
  const copy = EMAIL_COPY[payload.locale];
  return {
    to: payload.email,
    subject: copy.subject,
    html: buildEmailHtml(payload),
    text: buildEmailText(payload),
    locale: payload.locale,
  };
}

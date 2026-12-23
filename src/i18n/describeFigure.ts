import type { FigureSpec } from '../data/questions';
import { interpolate, type Messages } from '../i18n';

/** Localized, screen-reader friendly description built from structured figure properties. */
export function describeFigure(figure: FigureSpec, messages: Messages): string {
  const parts = messages.test.figureParts;
  return [
    interpolate(parts.shape, { value: messages.test.shapes[figure.shape] }),
    interpolate(parts.fill, { value: messages.test.fills[figure.fill] }),
    interpolate(parts.rotation, { degrees: figure.rotation }),
    interpolate(parts.pips, { count: figure.pips }),
  ].join('. ');
}

export function describeFigureOption(letter: string, figure: FigureSpec, messages: Messages): string {
  const prefix = interpolate(messages.test.optionLabel, { letter });
  return `${prefix}. ${describeFigure(figure, messages)}`;
}

import type { ReactElement } from 'react';
import type {
  AnalogyQuestion,
  FigureSpec,
  MatrixQuestion,
  NumericalQuestion,
  Question,
  SpatialQuestion,
} from '../data/questions';
import { formatInteger, type Locale, type Messages } from '../i18n';
import { Figure } from './Figure';

export function MatrixBoard({
  cells,
  alt,
}: {
  readonly cells: readonly (FigureSpec | null)[];
  readonly alt: string;
}): ReactElement {
  return (
    <div className="puzzle-board matrix-board" dir="ltr" role="img" aria-label={alt}>
      {cells.map((cell, index) => (
        <div
          key={index}
          className={cell === null ? 'puzzle-cell puzzle-cell--missing' : 'puzzle-cell'}
        >
          {cell === null ? (
            <span className="missing-mark" aria-hidden="true">
              ?
            </span>
          ) : (
            <Figure figure={cell} className="figure--board" />
          )}
        </div>
      ))}
    </div>
  );
}

export function AnalogyBoard({
  a,
  b,
  c,
  alt,
}: {
  readonly a: FigureSpec;
  readonly b: FigureSpec;
  readonly c: FigureSpec;
  readonly alt: string;
}): ReactElement {
  return (
    <div className="puzzle-board analogy-board" dir="ltr" role="img" aria-label={alt}>
      <div className="analogy-row">
        <div className="figure-card">
          <span className="figure-card__tag">A</span>
          <Figure figure={a} className="figure--board" />
        </div>
        <span className="analogy-arrow" aria-hidden="true">
          →
        </span>
        <div className="figure-card">
          <span className="figure-card__tag">B</span>
          <Figure figure={b} className="figure--board" />
        </div>
      </div>
      <div className="analogy-row">
        <div className="figure-card">
          <span className="figure-card__tag">C</span>
          <Figure figure={c} className="figure--board" />
        </div>
        <span className="analogy-arrow" aria-hidden="true">
          →
        </span>
        <div className="figure-card figure-card--missing">
          <span className="missing-mark" aria-hidden="true">
            ?
          </span>
        </div>
      </div>
    </div>
  );
}

export function SequenceBoard({
  sequence,
  alt,
}: {
  readonly sequence: readonly FigureSpec[];
  readonly alt: string;
}): ReactElement {
  return (
    <div className="puzzle-board sequence-board" dir="ltr" role="img" aria-label={alt}>
      {sequence.map((figure, index) => (
        <div className="sequence-item" key={index}>
          <div className="figure-card figure-card--sequence">
            <Figure figure={figure} className="figure--board" />
          </div>
          {index < sequence.length - 1 && (
            <span className="sequence-arrow" aria-hidden="true">
              →
            </span>
          )}
        </div>
      ))}
      <div className="sequence-item">
        <div className="figure-card figure-card--missing figure-card--sequence">
          <span className="missing-mark" aria-hidden="true">
            ?
          </span>
        </div>
      </div>
    </div>
  );
}

export function NumberSequence({
  sequence,
  locale,
}: {
  readonly sequence: readonly number[];
  readonly locale: Locale;
}): ReactElement {
  return (
    <div className="puzzle-board number-board" dir="ltr" aria-label={sequence.join(', ')}>
      {sequence.map((value, index) => (
        <span className="number-chip" key={index}>
          {formatInteger(value, locale)}
        </span>
      ))}
      <span className="number-chip number-chip--missing">?</span>
    </div>
  );
}

function MatrixVisual({
  question,
  messages,
}: {
  readonly question: MatrixQuestion;
  readonly messages: Messages;
}): ReactElement {
  return <MatrixBoard cells={question.cells} alt={messages.test.diagramAlts.matrix} />;
}

function NumericalVisual({
  question,
  locale,
}: {
  readonly question: NumericalQuestion;
  readonly locale: Locale;
}): ReactElement {
  return <NumberSequence sequence={question.sequence} locale={locale} />;
}

function AnalogyVisual({
  question,
  messages,
}: {
  readonly question: AnalogyQuestion;
  readonly messages: Messages;
}): ReactElement {
  return (
    <AnalogyBoard
      a={question.from}
      b={question.to}
      c={question.probe}
      alt={messages.test.diagramAlts.analogy}
    />
  );
}

function SpatialVisual({
  question,
  messages,
}: {
  readonly question: SpatialQuestion;
  readonly messages: Messages;
}): ReactElement {
  return <SequenceBoard sequence={question.sequence} alt={messages.test.diagramAlts.sequence} />;
}

export function PuzzleVisual({
  question,
  messages,
  locale,
}: {
  readonly question: Question;
  readonly messages: Messages;
  readonly locale: Locale;
}): ReactElement {
  switch (question.kind) {
    case 'matrix':
      return <MatrixVisual question={question} messages={messages} />;
    case 'numerical':
      return <NumericalVisual question={question} locale={locale} />;
    case 'analogy':
      return <AnalogyVisual question={question} messages={messages} />;
    case 'spatial':
      return <SpatialVisual question={question} messages={messages} />;
  }
}

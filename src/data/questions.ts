/**
 * Original, language-neutral item bank for IQ Test.
 *
 * Every visual item is described as structured data (figures made of shape,
 * fill, rotation and dot count) and rendered by the app's own SVG renderer.
 * No third-party test items are reproduced. The bank version and seed identify
 * this exact set; see docs/scoring.md for the full design and scoring method.
 */

export const QUESTION_BANK_VERSION = '2026.12.1';
export const QUESTION_BANK_SEED = 20261223;

export const CATEGORY_IDS = ['matrix', 'numerical', 'analogy', 'spatial'] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export const OPTION_IDS = ['a', 'b', 'c', 'd', 'e', 'f'] as const;
export type OptionId = (typeof OPTION_IDS)[number];

export const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'hexagon', 'arrow', 'flag'] as const;
export type Shape = (typeof SHAPES)[number];

export const FILLS = ['outline', 'solid', 'stripe'] as const;
export type Fill = (typeof FILLS)[number];

export const ROTATIONS = [0, 45, 90, 135, 180, 225, 270, 315] as const;
export type Rotation = (typeof ROTATIONS)[number];

export const PIP_COUNTS = [0, 1, 2, 3, 4, 5] as const;
export type PipCount = (typeof PIP_COUNTS)[number];

export interface FigureSpec {
  readonly shape: Shape;
  readonly fill: Fill;
  readonly rotation: Rotation;
  readonly pips: PipCount;
}

export interface FigureOption {
  readonly id: OptionId;
  readonly figure: FigureSpec;
}

export interface NumberOption {
  readonly id: OptionId;
  readonly value: number;
}

export type RubricValue = 0 | 1 | 2;
export interface DifficultyRubric {
  /** Number of rules/transformations that must be coordinated (1 rule = 0, 2 = 1, 3+ = 2). */
  readonly rules: RubricValue;
  /** Inference and integration load (direct reading = 0, combining = 1, multi-step = 2). */
  readonly inference: RubricValue;
  /** Working-memory and distractor load (low = 0, moderate = 1, high = 2). */
  readonly memory: RubricValue;
}

interface BaseQuestion {
  readonly id: string;
  readonly category: CategoryId;
  readonly rubric: DifficultyRubric;
  /** Sum of the three rubric dimensions, 0â€“6. */
  readonly difficultySum: number;
  /** Rasch difficulty parameter derived from difficultySum. */
  readonly b: number;
  readonly correctOptionId: OptionId;
}

export interface MatrixQuestion extends BaseQuestion {
  readonly kind: 'matrix';
  /** Nine row-major cells; the last cell (index 8) is the missing one (null). */
  readonly cells: readonly (FigureSpec | null)[];
  readonly options: readonly FigureOption[];
}

export interface NumericalQuestion extends BaseQuestion {
  readonly kind: 'numerical';
  readonly sequence: readonly number[];
  readonly options: readonly NumberOption[];
}

export interface AnalogyQuestion extends BaseQuestion {
  readonly kind: 'analogy';
  /** A: the figure that is transformed into `to` (B). */
  readonly from: FigureSpec;
  /** B: result of transforming `from`. */
  readonly to: FigureSpec;
  /** C: new figure to which the same transformation must be applied. */
  readonly probe: FigureSpec;
  readonly options: readonly FigureOption[];
}

export interface SpatialQuestion extends BaseQuestion {
  readonly kind: 'spatial';
  readonly sequence: readonly FigureSpec[];
  readonly options: readonly FigureOption[];
}

export type Question = MatrixQuestion | NumericalQuestion | AnalogyQuestion | SpatialQuestion;
export type FigureQuestion = MatrixQuestion | AnalogyQuestion | SpatialQuestion;

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ builders â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const fig = (shape: Shape, fill: Fill, rotation: Rotation = 0, pips: PipCount = 0): FigureSpec => ({
  shape,
  fill,
  rotation,
  pips,
});

function optionIdAt(index: number): OptionId {
  const id = OPTION_IDS[index];
  if (!id) {
    throw new Error(`Option index out of range: ${index}`);
  }
  return id;
}

function figureOptions(
  correct: FigureSpec,
  distractors: readonly [FigureSpec, FigureSpec, FigureSpec, FigureSpec, FigureSpec],
  correctPosition: 0 | 1 | 2 | 3 | 4 | 5,
): { options: FigureOption[]; correctOptionId: OptionId } {
  const pool: FigureSpec[] = [...distractors];
  pool.splice(correctPosition, 0, correct);
  return {
    options: pool.map((figure, index) => ({ id: optionIdAt(index), figure })),
    correctOptionId: optionIdAt(correctPosition),
  };
}

function numberOptions(
  correct: number,
  distractors: readonly [number, number, number, number, number],
  correctPosition: 0 | 1 | 2 | 3 | 4 | 5,
): { options: NumberOption[]; correctOptionId: OptionId } {
  const pool: number[] = [...distractors];
  pool.splice(correctPosition, 0, correct);
  return {
    options: pool.map((value, index) => ({ id: optionIdAt(index), value })),
    correctOptionId: optionIdAt(correctPosition),
  };
}

function rubric(rules: RubricValue, inference: RubricValue, memory: RubricValue): DifficultyRubric {
  return { rules, inference, memory };
}

/** Sum of rubric dimensions plus the derived Rasch b parameter. */
function difficulty(r: DifficultyRubric): { difficultySum: number; b: number } {
  const difficultySum = r.rules + r.inference + r.memory;
  const b = Math.round((-1.6 + 0.55 * difficultySum) * 100) / 100;
  return { difficultySum, b };
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ matrix reasoning â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const MATRIX_QUESTIONS: readonly MatrixQuestion[] = [
  (() => {
    const r = rubric(1, 0, 0);
    return {
      id: 'matrix-01',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('circle', 'outline'),
        fig('square', 'outline'),
        fig('triangle', 'outline'),
        fig('square', 'outline'),
        fig('triangle', 'outline'),
        fig('circle', 'outline'),
        fig('triangle', 'outline'),
        fig('circle', 'outline'),
        null,
      ],
      ...figureOptions(
        fig('square', 'outline'),
        [
          fig('circle', 'outline'),
          fig('triangle', 'outline'),
          fig('square', 'solid'),
          fig('circle', 'solid'),
          fig('triangle', 'solid'),
        ],
        2,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 0, 0);
    return {
      id: 'matrix-02',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('circle', 'outline'),
        fig('square', 'outline'),
        fig('triangle', 'outline'),
        fig('circle', 'solid'),
        fig('square', 'solid'),
        fig('triangle', 'solid'),
        fig('circle', 'stripe'),
        fig('square', 'stripe'),
        null,
      ],
      ...figureOptions(
        fig('triangle', 'stripe'),
        [
          fig('triangle', 'solid'),
          fig('triangle', 'outline'),
          fig('square', 'stripe'),
          fig('circle', 'stripe'),
          fig('hexagon', 'stripe'),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 0);
    return {
      id: 'matrix-03',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('circle', 'solid'),
        fig('square', 'outline'),
        fig('triangle', 'stripe'),
        fig('square', 'outline'),
        fig('triangle', 'stripe'),
        fig('circle', 'solid'),
        fig('triangle', 'stripe'),
        fig('circle', 'solid'),
        null,
      ],
      ...figureOptions(
        fig('square', 'outline'),
        [
          fig('square', 'solid'),
          fig('square', 'stripe'),
          fig('circle', 'outline'),
          fig('triangle', 'outline'),
          fig('hexagon', 'outline'),
        ],
        1,
      ),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 1);
    return {
      id: 'matrix-04',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('triangle', 'outline', 0),
        fig('triangle', 'outline', 90),
        fig('triangle', 'outline', 180),
        fig('triangle', 'outline', 90),
        fig('triangle', 'outline', 180),
        fig('triangle', 'outline', 270),
        fig('triangle', 'outline', 180),
        fig('triangle', 'outline', 270),
        null,
      ],
      ...figureOptions(
        fig('triangle', 'outline', 0),
        [
          fig('triangle', 'outline', 90),
          fig('triangle', 'outline', 180),
          fig('triangle', 'outline', 270),
          fig('triangle', 'solid', 0),
          fig('triangle', 'solid', 180),
        ],
        3,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'matrix-05',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('circle', 'outline', 0, 0),
        fig('square', 'outline', 0, 1),
        fig('triangle', 'outline', 0, 2),
        fig('square', 'outline', 0, 1),
        fig('triangle', 'outline', 0, 2),
        fig('circle', 'outline', 0, 3),
        fig('triangle', 'outline', 0, 2),
        fig('circle', 'outline', 0, 3),
        null,
      ],
      ...figureOptions(
        fig('square', 'outline', 0, 4),
        [
          fig('square', 'outline', 0, 3),
          fig('square', 'outline', 0, 5),
          fig('circle', 'outline', 0, 4),
          fig('triangle', 'outline', 0, 4),
          fig('square', 'solid', 0, 4),
        ],
        2,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 1);
    return {
      id: 'matrix-06',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('circle', 'outline', 0, 1),
        fig('square', 'outline', 0, 1),
        fig('triangle', 'outline', 0, 2),
        fig('circle', 'solid', 0, 1),
        fig('square', 'solid', 0, 2),
        fig('triangle', 'solid', 0, 3),
        fig('circle', 'stripe', 0, 2),
        fig('square', 'stripe', 0, 3),
        null,
      ],
      ...figureOptions(
        fig('triangle', 'stripe', 0, 5),
        [
          fig('triangle', 'stripe', 0, 4),
          fig('triangle', 'stripe', 0, 3),
          fig('triangle', 'solid', 0, 5),
          fig('square', 'stripe', 0, 5),
          fig('triangle', 'outline', 0, 5),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'matrix-07',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('triangle', 'outline', 0, 1),
        fig('triangle', 'solid', 90, 3),
        fig('triangle', 'stripe', 180, 2),
        fig('triangle', 'solid', 90, 2),
        fig('triangle', 'stripe', 180, 1),
        fig('triangle', 'outline', 270, 3),
        fig('triangle', 'stripe', 180, 3),
        fig('triangle', 'outline', 270, 2),
        null,
      ],
      ...figureOptions(
        fig('triangle', 'solid', 0, 1),
        [
          fig('triangle', 'solid', 0, 2),
          fig('triangle', 'outline', 0, 1),
          fig('triangle', 'stripe', 0, 1),
          fig('triangle', 'solid', 90, 1),
          fig('triangle', 'solid', 0, 3),
        ],
        1,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'matrix-08',
      category: 'matrix',
      kind: 'matrix',
      rubric: r,
      ...difficulty(r),
      cells: [
        fig('arrow', 'outline', 0, 1),
        fig('triangle', 'outline', 90, 2),
        fig('flag', 'outline', 180, 3),
        fig('triangle', 'solid', 90, 1),
        fig('flag', 'solid', 180, 2),
        fig('arrow', 'solid', 270, 3),
        fig('flag', 'stripe', 180, 1),
        fig('arrow', 'stripe', 270, 2),
        null,
      ],
      ...figureOptions(
        fig('triangle', 'stripe', 0, 3),
        [
          fig('triangle', 'solid', 0, 3),
          fig('triangle', 'stripe', 90, 3),
          fig('triangle', 'stripe', 0, 2),
          fig('arrow', 'stripe', 0, 3),
          fig('flag', 'stripe', 0, 3),
        ],
        3,
      ),
    };
  })(),
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ numerical reasoning â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const NUMERICAL_QUESTIONS: readonly NumericalQuestion[] = [
  (() => {
    const r = rubric(1, 0, 0);
    return {
      id: 'numeric-01',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [3, 6, 12, 24, 48],
      ...numberOptions(96, [72, 84, 108, 144, 120], 2),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 0);
    return {
      id: 'numeric-02',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [1, 4, 9, 16, 25],
      ...numberOptions(36, [30, 32, 40, 49, 35], 4),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 1);
    return {
      id: 'numeric-03',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [81, 27, 9, 3],
      ...numberOptions(1, [0, 2, 3, 6, 9], 1),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 1);
    return {
      id: 'numeric-04',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [2, 5, 10, 17, 26],
      ...numberOptions(37, [35, 36, 38, 40, 42], 3),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 1);
    return {
      id: 'numeric-05',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [2, 3, 5, 8, 13],
      ...numberOptions(21, [18, 20, 22, 19, 26], 1),
    };
  })(),
  (() => {
    const r = rubric(1, 2, 1);
    return {
      id: 'numeric-06',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [1, 2, 6, 24, 120],
      ...numberOptions(720, [240, 360, 480, 840, 600], 4),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'numeric-07',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [7, 10, 8, 11, 9, 12],
      ...numberOptions(10, [9, 11, 13, 14, 8], 1),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'numeric-08',
      category: 'numerical',
      kind: 'numerical',
      rubric: r,
      ...difficulty(r),
      sequence: [2, 12, 36, 80, 150],
      ...numberOptions(252, [216, 240, 270, 288, 300], 3),
    };
  })(),
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ abstract analogies â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const ANALOGY_QUESTIONS: readonly AnalogyQuestion[] = [
  (() => {
    const r = rubric(1, 0, 0);
    return {
      id: 'analogy-01',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('circle', 'outline'),
      to: fig('circle', 'solid'),
      probe: fig('square', 'outline'),
      ...figureOptions(
        fig('square', 'solid'),
        [
          fig('square', 'outline'),
          fig('square', 'stripe'),
          fig('circle', 'solid'),
          fig('triangle', 'solid'),
          fig('hexagon', 'solid'),
        ],
        2,
      ),
    };
  })(),
  (() => {
    const r = rubric(1, 1, 0);
    return {
      id: 'analogy-02',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('square', 'solid', 0, 1),
      to: fig('square', 'solid', 0, 3),
      probe: fig('triangle', 'stripe', 0, 1),
      ...figureOptions(
        fig('triangle', 'stripe', 0, 3),
        [
          fig('triangle', 'stripe', 0, 2),
          fig('triangle', 'solid', 0, 3),
          fig('triangle', 'stripe', 0, 1),
          fig('square', 'stripe', 0, 3),
          fig('triangle', 'outline', 0, 3),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 0);
    return {
      id: 'analogy-03',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('triangle', 'outline', 0, 0),
      to: fig('triangle', 'solid', 0, 2),
      probe: fig('circle', 'outline', 0, 0),
      ...figureOptions(
        fig('circle', 'solid', 0, 2),
        [
          fig('circle', 'solid', 0, 0),
          fig('circle', 'outline', 0, 2),
          fig('circle', 'stripe', 0, 2),
          fig('square', 'solid', 0, 2),
          fig('circle', 'solid', 0, 3),
        ],
        1,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'analogy-04',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('arrow', 'outline', 0, 0),
      to: fig('arrow', 'solid', 90, 0),
      probe: fig('triangle', 'outline', 0, 0),
      ...figureOptions(
        fig('triangle', 'solid', 90, 0),
        [
          fig('triangle', 'outline', 90, 0),
          fig('triangle', 'solid', 0, 0),
          fig('triangle', 'stripe', 90, 0),
          fig('triangle', 'solid', 270, 0),
          fig('arrow', 'solid', 90, 0),
        ],
        3,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'analogy-05',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('hexagon', 'solid', 0, 1),
      to: fig('hexagon', 'outline', 0, 3),
      probe: fig('diamond', 'solid', 0, 2),
      ...figureOptions(
        fig('diamond', 'outline', 0, 4),
        [
          fig('diamond', 'outline', 0, 3),
          fig('diamond', 'solid', 0, 4),
          fig('diamond', 'stripe', 0, 4),
          fig('diamond', 'outline', 0, 2),
          fig('diamond', 'outline', 0, 5),
        ],
        2,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'analogy-06',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('triangle', 'solid', 0, 0),
      to: fig('triangle', 'stripe', 90, 2),
      probe: fig('arrow', 'solid', 0, 1),
      ...figureOptions(
        fig('arrow', 'stripe', 90, 3),
        [
          fig('arrow', 'stripe', 0, 3),
          fig('arrow', 'solid', 90, 3),
          fig('arrow', 'outline', 90, 3),
          fig('arrow', 'stripe', 90, 2),
          fig('triangle', 'stripe', 90, 3),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'analogy-07',
      category: 'analogy',
      kind: 'analogy',
      rubric: r,
      ...difficulty(r),
      from: fig('arrow', 'solid', 0, 0),
      to: fig('arrow', 'outline', 90, 2),
      probe: fig('triangle', 'solid', 0, 1),
      ...figureOptions(
        fig('triangle', 'outline', 90, 3),
        [
          fig('triangle', 'outline', 0, 3),
          fig('triangle', 'solid', 90, 3),
          fig('triangle', 'stripe', 90, 3),
          fig('triangle', 'outline', 90, 2),
          fig('triangle', 'outline', 270, 3),
        ],
        1,
      ),
    };
  })(),
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ spatial reasoning â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

const SPATIAL_QUESTIONS: readonly SpatialQuestion[] = [
  (() => {
    const r = rubric(1, 0, 0);
    return {
      id: 'spatial-01',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('arrow', 'outline', 0),
        fig('arrow', 'outline', 90),
        fig('arrow', 'outline', 180),
        fig('arrow', 'outline', 270),
      ],
      ...figureOptions(
        fig('arrow', 'outline', 0),
        [
          fig('arrow', 'outline', 90),
          fig('arrow', 'outline', 180),
          fig('arrow', 'outline', 270),
          fig('arrow', 'solid', 0),
          fig('triangle', 'outline', 0),
        ],
        3,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 0, 0);
    return {
      id: 'spatial-02',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('circle', 'solid', 0, 1),
        fig('square', 'solid', 0, 2),
        fig('triangle', 'solid', 0, 3),
        fig('circle', 'solid', 0, 1),
        fig('square', 'solid', 0, 2),
      ],
      ...figureOptions(
        fig('triangle', 'solid', 0, 3),
        [
          fig('triangle', 'solid', 0, 2),
          fig('triangle', 'solid', 0, 1),
          fig('triangle', 'outline', 0, 3),
          fig('square', 'solid', 0, 3),
          fig('circle', 'solid', 0, 3),
        ],
        1,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 0);
    return {
      id: 'spatial-03',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('triangle', 'outline', 0),
        fig('triangle', 'solid', 45),
        fig('triangle', 'outline', 90),
        fig('triangle', 'solid', 135),
        fig('triangle', 'outline', 180),
      ],
      ...figureOptions(
        fig('triangle', 'solid', 225),
        [
          fig('triangle', 'outline', 225),
          fig('triangle', 'solid', 180),
          fig('triangle', 'solid', 270),
          fig('triangle', 'stripe', 225),
          fig('triangle', 'solid', 315),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'spatial-04',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('arrow', 'outline', 0, 0),
        fig('arrow', 'solid', 45, 1),
        fig('arrow', 'stripe', 90, 2),
        fig('arrow', 'outline', 135, 3),
        fig('arrow', 'solid', 180, 4),
      ],
      ...figureOptions(
        fig('arrow', 'stripe', 225, 5),
        [
          fig('arrow', 'stripe', 225, 4),
          fig('arrow', 'stripe', 180, 5),
          fig('arrow', 'outline', 225, 5),
          fig('arrow', 'solid', 225, 5),
          fig('arrow', 'stripe', 315, 5),
        ],
        2,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 1);
    return {
      id: 'spatial-05',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('arrow', 'solid', 0, 1),
        fig('triangle', 'solid', 45, 2),
        fig('arrow', 'solid', 90, 1),
        fig('triangle', 'solid', 135, 2),
        fig('arrow', 'solid', 180, 1),
      ],
      ...figureOptions(
        fig('triangle', 'solid', 225, 2),
        [
          fig('triangle', 'solid', 225, 1),
          fig('triangle', 'outline', 225, 2),
          fig('triangle', 'solid', 180, 2),
          fig('arrow', 'solid', 225, 2),
          fig('triangle', 'solid', 270, 2),
        ],
        0,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 1, 2);
    return {
      id: 'spatial-06',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('flag', 'outline', 0),
        fig('arrow', 'solid', 45),
        fig('triangle', 'stripe', 90),
        fig('flag', 'outline', 135),
        fig('arrow', 'solid', 180),
      ],
      ...figureOptions(
        fig('triangle', 'stripe', 225),
        [
          fig('triangle', 'stripe', 180),
          fig('triangle', 'solid', 225),
          fig('triangle', 'outline', 225),
          fig('flag', 'stripe', 225),
          fig('arrow', 'stripe', 225),
        ],
        4,
      ),
    };
  })(),
  (() => {
    const r = rubric(2, 2, 2);
    return {
      id: 'spatial-07',
      category: 'spatial',
      kind: 'spatial',
      rubric: r,
      ...difficulty(r),
      sequence: [
        fig('arrow', 'outline', 0, 1),
        fig('triangle', 'solid', 90, 2),
        fig('arrow', 'outline', 90, 2),
        fig('triangle', 'stripe', 135, 3),
        fig('arrow', 'outline', 180, 3),
      ],
      ...figureOptions(
        fig('triangle', 'outline', 180, 4),
        [
          fig('triangle', 'outline', 180, 3),
          fig('triangle', 'solid', 180, 4),
          fig('triangle', 'outline', 225, 4),
          fig('triangle', 'stripe', 180, 4),
          fig('arrow', 'outline', 180, 4),
        ],
        2,
      ),
    };
  })(),
];

export const QUESTION_BANK: readonly Question[] = [
  ...MATRIX_QUESTIONS,
  ...NUMERICAL_QUESTIONS,
  ...ANALOGY_QUESTIONS,
  ...SPATIAL_QUESTIONS,
];

export const TOTAL_QUESTIONS = QUESTION_BANK.length;
export const TEST_DURATION_SECONDS = 25 * 60;
export const TEST_DURATION_MS = TEST_DURATION_SECONDS * 1000;

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ ordered test + lookup â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    const current = result[index];
    const other = result[swapIndex];
    if (current !== undefined && other !== undefined) {
      result[index] = other;
      result[swapIndex] = current;
    }
  }
  return result;
}

/**
 * Deterministic presentation order: within each category, items are ordered by
 * rubric difficulty (ties shuffled with the bank seed), then categories are
 * interleaved round-robin so the test alternates reasoning domains and ramps up
 * in difficulty. The two hardest matrix/numerical items close the test.
 */
export function buildQuestionOrder(
  seed: number = QUESTION_BANK_SEED,
  bank: readonly Question[] = QUESTION_BANK,
): readonly Question[] {
  const random = mulberry32(seed);
  const byCategory = CATEGORY_IDS.map((category) => {
    const items = bank
      .filter((question) => question.category === category)
      .sort((a, b) => a.difficultySum - b.difficultySum || a.id.localeCompare(b.id));
    const tiers = new Map<number, Question[]>();
    for (const item of items) {
      const tier = tiers.get(item.difficultySum) ?? [];
      tier.push(item);
      tiers.set(item.difficultySum, tier);
    }
    const sortedSums = [...tiers.keys()].sort((a, b) => a - b);
    return sortedSums.flatMap((sum) => seededShuffle(tiers.get(sum) ?? [], random));
  });

  const ordered: Question[] = [];
  let round = 0;
  while (ordered.length < bank.length) {
    for (const categoryItems of byCategory) {
      const item = categoryItems[round];
      if (item) {
        ordered.push(item);
      }
    }
    round += 1;
  }
  return ordered;
}

export const ORDERED_QUESTIONS: readonly Question[] = buildQuestionOrder();

const QUESTION_BY_ID = new Map<string, Question>(QUESTION_BANK.map((question) => [question.id, question]));

export function getQuestionById(id: string): Question | undefined {
  return QUESTION_BY_ID.get(id);
}

export function getOption(
  question: Question,
  optionId: string,
): FigureOption | NumberOption | undefined {
  return question.options.find((option) => option.id === optionId);
}

export function isOptionIdForQuestion(question: Question, optionId: string): optionId is OptionId {
  return question.options.some((option) => option.id === optionId);
}

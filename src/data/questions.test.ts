import { describe, expect, it } from 'vitest';
import {
  CATEGORY_IDS,
  FILLS,
  OPTION_IDS,
  ORDERED_QUESTIONS,
  PIP_COUNTS,
  QUESTION_BANK,
  QUESTION_BANK_SEED,
  QUESTION_BANK_VERSION,
  ROTATIONS,
  SHAPES,
  TEST_DURATION_SECONDS,
  TOTAL_QUESTIONS,
  buildQuestionOrder,
  getOption,
  getQuestionById,
  type FigureSpec,
  type Question,
} from './questions';
import { SCORING_CONFIG, difficultyFromRubric } from '../scoring/engine';

const signature = (figure: FigureSpec): string =>
  `${figure.shape}|${figure.fill}|${figure.rotation}|${figure.pips}`;

const EXPECTED_FIGURE_ANSWERS: Readonly<Record<string, string>> = {
  'matrix-01': 'square|outline|0|0',
  'matrix-02': 'triangle|stripe|0|0',
  'matrix-03': 'square|outline|0|0',
  'matrix-04': 'triangle|outline|0|0',
  'matrix-05': 'square|outline|0|4',
  'matrix-06': 'triangle|stripe|0|5',
  'matrix-07': 'triangle|solid|0|1',
  'matrix-08': 'triangle|stripe|0|3',
  'analogy-01': 'square|solid|0|0',
  'analogy-02': 'triangle|stripe|0|3',
  'analogy-03': 'circle|solid|0|2',
  'analogy-04': 'triangle|solid|90|0',
  'analogy-05': 'diamond|outline|0|4',
  'analogy-06': 'arrow|stripe|90|3',
  'analogy-07': 'triangle|outline|90|3',
  'spatial-01': 'arrow|outline|0|0',
  'spatial-02': 'triangle|solid|0|3',
  'spatial-03': 'triangle|solid|225|0',
  'spatial-04': 'arrow|stripe|225|5',
  'spatial-05': 'triangle|solid|225|2',
  'spatial-06': 'triangle|stripe|225|0',
  'spatial-07': 'triangle|outline|180|4',
};

const EXPECTED_NUMBER_ANSWERS: Readonly<Record<string, number>> = {
  'numeric-01': 96,
  'numeric-02': 36,
  'numeric-03': 1,
  'numeric-04': 37,
  'numeric-05': 21,
  'numeric-06': 720,
  'numeric-07': 10,
  'numeric-08': 252,
};

function expectValidFigure(figure: FigureSpec, context: string): void {
  expect(SHAPES, `${context}: shape`).toContain(figure.shape);
  expect(FILLS, `${context}: fill`).toContain(figure.fill);
  expect(ROTATIONS, `${context}: rotation`).toContain(figure.rotation);
  expect(PIP_COUNTS, `${context}: pips`).toContain(figure.pips);
}

function assertOptionShape(question: Question): void {
  expect(question.options.length, `${question.id}: six options`).toBe(6);
  expect(question.options.map((option) => option.id)).toEqual([...OPTION_IDS]);
  const matches = question.options.filter((option) => option.id === question.correctOptionId);
  expect(matches, `${question.id}: correctOptionId must match exactly one option`).toHaveLength(1);
}

describe('question bank structure', () => {
  it('contains 30 questions: 8 matrices, 8 numerical, 7 analogies, 7 spatial', () => {
    expect(TOTAL_QUESTIONS).toBe(30);
    expect(QUESTION_BANK).toHaveLength(30);
    const counts = Object.fromEntries(
      CATEGORY_IDS.map((category) => [category, QUESTION_BANK.filter((q) => q.category === category).length]),
    );
    expect(counts).toEqual({ matrix: 8, numerical: 8, analogy: 7, spatial: 7 });
    expect(TEST_DURATION_SECONDS).toBe(1500);
    expect(QUESTION_BANK_VERSION).toMatch(/^\d{4}\.\d{2}\.\d+$/);
    expect(Number.isInteger(QUESTION_BANK_SEED)).toBe(true);
  });

  it('has unique ids and every id resolves through the lookup', () => {
    const ids = QUESTION_BANK.map((question) => question.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(getQuestionById(id)?.id).toBe(id);
    }
    expect(getQuestionById('does-not-exist')).toBeUndefined();
  });

  it('has valid, non-ambiguous options for every question', () => {
    for (const question of QUESTION_BANK) {
      assertOptionShape(question);

      if (question.kind === 'numerical') {
        expect(question.sequence.length).toBeGreaterThanOrEqual(4);
        for (const value of question.sequence) {
          expect(Number.isFinite(value), `${question.id}: sequence number`).toBe(true);
        }
        const values = question.options.map((option) => option.value);
        expect(new Set(values).size, `${question.id}: duplicate numeric options`).toBe(values.length);
        for (const value of values) {
          expect(Number.isFinite(value), `${question.id}: option value`).toBe(true);
        }
      } else {
        const figures = question.options.map((option) => option.figure);
        figures.forEach((figure, index) => expectValidFigure(figure, `${question.id} option ${index}`));
        const signatures = figures.map(signature);
        expect(new Set(signatures).size, `${question.id}: duplicate figure options`).toBe(signatures.length);
      }

      if (question.kind === 'matrix') {
        expect(question.cells).toHaveLength(9);
        expect(question.cells[8]).toBeNull();
        expect(question.cells.slice(0, 8).filter((cell) => cell === null)).toHaveLength(0);
        question.cells.forEach((cell, index) => {
          if (cell) expectValidFigure(cell, `${question.id} cell ${index}`);
        });
      }

      if (question.kind === 'analogy') {
        expectValidFigure(question.from, `${question.id} A`);
        expectValidFigure(question.to, `${question.id} B`);
        expectValidFigure(question.probe, `${question.id} C`);
      }

      if (question.kind === 'spatial') {
        expect(question.sequence.length).toBeGreaterThanOrEqual(4);
        question.sequence.forEach((figure, index) => expectValidFigure(figure, `${question.id} step ${index}`));
      }
    }
  });

  it('marks the intended answer for all 30 original items', () => {
    expect(Object.keys(EXPECTED_FIGURE_ANSWERS).sort()).toEqual(
      QUESTION_BANK.filter((question) => question.kind !== 'numerical').map((question) => question.id).sort(),
    );
    expect(Object.keys(EXPECTED_NUMBER_ANSWERS).sort()).toEqual(
      QUESTION_BANK.filter((question) => question.kind === 'numerical').map((question) => question.id).sort(),
    );

    for (const [id, expected] of Object.entries(EXPECTED_FIGURE_ANSWERS)) {
      const question = getQuestionById(id);
      expect(question, id).toBeDefined();
      if (!question || question.kind === 'numerical') throw new Error(`${id} should be a figure question`);
      const correct = getOption(question, question.correctOptionId);
      if (!correct || !('figure' in correct)) throw new Error(`${id} correct option must be a figure`);
      expect(signature(correct.figure), id).toBe(expected);
    }

    for (const [id, expected] of Object.entries(EXPECTED_NUMBER_ANSWERS)) {
      const question = getQuestionById(id);
      expect(question, id).toBeDefined();
      if (!question || question.kind !== 'numerical') throw new Error(`${id} should be numerical`);
      const correct = getOption(question, question.correctOptionId);
      if (!correct || !('value' in correct)) throw new Error(`${id} correct option must be a number`);
      expect(correct.value, id).toBe(expected);
    }
  });

  it('derives difficulty from the documented rubric and matches the scoring model', () => {
    const expectedB: Record<number, number> = { 1: -1.05, 2: -0.5, 3: 0.05, 4: 0.6, 5: 1.15, 6: 1.7 };
    for (const question of QUESTION_BANK) {
      const { rules, inference, memory } = question.rubric;
      for (const value of [rules, inference, memory]) {
        expect([0, 1, 2]).toContain(value);
      }
      expect(question.difficultySum).toBe(rules + inference + memory);
      expect(question.b).toBe(difficultyFromRubric(question.difficultySum));
      expect(question.b).toBe(expectedB[question.difficultySum]);
    }
    expect(SCORING_CONFIG.rubricBase).toBe(-1.6);
    expect(SCORING_CONFIG.rubricStep).toBe(0.55);
    expect(difficultyFromRubric(0)).toBe(-1.6);
    expect(difficultyFromRubric(6)).toBe(1.7);
  });
});

describe('seed, versioning and deterministic order', () => {
  it('builds a deterministic order containing all 30 items exactly once', () => {
    const orderA = buildQuestionOrder();
    const orderB = buildQuestionOrder(QUESTION_BANK_SEED);
    expect(orderA).toHaveLength(30);
    expect(orderA.map((q) => q.id)).toEqual(orderB.map((q) => q.id));
    expect(new Set(orderA.map((q) => q.id)).size).toBe(30);
    expect(orderA.map((q) => q.id)).toEqual(ORDERED_QUESTIONS.map((q) => q.id));
  });

  it('uses the seed to resolve equal-difficulty ties without changing the set', () => {
    const base = buildQuestionOrder(QUESTION_BANK_SEED).map((q) => q.id);
    const alternate = buildQuestionOrder(QUESTION_BANK_SEED + 1).map((q) => q.id);
    expect([...base].sort()).toEqual([...alternate].sort());
    expect(alternate).not.toEqual(base);
  });

  it('starts with a ramp of accessible items and ends with the hardest matrix/numerical pair', () => {
    const firstFour = ORDERED_QUESTIONS.slice(0, 4);
    expect(firstFour.map((q) => q.category).sort()).toEqual([...CATEGORY_IDS].sort());
    expect(Math.max(...firstFour.map((q) => q.difficultySum))).toBeLessThanOrEqual(3);
    const lastTwo = ORDERED_QUESTIONS.slice(-2);
    expect(lastTwo.map((q) => q.category).sort()).toEqual(['matrix', 'numerical']);
    expect(lastTwo.every((q) => q.difficultySum === 6)).toBe(true);
  });
});

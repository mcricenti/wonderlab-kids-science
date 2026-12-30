// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { LIVE_SEGMENTS } from '../data/segments';
import { LESSON_STEPS, getStepQuestions } from '../data/lessonSteps';
import { STARS } from '../engine/stars';
import { STORAGE_KEY, createDefaultState } from '../engine/storage';
import type { AgeGroup, QuizQuestion } from '../types/science';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));
// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));

const space = LIVE_SEGMENTS.find((s) => s.id === 'space-solar-system')!;
const lesson = space.lessons[0];

function savedKid() {
  const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
  return saved.profiles.find((p: { id: string }) => p.id === saved.activeProfileId);
}

function answer(q: QuizQuestion, age: AgeGroup) {
  expect(screen.getByRole('heading', { name: q.prompt[age] })).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: /I said it/ }));
  fireEvent.click(screen.getByRole('button', { name: q.options[age][q.correctIndex[age]] }));
}

describe.each(['little', 'big'] as const)('a whole mission for a %s kid', (age) => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    const state = createDefaultState();
    const kid = state.profiles.find((p) => p.ageGroup === age)!;
    state.activeProfileId = kid.id;
    kid.activeSegmentId = space.id;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  });
  afterEach(() => cleanup());

  it('goes scene, question, scene, question, lab, quiz, and only the quiz plants cards', () => {
    render(<App />);
    const steps = getStepQuestions(lesson, savedKid());
    expect(steps).toHaveLength(LESSON_STEPS[lesson.id].length);
    fireEvent.click(screen.getByRole('button', { name: /Start Today’s Mission/ }));

    steps.forEach((q, i) => {
      fireEvent.click(screen.getByRole('button', { name: /My Turn!/ }));
      answer(q, age);
      fireEvent.click(screen.getByRole('button', { name: i < 3 ? /Next Idea/ : /Try the Hands-On Lab/ }));
    });
    expect(savedKid().cardProgress).toEqual({});

    fireEvent.click(screen.getByRole('button', { name: /Ready for the Quiz/ }));
    lesson.quiz.forEach((q, i) => {
      answer(q, age);
      fireEvent.click(screen.getByRole('button', { name: i < 3 ? /Next Question/ : /Finish!/ }));
    });
    expect(screen.getByText(/Mission Done!/)).toBeTruthy();

    const kid = savedKid();
    expect(kid.completedLessonIds).toEqual([lesson.id]);
    expect(Object.keys(kid.cardProgress).sort()).toEqual(lesson.memoryCards.map((c) => c.id).sort());
    for (const p of Object.values<{ box: number; attempts: number }>(kid.cardProgress)) {
      expect(p).toMatchObject({ box: 2, attempts: 1 });
    }

    // 4 new facts remembered, plus 5 for a first finish. Playing it again pays nothing more.
    expect(kid.stars).toBe(4 * STARS.newFact + STARS.firstFinish);
    expect(screen.getByText(/\+17 Stars!/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Back to WonderLab Home/ }));
    fireEvent.click(screen.getByRole('button', { name: `Open ${lesson.title}` }));
    fireEvent.click(screen.getByRole('button', { name: /Brain Boost/ }));
    lesson.quiz.forEach((base, i) => {
      answer(base.variants![0], age);
      fireEvent.click(screen.getByRole('button', { name: i < 3 ? /Next Question/ : /Finish!/ }));
    });
    expect(screen.getByText(/Mission Done!/)).toBeTruthy();
    expect(screen.getByText(/Practice keeps ideas strong/)).toBeTruthy();
    expect(savedKid().stars).toBe(kid.stars);
  });
});

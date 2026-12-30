// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { LIVE_SEGMENTS } from '../data/segments';
import { STORAGE_KEY, createDefaultState } from '../engine/storage';
import { reviewCard } from '../engine/spacedRepetition';

// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));

const DAY_MS = 24 * 60 * 60 * 1000;
const HUMAN_BODY_SEGMENT = LIVE_SEGMENTS.find((s) => s.id === 'human-body')!;
const allQuestions = HUMAN_BODY_SEGMENT.lessons.flatMap((l) =>
  l.quiz.flatMap((q) => [q, ...(q.variants ?? [])])
);

function seedTwoLessonsDone() {
  const state = createDefaultState();
  const kid = state.profiles.find((p) => p.id === state.activeProfileId)!;
  const past = Date.now() - 3 * DAY_MS;
  for (const lesson of HUMAN_BODY_SEGMENT.lessons.slice(0, 2)) {
    kid.completedLessonIds.push(lesson.id);
    for (const c of lesson.memoryCards) kid.cardProgress[c.id] = reviewCard(undefined, c.id, false, past);
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/** Answers whatever question is on screen with its correct choice (choices are shuffled). */
function answerShownQuestionCorrectly() {
  const heading = screen.getAllByRole('heading', { level: 3 }).find((h) =>
    allQuestions.some((q) => q.prompt.big === h.textContent)
  );
  expect(heading).toBeDefined();
  const q = allQuestions.find((x) => x.prompt.big === heading!.textContent)!;
  // The choices stay hidden until the child has answered from memory.
  expect(screen.queryByRole('button', { name: q.options.big[q.correctIndex.big] })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /I said it out loud/ }));
  fireEvent.click(screen.getByRole('button', { name: q.options.big[q.correctIndex.big] }));
  // The explanation stays on screen until the child taps Next.
  expect(screen.getByText(new RegExp(escapeRegExp(q.explanation.big)))).toBeTruthy();
  return q;
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

describe('daily mission warm-up', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
    seedTwoLessonsDone();
  });
  afterEach(() => cleanup());

  it('shows each review card with its explanation, then moves on to the mini-show', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Start Today’s Mission/ }));

    expect(screen.getByText(/Memory Warm-Up \(1 of 3\)/)).toBeTruthy();
    const seen = new Set<string>();
    for (let i = 0; i < 3; i++) {
      const q = answerShownQuestionCorrectly();
      seen.add(q.id);
      // These cards were answered once before, so a different wording comes up now.
      expect(HUMAN_BODY_SEGMENT.lessons.some((l) => l.quiz.some((base) => base.id === q.id))).toBe(false);
      fireEvent.click(screen.getByRole('button', { name: i < 2 ? /Next Question/ : /Finish!/ }));
    }
    expect(seen.size).toBe(3);

    // Not a blank screen: the lesson's mini-show is up. The last lesson was a Human Body one,
    // so today's comes from another unit.
    const sun = LIVE_SEGMENTS.find((s) => s.id === 'space-solar-system')!.lessons[0];
    expect(screen.getAllByText(sun.slides[0].title.big).length).toBeGreaterThan(0);
  });
});

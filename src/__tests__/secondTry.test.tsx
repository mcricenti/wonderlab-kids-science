// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { LIVE_SEGMENTS } from '../data/segments';
import { STARS } from '../engine/stars';
import { STORAGE_KEY, createDefaultState } from '../engine/storage';
import { reviewCard } from '../engine/spacedRepetition';
import type { AgeGroup, KidProfile, QuizQuestion } from '../types/science';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));
// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));

const DAY_MS = 24 * 60 * 60 * 1000;
const body = LIVE_SEGMENTS[0];
const everyWording = LIVE_SEGMENTS.flatMap((s) =>
  s.lessons.flatMap((l) => l.quiz.flatMap((q) => [q, ...q.variants!]))
);

function save(age: AgeGroup, change: (kid: KidProfile) => void) {
  const state = createDefaultState();
  const kid = state.profiles.find((p) => p.ageGroup === age)!;
  state.activeProfileId = kid.id;
  change(kid);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function savedKid(): KidProfile {
  const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
  return saved.profiles.find((p: KidProfile) => p.id === saved.activeProfileId);
}

const press = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }));

/** Answers the question on screen, with a wrong pick first when `miss` is set. */
function answer(age: AgeGroup, miss = false): QuizQuestion {
  const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
  const q = everyWording.find((x) => titles.includes(x.prompt[age]))!;
  expect(q).toBeDefined();
  press(/I said it/);
  const right = q.options[age][q.correctIndex[age]];
  if (miss) fireEvent.click(screen.getByRole('button', { name: q.options[age].find((o) => o !== right)! }));
  fireEvent.click(screen.getByRole('button', { name: right }));
  return q;
}

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});
afterEach(() => cleanup());

describe.each(['little', 'big'] as const)('missed facts for a %s kid', (age) => {
  it('come back once at the end of the lesson, worded another way, without moving the card', () => {
    save(age, (kid) => void (kid.stars = 100));
    render(<App />);
    press(/Start Today’s Mission/);
    press(/Brain Boost/);

    const missed = answer(age, true);
    press(/Next Question/);
    for (let i = 1; i < 4; i++) {
      answer(age);
      press(i < 3 ? /Next Question/ : /One More Try/);
    }
    const before = savedKid();
    expect(before.cardProgress[missed.cardId]).toMatchObject({ box: 1, attempts: 1 });
    expect(before.completedLessonIds).toEqual([]);

    expect(screen.getByText(/One more try \(1 of 1\)/)).toBeTruthy();
    const again = answer(age);
    expect(again.cardId).toBe(missed.cardId);
    expect(again.id).not.toBe(missed.id);
    press(/Finish!/);

    const after = savedKid();
    expect(after.cardProgress).toEqual(before.cardProgress);
    expect(after.completedLessonIds).toEqual([body.lessons[0].id]);
    // The mini-show was skipped, so there is no finishing bonus, and the app says how to get it.
    expect(after.stars).toBe(100 + 3 * STARS.newFact + STARS.secondTry);
    expect(screen.getByText(/Watch the whole mini-show/)).toBeTruthy();
  });
});

describe('a Memory Day', () => {
  it('opens the due reviews instead of a new lesson, and keeps everything saved before the update', () => {
    save('big', (kid) => {
      // Saved by the version before this one: no catch-up count yet.
      Object.assign(kid, { stars: 240, unlockedStickerIds: ['stk-skeleton'], streakDays: 2 });
      for (const lesson of body.lessons.slice(0, 3)) {
        kid.completedLessonIds.push(lesson.id);
        for (const c of lesson.memoryCards) {
          kid.cardProgress[c.id] = reviewCard(undefined, c.id, true, Date.now() - 3 * DAY_MS);
        }
      }
    });
    render(<App />);
    expect(savedKid().stars).toBe(240);
    expect(screen.getByText(/Memory Day/)).toBeTruthy();
    expect(screen.queryByText('NEXT UP')).toBeNull();

    press(/Start Today’s Mission/);
    expect(screen.getByText('🌱 Review 1 of 8')).toBeTruthy();
    const missed = answer('big', true);
    press(/Next Question/);
    for (let i = 1; i < 8; i++) {
      answer('big');
      press(i < 7 ? /Next Question/ : /One More Try/);
    }
    expect(answer('big').cardId).toBe(missed.cardId);
    press(/Finish!/);

    const kid = savedKid();
    expect(kid.stars).toBe(240 + 7 * STARS.remembered + STARS.secondTry);
    expect(kid.cardProgress[missed.cardId].box).toBe(1);
    expect(kid.unlockedStickerIds).toContain('stk-skeleton');
    expect(kid.completedLessonIds).toHaveLength(3);
    expect(kid.catchUpsInARow).toBe(1);

    // 4 left, so a new lesson is open again.
    press(/Back to WonderLab Home/);
    expect(screen.queryByText(/Memory Day/)).toBeNull();
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(/Today's Mission: /);
  });

  it('pays nothing for extra practice when nothing is due', () => {
    save('big', (kid) => {
      const lesson = body.lessons[0];
      kid.completedLessonIds.push(lesson.id);
      for (const c of lesson.memoryCards) kid.cardProgress[c.id] = reviewCard(undefined, c.id, true);
    });
    render(<App />);
    press(/^Memory/);
    press(/Practice 5 Learned Cards/);
    for (let i = 0; i < 4; i++) {
      answer('big');
      press(i < 3 ? /Next Question/ : /Finish!/);
    }
    expect(screen.getByText(/You practiced 4 science cards!/)).toBeTruthy();
    expect(savedKid().stars).toBe(0);
  });
});

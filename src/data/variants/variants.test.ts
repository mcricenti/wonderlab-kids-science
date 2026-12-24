import { describe, expect, it } from 'vitest';
import type { QuizQuestion } from '../../types/science';
import { LIVE_SEGMENTS, SCIENCE_LIBRARY } from '../segments';
import { QUESTION_VARIANTS } from '.';
import { LESSON_STEPS, getStepQuestions } from '../lessonSteps';
import { getQuestionsForCards, pickQuestion, reviewCard } from '../../engine/spacedRepetition';
import { createStarterProfiles } from '../../engine/storage';

const DAY_MS = 24 * 60 * 60 * 1000;
const lessons = SCIENCE_LIBRARY.lessons;
const cardIds = lessons.flatMap((l) => l.memoryCards.map((c) => c.id));

function expectGoodQuestion(q: QuizQuestion) {
  for (const age of ['little', 'big'] as const) {
    const options = q.options[age];
    expect(options, q.id).toHaveLength(age === 'little' ? 3 : 4);
    expect(new Set(options).size, q.id).toBe(options.length);
    expect(options[q.correctIndex[age]], q.id).toBeTruthy();
    for (const text of [q.prompt[age], q.hint[age], q.explanation[age], ...options]) {
      expect(text.trim().length, q.id).toBeGreaterThan(0);
    }
    // The prompt is shown before any choices, so it can't lean on them.
    expect(q.prompt[age], q.id).not.toMatch(/which of these|of the following|which (statement|list)/i);
  }
}

describe('several questions for every fact', () => {
  it('has two extra questions for each of the memory cards, and none for unknown cards', () => {
    expect(Object.keys(QUESTION_VARIANTS).sort()).toEqual([...cardIds].sort());
    for (const id of cardIds) expect(QUESTION_VARIANTS[id], id).toHaveLength(2);
  });

  it('keeps every wording complete, for the right card, and different from the others', () => {
    const ids = new Set<string>();
    for (const base of lessons.flatMap((l) => l.quiz)) {
      const all = [base, ...base.variants!];
      expect(all).toHaveLength(3);
      for (const q of all) {
        expectGoodQuestion(q);
        expect(q.cardId).toBe(base.cardId);
        expect(ids.has(q.id)).toBe(false);
        ids.add(q.id);
      }
      expect(new Set(all.map((q) => q.prompt.little)).size, base.id).toBe(3);
      expect(new Set(all.map((q) => q.prompt.big)).size, base.id).toBe(3);
    }
  });

  it('never repeats a wording at the next review, and comes back around after three', () => {
    const base = lessons[0].quiz[0];
    let now = Date.now();
    let progress = undefined as ReturnType<typeof reviewCard> | undefined;
    const seen: string[] = [];
    for (let i = 0; i < 6; i++) {
      seen.push(pickQuestion(base, progress).id);
      progress = reviewCard(progress, base.cardId, true, now);
      now = progress.nextReviewAt + DAY_MS;
    }
    expect(new Set(seen.slice(0, 3)).size).toBe(3);
    expect(seen.slice(3)).toEqual(seen.slice(0, 3));
  });

  it('works with progress saved before there were extra questions', () => {
    const profile = createStarterProfiles()[1];
    const card = lessons[0].memoryCards[0];
    // Exactly what older versions of the app stored for a card.
    profile.cardProgress[card.id] = {
      cardId: card.id, box: 3, nextReviewAt: 0, lastReviewedAt: 0, correctCount: 4, attempts: 5, streak: 2,
    };
    const [q] = getQuestionsForCards(profile, SCIENCE_LIBRARY, [card]);
    expect(q.cardId).toBe(card.id);
    expect(reviewCard(profile.cardProgress[card.id], card.id, true).box).toBe(4);
  });
});

describe('one try after each idea', () => {
  it('has a step for every scene of every lesson', () => {
    expect(Object.keys(LESSON_STEPS).sort()).toEqual(lessons.map((l) => l.id).sort());
    for (const seg of LIVE_SEGMENTS) {
      for (const lesson of seg.lessons) {
        const steps = getStepQuestions(lesson, createStarterProfiles()[0]);
        expect(steps, lesson.id).toHaveLength(lesson.slides.length);
        steps.forEach(expectGoodQuestion);
      }
    }
  });

  it('asks a different wording from the quiz at the end, whatever the kid has answered before', () => {
    const profile = createStarterProfiles()[1];
    for (const attempts of [0, 1, 2, 7]) {
      for (const lesson of lessons) {
        for (const c of lesson.memoryCards) {
          profile.cardProgress[c.id] = {
            cardId: c.id, box: 2, nextReviewAt: 0, lastReviewedAt: 0, correctCount: attempts, attempts, streak: 0,
          };
        }
        const quizIds = new Set(lesson.quiz.map((q) => pickQuestion(q, profile.cardProgress[q.cardId]).id));
        for (const step of getStepQuestions(lesson, profile)) expect(quizIds.has(step.id)).toBe(false);
      }
    }
  });
});

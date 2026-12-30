import { describe, expect, it } from 'vitest';
import { LIVE_SEGMENTS, SCIENCE_LIBRARY, findLesson } from '../data/segments';
import { getLinkedLessons } from '../data/unitLinks';
import type { KidProfile, MasteryBox } from '../types/science';
import {
  CATCH_UP_SIZE,
  MAX_CATCH_UPS,
  PILE_UP_AT,
  buildDailyMission,
  getSecondTryQuestions,
  pickNextLesson,
  pickQuestion,
  reviewCard,
} from './spacedRepetition';
import { STARS, starsForAnswer, starsForSecondTry } from './stars';
import { createStarterProfiles } from './storage';

const DAY_MS = 24 * 60 * 60 * 1000;
const NOW = new Date('2026-12-30T16:00:00Z').getTime();
const body = LIVE_SEGMENTS[0];
const unit = (id: string) => LIVE_SEGMENTS.find((s) => s.id === id)!;

function card(cardId: string, box: MasteryBox, dueInDays: number) {
  return { cardId, box, nextReviewAt: NOW + dueInDays * DAY_MS, lastReviewedAt: NOW - DAY_MS, correctCount: 1, attempts: 1, streak: 1 };
}

/** A kid who finished these lessons, with all their cards in one box. */
function kidWho(lessonIds: string[], box: MasteryBox = 2, dueInDays = 5): KidProfile {
  const kid = createStarterProfiles()[1];
  for (const id of lessonIds) {
    kid.completedLessonIds.push(id);
    for (const c of findLesson(id)!.lesson.memoryCards) kid.cardProgress[c.id] = card(c.id, box, dueInDays);
  }
  return kid;
}

const mission = (kid: KidProfile, picked = body) =>
  buildDailyMission(kid, picked, NOW, SCIENCE_LIBRARY, LIVE_SEGMENTS);

describe('stars', () => {
  it('pays most for remembering a due fact, and nothing for a miss, a replay or practice', () => {
    expect(starsForAnswer(card('c', 2, -1), true, NOW)).toBe(STARS.remembered);
    expect(starsForAnswer(undefined, true, NOW)).toBe(STARS.newFact);
    expect(starsForAnswer(card('c', 2, 1), true, NOW)).toBe(0);
    expect(starsForAnswer(card('c', 2, -1), false, NOW)).toBe(0);
    expect(STARS.remembered).toBeGreaterThan(STARS.newFact);
  });

  it('never pays a second try more than a first, or for a card that was only practice', () => {
    expect(starsForSecondTry(card('c', 2, -1), NOW)).toBe(STARS.secondTry);
    expect(starsForSecondTry(card('c', 2, 1), NOW)).toBe(0);
    expect(STARS.secondTry).toBeLessThan(STARS.newFact);
  });
});

describe('a second ask', () => {
  it('uses a wording that is neither the missed one nor the one coming tomorrow', () => {
    const base = body.lessons[0].quiz[0];
    const kid = createStarterProfiles()[1];
    const missed = pickQuestion(base, undefined);
    kid.cardProgress[base.cardId] = reviewCard(undefined, base.cardId, false, NOW);
    const [again] = getSecondTryQuestions(kid, SCIENCE_LIBRARY, [base.cardId]);
    const tomorrow = pickQuestion(base, kid.cardProgress[base.cardId]);
    expect(new Set([missed.id, again.id, tomorrow.id]).size).toBe(3);
  });
});

describe('mixing units', () => {
  it('starts in the picked unit, then never does the same unit twice in a row while others are open', () => {
    const kid = createStarterProfiles()[1];
    const picked = unit('space-solar-system');
    const order: string[] = [];
    for (;;) {
      const next = pickNextLesson(kid, picked, LIVE_SEGMENTS);
      if (!next) break;
      // Lessons inside a unit still come in order.
      expect(next.lesson).toBe(next.segment.lessons.find((l) => !kid.completedLessonIds.includes(l.id)));
      const othersOpen = LIVE_SEGMENTS.some(
        (s) => s.id !== order.at(-1) && s.lessons.some((l) => !kid.completedLessonIds.includes(l.id))
      );
      if (order.length > 0 && othersOpen) expect(next.segment.id).not.toBe(order.at(-1));
      order.push(next.segment.id);
      kid.completedLessonIds.push(next.lesson.id);
    }
    expect(order).toHaveLength(SCIENCE_LIBRARY.lessons.length);
    // The picked unit gets every other mission.
    expect([0, 2, 4, 6].map((i) => order[i])).toEqual(Array(4).fill(picked.id));
  });

  it('puts off a lesson that is linked to the one just finished', () => {
    // The brain lesson links to optical illusions, first in the picked unit.
    const picked = unit('brain-senses');
    const linked = getLinkedLessons('hb-brain').map((l) => l.lesson.id);
    expect(linked).toContain(picked.lessons[0].id);
    const next = pickNextLesson(kidWho(['hb-brain']), picked, LIVE_SEGMENTS)!;
    expect(linked).not.toContain(next.lesson.id);
    expect(next.segment.id).not.toBe('human-body');
  });
});

describe('piled-up reviews', () => {
  const lessons = body.lessons.slice(0, 3).map((l) => l.id);

  it('turns the mission into a review, for two missions in a row at most', () => {
    const kid = kidWho(lessons, 1, -1);
    const plan = mission(kid);
    expect(plan.mode).toBe('catch-up');
    expect(plan.warmUpQuestions).toHaveLength(CATCH_UP_SIZE);

    kid.catchUpsInARow = MAX_CATCH_UPS - 1;
    expect(mission(kid).mode).toBe('catch-up');
    kid.catchUpsInARow = MAX_CATCH_UPS;
    expect(mission(kid).mode).toBe('lesson');
  });

  it('opens a new lesson while the pile is smaller than the limit', () => {
    const kid = kidWho(lessons, 1, -1);
    const due = Object.values(kid.cardProgress);
    due.slice(PILE_UP_AT - 1).forEach((p) => (p.nextReviewAt = NOW + DAY_MS));
    expect(mission(kid).mode).toBe('lesson');
  });
});

describe("a fact that ties into today's lesson", () => {
  it('comes from a linked lesson, last in the warm-up, and says how it connects', () => {
    // Planets is next in Space, and volcanoes on Earth link to Mars.
    const kid = kidWho(['sp-sun', 'er-layers', 'er-volcano', 'oc-zones']);
    const plan = mission(kid, unit('space-solar-system'));
    expect(plan.targetLesson.id).toBe('sp-planets');
    expect(plan.connectionCardId).toBe('er-volcano-c-olympus');
    const last = plan.warmUpQuestions.at(-1)!;
    expect(last.cardId).toBe('er-volcano-c-olympus');
    const bridge = getLinkedLessons('sp-planets').find((l) => l.lesson.id === 'er-volcano')!.bridge;
    expect(last.explanation.little).toContain(bridge.little);
    expect(last.explanation.big).toContain(bridge.big);
  });

  it('falls back to an earlier lesson in the same unit, and is never asked twice', () => {
    const kid = kidWho(['oc-zones', 'di-fossils'], 2, -1);
    const plan = mission(kid, unit('oceans-marine-life'));
    expect(plan.targetLesson.id).toBe('oc-trench');
    expect(findLesson('oc-zones')!.lesson.memoryCards.map((c) => c.id)).toContain(plan.connectionCardId);
    const ids = plan.warmUpQuestions.map((q) => q.cardId);
    expect(ids).toHaveLength(4);
    expect(new Set(ids).size).toBe(4);
  });

  it('leaves the warm-up empty when nothing has been learned yet', () => {
    const plan = mission(createStarterProfiles()[0]);
    expect(plan.warmUpQuestions).toHaveLength(0);
    expect(plan.connectionCardId).toBeUndefined();
  });
});

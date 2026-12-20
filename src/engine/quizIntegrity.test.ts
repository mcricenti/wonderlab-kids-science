import { describe, expect, it } from 'vitest';
import {
  buildDailyMission,
  pickPracticeCards,
  reviewCard,
  shuffleOptions,
} from './spacedRepetition';
import { HUMAN_BODY_SEGMENT } from '../data/segments/humanBody';
import { createStarterProfiles } from './storage';

const DAY_MS = 24 * 60 * 60 * 1000;

/** Small seeded random generator so shuffles are repeatable in tests. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

describe('answer shuffling', () => {
  it('keeps the same choices and tracks where the correct one lands', () => {
    const options = ['Skull', 'Toe', 'Funny Bone', 'Kneecap'];
    for (let seed = 1; seed < 50; seed++) {
      const shuffled = shuffleOptions(options, 0, seeded(seed));
      expect([...shuffled.options].sort()).toEqual([...options].sort());
      expect(shuffled.options[shuffled.correctIndex]).toBe('Skull');
    }
  });

  it('puts the correct answer in every position over many shuffles', () => {
    const positions = new Set<number>();
    const rng = seeded(7);
    for (let i = 0; i < 200; i++) {
      positions.add(shuffleOptions(['A', 'B', 'C'], 0, rng).correctIndex);
    }
    expect([...positions].sort()).toEqual([0, 1, 2]);
  });
});

describe('quiz content', () => {
  const questions = HUMAN_BODY_SEGMENT.lessons.flatMap((l) => l.quiz);
  const cardIds = new Set(HUMAN_BODY_SEGMENT.lessons.flatMap((l) => l.memoryCards.map((c) => c.id)));

  it('has valid, unique choices for both age modes', () => {
    for (const q of questions) {
      expect(q.options.little).toHaveLength(3);
      expect(q.options.big).toHaveLength(4);
      expect(new Set(q.options.little).size).toBe(q.options.little.length);
      expect(new Set(q.options.big).size).toBe(q.options.big.length);
      expect(q.options.little[q.correctIndex.little]).toBeDefined();
      expect(q.options.big[q.correctIndex.big]).toBeDefined();
      expect(cardIds.has(q.cardId)).toBe(true);
    }
  });
});

describe('mastery only grows on schedule', () => {
  const now = new Date('2026-12-20T12:00:00Z').getTime();

  it('does not promote a card that is not due yet', () => {
    const planted = reviewCard(undefined, 'c1', true, now);
    expect(planted.box).toBe(2);

    let card = planted;
    for (let i = 0; i < 5; i++) card = reviewCard(card, 'c1', true, now + i * 60_000);
    expect(card.box).toBe(2);
    expect(card.nextReviewAt).toBe(planted.nextReviewAt);
    expect(card.correctCount).toBe(6);
  });

  it('still promotes once the card is due', () => {
    const planted = reviewCard(undefined, 'c1', true, now);
    const later = reviewCard(planted, 'c1', true, planted.nextReviewAt);
    expect(later.box).toBe(3);
  });

  it('still sends a missed card back to Seed, even during practice', () => {
    const planted = reviewCard(undefined, 'c1', true, now);
    const missed = reviewCard(planted, 'c1', false, now + 60_000);
    expect(missed.box).toBe(1);
  });
});

describe('practice and review picks', () => {
  it('practices the weakest learned cards, not always the first lesson', () => {
    const profile = createStarterProfiles()[1];
    const cards = HUMAN_BODY_SEGMENT.lessons.flatMap((l) => l.memoryCards);
    const far = Date.now() + 10 * DAY_MS;
    cards.forEach((c, i) => {
      profile.cardProgress[c.id] = {
        cardId: c.id,
        box: i >= cards.length - 5 ? 1 : 5,
        nextReviewAt: far,
        lastReviewedAt: Date.now(),
        correctCount: 1,
        attempts: 1,
        streak: 1,
      };
    });
    const picked = pickPracticeCards(profile, HUMAN_BODY_SEGMENT, 5, seeded(3));
    expect(picked.map((c) => c.id).sort()).toEqual(cards.slice(-5).map((c) => c.id).sort());
  });

  it("leaves the focus lesson's own cards out of a mastery-review warm-up", () => {
    const profile = createStarterProfiles()[1];
    const past = Date.now() - DAY_MS;
    for (const lesson of HUMAN_BODY_SEGMENT.lessons) {
      profile.completedLessonIds.push(lesson.id);
      for (const c of lesson.memoryCards) profile.cardProgress[c.id] = reviewCard(undefined, c.id, false, past - DAY_MS);
    }
    const mission = buildDailyMission(profile, HUMAN_BODY_SEGMENT);
    expect(mission.mode).toBe('mastery-review');
    expect(mission.warmUpDueCards.length).toBeGreaterThan(0);
    for (const c of mission.warmUpDueCards) expect(c.lessonId).not.toBe(mission.targetLesson.id);
  });
});

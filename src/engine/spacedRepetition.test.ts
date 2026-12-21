import { describe, expect, it } from 'vitest';
import {
  BOX_INTERVAL_DAYS,
  buildDailyMission,
  calculateLessonMastery,
  calculateSegmentMastery,
  getDueCards,
  getLocalDateKey,
  isCardDue,
  reviewCard,
} from './spacedRepetition';
import { HUMAN_BODY_SEGMENT } from '../data/segments/humanBody';
import { UPCOMING_SEGMENTS } from '../data/segments/upcomingSegments';
import {
  createDefaultState,
  createStarterProfiles,
  evaluateUnlockedStickers,
  parseImportedState,
  recordActivityForToday,
} from './storage';
import { STICKERS } from '../data/stickers';

const DAY_MS = 24 * 60 * 60 * 1000;

describe('spacedRepetition engine', () => {
  it('promotes a new card to Box 2 (2 days) on first-try correct', () => {
    const now = new Date('2026-12-11T12:00:00Z').getTime();
    const updated = reviewCard(undefined, 'card-skel-skull', true, now);

    expect(updated.box).toBe(2);
    expect(updated.nextReviewAt).toBe(now + BOX_INTERVAL_DAYS[2] * DAY_MS);
    expect(updated.correctCount).toBe(1);
    expect(updated.streak).toBe(1);
  });

  it('caps promotion at Box 5 (Super Star, 16 days)', () => {
    const now = new Date('2026-12-11T12:00:00Z').getTime();
    const box4 = {
      cardId: 'c1',
      box: 4 as const,
      nextReviewAt: now,
      lastReviewedAt: now - DAY_MS,
      correctCount: 3,
      attempts: 3,
      streak: 3,
    };

    const box5 = reviewCard(box4, 'c1', true, now);
    expect(box5.box).toBe(5);
    expect(box5.nextReviewAt).toBe(now + 16 * DAY_MS);

    const stillBox5 = reviewCard(box5, 'c1', true, now + 16 * DAY_MS);
    expect(stillBox5.box).toBe(5);
  });

  it('demotes to Box 1 (review in 1 day) when a retry/hint was needed', () => {
    const now = new Date('2026-12-11T12:00:00Z').getTime();
    const box4 = {
      cardId: 'c1',
      box: 4 as const,
      nextReviewAt: now,
      lastReviewedAt: now - DAY_MS,
      correctCount: 3,
      attempts: 3,
      streak: 3,
    };

    const demoted = reviewCard(box4, 'c1', false, now);
    expect(demoted.box).toBe(1);
    expect(demoted.streak).toBe(0);
    expect(demoted.nextReviewAt).toBe(now + 1 * DAY_MS);
    expect(isCardDue(demoted, now + DAY_MS - 1000)).toBe(false);
    expect(isCardDue(demoted, now + DAY_MS)).toBe(true);
  });

  it('collects due cards sorted by lowest box first', () => {
    const now = new Date('2026-12-11T12:00:00Z').getTime();
    const profile = createStarterProfiles()[0];
    profile.cardProgress = {
      'card-skel-skull': {
        cardId: 'card-skel-skull',
        box: 3,
        nextReviewAt: now - 5000,
        lastReviewedAt: now - 4 * DAY_MS,
        correctCount: 2,
        attempts: 2,
        streak: 2,
      },
      'card-skel-ribs': {
        cardId: 'card-skel-ribs',
        box: 1,
        nextReviewAt: now - 1000,
        lastReviewedAt: now - DAY_MS,
        correctCount: 0,
        attempts: 1,
        streak: 0,
      },
      'card-skel-joints': {
        cardId: 'card-skel-joints',
        box: 2,
        nextReviewAt: now + DAY_MS,
        lastReviewedAt: now,
        correctCount: 1,
        attempts: 1,
        streak: 1,
      },
    };

    const due = getDueCards(profile, HUMAN_BODY_SEGMENT, now);
    expect(due.map((c) => c.id)).toEqual(['card-skel-ribs', 'card-skel-skull']);
  });

  it('builds a daily mission blending due reviews + next uncompleted lesson, or mastery-review after completion', () => {
    const now = new Date('2026-12-11T12:00:00Z').getTime();
    const profile = createStarterProfiles()[1];

    const firstMission = buildDailyMission(profile, HUMAN_BODY_SEGMENT, now);
    expect(firstMission.mode).toBe('lesson');
    expect(firstMission.targetLesson.id).toBe('hb-skeleton');
    expect(firstMission.estimatedMinutes).toBeGreaterThanOrEqual(8);
    expect(firstMission.estimatedMinutes).toBeLessThanOrEqual(10);

    // Complete all 7 lessons and set a due card
    profile.completedLessonIds = HUMAN_BODY_SEGMENT.lessons.map((l) => l.id);
    profile.cardProgress['card-musc-pull'] = {
      cardId: 'card-musc-pull',
      box: 1,
      nextReviewAt: now - 1000,
      lastReviewedAt: now - DAY_MS,
      correctCount: 0,
      attempts: 1,
      streak: 0,
    };

    const reviewMission = buildDailyMission(profile, HUMAN_BODY_SEGMENT, now);
    expect(reviewMission.mode).toBe('mastery-review');
    expect(reviewMission.warmUpQuestions.length).toBe(1);
    expect(reviewMission.warmUpQuestions[0].cardId).toBe('card-musc-pull');
  });

  it('calculates lesson and segment mastery percentages accurately', () => {
    const profile = createStarterProfiles()[0];
    const skel = HUMAN_BODY_SEGMENT.lessons[0];
    expect(calculateLessonMastery(profile, skel)).toBe(0);

    for (const card of skel.memoryCards) {
      profile.cardProgress[card.id] = {
        cardId: card.id,
        box: 5,
        nextReviewAt: Date.now() + DAY_MS,
        lastReviewedAt: Date.now(),
        correctCount: 4,
        attempts: 4,
        streak: 4,
      };
    }

    expect(calculateLessonMastery(profile, skel)).toBe(100);
    const segMastery = calculateSegmentMastery(profile, HUMAN_BODY_SEGMENT);
    expect(segMastery.totalCards).toBe(28);
    expect(segMastery.masteredCount).toBe(4);
    expect(segMastery.boxCounts[5]).toBe(4);
  });

  it('tracks daily streaks and unlocks stickers accurately', () => {
    let profile = createStarterProfiles()[0];
    const day1 = new Date('2026-12-10T10:00:00').getTime();
    const day2 = new Date('2026-12-11T10:00:00').getTime();

    profile = recordActivityForToday(profile, {
      minutesDelta: 8,
      missionCompleted: true,
      completedLessonId: 'hb-skeleton',
      starsDelta: 10,
      now: day1,
    });
    expect(profile.streakDays).toBe(1);
    expect(profile.lastActiveDate).toBe(getLocalDateKey(day1));

    profile = recordActivityForToday(profile, {
      minutesDelta: 9,
      missionCompleted: true,
      completedLessonId: 'hb-muscles',
      starsDelta: 10,
      now: day2,
    });
    expect(profile.streakDays).toBe(2);
    expect(profile.stars).toBe(20);

    const stickers = evaluateUnlockedStickers(profile, STICKERS, HUMAN_BODY_SEGMENT);
    expect(stickers).toContain('stk-skeleton');
    expect(stickers).toContain('stk-muscles');
  });
});

describe('curriculum data integrity', () => {
  it('has 7 lessons, 28 unique memory cards, and valid quiz indices for both age modes', () => {
    expect(HUMAN_BODY_SEGMENT.lessons).toHaveLength(7);
    const cardIds = new Set<string>();

    for (const lesson of HUMAN_BODY_SEGMENT.lessons) {
      expect(lesson.slides.length).toBeGreaterThanOrEqual(4);
      expect(lesson.videos.length).toBeGreaterThanOrEqual(2);
      expect(lesson.gallery.length).toBeGreaterThanOrEqual(2);
      expect(lesson.memoryCards).toHaveLength(4);
      expect(lesson.quiz).toHaveLength(4);

      for (const card of lesson.memoryCards) {
        expect(cardIds.has(card.id)).toBe(false);
        cardIds.add(card.id);
      }

      for (const q of lesson.quiz) {
        expect(cardIds.has(q.cardId)).toBe(true);
        expect(q.options.little.length).toBeGreaterThanOrEqual(2);
        expect(q.options.big.length).toBeGreaterThanOrEqual(3);
        expect(q.correctIndex.little).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex.little).toBeLessThan(q.options.little.length);
        expect(q.correctIndex.big).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex.big).toBeLessThan(q.options.big.length);
      }
    }

    expect(cardIds.size).toBe(28);
    // Space, Oceans, Dinosaurs and Earth went live; the rest of the roadmap stays.
    expect(UPCOMING_SEGMENTS.length).toBeGreaterThanOrEqual(7);
  });

  it('validates imported backup JSON and rejects malformed payloads', () => {
    const valid = createDefaultState();
    valid.profiles[0].stars = 42;
    const restored = parseImportedState(JSON.stringify(valid));
    expect(restored).not.toBeNull();
    expect(restored?.profiles[0].stars).toBe(42);

    expect(parseImportedState('not-json')).toBeNull();
    expect(parseImportedState(JSON.stringify({ profiles: [] }))).toBeNull();
    expect(parseImportedState(JSON.stringify({ profiles: [{ id: 123 }] }))).toBeNull();
  });
});

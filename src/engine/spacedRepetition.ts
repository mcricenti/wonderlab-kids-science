import type {
  CardProgress,
  KidProfile,
  Lesson,
  MasteryBox,
  MemoryCardDef,
  QuizQuestion,
  Segment,
} from '../types/science';

export const BOX_INTERVAL_DAYS: Record<MasteryBox, number> = {
  0: 0,
  1: 1,
  2: 2,
  3: 4,
  4: 8,
  5: 16,
};

export const BOX_META: Record<
  MasteryBox,
  { label: string; emoji: string; colorClass: string; badgeClass: string }
> = {
  0: {
    label: 'New',
    emoji: '🥚',
    colorClass: 'text-slate-600',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  1: {
    label: 'Seed',
    emoji: '🌱',
    colorClass: 'text-lime-700',
    badgeClass: 'bg-lime-100 text-lime-800 border-lime-300',
  },
  2: {
    label: 'Sprout',
    emoji: '🌿',
    colorClass: 'text-emerald-700',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  },
  3: {
    label: 'Bud',
    emoji: '🌷',
    colorClass: 'text-sky-700',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
  },
  4: {
    label: 'Flower',
    emoji: '🌻',
    colorClass: 'text-amber-700',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
  },
  5: {
    label: 'Super Star',
    emoji: '⭐',
    colorClass: 'text-purple-700',
    badgeClass: 'bg-purple-100 text-purple-800 border-purple-300',
  },
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function getLocalDateKey(now: number = Date.now()): string {
  const d = new Date(now);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isCardDue(progress: CardProgress | undefined, now: number = Date.now()): boolean {
  if (!progress || progress.box === 0) return false;
  return progress.nextReviewAt <= now;
}

/**
 * Updates a memory card's Leitner/SM-2 state after a child answers it.
 * - New card, first-try correct: plants it in Box 2 ("Sprout").
 * - Due card, first-try correct: promotes up 1 box (max 5).
 * - Card that is not due yet (replaying a lesson, extra practice): a correct answer is
 *   counted but the box and next check-in stay the same, so mastery can only grow
 *   on the spaced schedule and can't be farmed in one sitting.
 * - Needed a retry: resets to Box 1 ("Seed") so it returns tomorrow for reinforcement.
 */
export function reviewCard(
  existing: CardProgress | undefined,
  cardId: string,
  firstTryCorrect: boolean,
  now: number = Date.now()
): CardProgress {
  const prevBox: MasteryBox = existing?.box ?? 0;
  const notDueYet = Boolean(existing && prevBox > 0 && existing.nextReviewAt > now);

  let nextBox: MasteryBox;
  let nextReviewAt: number;

  if (firstTryCorrect && notDueYet && existing) {
    nextBox = prevBox;
    nextReviewAt = existing.nextReviewAt;
  } else {
    if (firstTryCorrect) {
      nextBox = (prevBox === 0 ? 2 : Math.min(5, prevBox + 1)) as MasteryBox;
    } else {
      nextBox = 1;
    }
    nextReviewAt = now + BOX_INTERVAL_DAYS[nextBox] * DAY_MS;
  }

  return {
    cardId,
    box: nextBox,
    nextReviewAt,
    lastReviewedAt: now,
    correctCount: (existing?.correctCount ?? 0) + (firstTryCorrect ? 1 : 0),
    attempts: (existing?.attempts ?? 0) + 1,
    streak: firstTryCorrect ? (existing?.streak ?? 0) + 1 : 0,
  };
}

/** Whole days (rounded up) until a card's next check-in, at least 1. */
export function daysUntilReview(progress: CardProgress, now: number = Date.now()): number {
  return Math.max(1, Math.ceil((progress.nextReviewAt - now) / DAY_MS));
}

export interface ShuffledOptions {
  options: string[];
  correctIndex: number;
}

/**
 * Shuffles a question's answer choices (Fisher-Yates) and tracks where the correct
 * answer lands, so kids can't learn "the answer is always the first button".
 */
export function shuffleOptions(
  options: string[],
  correctIndex: number,
  random: () => number = Math.random
): ShuffledOptions {
  const order = options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    options: order.map((i) => options[i]),
    correctIndex: order.indexOf(correctIndex),
  };
}

/**
 * Picks cards for an extra practice round when nothing is due: the weakest learned
 * cards first (lowest box, then soonest check-in), instead of always the first lesson.
 */
export function pickPracticeCards(
  profile: KidProfile,
  segment: Segment,
  count: number,
  random: () => number = Math.random
): MemoryCardDef[] {
  const learned = getAllCardsFromSegment(segment)
    .filter((c) => (profile.cardProgress[c.id]?.box ?? 0) > 0)
    .map((card) => ({ card, tie: random() }));
  learned.sort((a, b) => {
    const pa = profile.cardProgress[a.card.id];
    const pb = profile.cardProgress[b.card.id];
    const boxDiff = (pa?.box ?? 0) - (pb?.box ?? 0);
    if (boxDiff !== 0) return boxDiff;
    const dueDiff = (pa?.nextReviewAt ?? 0) - (pb?.nextReviewAt ?? 0);
    if (dueDiff !== 0) return dueDiff;
    return a.tie - b.tie;
  });
  return learned.slice(0, count).map((x) => x.card);
}

export function getAllCardsFromSegment(segment: Segment): MemoryCardDef[] {
  return segment.lessons.flatMap((lesson) => lesson.memoryCards);
}

export function getAllQuestionsFromSegment(segment: Segment): QuizQuestion[] {
  return segment.lessons.flatMap((lesson) => lesson.quiz);
}

/**
 * Picks which wording of a question to show. It moves on one step each time the child
 * answers the card, so the same wording never comes up twice in a row, and it needs
 * nothing new in a kid's saved progress. `ahead` looks at a later wording in the rotation.
 */
export function pickQuestion(
  question: QuizQuestion,
  progress: CardProgress | undefined,
  ahead = 0
): QuizQuestion {
  const all = [question, ...(question.variants ?? [])];
  return all[((progress?.attempts ?? 0) + ahead) % all.length];
}

/** The question to ask for each card right now, in this kid's rotation. */
export function getQuestionsForCards(
  profile: KidProfile,
  segment: Segment,
  cards: MemoryCardDef[]
): QuizQuestion[] {
  const byCardId = new Map(getAllQuestionsFromSegment(segment).map((q) => [q.cardId, q]));
  return cards.flatMap((card) => {
    const question = byCardId.get(card.id);
    return question ? [pickQuestion(question, profile.cardProgress[card.id])] : [];
  });
}

export function getDueCards(
  profile: KidProfile,
  segment: Segment,
  now: number = Date.now()
): MemoryCardDef[] {
  const allCards = getAllCardsFromSegment(segment);
  return allCards
    .filter((card) => isCardDue(profile.cardProgress[card.id], now))
    .sort((a, b) => {
      const pa = profile.cardProgress[a.id];
      const pb = profile.cardProgress[b.id];
      const boxDiff = (pa?.box ?? 0) - (pb?.box ?? 0);
      if (boxDiff !== 0) return boxDiff;
      return (pa?.nextReviewAt ?? 0) - (pb?.nextReviewAt ?? 0);
    });
}

export function getMasteredCardCount(profile: KidProfile, segment: Segment): number {
  const allCards = getAllCardsFromSegment(segment);
  return allCards.filter((card) => {
    const p = profile.cardProgress[card.id];
    return p && p.box >= 4;
  }).length;
}

export function calculateLessonMastery(profile: KidProfile, lesson: Lesson): number {
  const cards = lesson.memoryCards;
  if (cards.length === 0) return 0;
  const totalScore = cards.reduce((sum, card) => {
    const box = profile.cardProgress[card.id]?.box ?? 0;
    return sum + box / 5;
  }, 0);
  return Math.round((totalScore / cards.length) * 100);
}

export function calculateSegmentMastery(profile: KidProfile, segment: Segment): {
  percent: number;
  learnedCount: number;
  masteredCount: number;
  totalCards: number;
  boxCounts: Record<MasteryBox, number>;
} {
  const allCards = getAllCardsFromSegment(segment);
  const boxCounts: Record<MasteryBox, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  if (allCards.length === 0) {
    return { percent: 0, learnedCount: 0, masteredCount: 0, totalCards: 0, boxCounts };
  }

  let scoreSum = 0;
  let learnedCount = 0;
  let masteredCount = 0;

  for (const card of allCards) {
    const box = profile.cardProgress[card.id]?.box ?? 0;
    boxCounts[box] += 1;
    if (box > 0) learnedCount += 1;
    if (box >= 4) masteredCount += 1;
    scoreSum += box / 5;
  }

  return {
    percent: Math.round((scoreSum / allCards.length) * 100),
    learnedCount,
    masteredCount,
    totalCards: allCards.length,
    boxCounts,
  };
}

export interface DailyMissionPlan {
  mode: 'lesson' | 'mastery-review';
  targetLesson: Lesson;
  warmUpDueCards: MemoryCardDef[];
  warmUpQuestions: QuizQuestion[];
  estimatedMinutes: number;
  headline: string;
  subheadline: string;
}

/**
 * Builds today's 8-10 minute science mission:
 * 1. Pulls up to 3-4 due spaced-repetition review cards as a warm-up.
 * 2. Selects the next uncompleted lesson, or if all lessons are done, enters Mastery Review mode
 *    highlighting the lesson with the lowest mastery score.
 */
export function buildDailyMission(
  profile: KidProfile,
  segment: Segment,
  now: number = Date.now(),
  /** Cards from these lessons can show up in the warm-up (defaults to this unit only) */
  reviewPool: Segment = segment
): DailyMissionPlan {
  const dueCards = getDueCards(profile, reviewPool, now);

  const nextLesson = segment.lessons.find(
    (lesson) => !profile.completedLessonIds.includes(lesson.id)
  );

  if (nextLesson) {
    const warmUpDueCards = dueCards.filter((c) => c.lessonId !== nextLesson.id).slice(0, 3);
    const warmUpQuestions = getQuestionsForCards(profile, reviewPool, warmUpDueCards);

    const baseMin = nextLesson.estimatedMinutes[profile.ageGroup];
    const extraReviewMin = warmUpQuestions.length > 0 ? 1 : 0;

    return {
      mode: 'lesson',
      targetLesson: nextLesson,
      warmUpDueCards,
      warmUpQuestions,
      estimatedMinutes: Math.min(10, Math.max(8, baseMin + extraReviewMin)),
      headline: `Today's Mission: ${nextLesson.title}`,
      subheadline:
        warmUpQuestions.length > 0
          ? `${warmUpQuestions.length} quick review${warmUpQuestions.length > 1 ? 's' : ''} + 1 fun new lesson!`
          : `Watch the mini-show, play in the lab, and earn your ${nextLesson.emoji} sticker!`,
    };
  }

  // All lessons completed: pick due cards first, or lowest-mastery lesson for review
  const sortedByMastery = [...segment.lessons].sort(
    (a, b) => calculateLessonMastery(profile, a) - calculateLessonMastery(profile, b)
  );
  const focusLesson = sortedByMastery[0] ?? segment.lessons[0];
  // The focus lesson's own quiz covers its cards, so the warm-up skips them.
  const warmUpDueCards = dueCards.filter((c) => c.lessonId !== focusLesson.id).slice(0, 5);
  const warmUpQuestions = getQuestionsForCards(profile, reviewPool, warmUpDueCards);

  return {
    mode: 'mastery-review',
    targetLesson: focusLesson,
    warmUpDueCards,
    warmUpQuestions,
    estimatedMinutes: 8,
    headline:
      warmUpQuestions.length > 0
        ? `Memory Power-Up: ${warmUpQuestions.length} Cards Due!`
        : `Mastery Replay: ${focusLesson.title}`,
    subheadline:
      warmUpQuestions.length > 0
        ? 'Keep your brain muscles strong and level up your Memory Garden!'
        : `You finished all ${segment.lessons.length} lessons! Replay your favorite lab or boost mastery to 100%!`,
  };
}

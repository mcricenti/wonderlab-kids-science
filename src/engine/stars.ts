import type { CardProgress } from '../types/science';

/**
 * What earns stars. Most of them come from remembering a fact days later, so the best way
 * to earn more is to really learn it. Replays and extra practice are free, but pay nothing.
 */
export const STARS = {
  /** Remembered a fact when its review was due */
  remembered: 5,
  /** Got a brand-new fact right the first time */
  newFact: 3,
  /** Missed it, then got it right when it came back at the end */
  secondTry: 1,
  /** Finished a lesson for the first time, mini-show included */
  firstFinish: 5,
} as const;

/** A new fact or a due review counts. A card that isn't due yet is just practice. */
export function countsForStars(existing: CardProgress | undefined, now: number = Date.now()): boolean {
  return !existing || existing.box === 0 || existing.nextReviewAt <= now;
}

export function starsForAnswer(
  existing: CardProgress | undefined,
  firstTryCorrect: boolean,
  now: number = Date.now()
): number {
  if (!firstTryCorrect || !countsForStars(existing, now)) return 0;
  return existing && existing.box > 0 ? STARS.remembered : STARS.newFact;
}

/** A missed fact's second ask only pays if the first ask counted, so misses can't be farmed. */
export function starsForSecondTry(existing: CardProgress | undefined, now: number = Date.now()): number {
  return countsForStars(existing, now) ? STARS.secondTry : 0;
}

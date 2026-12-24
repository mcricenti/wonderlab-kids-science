import type { AgeText } from '../../types/science';

/**
 * One extra way to ask about a science fact. The correct answer is always written
 * first; QuizCard shuffles the choices every time they are shown.
 *
 * Every prompt has to make sense with no choices on screen, because the child says
 * or types an answer before any choices appear.
 */
export interface QuestionSpec {
  prompt: AgeText;
  little: [string, string, string];
  big: [string, string, string, string];
  hint: AgeText;
  /** Shown after the answer. Leave out to use the memory card's own summary. */
  explanation?: AgeText;
}

/** Extra questions for each memory card, keyed by card id. */
export type VariantTable = Record<string, QuestionSpec[]>;

/** Little prompt, choices and hint, then the same three for big kids. */
export function ask(
  littlePrompt: string,
  little: [string, string, string],
  littleHint: string,
  bigPrompt: string,
  big: [string, string, string, string],
  bigHint: string,
  explanation?: [little: string, big: string]
): QuestionSpec {
  return {
    prompt: { little: littlePrompt, big: bigPrompt },
    little,
    big,
    hint: { little: littleHint, big: bigHint },
    explanation: explanation && { little: explanation[0], big: explanation[1] },
  };
}

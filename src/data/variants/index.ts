import type { MemoryCardDef, QuizQuestion, Segment } from '../../types/science';
import { SUPERPOWER_VARIANTS } from './animalSuperpowers';
import { BRAIN_VARIANTS } from './brainSenses';
import { DINO_VARIANTS } from './dinosaurs';
import { EARTH_VARIANTS } from './earth';
import { EXTREME_VARIANTS } from './extremeEarth';
import { HUMAN_BODY_VARIANTS } from './humanBody';
import { OCEAN_VARIANTS } from './oceans';
import { SPACE_VARIANTS } from './space';
import { TINY_VARIANTS } from './tinyLife';
import { FORCES_VARIANTS } from './forces';
import { MAGNET_VARIANTS } from './magnets';
import { LIGHT_VARIANTS } from './lightSound';
import { MATTER_VARIANTS } from './matter';
import { WEATHER_VARIANTS } from './weather';
import { PLANT_VARIANTS } from './plants';
import { ANIMAL_VARIANTS } from './animals';
import type { QuestionSpec, VariantTable } from './types';

/** Extra questions for every memory card in every unit. */
export const QUESTION_VARIANTS: VariantTable = {
  ...HUMAN_BODY_VARIANTS,
  ...SPACE_VARIANTS,
  ...OCEAN_VARIANTS,
  ...DINO_VARIANTS,
  ...EARTH_VARIANTS,
  ...TINY_VARIANTS,
  ...SUPERPOWER_VARIANTS,
  ...EXTREME_VARIANTS,
  ...BRAIN_VARIANTS,
  ...FORCES_VARIANTS,
  ...MAGNET_VARIANTS,
  ...LIGHT_VARIANTS,
  ...MATTER_VARIANTS,
  ...WEATHER_VARIANTS,
  ...PLANT_VARIANTS,
  ...ANIMAL_VARIANTS,
};

export function toQuestion(
  spec: QuestionSpec,
  id: string,
  cardId: string,
  card?: MemoryCardDef
): QuizQuestion {
  return {
    id,
    cardId,
    prompt: spec.prompt,
    options: { little: [...spec.little], big: [...spec.big] },
    correctIndex: { little: 0, big: 0 },
    hint: spec.hint,
    explanation: spec.explanation ?? {
      little: `Yes! ${card?.factSummary.little ?? spec.little[0]}`,
      big: `Right! ${card?.factSummary.big ?? spec.big[0]}`,
    },
  };
}

/** Attaches each card's extra questions to its quiz question. Card and question ids stay the same. */
export function withVariants(segment: Segment): Segment {
  return {
    ...segment,
    lessons: segment.lessons.map((lesson) => ({
      ...lesson,
      quiz: lesson.quiz.map((q) => {
        const card = lesson.memoryCards.find((c) => c.id === q.cardId);
        return {
          ...q,
          variants: (QUESTION_VARIANTS[q.cardId] ?? []).map((spec, i) =>
            toQuestion(spec, `${q.id}-v${i + 2}`, q.cardId, card)
          ),
        };
      }),
    })),
  };
}

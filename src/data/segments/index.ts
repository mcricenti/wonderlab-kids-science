import type { Lesson, MemoryCardDef, QuizQuestion, Segment } from '../../types/science';
import { HUMAN_BODY_SEGMENT } from './humanBody';
import { SPACE_LESSONS, SPACE_SEGMENT } from './space';
import { OCEAN_LESSONS, OCEAN_SEGMENT } from './oceans';
import { DINO_LESSONS, DINO_SEGMENT } from './dinosaurs';
import { EARTH_LESSONS, EARTH_SEGMENT } from './earth';
import { TINY_LESSONS, TINY_SEGMENT } from './tinyLife';
import { SUPERPOWER_LESSONS, SUPERPOWERS_SEGMENT } from './animalSuperpowers';
import { EXTREME_LESSONS, EXTREME_SEGMENT } from './extremeEarth';
import { BRAIN_LESSONS, BRAIN_SEGMENT } from './brainSenses';
import { FORCES_LESSONS, FORCES_SEGMENT } from './forces';
import { MAGNET_LESSONS, MAGNETS_SEGMENT } from './magnets';
import { LIGHT_LESSONS, LIGHT_SEGMENT } from './lightSound';
import { MATTER_LESSONS, MATTER_SEGMENT } from './matter';
import { WEATHER_LESSONS, WEATHER_SEGMENT } from './weather';
import { PLANT_LESSONS, PLANTS_SEGMENT } from './plants';
import { ANIMAL_LESSONS, ANIMALS_SEGMENT } from './animals';
import { UPCOMING_SEGMENTS } from './upcomingSegments';
import type { LessonSpec } from './build';
import { withVariants } from '../variants';

export const LIVE_SEGMENTS: Segment[] = [
  HUMAN_BODY_SEGMENT,
  SPACE_SEGMENT,
  OCEAN_SEGMENT,
  DINO_SEGMENT,
  EARTH_SEGMENT,
  TINY_SEGMENT,
  SUPERPOWERS_SEGMENT,
  EXTREME_SEGMENT,
  BRAIN_SEGMENT,
  FORCES_SEGMENT,
  MAGNETS_SEGMENT,
  LIGHT_SEGMENT,
  MATTER_SEGMENT,
  WEATHER_SEGMENT,
  PLANTS_SEGMENT,
  ANIMALS_SEGMENT,
].map(withVariants);

/** Lesson specs for every unit built with the shared builder (all but the Human Body). */
export const BUILT_LESSON_SPECS: LessonSpec[] = [
  ...SPACE_LESSONS,
  ...OCEAN_LESSONS,
  ...DINO_LESSONS,
  ...EARTH_LESSONS,
  ...TINY_LESSONS,
  ...SUPERPOWER_LESSONS,
  ...EXTREME_LESSONS,
  ...BRAIN_LESSONS,
  ...FORCES_LESSONS,
  ...MAGNET_LESSONS,
  ...LIGHT_LESSONS,
  ...MATTER_LESSONS,
  ...WEATHER_LESSONS,
  ...PLANT_LESSONS,
  ...ANIMAL_LESSONS,
];

export { UPCOMING_SEGMENTS };

export const ALL_SEGMENTS: Segment[] = [...LIVE_SEGMENTS, ...UPCOMING_SEGMENTS];

/**
 * Every live lesson in one pseudo-unit. Spaced repetition, the review hub, and the
 * parent dashboard use it so cards from every unit come back on schedule.
 */
export const SCIENCE_LIBRARY: Segment = {
  id: 'all-live-units',
  order: 0,
  title: 'All WonderLab Units',
  tagline: 'Every live science unit together',
  emoji: '🔬',
  accentHex: '#0EA5E9',
  gradientClass: 'from-sky-500 via-indigo-500 to-purple-500',
  status: 'live',
  lessons: LIVE_SEGMENTS.flatMap((s) => s.lessons),
};

export function getSegmentById(segmentId: string): Segment | undefined {
  return ALL_SEGMENTS.find((s) => s.id === segmentId);
}

export function findLesson(lessonId: string): { lesson: Lesson; segment: Segment } | undefined {
  for (const segment of LIVE_SEGMENTS) {
    const lesson = segment.lessons.find((l) => l.id === lessonId);
    if (lesson) return { lesson, segment };
  }
  return undefined;
}

export function getAllLiveCards(): MemoryCardDef[] {
  return LIVE_SEGMENTS.flatMap((s) => s.lessons.flatMap((l) => l.memoryCards));
}

export function getAllLiveQuestions(): QuizQuestion[] {
  return LIVE_SEGMENTS.flatMap((s) => s.lessons.flatMap((l) => l.quiz));
}

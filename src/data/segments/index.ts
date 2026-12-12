import type { MemoryCardDef, QuizQuestion, Segment } from '../../types/science';
import { HUMAN_BODY_SEGMENT } from './humanBody';
import { UPCOMING_SEGMENTS } from './upcomingSegments';

export const LIVE_SEGMENTS: Segment[] = [HUMAN_BODY_SEGMENT];

export const ALL_SEGMENTS: Segment[] = [...LIVE_SEGMENTS, ...UPCOMING_SEGMENTS];

export function getSegmentById(segmentId: string): Segment | undefined {
  return ALL_SEGMENTS.find((s) => s.id === segmentId);
}

export function getAllLiveCards(): MemoryCardDef[] {
  return LIVE_SEGMENTS.flatMap((s) => s.lessons.flatMap((l) => l.memoryCards));
}

export function getAllLiveQuestions(): QuizQuestion[] {
  return LIVE_SEGMENTS.flatMap((s) => s.lessons.flatMap((l) => l.quiz));
}

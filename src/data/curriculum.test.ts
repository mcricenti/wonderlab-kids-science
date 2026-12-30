import { describe, expect, it } from 'vitest';
import { LIVE_SEGMENTS, SCIENCE_LIBRARY, UPCOMING_SEGMENTS, findLesson } from './segments';
import { STICKERS } from './stickers';
import { UNIT_LINKS, getLinkedLessons } from './unitLinks';
import { ASK_WHY_QUESTIONS, ASK_WHY_TOPICS } from './askWhy';
import type { AgeText } from '../types/science';

const newUnits = LIVE_SEGMENTS.filter((s) => s.id !== 'human-body');

function filled(t: AgeText | undefined) {
  expect(t).toBeDefined();
  expect(t!.little.trim().length).toBeGreaterThan(0);
  expect(t!.big.trim().length).toBeGreaterThan(0);
}

describe('new science units', () => {
  it('has every unit Mike asked for, live and off the coming-soon list', () => {
    expect(newUnits.map((s) => s.id)).toEqual([
      'space-solar-system',
      'oceans-marine-life',
      'dinosaurs-fossils',
      'rocks-volcanoes-earth',
      'tiny-life',
      'animal-superpowers',
      'extreme-earth',
      'brain-senses',
      'forces-motion-machines',
      'magnets-electricity',
      'light-sound-colors',
      'matter-kitchen-chemistry',
      'weather-water-sky',
      'plants-pollinators',
      'animals-habitats',
    ]);
    const upcomingIds = new Set(UPCOMING_SEGMENTS.map((s) => s.id));
    for (const s of LIVE_SEGMENTS) {
      expect(s.status).toBe('live');
      expect(upcomingIds.has(s.id)).toBe(false);
    }
  });

  it('gives every lesson 4 scenes, 4 cards, 4 quiz questions and a working lab, in both age modes', () => {
    for (const seg of newUnits) {
      expect(seg.lessons.length).toBeGreaterThanOrEqual(3);
      for (const lesson of seg.lessons) {
        expect(lesson.slides).toHaveLength(4);
        expect(lesson.memoryCards).toHaveLength(4);
        expect(lesson.quiz).toHaveLength(4);
        filled(lesson.subtitle);
        filled(lesson.labPrompt);
        for (const slide of lesson.slides) {
          filled(slide.title);
          filled(slide.narration);
          if (slide.tryItNow) filled(slide.tryItNow);
          if (slide.whoaFact) filled(slide.whoaFact);
        }
        for (const card of lesson.memoryCards) {
          expect(card.lessonId).toBe(lesson.id);
          expect(card.segmentId).toBe(seg.id);
          filled(card.factSummary);
        }
        expect(lesson.labId).toBe('explore');
        const lab = lesson.explore!;
        expect(lab.items.length).toBeGreaterThanOrEqual(4);
        const itemIds = new Set(lab.items.map((i) => i.id));
        expect(itemIds.size).toBe(lab.items.length);
        lab.items.forEach((i) => filled(i.fact));
        if (lab.sort) {
          expect(lab.sort.order.length).toBeGreaterThanOrEqual(3);
          expect(new Set(lab.sort.order).size).toBe(lab.sort.order.length);
          for (const id of lab.sort.order) expect(itemIds.has(id)).toBe(true);
        }
        // No outside photos or videos were added: none could be checked from here.
        expect(lesson.gallery).toHaveLength(0);
        expect(lesson.videos).toHaveLength(0);
      }
    }
  });

  it('keeps quiz choices valid and unique, one question per card', () => {
    const cardIds = new Set<string>();
    const questionIds = new Set<string>();
    for (const lesson of SCIENCE_LIBRARY.lessons) {
      for (const c of lesson.memoryCards) {
        expect(cardIds.has(c.id)).toBe(false);
        cardIds.add(c.id);
      }
    }
    for (const lesson of SCIENCE_LIBRARY.lessons) {
      const perCard = new Map<string, number>();
      for (const q of lesson.quiz) {
        expect(questionIds.has(q.id)).toBe(false);
        questionIds.add(q.id);
        expect(cardIds.has(q.cardId)).toBe(true);
        perCard.set(q.cardId, (perCard.get(q.cardId) ?? 0) + 1);
        expect(q.options.little).toHaveLength(3);
        expect(q.options.big).toHaveLength(4);
        expect(new Set(q.options.little).size).toBe(3);
        expect(new Set(q.options.big).size).toBe(4);
        expect(q.options.little[q.correctIndex.little]).toBeDefined();
        expect(q.options.big[q.correctIndex.big]).toBeDefined();
        filled(q.prompt);
        filled(q.hint);
        filled(q.explanation);
      }
      for (const c of lesson.memoryCards) expect(perCard.get(c.id)).toBe(1);
    }
  });

  it('uses unique lesson ids across all units', () => {
    const ids = SCIENCE_LIBRARY.lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has a sticker for every lesson and a master sticker for every new unit', () => {
    const stickerIds = new Set(STICKERS.map((s) => s.id));
    expect(stickerIds.size).toBe(STICKERS.length);
    const lessonStickers = new Set(
      STICKERS.flatMap((s) => (s.unlockCondition.type === 'lesson' ? [s.unlockCondition.lessonId] : []))
    );
    for (const lesson of SCIENCE_LIBRARY.lessons) expect(lessonStickers.has(lesson.id)).toBe(true);
    for (const seg of newUnits) expect(stickerIds.has(`stk-master-${seg.id}`)).toBe(true);
  });
});

describe('unit links', () => {
  it('only links real lessons from two different units', () => {
    for (const link of UNIT_LINKS) {
      const a = findLesson(link.a);
      const b = findLesson(link.b);
      expect(a, link.a).toBeDefined();
      expect(b, link.b).toBeDefined();
      expect(a!.segment.id).not.toBe(b!.segment.id);
      filled(link.bridge);
    }
  });

  it('names a real memory card in each lesson for the warm-up', () => {
    for (const link of UNIT_LINKS) {
      expect(findLesson(link.a)!.lesson.memoryCards.map((c) => c.id)).toContain(link.aCard);
      expect(findLesson(link.b)!.lesson.memoryCards.map((c) => c.id)).toContain(link.bCard);
    }
    expect(getLinkedLessons('sp-gravity').map((l) => l.cardId)).toContain('card-musc-pull');
  });

  it('works in both directions and reaches every unit', () => {
    expect(getLinkedLessons('hb-skeleton').map((l) => l.lesson.id)).toContain('sp-gravity');
    expect(getLinkedLessons('sp-gravity').map((l) => l.lesson.id)).toContain('hb-skeleton');
    const linkedUnits = new Set(
      UNIT_LINKS.flatMap((l) => [findLesson(l.a)!.segment.id, findLesson(l.b)!.segment.id])
    );
    for (const seg of LIVE_SEGMENTS) expect(linkedUnits.has(seg.id)).toBe(true);
  });
});

describe('Ask Why questions', () => {
  it('has unique questions with answers in parts for both ages', () => {
    const ids = ASK_WHY_QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ASK_WHY_QUESTIONS.length).toBeGreaterThanOrEqual(20);
    const topics = new Set(ASK_WHY_TOPICS.map((t) => t.id));
    for (const q of ASK_WHY_QUESTIONS) {
      expect(topics.has(q.topic)).toBe(true);
      filled(q.question);
      expect(q.answer.length).toBeGreaterThanOrEqual(2);
      q.answer.forEach(filled);
      if (q.tryThis) filled(q.tryThis);
      if (q.relatedLessonId) expect(findLesson(q.relatedLessonId), q.relatedLessonId).toBeDefined();
    }
    for (const t of topics) expect(ASK_WHY_QUESTIONS.some((q) => q.topic === t)).toBe(true);
  });
});

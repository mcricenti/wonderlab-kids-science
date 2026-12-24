// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LessonFlow } from '../components/LessonFlow';
import { LIVE_SEGMENTS, SCIENCE_LIBRARY } from '../data/segments';
import { writeAboutItUrl } from '../data/writeAboutIt';
import { createDefaultState } from '../engine/storage';

// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));
vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

afterEach(() => cleanup());

describe('Write about it', () => {
  it('links every lesson to its RootSprout topic', () => {
    for (const lesson of SCIENCE_LIBRARY.lessons) {
      const url = new URL(writeAboutItUrl(lesson));
      expect(url.origin).toBe('https://kids-ela.mcricenti.workers.dev');
      // The shape RootSprout accepts
      expect(url.searchParams.get('write')).toMatch(/^wl-[a-z0-9-]{1,60}$/);
      expect(url.searchParams.get('topic')).toBe(lesson.title);
    }
  });

  it('shows the button when a lesson is finished', () => {
    const state = createDefaultState();
    const kid = state.profiles[0];
    const lesson = LIVE_SEGMENTS[1].lessons[0];
    render(
      <LessonFlow
        lesson={lesson}
        profile={kid}
        warmUpQuestions={[]}
        enableBonusVideos={false}
        stickers={[]}
        onRecordCardReview={() => {}}
        onCompleteLesson={() => []}
        onExit={() => {}}
      />
    );
    expect(screen.queryByRole('link', { name: /Write about it/ })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Brain Boost/ }));
    for (const [i, q] of lesson.quiz.entries()) {
      fireEvent.click(screen.getByRole('button', { name: /I said it/ }));
      fireEvent.click(screen.getByRole('button', { name: q.options[kid.ageGroup][q.correctIndex[kid.ageGroup]] }));
      fireEvent.click(screen.getByRole('button', { name: i < lesson.quiz.length - 1 ? /Next Question/ : /Finish!/ }));
    }
    const link = screen.getByRole('link', { name: /Write about it/ });
    expect(link.getAttribute('href')).toBe(writeAboutItUrl(lesson));
    expect(link.getAttribute('target')).toBe('_blank');
  });
});

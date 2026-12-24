// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonFlow } from '../components/LessonFlow';
import { findLesson } from '../data/segments';
import { SIM_QUESTIONS, getSimQuestion } from '../data/simQuestions';
import { SIMULATIONS } from '../components/visuals/sims';
import { THINK_MS } from '../engine/recall';
import { SETTLE_MS } from '../components/visuals/sims/SimPlayer';
import type { KidProfile } from '../types/science';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

const kid = {
  id: 'k',
  name: 'Kid',
  age: 8,
  ageGroup: 'big',
  avatar: '🦊',
  autoReadAloud: false,
  stars: 0,
  streakDays: 0,
  lastActiveDate: null,
  completedLessonIds: [],
  unlockedStickerIds: [],
  cardProgress: {},
  dailyLogs: {},
} satisfies KidProfile;

function openLab(lessonId: string) {
  render(
    <LessonFlow
      lesson={findLesson(lessonId)!.lesson}
      profile={kid}
      warmUpQuestions={[]}
      enableBonusVideos={false}
      stickers={[]}
      onRecordCardReview={() => {}}
      onCompleteLesson={() => []}
      onExit={() => {}}
    />
  );
  fireEvent.click(screen.getByRole('button', { name: /Science Lab/ }));
}

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('Science Lab tabs', () => {
  it('opens on the simulation and keeps its progress while the board is open', () => {
    openLab('oc-zones');
    expect(screen.getByRole('tab', { name: /Simulation/ }).getAttribute('aria-selected')).toBe('true');
    fireEvent.change(screen.getByRole('slider', { name: 'Dive down' }), { target: { value: '9' } });
    act(() => void vi.advanceTimersByTime(SETTLE_MS + 50));
    expect(screen.getByText('Missions: 1 of 3')).toBeTruthy();

    fireEvent.click(screen.getByRole('tab', { name: /Discovery Board/ }));
    expect(screen.queryByRole('slider', { name: 'Dive down' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Discover Twilight Zone' }));

    fireEvent.click(screen.getByRole('tab', { name: /Simulation/ }));
    expect((screen.getByRole('slider', { name: 'Dive down' }) as HTMLInputElement).value).toBe('9');
    expect(screen.getByText('Missions: 1 of 3')).toBeTruthy();
  });

  it('adds the joint workshop beside the real skeleton photos, and leaves other body labs alone', () => {
    openLab('hb-skeleton');
    expect(screen.getByRole('tab', { name: /Explore/ })).toBeTruthy();
    cleanup();
    openLab('hb-heart');
    expect(screen.queryByRole('tab')).toBeNull();
    expect(screen.getByRole('button', { name: /Squeeze Ventricles/ })).toBeTruthy();
  });

  it('ends a finished simulation with one question from memory, then points to the board', () => {
    openLab('oc-zones');
    const settle = () => act(() => void vi.advanceTimersByTime(SETTLE_MS + 50));
    const dive = (value: string) => {
      fireEvent.change(screen.getByRole('slider', { name: 'Dive down' }), { target: { value } });
      settle();
    };
    dive('9');
    expect(screen.queryByRole('button', { name: /One question from memory/ })).toBeNull();
    dive('14');
    fireEvent.click(screen.getByRole('button', { name: /On$/ }));
    settle();
    expect(screen.queryByRole('button', { name: /All missions done/ })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /One question from memory/ }));
    // The picture is put away while they remember.
    expect(screen.queryByRole('slider', { name: 'Dive down' })).toBeNull();
    const q = getSimQuestion('oc-zones')!;
    expect(screen.getByRole('heading', { name: q.prompt.big })).toBeTruthy();
    act(() => void vi.advanceTimersByTime(THINK_MS));
    fireEvent.click(screen.getByRole('button', { name: /I said it out loud/ }));
    fireEvent.click(screen.getByRole('button', { name: q.options.big[0] }));
    fireEvent.click(screen.getByRole('button', { name: /Done!/ }));
    expect(screen.getByRole('slider', { name: 'Dive down' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /All missions done/ })).toBeTruthy();
  });

  it('has one complete question for every simulation', () => {
    expect(Object.keys(SIM_QUESTIONS).sort()).toEqual(SIMULATIONS.map((s) => s.lessonId).sort());
    for (const id of Object.keys(SIM_QUESTIONS)) {
      const q = getSimQuestion(id)!;
      expect(new Set(q.options.little).size, id).toBe(3);
      expect(new Set(q.options.big).size, id).toBe(4);
      for (const age of ['little', 'big'] as const) {
        for (const text of [q.prompt[age], q.hint[age], q.explanation[age]]) expect(text.trim()).toBeTruthy();
      }
    }
  });
});

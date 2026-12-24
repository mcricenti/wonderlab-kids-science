// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LessonFlow } from '../components/LessonFlow';
import { findLesson } from '../data/segments';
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
});

// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LIVE_SEGMENTS } from '../data/segments';

const speak = vi.fn();
vi.mock('../engine/audio', async (orig) => ({
  ...(await orig<typeof import('../engine/audio')>()),
  speak: (...args: unknown[]) => speak(...args),
}));

// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));

const { QuizCard } = await import('../components/QuizCard');

describe('read-aloud for the new units', () => {
  afterEach(() => {
    cleanup();
    speak.mockReset();
  });

  it('reads the question first, then every choice once the child has answered aloud', () => {
    const q = LIVE_SEGMENTS.find((s) => s.id === 'oceans-marine-life')!.lessons[0].quiz[0];
    render(
      <QuizCard question={q} ageGroup="little" autoReadAloud onAnswered={() => {}} onNext={() => {}} isLast={false} />
    );
    const spokenSoFar = () => speak.mock.calls.map((c) => String(c[0])).join(' ');
    expect(spokenSoFar()).toContain(q.prompt.little);
    for (const choice of q.options.little) {
      expect(spokenSoFar()).not.toContain(choice);
      expect(screen.queryByRole('button', { name: choice })).toBeNull();
    }
    fireEvent.click(screen.getByRole('button', { name: /I said it!/ }));
    const spoken = spokenSoFar();
    for (const choice of q.options.little) expect(spoken).toContain(choice);
  });
});

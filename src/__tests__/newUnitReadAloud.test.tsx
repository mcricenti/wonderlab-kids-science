// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { LIVE_SEGMENTS } from '../data/segments';

const speak = vi.fn();
vi.mock('../engine/audio', async (orig) => ({
  ...(await orig<typeof import('../engine/audio')>()),
  speak: (...args: unknown[]) => speak(...args),
}));

const { QuizCard } = await import('../components/QuizCard');

describe('read-aloud for the new units', () => {
  afterEach(() => {
    cleanup();
    speak.mockReset();
  });

  it('reads every answer choice aloud to a little explorer', () => {
    const q = LIVE_SEGMENTS.find((s) => s.id === 'oceans-marine-life')!.lessons[0].quiz[0];
    render(
      <QuizCard question={q} ageGroup="little" autoReadAloud onAnswered={() => {}} onNext={() => {}} isLast={false} />
    );
    const spoken = speak.mock.calls.map((c) => String(c[0])).join(' ');
    expect(spoken).toContain(q.prompt.little);
    for (const choice of q.options.little) expect(spoken).toContain(choice);
  });
});

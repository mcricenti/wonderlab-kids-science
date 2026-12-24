// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { LIVE_SEGMENTS } from '../data/segments';
import { ASK_WHY_QUESTIONS } from '../data/askWhy';
import { STORAGE_KEY } from '../engine/storage';

// jsdom has no canvas, so the celebration confetti is stubbed out.
vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

// No thinking pause in tests: the "I said it" button is there right away.
vi.mock('../engine/recall', async (orig) => ({
  ...(await orig<typeof import('../engine/recall')>()),
  THINK_MS: 0,
}));

const space = LIVE_SEGMENTS.find((s) => s.id === 'space-solar-system')!;
const allQuestions = LIVE_SEGMENTS.flatMap((s) => s.lessons.flatMap((l) => l.quiz));

function answerShownQuestionCorrectly() {
  const heading = screen.getAllByRole('heading', { level: 3 }).find((h) =>
    allQuestions.some((q) => q.prompt.big === h.textContent)
  );
  expect(heading).toBeDefined();
  const q = allQuestions.find((x) => x.prompt.big === heading!.textContent)!;
  fireEvent.click(screen.getByRole('button', { name: /I said it out loud/ }));
  fireEvent.click(screen.getByRole('button', { name: q.options.big[q.correctIndex.big] }));
}

describe('new units in the app', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  });
  afterEach(() => cleanup());

  it('picks the Space unit, runs its lab and quiz, then follows a unit link', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Space & Our Solar System/ }));
    expect(screen.getByText(/Space & Our Solar System Adventure Path/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Start Today’s Mission/ }));
    const sun = space.lessons[0];
    expect(screen.getAllByText(sun.slides[0].title.big).length).toBeGreaterThan(0);

    // The unit choice is remembered for this kid.
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
    expect(saved.profiles.find((p: { id: string }) => p.id === saved.activeProfileId).activeSegmentId).toBe(
      'space-solar-system'
    );

    fireEvent.click(screen.getByRole('button', { name: /Science Lab/ }));
    // The simulation opens first; the tap-to-discover board is one tab over.
    fireEvent.click(screen.getByRole('tab', { name: /Discovery Board/ }));
    const lab = sun.explore!;
    for (const item of lab.items) fireEvent.click(screen.getByRole('button', { name: `Discover ${item.name}` }));
    // A wrong pick doesn't count.
    fireEvent.click(screen.getByRole('button', { name: `Place ${lab.items.find((i) => i.id === lab.sort!.order[1])!.name}` }));
    expect(screen.queryByText(/Perfect order!/)).toBeNull();
    for (const id of lab.sort!.order) {
      fireEvent.click(screen.getByRole('button', { name: `Place ${lab.items.find((i) => i.id === id)!.name}` }));
    }
    expect(screen.getByText(/Perfect order!/)).toBeTruthy();
    expect(screen.getByText(/Lab Complete!/)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Start Brain Boost Quiz/ }));
    for (let i = 0; i < 4; i++) {
      answerShownQuestionCorrectly();
      fireEvent.click(screen.getByRole('button', { name: i < 3 ? /Next Question/ : /Finish!/ }));
    }

    expect(screen.getByText(/Connect the Units!/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Explore Earth’s Hidden Layers/ }));
    const layers = LIVE_SEGMENTS.find((s) => s.id === 'rocks-volcanoes-earth')!.lessons[0];
    expect(screen.getAllByText(layers.slides[0].title.big).length).toBeGreaterThan(0);
  });

  it('opens an Ask Why question, reveals it part by part, and remembers it', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Ask Why' }));
    const q = ASK_WHY_QUESTIONS.find((x) => x.id === 'why-sky-blue')!;
    fireEvent.click(screen.getByRole('button', { name: new RegExp(q.question.big) }));
    expect(screen.getByText(q.answer[0].big)).toBeTruthy();
    expect(screen.queryByText(q.answer[1].big)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Tell Me More/ }));
    fireEvent.click(screen.getByRole('button', { name: /Tell Me More/ }));
    expect(screen.getByText(q.answer[2].big)).toBeTruthy();
    expect(screen.getByText(q.tryThis!.big)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /More Questions/ }));
    expect(screen.getByText(new RegExp(`Explored 1 of ${ASK_WHY_QUESTIONS.length}`))).toBeTruthy();
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY)!);
    const kid = saved.profiles.find((p: { id: string }) => p.id === saved.activeProfileId);
    expect(kid.askWhySeenIds).toEqual(['why-sky-blue']);
  });
});

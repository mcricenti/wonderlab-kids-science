// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { QuizCard } from '../components/QuizCard';
import { MiniShowPlayer } from '../components/MiniShowPlayer';
import { LIVE_SEGMENTS } from '../data/segments';
import { getStepQuestions } from '../data/lessonSteps';
import { THINK_MS } from '../engine/recall';
import { createStarterProfiles } from '../engine/storage';
import type { AgeGroup, QuizQuestion } from '../types/science';

const planets = LIVE_SEGMENTS.find((s) => s.id === 'space-solar-system')!.lessons[1];
const jupiter = planets.quiz.find((q) => q.cardId === 'sp-planets-c-jupiter')!;

const think = () => act(() => void vi.advanceTimersByTime(THINK_MS));

function showCard(question: QuizQuestion, ageGroup: AgeGroup, practice = false) {
  const onAnswered = vi.fn();
  const onNext = vi.fn();
  render(
    <QuizCard question={question} ageGroup={ageGroup} autoReadAloud={false} practice={practice}
      onAnswered={onAnswered} onNext={onNext} isLast={false} />
  );
  return { onAnswered, onNext };
}

function typeAnswer(text: string) {
  fireEvent.change(screen.getByLabelText('Type your answer'), { target: { value: text } });
  fireEvent.click(screen.getByRole('button', { name: 'Check It' }));
}

describe('answer before you see the choices', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('gives a 5-year-old thinking time, then a big "I said it" button, and no typing', () => {
    const { onAnswered } = showCard(jupiter, 'little');
    expect(screen.queryByLabelText('Type your answer')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Jupiter' })).toBeNull();
    expect(screen.queryByRole('button', { name: /I said it/ })).toBeNull();
    think();
    fireEvent.click(screen.getByRole('button', { name: /I said it/ }));
    expect(onAnswered).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Jupiter' }));
    expect(onAnswered).toHaveBeenCalledWith(jupiter.cardId, true);
  });

  it('accepts a clearly right typed answer without showing the choices', () => {
    const { onAnswered } = showCard(jupiter, 'big');
    typeAnswer('jupitor');
    expect(onAnswered).toHaveBeenCalledWith(jupiter.cardId, true);
    expect(screen.getByText(/You remembered it all by yourself: Jupiter/)).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Saturn' })).toBeNull();
  });

  it('takes "206" for "206 bones", and shows the choices for a wrong number', () => {
    const bones = LIVE_SEGMENTS.flatMap((s) => s.lessons)
      .flatMap((l) => l.quiz)
      .find((q) => q.cardId === 'card-skel-count')!;
    const wrong = showCard(bones, 'big');
    typeAnswer('106');
    expect(wrong.onAnswered).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '206 bones' })).toBeTruthy();
    cleanup();

    const right = showCard(bones, 'big');
    typeAnswer('206');
    expect(right.onAnswered).toHaveBeenCalledWith('card-skel-count', true);
    expect(screen.queryByRole('button', { name: '106 bones' })).toBeNull();
  });

  it('shows the choices, with no penalty, when a typed answer is not a clear match', () => {
    const { onAnswered } = showCard(jupiter, 'big');
    typeAnswer('the giant one');
    expect(onAnswered).not.toHaveBeenCalled();
    expect(screen.getByText(/You wrote “the giant one”/)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Jupiter' }));
    expect(onAnswered).toHaveBeenCalledWith(jupiter.cardId, true);
  });

  it('still counts a wrong pick as needing a retry', () => {
    const { onAnswered } = showCard(jupiter, 'big');
    think();
    fireEvent.click(screen.getByRole('button', { name: /Not sure yet/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Saturn' }));
    fireEvent.click(screen.getByRole('button', { name: 'Jupiter' }));
    expect(onAnswered).toHaveBeenCalledTimes(1);
    expect(onAnswered).toHaveBeenCalledWith(jupiter.cardId, false);
  });

  it('plants nothing in the Memory Garden for a practice question', () => {
    const { onNext } = showCard(jupiter, 'big', true);
    typeAnswer('Jupiter');
    expect(screen.queryByText(/Memory Garden/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Next Question/ }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

describe('one idea, one try, then the next idea', () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('puts each scene away for a question before the next scene, all the way to the lab', () => {
    const steps = getStepQuestions(planets, createStarterProfiles()[1]);
    const onFinishShow = vi.fn();
    render(
      <MiniShowPlayer lesson={planets} ageGroup="big" autoReadAloud={false} enableBonusVideos={false}
        stepQuestions={steps} onFinishShow={onFinishShow} />
    );
    planets.slides.forEach((slide, i) => {
      expect(screen.getByRole('heading', { name: slide.title.big })).toBeTruthy();
      fireEvent.click(screen.getByRole('button', { name: /My Turn!/ }));
      expect(screen.queryByText(slide.narration.big)).toBeNull();
      const q = steps[i];
      expect(screen.getByRole('heading', { name: q.prompt.big })).toBeTruthy();

      if (i === 0) {
        // They can go back for another look, then try again.
        fireEvent.click(screen.getByRole('button', { name: /Look Again/ }));
        expect(screen.getByText(slide.narration.big)).toBeTruthy();
        fireEvent.click(screen.getByRole('button', { name: /My Turn!/ }));
      }
      think();
      fireEvent.click(screen.getByRole('button', { name: /I said it out loud/ }));
      fireEvent.click(screen.getByRole('button', { name: q.options.big[q.correctIndex.big] }));
      expect(onFinishShow).not.toHaveBeenCalled();
      fireEvent.click(screen.getByRole('button', { name: i < 3 ? /Next Idea/ : /Try the Hands-On Lab/ }));
    });
    expect(onFinishShow).toHaveBeenCalledTimes(1);
    expect(onFinishShow).toHaveBeenCalledWith(true);
  });

  it('does not count the show as watched when a child jumps ahead with the dots', () => {
    const steps = getStepQuestions(planets, createStarterProfiles()[1]);
    const onFinishShow = vi.fn();
    render(
      <MiniShowPlayer lesson={planets} ageGroup="big" autoReadAloud={false} enableBonusVideos={false}
        stepQuestions={steps} onFinishShow={onFinishShow} />
    );
    // Tapping through every dot isn't watching either.
    for (const n of [2, 3, 4]) fireEvent.click(screen.getByRole('button', { name: `Slide ${n}` }));
    fireEvent.click(screen.getByRole('button', { name: /My Turn!/ }));
    think();
    fireEvent.click(screen.getByRole('button', { name: /I said it out loud/ }));
    fireEvent.click(screen.getByRole('button', { name: steps[3].options.big[steps[3].correctIndex.big] }));
    fireEvent.click(screen.getByRole('button', { name: /Try the Hands-On Lab/ }));
    expect(onFinishShow).toHaveBeenCalledTimes(1);
    expect(onFinishShow).toHaveBeenCalledWith(false);
  });
});

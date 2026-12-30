import React, { useEffect, useMemo, useState } from 'react';
import { Volume2, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AgeGroup, CardProgress, QuizQuestion } from '../types/science';
import { BOX_META, daysUntilReview, reviewCard, shuffleOptions } from '../engine/spacedRepetition';
import { THINK_MS, isClearlyRight } from '../engine/recall';
import { starsForAnswer } from '../engine/stars';
import { playCorrect, playTap, playTryAgain, speak, stopSpeaking, unlockAudio } from '../engine/audio';

interface QuizCardProps {
  question: QuizQuestion;
  ageGroup: AgeGroup;
  autoReadAloud: boolean;
  existingProgress?: CardProgress;
  badgeLabel?: string;
  onAnswered: (cardId: string, firstTryCorrect: boolean) => void;
  onNext: () => void;
  isLast: boolean;
  /** A quick try during a lesson: nothing is scored or planted in the Memory Garden */
  practice?: boolean;
  /** Stars for a first-try answer to a practice question (none unless set) */
  practiceStars?: number;
  /** Replaces "Next Question" / "Finish!" on the last button */
  nextLabel?: string;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  ageGroup,
  autoReadAloud,
  existingProgress,
  badgeLabel,
  onAnswered,
  onNext,
  isLast,
  practice = false,
  practiceStars = 0,
  nextLabel,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hadMistake, setHadMistake] = useState(false);
  const [solved, setSolved] = useState(false);
  const [achieved, setAchieved] = useState<CardProgress | null>(null);
  const [starsWon, setStarsWon] = useState(0);
  const [showHint, setShowHint] = useState(false);
  // Every question starts from memory: the choices stay hidden until the child has
  // said, typed, or at least looked for an answer.
  const [showChoices, setShowChoices] = useState(false);
  const [canReveal, setCanReveal] = useState(THINK_MS === 0);
  const [typed, setTyped] = useState('');
  const [typedTry, setTypedTry] = useState<string | null>(null);
  const isLittle = ageGroup === 'little';

  // Shuffle the choices once per question so the right answer isn't always in the same spot.
  const { options, correctIndex: correctIdx } = useMemo(
    () => shuffleOptions(question.options[ageGroup], question.correctIndex[ageGroup]),
    [question, ageGroup]
  );

  const choicesSentence =
    options.length > 1
      ? `Is it: ${options.slice(0, -1).join('? ')}? Or ${options[options.length - 1]}?`
      : options.join('');
  const recallSentence = isLittle
    ? `${question.prompt.little} Say your answer out loud!`
    : `${question.prompt.big} Try to answer from memory first.`;

  useEffect(() => {
    setSelectedIdx(null);
    setHadMistake(false);
    setSolved(false);
    setAchieved(null);
    setStarsWon(0);
    setShowHint(false);
    setShowChoices(false);
    setCanReveal(THINK_MS === 0);
    setTyped('');
    setTypedTry(null);

    if (autoReadAloud) speak(recallSentence, { rate: isLittle ? 0.92 : 0.98 });
    const think = window.setTimeout(() => setCanReveal(true), THINK_MS);
    return () => {
      window.clearTimeout(think);
      stopSpeaking();
    };
    // recallSentence comes from question + ageGroup, which are already listed here.
  }, [question, ageGroup, autoReadAloud]);

  const revealChoices = (said: boolean) => {
    unlockAudio();
    playTap();
    setShowChoices(true);
    if (autoReadAloud) {
      // Pre-readers can't read the buttons, so the choices are read aloud too.
      const lead = said ? 'Which one is like your answer?' : 'That’s okay! Let’s look together.';
      speak(`${lead} ${choicesSentence}`, { rate: isLittle ? 0.92 : 0.98 });
    }
  };

  const finish = (firstTry: boolean) => {
    playCorrect();
    if (practice) {
      setStarsWon(firstTry ? practiceStars : 0);
    } else {
      setStarsWon(starsForAnswer(existingProgress, firstTry));
      // Preview with the same rule the app saves, so the badge always matches the garden.
      setAchieved(reviewCard(existingProgress, question.cardId, firstTry));
    }
    setSolved(true);
    onAnswered(question.cardId, firstTry);
    speak(question.explanation[ageGroup], { rate: 0.98 });
  };

  const handleTyped = (e: React.FormEvent) => {
    e.preventDefault();
    const answer = typed.trim();
    if (!answer || solved || showChoices) return;
    unlockAudio();
    const wrong = options.filter((_, i) => i !== correctIdx);
    setTypedTry(answer);
    if (isClearlyRight(answer, options[correctIdx], wrong, question.prompt[ageGroup])) {
      finish(true);
    } else {
      // Not a clear match, which may just be spelling or different words. No penalty:
      // the child compares it with the choices.
      revealChoices(true);
    }
  };

  const handleChoose = (idx: number) => {
    if (solved) return;
    setSelectedIdx(idx);

    if (idx === correctIdx) {
      finish(!hadMistake);
    } else {
      playTryAgain();
      setHadMistake(true);
      setShowHint(true);
      speak(`Almost! Here is a hint: ${question.hint[ageGroup]}`, { rate: 0.95 });
    }
  };

  const boxMeta = achieved ? BOX_META[achieved.box] : null;
  const nextDays = achieved ? daysUntilReview(achieved) : 1;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border-4 border-indigo-200 shadow-lg space-y-5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-display font-bold text-xs sm:text-sm">
          {badgeLabel ?? '🧠 Brain Boost Quiz'}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              playTap();
              speak(showChoices ? `${question.prompt[ageGroup]} ${choicesSentence}` : recallSentence, {
                rate: isLittle ? 0.9 : 0.98,
              });
            }}
            className="btn-chunky px-3 py-1.5 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm flex items-center gap-1.5"
          >
            <Volume2 className="w-4 h-4" /> Read Question
          </button>
          {!solved && (
            <button
              type="button"
              onClick={() => {
                playTap();
                setShowHint((h) => !h);
              }}
              className="btn-chunky px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-sm flex items-center gap-1"
            >
              <Lightbulb className="w-4 h-4" /> Hint
            </button>
          )}
        </div>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
        {question.prompt[ageGroup]}
      </h3>

      {showHint && !solved && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3.5 text-amber-950 font-bold text-sm sm:text-base">
          💡 Hint: {question.hint[ageGroup]}
        </div>
      )}

      {!showChoices && !solved && (
        <div className="bg-violet-50 border-2 border-violet-200 rounded-2xl p-4 space-y-3">
          <p className="font-display font-bold text-violet-950 text-lg sm:text-xl">
            {isLittle ? '🗣️ Say your answer out loud!' : '🧠 Answer from memory first'}
          </p>

          {!isLittle && (
            <form onSubmit={handleTyped} className="flex flex-wrap gap-2">
              <input
                type="text"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                aria-label="Type your answer"
                placeholder="Type your answer"
                autoComplete="off"
                maxLength={120}
                className="flex-1 min-w-[200px] min-h-[52px] px-4 rounded-2xl border-2 border-violet-300 bg-white font-bold text-lg text-slate-900"
              />
              <button
                type="submit"
                disabled={!typed.trim()}
                className="btn-chunky min-h-[52px] px-5 rounded-2xl bg-violet-500 text-white font-display font-bold text-lg border-b-4 border-violet-700 disabled:opacity-40"
              >
                Check It
              </button>
            </form>
          )}

          {canReveal ? (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => revealChoices(true)}
                className={`btn-chunky min-h-[52px] px-5 py-3 rounded-2xl font-display font-bold border-b-4 ${
                  isLittle
                    ? 'flex-1 text-xl bg-emerald-500 text-white border-emerald-700'
                    : 'text-base bg-white text-violet-900 border-2 border-violet-200'
                }`}
              >
                {isLittle ? '👍 I said it!' : '🗣️ I said it out loud'}
              </button>
              <button
                type="button"
                onClick={() => revealChoices(false)}
                className="btn-chunky min-h-[52px] px-5 py-3 rounded-2xl font-display font-bold text-base bg-white text-slate-700 border-2 border-b-4 border-slate-200"
              >
                🤔 Not sure yet
              </button>
            </div>
          ) : (
            <p className="min-h-[52px] flex items-center font-bold text-violet-800 animate-pulse">
              💭 Think, think, think...
            </p>
          )}
        </div>
      )}

      {typedTry && showChoices && !solved && (
        <p className="font-bold text-violet-950 bg-violet-50 border-2 border-violet-200 rounded-2xl p-3.5">
          ✍️ You wrote “{typedTry}”. Which choice is closest?
        </p>
      )}
      {!showChoices && solved && (
        <p className="font-bold text-emerald-950 bg-white border-2 border-emerald-300 rounded-2xl p-3.5 flex items-center gap-2">
          <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-600" />
          You remembered it all by yourself: {options[correctIdx]}
        </p>
      )}

      {showChoices && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const isCorrect = idx === correctIdx;

            let btnClass =
              'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-sky-300 text-slate-800';
            if (solved && isCorrect) {
              btnClass = 'bg-emerald-500 border-emerald-700 text-white shadow-md scale-[1.01]';
            } else if (isSelected && !isCorrect) {
              btnClass = 'bg-rose-100 border-rose-400 text-rose-900';
            }

            return (
              <div key={opt} className="flex items-stretch gap-2">
                <button
                  type="button"
                  onClick={() => handleChoose(idx)}
                  disabled={solved}
                  className={`btn-chunky flex-1 text-left p-4 rounded-2xl border-2 font-bold text-base sm:text-lg transition flex items-center justify-between gap-2 ${btnClass}`}
                >
                  <span>{opt}</span>
                  {solved && isCorrect && <CheckCircle2 className="w-6 h-6 shrink-0" />}
                </button>
                {isLittle && (
                  <button
                    type="button"
                    aria-label={`Hear: ${opt}`}
                    onClick={() => {
                      unlockAudio();
                      playTap();
                      speak(opt, { rate: 0.92 });
                    }}
                    className="btn-chunky px-3 rounded-2xl border-2 border-sky-200 bg-sky-50 text-sky-800 flex items-center"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {solved && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-3">
          <p className="font-bold text-emerald-950 text-base sm:text-lg">
            🎉 {question.explanation[ageGroup]}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {starsWon > 0 && (
              <div className="px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 font-display font-bold text-amber-950">
                ⭐ +{starsWon}
              </div>
            )}
            {boxMeta && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-sm font-extrabold text-slate-700">
                <span>{boxMeta.emoji}</span>
                <span>
                  Memory Garden: <strong>{boxMeta.label}</strong> • Next review in{' '}
                  <strong>{nextDays} day{nextDays > 1 ? 's' : ''}</strong>!
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                playTap();
                stopSpeaking();
                onNext();
              }}
              className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-lg border-b-4 border-emerald-700 flex items-center gap-2 ml-auto"
            >
              {nextLabel ?? (isLast ? 'Finish!' : 'Next Question')} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

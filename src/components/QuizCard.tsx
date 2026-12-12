import React, { useEffect, useState } from 'react';
import { Volume2, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AgeGroup, CardProgress, MasteryBox, QuizQuestion } from '../types/science';
import { BOX_INTERVAL_DAYS, BOX_META } from '../engine/spacedRepetition';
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
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hadMistake, setHadMistake] = useState(false);
  const [solved, setSolved] = useState(false);
  const [achievedBox, setAchievedBox] = useState<MasteryBox | null>(null);
  const [showHint, setShowHint] = useState(false);

  const options = question.options[ageGroup];
  const correctIdx = question.correctIndex[ageGroup];

  useEffect(() => {
    setSelectedIdx(null);
    setHadMistake(false);
    setSolved(false);
    setAchievedBox(null);
    setShowHint(false);

    if (autoReadAloud) {
      speak(question.prompt[ageGroup], { rate: ageGroup === 'little' ? 0.92 : 0.98 });
    }
    return () => stopSpeaking();
  }, [question, ageGroup, autoReadAloud]);

  const handleChoose = (idx: number) => {
    if (solved) return;
    setSelectedIdx(idx);

    if (idx === correctIdx) {
      playCorrect();
      const firstTry = !hadMistake;
      const prevBox = existingProgress?.box ?? 0;
      const nextBox: MasteryBox = firstTry
        ? ((prevBox === 0 ? 2 : Math.min(5, prevBox + 1)) as MasteryBox)
        : 1;
      setAchievedBox(nextBox);
      setSolved(true);
      onAnswered(question.cardId, firstTry);
      speak(question.explanation[ageGroup], { rate: 0.98 });
    } else {
      playTryAgain();
      setHadMistake(true);
      setShowHint(true);
      speak(`Almost! Here is a hint: ${question.hint[ageGroup]}`, { rate: 0.95 });
    }
  };

  const boxMeta = achievedBox ? BOX_META[achievedBox] : null;
  const nextDays = achievedBox ? BOX_INTERVAL_DAYS[achievedBox] : 1;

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
              speak(
                `${question.prompt[ageGroup]}. Choices: ${options.join(', ')}`,
                { rate: ageGroup === 'little' ? 0.9 : 0.98 }
              );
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
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(idx)}
              disabled={solved}
              className={`btn-chunky text-left p-4 rounded-2xl border-2 font-bold text-base sm:text-lg transition flex items-center justify-between gap-2 ${btnClass}`}
            >
              <span>{opt}</span>
              {solved && isCorrect && <CheckCircle2 className="w-6 h-6 shrink-0" />}
            </button>
          );
        })}
      </div>

      {solved && (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-3">
          <p className="font-bold text-emerald-950 text-base sm:text-lg">
            🎉 {question.explanation[ageGroup]}
          </p>
          {boxMeta && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-sm font-extrabold text-slate-700">
                <span>{boxMeta.emoji}</span>
                <span>
                  Memory Garden: <strong>{boxMeta.label}</strong> • Next review in{' '}
                  <strong>{nextDays} day{nextDays > 1 ? 's' : ''}</strong>!
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  stopSpeaking();
                  onNext();
                }}
                className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-lg border-b-4 border-emerald-700 flex items-center gap-2 ml-auto"
              >
                {isLast ? 'Finish!' : 'Next Question'} <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

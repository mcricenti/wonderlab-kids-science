import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, Sparkles } from 'lucide-react';
import type { KidProfile, MasteryBox, QuizQuestion, Segment } from '../types/science';
import {
  BOX_META,
  calculateSegmentMastery,
  getAllCardsFromSegment,
  getDueCards,
  getQuestionsForCards,
  getSecondTryQuestions,
  pickPracticeCards,
} from '../engine/spacedRepetition';
import { starsForAnswer, starsForSecondTry } from '../engine/stars';
import { QuizCard } from './QuizCard';
import { playFanfare, playTap, speak, stopSpeaking } from '../engine/audio';

interface ReviewHubProps {
  profile: KidProfile;
  segment: Segment;
  /** Today's catch-up questions, when the daily mission opened this screen to start on them */
  startQuestions?: QuizQuestion[];
  /** Saves the answer, and the stars it earned, right away */
  onRecordCardReview: (cardId: string, firstTryCorrect: boolean, starsEarned: number) => void;
  /** `starsEarned` is on top of the stars already saved with each answer */
  onFinishReviewSession: (cardsReviewed: number, starsEarned: number) => void;
  onBack: () => void;
}

export const ReviewHub: React.FC<ReviewHubProps> = ({
  profile,
  segment,
  startQuestions = [],
  onRecordCardReview,
  onFinishReviewSession,
  onBack,
}) => {
  const now = Date.now();
  const dueCards = getDueCards(profile, segment, now);
  const allCards = getAllCardsFromSegment(segment);
  const mastery = calculateSegmentMastery(profile, segment);

  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>(() => startQuestions);
  // Facts missed in this session come back once more at the end, asked another way.
  const [missed, setMissed] = useState<{ cardId: string; stars: number }[]>([]);
  const [retryQuestions, setRetryQuestions] = useState<QuizQuestion[]>([]);
  const [secondTryStars, setSecondTryStars] = useState(0);
  const [isMission] = useState(() => startQuestions.length > 0);
  const [idx, setIdx] = useState(0);
  const [sessionStars, setSessionStars] = useState(0);
  const [finished, setFinished] = useState(false);

  const startSession = (practiceAllLearned = false) => {
    playTap();
    const pool =
      dueCards.length > 0 && !practiceAllLearned
        ? dueCards.slice(0, 6)
        : pickPracticeCards(profile, segment, 5);
    if (pool.length === 0) return;
    // Picked once, so a question can't switch wording under the child after they answer.
    setSessionQuestions(getQuestionsForCards(profile, segment, pool));
    setIdx(0);
    setSessionStars(0);
    setMissed([]);
    setRetryQuestions([]);
    setSecondTryStars(0);
    setFinished(false);
  };

  const totalStars = sessionStars + secondTryStars;

  if (sessionQuestions.length > 0 && !finished) {
    const allQuestions = [...sessionQuestions, ...retryQuestions];
    const question = allQuestions[idx];
    if (!question) return null;
    const isRetry = idx >= sessionQuestions.length;
    const isLast = idx === allQuestions.length - 1;
    const retryNext = isLast && !isRetry && missed.length > 0;
    const worth = missed.find((m) => m.cardId === question.cardId)?.stars ?? 0;

    return (
      <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              setSessionQuestions([]);
            }}
            className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Memory Garden
          </button>
          <span className="font-display font-bold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full text-sm">
            {isRetry
              ? `💪 One more try ${idx + 1 - sessionQuestions.length} of ${retryQuestions.length}`
              : `🌱 Review ${idx + 1} of ${sessionQuestions.length}`}
          </span>
        </div>

        <QuizCard
          key={question.id}
          question={question}
          ageGroup={profile.ageGroup}
          autoReadAloud={profile.autoReadAloud}
          existingProgress={profile.cardProgress[question.cardId]}
          badgeLabel={
            isRetry ? '💪 This one was tricky. Make it stick!' : `🌱 Memory Power-Up ${idx + 1}/${sessionQuestions.length}`
          }
          // The second ask is practice: the garden already knows this fact comes back tomorrow.
          practice={isRetry}
          practiceStars={worth}
          onAnswered={(cardId, firstTry) => {
            if (isRetry) {
              if (firstTry) setSecondTryStars((s) => s + worth);
              return;
            }
            const existing = profile.cardProgress[cardId];
            const stars = starsForAnswer(existing, firstTry);
            setSessionStars((s) => s + stars);
            if (!firstTry) setMissed((m) => [...m, { cardId, stars: starsForSecondTry(existing) }]);
            onRecordCardReview(cardId, firstTry, stars);
          }}
          isLast={isLast}
          nextLabel={retryNext ? 'One More Try' : undefined}
          onNext={() => {
            if (retryNext) {
              setRetryQuestions(getSecondTryQuestions(profile, segment, missed.map((m) => m.cardId)));
              setIdx((i) => i + 1);
            } else if (!isLast) {
              setIdx((i) => i + 1);
            } else {
              setFinished(true);
              playFanfare();
              try {
                confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
              } catch {
                // ignore
              }
              onFinishReviewSession(sessionQuestions.length, secondTryStars);
              speak(`Awesome memory power-up, ${profile.name}! Your science garden grew stronger!`);
            }
          }}
        />
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-xl mx-auto px-4 py-10 text-center">
        <div className="bg-white rounded-3xl p-7 border-4 border-emerald-300 shadow-xl space-y-4">
          <div className="text-6xl">🌻</div>
          <h2 className="font-display text-3xl font-bold text-slate-900">
            Memory Garden Watered!
          </h2>
          <p className="text-slate-700 font-bold text-lg">
            {totalStars > 0
              ? `You reviewed ${sessionQuestions.length} science cards and earned ⭐ +${totalStars} ${totalStars === 1 ? 'star' : 'stars'}!`
              : `You practiced ${sessionQuestions.length} science cards! Stars come when a card is due for its check-in.`}
          </p>
          <button
            type="button"
            onClick={() => {
              playTap();
              setSessionQuestions([]);
              setFinished(false);
            }}
            className="btn-chunky px-6 py-3.5 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg border-b-4 border-emerald-700"
          >
            See My Memory Garden 🌱
          </button>
          {isMission && (
            <button
              type="button"
              onClick={() => {
                playTap();
                stopSpeaking();
                onBack();
              }}
              className="btn-chunky px-6 py-3.5 rounded-2xl bg-sky-500 text-white font-display font-bold text-lg border-b-4 border-sky-700 sm:ml-3"
            >
              Back to WonderLab Home 🚀
            </button>
          )}
        </div>
      </div>
    );
  }

  const boxes: MasteryBox[] = [1, 2, 3, 4, 5];

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            🌱 Spaced-Repetition Memory Garden
          </h2>
          <p className="text-slate-600 font-semibold">
            Every time you remember an idea, your seed grows taller—and waits longer before its next check-in!
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </button>
      </div>

      {/* Action Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-5 text-white shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-display text-2xl font-bold">
            {dueCards.length > 0
              ? `${dueCards.length} Card${dueCards.length > 1 ? 's' : ''} Ready for Review!`
              : mastery.learnedCount > 0
                ? 'All Caught Up Today! 🎉'
                : 'Complete Lesson 1 to Plant Your First Seeds!'}
          </div>
          <p className="text-emerald-50 font-semibold text-sm sm:text-base">
            {dueCards.length > 0
              ? 'A 2-minute memory boost keeps these science facts locked in forever.'
              : `You have ${mastery.masteredCount} of ${mastery.totalCards} cards at Flower/Super Star mastery (${mastery.percent}%).`}
          </p>
        </div>
        <div className="flex gap-2.5 flex-wrap">
          {dueCards.length > 0 && (
            <button
              type="button"
              onClick={() => startSession(false)}
              className="btn-chunky px-5 py-3 rounded-2xl bg-amber-300 text-amber-950 font-display font-bold text-lg border-b-4 border-amber-500 flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> Start Memory Boost!
            </button>
          )}
          {mastery.learnedCount > 0 && dueCards.length === 0 && (
            <button
              type="button"
              onClick={() => startSession(true)}
              className="btn-chunky px-5 py-3 rounded-2xl bg-white text-emerald-900 font-display font-bold border-b-4 border-emerald-200"
            >
              Practice 5 Learned Cards 🔄
            </button>
          )}
          {mastery.learnedCount > 0 && dueCards.length === 0 && (
            <p className="basis-full text-emerald-50 text-xs sm:text-sm font-semibold">
              Practice is for fun: stars and garden growth come when a card is due for its check-in.
            </p>
          )}
        </div>
      </div>

      {/* Leitner Box Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {boxes.map((b) => {
          const meta = BOX_META[b];
          return (
            <div
              key={b}
              className={`rounded-2xl p-3.5 border-2 text-center ${meta.badgeClass}`}
            >
              <div className="text-3xl mb-1">{meta.emoji}</div>
              <div className="font-display font-bold text-base">{meta.label}</div>
              <div className="text-2xl font-extrabold">{mastery.boxCounts[b]}</div>
            </div>
          );
        })}
      </div>

      {/* All Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {allCards.map((card) => {
          const prog = profile.cardProgress[card.id];
          const box: MasteryBox = prog?.box ?? 0;
          const meta = BOX_META[box];
          const due = prog && prog.box > 0 && prog.nextReviewAt <= now;
          return (
            <div
              key={card.id}
              className="bg-white rounded-2xl p-4 border-2 border-slate-200 flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{card.emoji}</span>
                <div>
                  <div className="font-display font-bold text-slate-900">{card.title}</div>
                  <p className="text-xs sm:text-sm text-slate-600 font-semibold">
                    {card.factSummary[profile.ageGroup]}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold border ${meta.badgeClass}`}>
                  {meta.emoji} {meta.label}
                </span>
                {due && (
                  <span className="text-[11px] font-extrabold text-rose-600">Due now!</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

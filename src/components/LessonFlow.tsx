import React, { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import type { KidProfile, Lesson, QuizQuestion, StickerDef } from '../types/science';
import { MiniShowPlayer } from './MiniShowPlayer';
import { LessonVisualStage } from './visuals/BodyVisuals';
import { getSimulation } from './visuals/sims';
import { SimPlayer } from './visuals/sims/SimPlayer';
import { QuizCard } from './QuizCard';
import { playFanfare, playTap, speak, stopSpeaking } from '../engine/audio';
import { getLinkedLessons } from '../data/unitLinks';
import { getStepQuestions } from '../data/lessonSteps';
import { getSimQuestion } from '../data/simQuestions';
import { pickQuestion } from '../engine/spacedRepetition';
import { writeAboutItUrl } from '../data/writeAboutIt';

interface LessonFlowProps {
  lesson: Lesson;
  profile: KidProfile;
  warmUpQuestions: QuizQuestion[];
  enableBonusVideos: boolean;
  stickers: StickerDef[];
  onRecordCardReview: (cardId: string, firstTryCorrect: boolean) => void;
  onCompleteLesson: (opts: {
    lessonId: string;
    minutesSpent: number;
    starsEarned: number;
    cardsReviewed: number;
  }) => string[];
  onExit: () => void;
  /** Jump straight to a linked lesson in another unit */
  onOpenLesson?: (lesson: Lesson) => void;
}

type Stage = 'warmup' | 'show' | 'lab' | 'quiz' | 'celebrate';

export const LessonFlow: React.FC<LessonFlowProps> = ({
  lesson,
  profile,
  warmUpQuestions: warmUpQuestionsProp,
  enableBonusVideos,
  stickers,
  onRecordCardReview,
  onCompleteLesson,
  onExit,
  onOpenLesson,
}) => {
  const linkedLessons = getLinkedLessons(lesson.id);
  // Snapshot the warm-up list for this mission so it can't change mid-review.
  const [warmUpQuestions] = useState<QuizQuestion[]>(() => warmUpQuestionsProp);
  // Which wording of each question this kid gets, also fixed for the whole mission.
  const [quizQuestions] = useState<QuizQuestion[]>(() =>
    lesson.quiz.map((q) => pickQuestion(q, profile.cardProgress[q.cardId]))
  );
  const [stepQuestions] = useState<QuizQuestion[]>(() => getStepQuestions(lesson, profile));
  const hasWarmUp = warmUpQuestions.length > 0;
  const [stage, setStage] = useState<Stage>(hasWarmUp ? 'warmup' : 'show');
  const [warmUpIdx, setWarmUpIdx] = useState(0);
  const [quizIdx, setQuizIdx] = useState(0);
  const [labDone, setLabDone] = useState(false);
  const [labStatus, setLabStatus] = useState('Try tapping and exploring the lab!');
  const simulation = getSimulation(lesson.id);
  const [labTab, setLabTab] = useState<'sim' | 'board'>(simulation ? 'sim' : 'board');
  const [simProgress, setSimProgress] = useState({ done: 0, total: simulation?.missions.length ?? 0 });
  const simDone = simProgress.total > 0 && simProgress.done >= simProgress.total;
  // Once every mission is done, the simulation ends with one question from memory.
  const simQuestion = simulation ? getSimQuestion(lesson.id) : undefined;
  const [simQuestionStage, setSimQuestionStage] = useState<'waiting' | 'open' | 'answered'>('waiting');
  const simQuestionOpen = simQuestionStage === 'open';
  const [starsThisRun, setStarsThisRun] = useState(0);
  const [newlyUnlockedIds, setNewlyUnlockedIds] = useState<string[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const cardsReviewedRef = useRef<number>(0);

  const stageSteps: { id: Stage; label: string }[] = [
    ...(hasWarmUp ? [{ id: 'warmup' as const, label: '1. Warm-Up' }] : []),
    { id: 'show', label: hasWarmUp ? '2. Mini-Show' : '1. Mini-Show' },
    { id: 'lab', label: hasWarmUp ? '3. Science Lab' : '2. Science Lab' },
    { id: 'quiz', label: hasWarmUp ? '4. Brain Boost' : '3. Brain Boost' },
  ];

  const handleCardAnswer = (cardId: string, firstTryCorrect: boolean) => {
    cardsReviewedRef.current += 1;
    setStarsThisRun((s) => s + (firstTryCorrect ? 3 : 2));
    onRecordCardReview(cardId, firstTryCorrect);
  };

  const finishMission = () => {
    const rawMin = (Date.now() - startTimeRef.current) / 60000;
    const elapsedMin = Math.min(15, Math.max(1, Math.round(rawMin * 10) / 10));
    const totalStars = starsThisRun + 10;
    setStarsThisRun(totalStars);
    const unlocked = onCompleteLesson({
      lessonId: lesson.id,
      minutesSpent: elapsedMin,
      starsEarned: totalStars,
      cardsReviewed: cardsReviewedRef.current,
    });
    setNewlyUnlockedIds(unlocked);
    setStage('celebrate');
    playFanfare();
    try {
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore confetti canvas issues in headless environments
    }
    speak(`Woohoo, ${profile.name}! You finished ${lesson.title} and earned ${totalStars} stars!`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playTap();
            stopSpeaking();
            onExit();
          }}
          className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </button>

        <div className="flex items-center gap-2">
          <span className="text-2xl">{lesson.emoji}</span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {lesson.title}
          </h2>
        </div>

        <div className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 font-display font-bold text-amber-900 text-sm">
          ⏱️ ~{lesson.estimatedMinutes[profile.ageGroup]} min
        </div>
      </div>

      {/* Stepper */}
      {stage !== 'celebrate' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {stageSteps.map((st, idx) => {
            const currentIdx = stageSteps.findIndex((s) => s.id === stage);
            const active = st.id === stage;
            const completed = idx < currentIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  playTap();
                  stopSpeaking();
                  setStage(st.id);
                }}
                className={`px-3.5 py-2 rounded-2xl font-display font-bold text-sm whitespace-nowrap border-2 transition ${
                  active
                    ? 'bg-sky-500 text-white border-sky-700 shadow-sm'
                    : completed
                      ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      : 'bg-white text-slate-500 border-slate-200'
                }`}
              >
                {completed ? '✓ ' : ''}
                {st.label}
              </button>
            );
          })}
        </div>
      )}

      {/* STAGE 1: SPACED REPETITION WARM-UP */}
      {stage === 'warmup' && warmUpQuestions[warmUpIdx] && (
        <div className="space-y-3">
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between">
            <div className="font-bold text-emerald-950 text-sm sm:text-base">
              🌱 Memory Warm-Up ({warmUpIdx + 1} of {warmUpQuestions.length}): Let’s wake up yesterday’s science!
            </div>
          </div>
          <QuizCard
            key={warmUpQuestions[warmUpIdx].id}
            question={warmUpQuestions[warmUpIdx]}
            ageGroup={profile.ageGroup}
            autoReadAloud={profile.autoReadAloud}
            existingProgress={profile.cardProgress[warmUpQuestions[warmUpIdx].cardId]}
            badgeLabel={`🌱 Review Card ${warmUpIdx + 1}/${warmUpQuestions.length}`}
            onAnswered={handleCardAnswer}
            isLast={warmUpIdx === warmUpQuestions.length - 1}
            onNext={() => {
              if (warmUpIdx < warmUpQuestions.length - 1) {
                setWarmUpIdx((i) => i + 1);
              } else {
                setStage('show');
              }
            }}
          />
        </div>
      )}

      {/* STAGE 2: ANIMATED MINI-SHOW */}
      {stage === 'show' && (
        <MiniShowPlayer
          lesson={lesson}
          ageGroup={profile.ageGroup}
          autoReadAloud={profile.autoReadAloud}
          enableBonusVideos={enableBonusVideos}
          stepQuestions={stepQuestions}
          onFinishShow={() => setStage('lab')}
        />
      )}

      {/* STAGE 3: INTERACTIVE LAB */}
      {stage === 'lab' && (
        <div className={`rounded-3xl p-5 border-4 ${lesson.theme.border} ${lesson.theme.bg} shadow-md space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                🧪 Hands-On Science Lab!
              </h3>
              <p className="text-slate-700 font-bold text-sm sm:text-base">
                {labTab === 'sim' && simulation ? simulation.intro[profile.ageGroup] : lesson.labPrompt[profile.ageGroup]}
              </p>
            </div>
            <div
              className={`px-3 py-1.5 rounded-2xl font-bold text-xs sm:text-sm border-2 ${
                (labTab === 'sim' ? simDone : labDone)
                  ? 'bg-emerald-500 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {labTab === 'sim'
                ? simDone
                  ? '✅ Simulation Complete!'
                  : `Missions: ${simProgress.done} of ${simProgress.total}`
                : labDone
                  ? '✅ Lab Complete!'
                  : labStatus}
            </div>
          </div>

          {simulation && (
            <div role="tablist" aria-label="Lab activities" className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'sim', label: '🎮 Simulation', done: simDone },
                  { id: 'board', label: lesson.labId === 'explore' ? '🔎 Discovery Board' : '🔎 Explore', done: labDone },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`lab-tab-${tab.id}`}
                  aria-selected={labTab === tab.id}
                  aria-controls={`lab-panel-${tab.id}`}
                  onClick={() => {
                    if (labTab === tab.id) return;
                    playTap();
                    stopSpeaking();
                    setLabTab(tab.id);
                  }}
                  className={`btn-chunky min-h-[52px] px-3 py-2 rounded-2xl border-2 border-b-4 font-display font-bold text-base sm:text-lg ${
                    labTab === tab.id
                      ? 'bg-indigo-500 border-indigo-700 text-white'
                      : 'bg-white border-slate-300 text-slate-700'
                  }`}
                >
                  {tab.label}
                  {tab.done ? ' ✅' : ''}
                </button>
              ))}
            </div>
          )}

          {/* Both stay mounted so progress in one isn't lost while the other is open. */}
          {simulation && (
            <div
              role="tabpanel"
              id="lab-panel-sim"
              aria-labelledby="lab-tab-sim"
              hidden={labTab !== 'sim'}
              className="space-y-3"
            >
              {/* The picture is put away during the question, but stays mounted to keep its progress. */}
              <div hidden={simQuestionOpen}>
                <SimPlayer
                  key={simulation.lessonId}
                  def={simulation}
                  ageGroup={profile.ageGroup}
                  autoReadAloud={profile.autoReadAloud}
                  active={labTab === 'sim' && !simQuestionOpen}
                  onProgress={(done, total) => setSimProgress({ done, total })}
                />
              </div>
              {simQuestion && simQuestionOpen && (
                <QuizCard
                  key={simQuestion.id}
                  question={simQuestion}
                  ageGroup={profile.ageGroup}
                  autoReadAloud={profile.autoReadAloud}
                  practice
                  badgeLabel="🎮 What do you remember?"
                  onAnswered={() => {}}
                  isLast
                  nextLabel="Done!"
                  onNext={() => setSimQuestionStage('answered')}
                />
              )}
              {simQuestion && simDone && simQuestionStage === 'waiting' && (
                <button
                  type="button"
                  onClick={() => {
                    playTap();
                    stopSpeaking();
                    setSimQuestionStage('open');
                  }}
                  className="btn-chunky w-full min-h-[52px] px-5 py-3 rounded-2xl bg-violet-500 text-white font-display font-bold text-lg border-b-4 border-violet-700"
                >
                  My Turn! ✋ One question from memory
                </button>
              )}
              {simDone && !labDone && (!simQuestion || simQuestionStage === 'answered') && (
                <button
                  type="button"
                  onClick={() => {
                    playTap();
                    stopSpeaking();
                    setLabTab('board');
                  }}
                  className="btn-chunky w-full min-h-[52px] px-5 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg border-b-4 border-emerald-700"
                >
                  All missions done! Now try the {lesson.labId === 'explore' ? 'Discovery Board' : 'other lab'} 🔎
                </button>
              )}
            </div>
          )}
          <div
            {...(simulation
              ? { role: 'tabpanel', id: 'lab-panel-board', 'aria-labelledby': 'lab-tab-board', hidden: labTab !== 'board' }
              : {})}
          >
            <LessonVisualStage
              labId={lesson.labId}
              explore={lesson.explore}
              accentHex={lesson.theme.hex}
              ageGroup={profile.ageGroup}
              interactive={true}
              onLabProgress={(completed, label) => {
                setLabDone((prev) => prev || completed);
                setLabStatus(label);
              }}
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                playTap();
                stopSpeaking();
                setStage('quiz');
              }}
              className="btn-chunky px-6 py-3.5 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-white font-display font-bold text-lg border-b-4 border-indigo-700 flex items-center gap-2"
            >
              {labDone ? 'Start Brain Boost Quiz! 🧠 →' : 'Ready for the Quiz! 🧠 →'}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: RETRIEVAL QUIZ */}
      {stage === 'quiz' && quizQuestions[quizIdx] && (
        <QuizCard
          key={quizQuestions[quizIdx].id}
          question={quizQuestions[quizIdx]}
          ageGroup={profile.ageGroup}
          autoReadAloud={profile.autoReadAloud}
          existingProgress={profile.cardProgress[quizQuestions[quizIdx].cardId]}
          badgeLabel={`🧠 Question ${quizIdx + 1} of ${quizQuestions.length}`}
          onAnswered={handleCardAnswer}
          isLast={quizIdx === quizQuestions.length - 1}
          onNext={() => {
            if (quizIdx < quizQuestions.length - 1) {
              setQuizIdx((i) => i + 1);
            } else {
              finishMission();
            }
          }}
        />
      )}

      {/* STAGE 5: CELEBRATION */}
      {stage === 'celebrate' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-4 border-amber-300 shadow-xl text-center space-y-5">
          <div className="text-6xl animate-bounce">{lesson.emoji}</div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Amazing Job, {profile.name}! 🎉
          </h2>
          <p className="text-lg text-slate-700 font-bold max-w-xl mx-auto">
            You completed <strong>{lesson.title}</strong> and planted {lesson.memoryCards.length} science ideas in your Memory Garden!
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <div className="px-5 py-3 rounded-2xl bg-amber-100 border-2 border-amber-300 font-display font-bold text-xl text-amber-950">
              ⭐ +{starsThisRun} Stars!
            </div>
            <div className="px-5 py-3 rounded-2xl bg-emerald-100 border-2 border-emerald-300 font-display font-bold text-xl text-emerald-950 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6" /> Mission Done!
            </div>
          </div>

          {newlyUnlockedIds.length > 0 && (
            <div className="bg-purple-50 border-2 border-purple-200 rounded-2xl p-4 max-w-md mx-auto space-y-2">
              <div className="font-display font-bold text-purple-900 flex items-center justify-center gap-1.5">
                <Sparkles className="w-5 h-5" /> New Sticker{newlyUnlockedIds.length > 1 ? 's' : ''} Unlocked!
              </div>
              <div className="flex justify-center gap-3 flex-wrap">
                {newlyUnlockedIds.map((id) => {
                  const stk = stickers.find((s) => s.id === id);
                  if (!stk) return null;
                  return (
                    <div
                      key={id}
                      className="px-3 py-2 rounded-2xl bg-white border-2 border-purple-300 font-bold text-sm flex items-center gap-1.5"
                    >
                      <span className="text-2xl">{stk.emoji}</span>
                      <span>{stk.title}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {linkedLessons.length > 0 && (
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 max-w-xl mx-auto space-y-2 text-left">
              <div className="font-display font-bold text-sky-950 text-center">🔗 Connect the Units!</div>
              {linkedLessons.map((link) => (
                <div key={link.lesson.id} className="bg-white rounded-2xl border-2 border-sky-100 p-3 space-y-2">
                  <p className="text-sm font-bold text-slate-700">{link.bridge[profile.ageGroup]}</p>
                  {onOpenLesson && (
                    <button
                      type="button"
                      onClick={() => {
                        playTap();
                        stopSpeaking();
                        onOpenLesson(link.lesson);
                      }}
                      className="btn-chunky px-3 py-2 rounded-xl bg-sky-500 text-white font-display font-bold text-sm border-b-4 border-sky-700"
                    >
                      {link.lesson.emoji} Explore {link.lesson.title} ({link.segment.title}) →
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <div>
            <a
              href={writeAboutItUrl(lesson)}
              target="_blank"
              rel="noopener"
              onClick={() => {
                playTap();
                stopSpeaking();
              }}
              className="btn-chunky inline-block px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 text-white font-display font-bold text-lg border-b-4 border-orange-700"
            >
              ✍️ Write about it in RootSprout
            </a>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                playTap();
                stopSpeaking();
                onExit();
              }}
              className="btn-chunky px-8 py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-xl border-b-4 border-sky-700 shadow-lg"
            >
              Back to WonderLab Home 🚀
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

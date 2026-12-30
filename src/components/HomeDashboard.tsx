import React, { useState } from 'react';
import { Play, Sparkles, Clock, CheckCircle2, Lock, Brain } from 'lucide-react';
import type { KidProfile, Lesson, Segment } from '../types/science';
import {
  type DailyMissionPlan,
  calculateLessonMastery,
  calculateSegmentMastery,
  getDueCards,
  getLocalDateKey,
} from '../engine/spacedRepetition';
import { FullBodyExplorer, ProfessorPip } from './visuals/BodyVisuals';
import { playTap, unlockAudio } from '../engine/audio';
import { getLinkedLessons } from '../data/unitLinks';

interface HomeDashboardProps {
  profile: KidProfile;
  mission: DailyMissionPlan;
  /** The unit picked on the home screen */
  liveSegment: Segment;
  /** Every live unit, for the unit picker */
  liveSegments: Segment[];
  /** All live lessons together, so review cards come from every unit */
  reviewPool: Segment;
  upcomingSegments: Segment[];
  onSelectSegment: (segmentId: string) => void;
  onStartLesson: (lesson: Lesson, includeWarmUp: boolean) => void;
  /** Starts a catch-up mission: today is for reviews, not a new lesson */
  onStartCatchUp: () => void;
  onOpenReview: () => void;
  onOpenAskWhy: () => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  mission,
  liveSegment,
  liveSegments,
  reviewPool,
  upcomingSegments,
  onSelectSegment,
  onStartLesson,
  onStartCatchUp,
  onOpenReview,
  onOpenAskWhy,
}) => {
  const [selectedUpcoming, setSelectedUpcoming] = useState<Segment | null>(null);
  const now = Date.now();
  const isCatchUp = mission.mode === 'catch-up';
  // The mission often comes from another unit than the one picked, so ideas stay mixed.
  const missionSegment = mission.targetSegment;
  const isNextUpLesson = (lesson: Lesson) => !isCatchUp && mission.targetLesson.id === lesson.id;
  const segMastery = calculateSegmentMastery(profile, liveSegment);
  const dueCards = getDueCards(profile, reviewPool, now);
  const isBody = liveSegment.id === 'human-body';
  const isLittle = profile.ageGroup === 'little';
  const pipMessage = () => {
    if (isCatchUp) {
      return isLittle
        ? 'Your garden is thirsty! Press Start Mission to remember and earn stars!'
        : `Hi ${profile.name}! Remembering earns the most stars. Water your garden, then new lessons open up!`;
    }
    if (missionSegment.id !== liveSegment.id) {
      return isLittle
        ? `Today we visit ${missionSegment.title}! Press Start Mission!`
        : `Hi ${profile.name}! Mixing units helps your brain tell ideas apart, so today is ${missionSegment.title}.`;
    }
    if (isBody) {
      return isLittle
        ? 'Tap any glowing organ on the 3D Body Model, or press Start Mission!'
        : `Hi ${profile.name}! Inspect real 3D anatomy on the right, or launch today’s mission!`;
    }
    return isLittle
      ? `Let’s explore ${liveSegment.title}! Press Start Mission!`
      : `Hi ${profile.name}! Pick any ${liveSegment.title} lesson, or launch today’s mission!`;
  };
  const unitNumber = liveSegments.findIndex((s) => s.id === missionSegment.id) + 1;
  const todayMinutes = profile.dailyLogs[getLocalDateKey(now)]?.minutesSpent ?? 0;
  const dailyGoalPct = Math.min(100, Math.round((todayMinutes / 10) * 100));

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-7">
      {/* HERO: TODAY'S 8-10 MIN MISSION */}
      <section
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${missionSegment.gradientClass} p-5 sm:p-7 text-white shadow-xl border-b-8 border-black/20`}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs sm:text-sm font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              {isCatchUp ? 'Memory Garden' : `Unit ${unitNumber} • ${missionSegment.title}`}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              {mission.headline}
            </h1>
            <p className="text-white/95 font-bold text-base sm:text-lg max-w-xl">
              {mission.subheadline}
            </p>

            {/* Daily 8-10 Min Goal Meter */}
            <div className="bg-white/20 rounded-2xl p-3 max-w-md space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Today’s 8–10 Min Science Goal
                </span>
                <span>{todayMinutes} / 10 min</span>
              </div>
              <div className="h-3 rounded-full bg-white/30 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-300 transition-all duration-500"
                  style={{ width: `${dailyGoalPct}%` }}
                />
              </div>
            </div>

            <div className="pt-1 max-w-md">
              <ProfessorPip message={pipMessage()} />
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTap();
                  if (isCatchUp) onStartCatchUp();
                  else onStartLesson(mission.targetLesson, true);
                }}
                className="btn-chunky px-6 py-4 rounded-2xl bg-amber-300 hover:bg-amber-200 text-amber-950 font-display font-bold text-xl border-b-4 border-amber-500 shadow-lg flex items-center gap-2.5"
              >
                <Play className="w-6 h-6 fill-amber-950" />
                Start Today’s Mission (~{mission.estimatedMinutes} min)
              </button>

              {dueCards.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    playTap();
                    onOpenReview();
                  }}
                  className="btn-chunky px-5 py-4 rounded-2xl bg-white/95 text-rose-900 font-display font-bold text-lg border-b-4 border-rose-200 flex items-center gap-2"
                >
                  <Brain className="w-5 h-5 text-emerald-600" />
                  Memory Boost ({dueCards.length} due)
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTap();
                  onOpenAskWhy();
                }}
                className="btn-chunky px-5 py-4 rounded-2xl bg-white/95 text-sky-900 font-display font-bold text-lg border-b-4 border-sky-200 flex items-center gap-2"
              >
                ❓ Ask Why
              </button>
            </div>
          </div>

          {/* Interactive Clickable Full-Body Explorer */}
          <div className="shrink-0 w-full md:w-auto flex justify-center">
            {isBody ? (
              <FullBodyExplorer
                ageGroup={profile.ageGroup}
                completedLessonIds={profile.completedLessonIds}
                lessons={liveSegment.lessons}
                onJumpToLesson={(lesson) => {
                  unlockAudio();
                  onStartLesson(lesson, isNextUpLesson(lesson));
                }}
              />
            ) : (
              <div className="bg-white/15 rounded-3xl p-4 grid grid-cols-2 gap-3 w-full max-w-xs">
                {liveSegment.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      unlockAudio();
                      playTap();
                      onStartLesson(lesson, isNextUpLesson(lesson));
                    }}
                    aria-label={`Open ${lesson.title}`}
                    className="btn-chunky rounded-2xl bg-white/90 text-slate-900 p-3 flex flex-col items-center gap-1 border-b-4 border-black/10"
                  >
                    <span className="text-4xl" aria-hidden="true">
                      {lesson.emoji}
                    </span>
                    <span className="text-[11px] font-extrabold text-center leading-tight">
                      {profile.completedLessonIds.includes(lesson.id) ? '✓ ' : ''}
                      {lesson.title}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SCIENCE UNIT PICKER */}
      <section className="space-y-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">🔭 Pick a Science Unit</h2>
          <p className="text-slate-600 font-semibold text-sm sm:text-base">
            Memory reviews mix cards from every unit, so what you learn keeps building!
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {liveSegments.map((seg) => {
            const active = seg.id === liveSegment.id;
            const done = seg.lessons.filter((l) => profile.completedLessonIds.includes(l.id)).length;
            const pct = calculateSegmentMastery(profile, seg).percent;
            return (
              <button
                key={seg.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  playTap();
                  onSelectSegment(seg.id);
                }}
                className={`btn-chunky text-left rounded-3xl p-3 border-4 shadow-sm flex flex-col gap-1.5 ${
                  active ? 'bg-amber-50 border-amber-400 ring-4 ring-amber-200/70' : 'bg-white border-slate-200'
                }`}
              >
                <span className="flex items-center justify-between">
                  <span className="text-3xl" aria-hidden="true">
                    {seg.emoji}
                  </span>
                  {!isCatchUp && seg.id === missionSegment.id && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 font-extrabold text-[11px]">
                      TODAY
                    </span>
                  )}
                </span>
                <span className="font-display font-bold text-slate-900 text-sm leading-snug">{seg.title}</span>
                <span className="text-[11px] font-extrabold text-slate-500">
                  {done}/{seg.lessons.length} lessons • {pct}% mastery
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ACTIVE UNIT LESSON PATH */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {liveSegment.emoji} {liveSegment.title} Adventure Path
            </h2>
            <p className="text-slate-600 font-semibold text-sm sm:text-base">
              Tap any lesson to watch its mini-show, play in the interactive lab, and boost mastery!
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-white border-2 border-emerald-200 font-display font-bold text-emerald-900 text-sm">
            🌱 {segMastery.masteredCount}/{segMastery.totalCards} Cards Mastered
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveSegment.lessons.map((lesson) => {
            const done = profile.completedLessonIds.includes(lesson.id);
            const lessonMastery = calculateLessonMastery(profile, lesson);
            const isNextUp = isNextUpLesson(lesson);
            const linkCount = getLinkedLessons(lesson.id).length;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTap();
                  onStartLesson(lesson, isNextUp);
                }}
                className={`btn-chunky text-left rounded-3xl p-5 border-4 transition flex flex-col justify-between gap-4 shadow-sm ${
                  lesson.theme.bg
                } ${isNextUp ? 'border-amber-400 ring-4 ring-amber-200/70' : lesson.theme.border}`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{lesson.emoji}</span>
                    <div className="flex items-center gap-1.5">
                      {isNextUp && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-300 text-amber-950 font-extrabold text-xs">
                          NEXT UP
                        </span>
                      )}
                      {done && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Done
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="font-display text-xl font-bold text-slate-900">
                    {lesson.order}. {lesson.title}
                  </div>
                  <p className="text-sm font-semibold text-slate-700">
                    {lesson.subtitle[profile.ageGroup]}
                  </p>
                  {linkCount > 0 && (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white/80 border border-sky-200 text-sky-800 text-[11px] font-extrabold">
                      🔗 Links to {linkCount} other {linkCount === 1 ? 'lesson' : 'lessons'}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 w-full">
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
                    <span>Mastery</span>
                    <span>{lessonMastery}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/80 overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full ${lesson.theme.accent} transition-all`}
                      style={{ width: `${lessonMastery}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FUTURE SEGMENTS GALAXY ROADMAP */}
      {upcomingSegments.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              🌌 Science Galaxy: Coming Next!
            </h2>
            <p className="text-slate-600 font-semibold text-sm sm:text-base">
              Tap any future segment to preview the upcoming 8–10 minute adventures!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {upcomingSegments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                onClick={() => {
                  playTap();
                  setSelectedUpcoming(seg);
                }}
                className="btn-chunky text-left rounded-3xl p-4 bg-white border-2 border-slate-200 hover:border-indigo-300 shadow-sm flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{seg.emoji}</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[11px] font-extrabold flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Soon
                  </span>
                </div>
                <div>
                  <div className="font-display font-bold text-slate-900 text-sm sm:text-base leading-snug">
                    {seg.title}
                  </div>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5 line-clamp-2">
                    {seg.tagline}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Segment Preview Modal */}
      {selectedUpcoming && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedUpcoming(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 border-4 border-indigo-300 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-4xl">
                {selectedUpcoming.emoji}
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                  Coming Soon Preview
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {selectedUpcoming.title}
                </h3>
              </div>
            </div>
            <p className="text-slate-700 font-semibold">{selectedUpcoming.tagline}</p>
            {selectedUpcoming.previewTopics && (
              <div className="bg-indigo-50 rounded-2xl p-4 space-y-1.5">
                <div className="font-display font-bold text-indigo-950 text-sm">
                  Planned Daily Missions:
                </div>
                <ul className="space-y-1 text-sm font-bold text-indigo-900">
                  {selectedUpcoming.previewTopics.map((t) => (
                    <li key={t}>✨ {t}</li>
                  ))}
                </ul>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSelectedUpcoming(null)}
              className="btn-chunky w-full py-3 rounded-2xl bg-indigo-500 text-white font-display font-bold text-lg border-b-4 border-indigo-700"
            >
              Awesome! Close Preview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

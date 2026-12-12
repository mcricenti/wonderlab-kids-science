import React, { useState } from 'react';
import type { AgeGroup, Lesson } from '../../types/science';
import { playBubblePop, playSpark, playTap, speak, unlockAudio } from '../../engine/audio';

interface FullBodyExplorerProps {
  ageGroup: AgeGroup;
  completedLessonIds: string[];
  lessons: Lesson[];
  onJumpToLesson?: (lesson: Lesson) => void;
}

const HOTSPOTS = [
  {
    lessonId: 'hb-brain',
    label: 'Brain & Nerves',
    emoji: '🧠',
    xPct: 50,
    yPct: 11,
    little: 'Real folded human brain inside your cranium!',
    big: 'Cerebral cortex & 86 billion firing neurons!',
  },
  {
    lessonId: 'hb-lungs',
    label: 'Lungs',
    emoji: '🫁',
    xPct: 43,
    yPct: 27,
    little: 'Spongy pink lungs protected inside the rib cage!',
    big: 'Right & left lungs exchanging O₂ and CO₂!',
  },
  {
    lessonId: 'hb-heart',
    label: 'Heart',
    emoji: '❤️',
    xPct: 53,
    yPct: 29,
    little: 'Your fist-sized heart pumping behind the breastbone!',
    big: 'Cardiac pump driving 60,000 miles of blood vessels!',
  },
  {
    lessonId: 'hb-digestion',
    label: 'Digestive Tract',
    emoji: '🍎',
    xPct: 50,
    yPct: 44,
    little: 'Real stomach, liver, and 20-foot coiled intestines!',
    big: 'Liver, stomach, small intestine, and colon!',
  },
  {
    lessonId: 'hb-muscles',
    label: 'Skeletal Muscles',
    emoji: '💪',
    xPct: 33,
    yPct: 35,
    little: 'Real striated red muscle fibers pulling your bones!',
    big: '600+ striated skeletal muscles & white tendons!',
  },
  {
    lessonId: 'hb-skeleton',
    label: 'Skeleton & Femur',
    emoji: '🦴',
    xPct: 43,
    yPct: 72,
    little: '206 real living bones holding your whole body up!',
    big: 'Living femur, patella, tibia, and bone marrow!',
  },
  {
    lessonId: 'hb-immune',
    label: 'Immune & Blood',
    emoji: '🛡️',
    xPct: 67,
    yPct: 36,
    little: 'Microscopic white blood cells patrolling every vessel!',
    big: 'Neutrophils, lymphocytes & antibodies on patrol!',
  },
] as const;

export const FullBodyExplorer: React.FC<FullBodyExplorerProps> = ({
  ageGroup,
  completedLessonIds,
  lessons,
  onJumpToLesson,
}) => {
  const [selectedId, setSelectedId] = useState<string>('hb-heart');

  const selected = HOTSPOTS.find((h) => h.lessonId === selectedId) ?? HOTSPOTS[2];
  const targetLesson = lessons.find((l) => l.id === selected.lessonId);
  const has = (id: string) => completedLessonIds.includes(id);

  const handleTapOrgan = (spot: (typeof HOTSPOTS)[number]) => {
    unlockAudio();
    playSpark();
    setSelectedId(spot.lessonId);
    speak(`${spot.label}. ${spot[ageGroup]}`);
  };

  return (
    <div className="bg-slate-950/95 rounded-3xl p-3.5 text-white shadow-2xl border-2 border-white/25 flex flex-col items-center gap-2.5 w-full max-w-[300px]">
      <div className="flex items-center justify-between w-full px-1">
        <span className="font-display font-bold text-xs uppercase tracking-wider text-sky-300">
          🔬 3D Human Anatomy
        </span>
        <span className="text-[11px] font-extrabold text-amber-300">
          Tap Any Organ
        </span>
      </div>

      {/* Realistic 3D Translucent Full-Body Anatomy Image + Interactive Pins */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-slate-700 bg-slate-950">
        <img
          src="/images/anatomy/full-body.jpg"
          alt="Realistic 3D translucent full-body human anatomy showing brain, rib cage, lungs, heart, liver, stomach, intestines, striated muscles, and bones"
          className="w-full h-full object-cover"
        />

        {HOTSPOTS.map((spot) => {
          const isSelected = selectedId === spot.lessonId;
          const completed = has(spot.lessonId);
          return (
            <button
              key={spot.lessonId}
              type="button"
              onClick={() => handleTapOrgan(spot)}
              style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
              aria-label={`Inspect ${spot.label}`}
              aria-pressed={isSelected}
              className="-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 flex items-center justify-center group focus:outline-none"
            >
              <span
                className={`rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? 'w-6 h-6 bg-amber-400/25 border-2 border-amber-300 shadow-[0_0_12px_#fbbf24] scale-110 z-20'
                    : completed
                      ? 'w-3.5 h-3.5 bg-emerald-400/80 border border-white shadow z-10 group-hover:scale-125'
                      : 'w-3.5 h-3.5 bg-sky-400/85 border border-white shadow z-10 group-hover:scale-125'
                }`}
              >
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Organ Callout */}
      <div className="w-full bg-slate-900 rounded-2xl p-2.5 border border-slate-700 text-center space-y-1.5">
        <div className="font-display font-bold text-sm text-amber-300">
          {selected.emoji} {selected.label}
        </div>
        <p className="text-xs font-semibold text-slate-200 leading-snug">
          {selected[ageGroup]}
        </p>
        {targetLesson && onJumpToLesson && (
          <button
            type="button"
            onClick={() => {
              playTap();
              onJumpToLesson(targetLesson);
            }}
            className="btn-chunky w-full py-1.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-xs border-b-2 border-sky-700"
          >
            Open {selected.label} Lab →
          </button>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* SCIENCE GUIDE PILL                                                         */
/* -------------------------------------------------------------------------- */
export const ProfessorPip: React.FC<{ message?: string }> = ({ message }) => {
  const [bouncing, setBouncing] = useState(false);

  const handleBoop = () => {
    unlockAudio();
    playBubblePop();
    setBouncing(true);
    if (message) speak(message);
    window.setTimeout(() => setBouncing(false), 650);
  };

  return (
    <button
      type="button"
      onClick={handleBoop}
      className={`btn-chunky flex items-center gap-2.5 bg-white/95 rounded-2xl px-3.5 py-2.5 border-2 border-sky-200 shadow-sm text-left ${
        bouncing ? 'scale-[1.02]' : ''
      }`}
      title="Tap to hear aloud!"
    >
      <span className="text-2xl shrink-0">🔬</span>
      {message && (
        <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
          <span className="text-sky-700 font-display block">Lab Guide (Tap to Hear):</span>
          {message}
        </div>
      )}
    </button>
  );
};

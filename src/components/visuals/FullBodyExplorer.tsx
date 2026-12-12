import React, { useState } from 'react';
import type { AgeGroup, Lesson } from '../../types/science';
import { playBubblePop, playSpark, playTap, speak } from '../../engine/audio';

interface FullBodyExplorerProps {
  ageGroup: AgeGroup;
  completedLessonIds: string[];
  lessons: Lesson[];
  onJumpToLesson?: (lesson: Lesson) => void;
}

const HOTSPOTS = [
  {
    lessonId: 'hb-brain',
    label: 'Brain',
    emoji: '🧠',
    cx: 110,
    cy: 42,
    color: '#A855F7',
    little: 'Your wrinkly brain is the boss inside your skull!',
    big: '86 billion neurons firing signals at over 200 mph!',
  },
  {
    lessonId: 'hb-lungs',
    label: 'Lungs',
    emoji: '🫁',
    cx: 88,
    cy: 102,
    color: '#14B8A6',
    little: 'Spongy pink lungs puff up with fresh oxygen!',
    big: 'Your lungs trade fresh O₂ in and carbon dioxide out!',
  },
  {
    lessonId: 'hb-heart',
    label: 'Heart',
    emoji: '❤️',
    cx: 122,
    cy: 104,
    color: '#F43F5E',
    little: 'Thump-thump! Pumps blood to your whole body!',
    big: 'Your fist-sized pump beats ~100,000 times every day!',
  },
  {
    lessonId: 'hb-digestion',
    label: 'Stomach',
    emoji: '🍎',
    cx: 110,
    cy: 138,
    color: '#F59E0B',
    little: 'Your tummy blender turns yummy snacks into energy!',
    big: 'Stomach acid + a 20-foot small intestine extract nutrients!',
  },
  {
    lessonId: 'hb-muscles',
    label: 'Muscles',
    emoji: '💪',
    cx: 158,
    cy: 118,
    color: '#F97316',
    little: 'Over 600 stretchy muscles pull your bones to move!',
    big: 'Muscles work in pull-only pairs attached by tough tendons!',
  },
  {
    lessonId: 'hb-skeleton',
    label: 'Bones',
    emoji: '🦴',
    cx: 95,
    cy: 196,
    color: '#0EA5E9',
    little: '206 strong bones hold you up tall and protect you!',
    big: 'Your living skeleton gives armor, shape, and blood cells!',
  },
  {
    lessonId: 'hb-immune',
    label: 'Germ Shield',
    emoji: '🛡️',
    cx: 162,
    cy: 48,
    color: '#10B981',
    little: 'Skin & white blood cells fight off sneaky germs!',
    big: 'White blood cells and antibodies remember & stop germs!',
  },
] as const;

export const FullBodyExplorer: React.FC<FullBodyExplorerProps> = ({
  ageGroup,
  completedLessonIds,
  lessons,
  onJumpToLesson,
}) => {
  const [xrayOn, setXrayOn] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('hb-heart');

  const selected = HOTSPOTS.find((h) => h.lessonId === selectedId) ?? HOTSPOTS[2];
  const targetLesson = lessons.find((l) => l.id === selected.lessonId);
  const has = (id: string) => completedLessonIds.includes(id);

  const handleTapOrgan = (spot: (typeof HOTSPOTS)[number]) => {
    playSpark();
    setSelectedId(spot.lessonId);
    setXrayOn(true);
    speak(`${spot.label}! ${spot[ageGroup]}`);
  };

  return (
    <div className="bg-white/95 rounded-3xl p-4 text-slate-900 shadow-xl border-4 border-white/80 flex flex-col items-center gap-2.5 w-full max-w-[290px]">
      <div className="flex items-center justify-between w-full gap-2">
        <span className="font-display font-bold text-sm text-rose-800">
          👆 Tap Inside Buddy!
        </span>
        <button
          type="button"
          onClick={() => {
            playTap();
            setXrayOn((v) => !v);
          }}
          className={`btn-chunky px-2.5 py-1 rounded-xl text-xs font-extrabold border-2 ${
            xrayOn
              ? 'bg-sky-500 text-white border-sky-700'
              : 'bg-amber-100 text-amber-900 border-amber-300'
          }`}
        >
          {xrayOn ? '🔦 X-Ray ON' : '👕 Peek Inside'}
        </button>
      </div>

      <svg viewBox="0 0 220 250" className="w-52 h-56 select-none">
        <defs>
          <linearGradient id="buddyBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={xrayOn ? '#0F172A' : '#FFF1F2'} />
            <stop offset="100%" stopColor={xrayOn ? '#1E293B' : '#FFE4E6'} />
          </linearGradient>
        </defs>

        {/* Cute Kid Silhouette */}
        <path d="M80 34 C80 10, 140 10, 140 34 Z" fill="#92400E" opacity={xrayOn ? 0.35 : 1} />
        <circle
          cx="110"
          cy="44"
          r="26"
          fill={xrayOn ? '#1E293B' : '#FDE68A'}
          stroke={xrayOn ? '#38BDF8' : '#F59E0B'}
          strokeWidth="3"
        />

        {/* Arms */}
        <path
          d="M74 86 L46 134"
          stroke={xrayOn ? '#1E293B' : '#FDE68A'}
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M146 86 L172 130"
          stroke={xrayOn ? '#1E293B' : '#FDE68A'}
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Torso */}
        <rect
          x="70"
          y="74"
          width="80"
          height="90"
          rx="30"
          fill="url(#buddyBody)"
          stroke={xrayOn ? '#38BDF8' : '#FB7185'}
          strokeWidth="3"
        />

        {/* Legs */}
        <rect
          x="82"
          y="160"
          width="22"
          height="68"
          rx="11"
          fill={xrayOn ? '#1E293B' : '#38BDF8'}
          stroke={xrayOn ? '#38BDF8' : '#0284C7'}
          strokeWidth="2.5"
        />
        <rect
          x="116"
          y="160"
          width="22"
          height="68"
          rx="11"
          fill={xrayOn ? '#1E293B' : '#38BDF8'}
          stroke={xrayOn ? '#38BDF8' : '#0284C7'}
          strokeWidth="2.5"
        />
        {/* Sneakers */}
        <ellipse cx="90" cy="232" rx="14" ry="8" fill="#EF4444" />
        <ellipse cx="130" cy="232" rx="14" ry="8" fill="#EF4444" />

        {/* Friendly Smile when X-Ray is OFF */}
        {!xrayOn && (
          <g>
            <circle cx="100" cy="43" r="3.5" fill="#1E293B" />
            <circle cx="120" cy="43" r="3.5" fill="#1E293B" />
            <path d="M102 53 Q110 60 118 53" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />
            <text x="110" y="124" textAnchor="middle" fontSize="28">🔬</text>
          </g>
        )}

        {/* Glowing Interactive Organs When X-Ray is ON */}
        {xrayOn && (
          <g>
            {/* Bone line */}
            <line
              x1="93"
              y1="170"
              x2="93"
              y2="218"
              stroke={has('hb-skeleton') ? '#38BDF8' : '#E2E8F0'}
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Interactive Organ Hotspots */}
            {HOTSPOTS.map((spot) => {
              const isSelected = selectedId === spot.lessonId;
              const unlocked = has(spot.lessonId);
              return (
                <g
                  key={spot.lessonId}
                  onClick={() => handleTapOrgan(spot)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r={isSelected ? 17 : 13.5}
                    fill={spot.color}
                    opacity={isSelected ? 0.95 : unlocked ? 0.85 : 0.6}
                    stroke="#FFFFFF"
                    strokeWidth={isSelected ? 3 : 2}
                    className={isSelected ? 'anim-pulse-glow' : ''}
                  />
                  <text
                    x={spot.cx}
                    y={spot.cy + 5.5}
                    textAnchor="middle"
                    fontSize={isSelected ? '15' : '13'}
                  >
                    {spot.emoji}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>

      {/* Selected Organ Mini-Card */}
      <div className="w-full bg-rose-50 rounded-2xl p-2.5 border-2 border-rose-200 text-center space-y-1.5">
        <div className="font-display font-bold text-sm text-rose-950">
          {selected.emoji} {selected.label}
        </div>
        <p className="text-xs font-bold text-slate-700 leading-snug">{selected[ageGroup]}</p>
        {targetLesson && onJumpToLesson && (
          <button
            type="button"
            onClick={() => {
              playTap();
              onJumpToLesson(targetLesson);
            }}
            className="btn-chunky w-full py-1.5 px-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-display font-bold text-xs border-b-2 border-rose-700"
          >
            Explore {selected.label} Lesson →
          </button>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* PROFESSOR PIP: CHEERFUL INTERACTIVE SCIENCE BEAKER MASCOT                  */
/* -------------------------------------------------------------------------- */
export const ProfessorPip: React.FC<{ message?: string }> = ({ message }) => {
  const [bouncing, setBouncing] = useState(false);

  const handleBoop = () => {
    playBubblePop();
    setBouncing(true);
    if (message) speak(message);
    window.setTimeout(() => setBouncing(false), 650);
  };

  return (
    <button
      type="button"
      onClick={handleBoop}
      className={`btn-chunky flex items-center gap-2.5 bg-white/95 rounded-2xl px-3 py-2 border-2 border-sky-200 shadow-sm text-left ${
        bouncing ? 'scale-105' : ''
      }`}
      title="Tap Professor Pip!"
    >
      <svg viewBox="0 0 64 64" className={`w-11 h-11 shrink-0 ${bouncing ? 'anim-wiggle' : 'anim-float'}`}>
        <path
          d="M22 10h20M26 10v14L12 48c-2 4 1 10 6 10h28c5 0 8-6 6-10L38 24V10"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M18 39h28l5 9c1 3-1 6-5 6H18c-4 0-6-3-5-6l5-9z" fill="#34D399" />
        {/* Cute Eyes */}
        <circle cx="26" cy="45" r="2.8" fill="#0F172A" />
        <circle cx="38" cy="45" r="2.8" fill="#0F172A" />
        <path d="M29 50 Q32 53 35 50" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
        {/* Floating Bubbles */}
        <circle cx="29" cy="31" r="2.5" fill="#FDE047" />
        <circle cx="37" cy="25" r="2" fill="#FB7185" />
      </svg>
      {message && (
        <div className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
          <span className="text-sky-700 font-display block">Prof. Pip says:</span>
          {message}
        </div>
      )}
    </button>
  );
};

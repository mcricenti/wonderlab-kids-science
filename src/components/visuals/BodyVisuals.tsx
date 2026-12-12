import React, { useState } from 'react';
import type { AgeGroup, InteractiveLabId } from '../../types/science';
import { playCorrect, playHeartbeat, playTap, playZap, speak } from '../../engine/audio';

interface VisualProps {
  ageGroup: AgeGroup;
  /** Controlled step when inside MiniShowPlayer (0-3), or undefined in interactive lab mode */
  sceneStep?: number;
  interactive?: boolean;
  onLabProgress?: (completed: boolean, label: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SUPER SKELETON VISUAL & LAB                                             */
/* -------------------------------------------------------------------------- */
const BONE_ZONES = [
  {
    id: 'skull',
    name: 'Skull',
    emoji: '🪖',
    little: 'Your Skull is a hard bone helmet that keeps your brain super safe!',
    big: 'The Skull is made of 22 fused bones forming hard armor around your brain!',
  },
  {
    id: 'ribs',
    name: 'Rib Cage',
    emoji: '🛡️',
    little: 'Your Rib Cage hugs and protects your heart and squishy lungs!',
    big: '12 pairs of curved Ribs form a protective shield around your heart and lungs!',
  },
  {
    id: 'spine',
    name: 'Backbone (Spine)',
    emoji: '🪜',
    little: 'Your Spine is 33 stacked bones so you can stand tall and bend!',
    big: 'Your Spine (33 vertebrae) lets you twist and hides your spinal cord safely inside!',
  },
  {
    id: 'arms',
    name: 'Arm & Hand Bones',
    emoji: '✋',
    little: 'Each hand has 27 tiny bones so you can wave, draw, and catch!',
    big: 'Your humerus, radius, ulna, and 27 hand bones let you throw, write, and high-five!',
  },
  {
    id: 'legs',
    name: 'Leg Bones (Femur)',
    emoji: '🦵',
    little: 'Your thigh bone is the longest, strongest bone in your whole body!',
    big: 'Your Femur (thigh bone) is the longest and strongest bone in the human body!',
  },
] as const;

export const SkeletonVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [selectedId, setSelectedId] = useState<string>('skull');
  const [discovered, setDiscovered] = useState<string[]>([]);

  const activeId =
    !interactive && sceneStep !== undefined
      ? (['spine', 'skull', 'arms', 'legs'][sceneStep % 4] ?? 'skull')
      : selectedId;

  const activeZone = BONE_ZONES.find((z) => z.id === activeId) ?? BONE_ZONES[0];

  const handleSelect = (id: string) => {
    if (!interactive) return;
    playTap();
    setSelectedId(id);
    const zone = BONE_ZONES.find((z) => z.id === id);
    if (zone) {
      speak(`${zone.name}. ${zone[ageGroup]}`);
    }
    if (!discovered.includes(id)) {
      const next = [...discovered, id];
      setDiscovered(next);
      if (next.length === BONE_ZONES.length) {
        playCorrect();
      }
      onLabProgress?.(next.length >= 5, `${next.length} / 5 bone teams discovered`);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-sky-900/95 rounded-3xl p-4 border-4 border-sky-300 shadow-inner min-h-[270px]">
        <div className="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-700/80 text-sky-100">
          X-Ray Lab 🦴
        </div>
        {interactive && (
          <div className="absolute top-3 right-3 text-xs font-extrabold px-3 py-1 rounded-full bg-amber-300 text-amber-950">
            {discovered.length}/5 Found
          </div>
        )}
        <svg viewBox="0 0 220 260" className="w-52 h-64 select-none">
          {/* Body silhouette */}
          <ellipse cx="110" cy="44" rx="28" ry="30" fill="#1E3A5F" opacity="0.6" />
          <rect x="76" y="76" width="68" height="84" rx="26" fill="#1E3A5F" opacity="0.6" />

          {/* Skull */}
          <g
            onClick={() => handleSelect('skull')}
            className={`${interactive ? 'cursor-pointer' : ''} ${activeId === 'skull' ? 'anim-wiggle' : ''}`}
          >
            <circle
              cx="110"
              cy="42"
              r="24"
              fill={activeId === 'skull' ? '#FEF08A' : '#F8FAFC'}
              stroke={activeId === 'skull' ? '#F59E0B' : '#CBD5E1'}
              strokeWidth="3"
            />
            <rect
              x="98"
              y="56"
              width="24"
              height="12"
              rx="5"
              fill={activeId === 'skull' ? '#FEF08A' : '#F8FAFC'}
              stroke={activeId === 'skull' ? '#F59E0B' : '#CBD5E1'}
              strokeWidth="2.5"
            />
            <circle cx="101" cy="41" r="5" fill="#0F172A" />
            <circle cx="119" cy="41" r="5" fill="#0F172A" />
            <path d="M104 61h12" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Spine */}
          <g
            onClick={() => handleSelect('spine')}
            className={interactive ? 'cursor-pointer' : ''}
          >
            {[74, 84, 94, 104, 114, 124, 134, 144].map((y) => (
              <rect
                key={y}
                x="104"
                y={y}
                width="12"
                height="7"
                rx="3"
                fill={activeId === 'spine' ? '#38BDF8' : '#E2E8F0'}
                stroke={activeId === 'spine' ? '#0284C7' : '#94A3B8'}
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* Rib Cage */}
          <g
            onClick={() => handleSelect('ribs')}
            className={interactive ? 'cursor-pointer' : ''}
          >
            {[82, 94, 106, 118].map((y, idx) => (
              <path
                key={y}
                d={`M103 ${y} C76 ${y - 2}, 75 ${y + 10}, 98 ${y + 11} M117 ${y} C144 ${y - 2}, 145 ${y + 10}, 122 ${y + 11}`}
                fill="none"
                stroke={activeId === 'ribs' ? '#FB7185' : '#F1F5F9'}
                strokeWidth={5 - idx * 0.3}
                strokeLinecap="round"
              />
            ))}
          </g>

          {/* Pelvis */}
          <path
            d="M84 146 Q110 158 136 146 Q132 164 110 162 Q88 164 84 146Z"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="2"
          />

          {/* Arms */}
          <g
            onClick={() => handleSelect('arms')}
            className={interactive ? 'cursor-pointer' : ''}
          >
            <line
              x1="78"
              y1="82"
              x2="54"
              y2="122"
              stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="54"
              y1="122"
              x2="44"
              y2="158"
              stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="54" cy="122" r="5" fill="#FDE047" />
            <line
              x1="142"
              y1="82"
              x2="166"
              y2="122"
              stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <line
              x1="166"
              y1="122"
              x2="176"
              y2="158"
              stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="166" cy="122" r="5" fill="#FDE047" />
          </g>

          {/* Legs */}
          <g
            onClick={() => handleSelect('legs')}
            className={interactive ? 'cursor-pointer' : ''}
          >
            <line
              x1="93"
              y1="162"
              x2="88"
              y2="206"
              stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="88"
              y1="206"
              x2="86"
              y2="245"
              stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="88" cy="206" r="6" fill="#FDE047" />
            <line
              x1="127"
              y1="162"
              x2="132"
              y2="206"
              stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <line
              x1="132"
              y1="206"
              x2="134"
              y2="245"
              stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'}
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="132" cy="206" r="6" fill="#FDE047" />
          </g>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="flex flex-wrap gap-2">
            {BONE_ZONES.map((z) => {
              const isSelected = activeId === z.id;
              const isFound = discovered.includes(z.id);
              return (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => handleSelect(z.id)}
                  className={`btn-chunky px-3 py-2 rounded-2xl border-2 font-bold text-sm flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-sky-500 text-white border-sky-700 shadow-md'
                      : isFound
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <span>{z.emoji}</span>
                  <span>{z.name}</span>
                  {isFound && <span>✓</span>}
                </button>
              );
            })}
          </div>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-sky-200 shadow-sm">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-sky-900 mb-1">
            <span>{activeZone.emoji}</span>
            <span>{activeZone.name}</span>
          </div>
          <p className="text-slate-700 text-base leading-relaxed">{activeZone[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. MIGHTY MUSCLES VISUAL & LAB                                             */
/* -------------------------------------------------------------------------- */
export const MusclesVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [flexed, setFlexed] = useState(false);
  const [toggles, setToggles] = useState(0);

  const isFlexed = !interactive && sceneStep !== undefined ? sceneStep % 2 === 1 : flexed;

  const handleToggle = (nextFlex: boolean) => {
    if (!interactive) return;
    playTap();
    setFlexed(nextFlex);
    const nextCount = toggles + 1;
    setToggles(nextCount);
    if (nextCount === 3) playCorrect();
    speak(
      nextFlex
        ? ageGroup === 'little'
          ? 'Flex! Your front bicep muscle pulls your arm up tight!'
          : 'Bicep contracts and pulls the forearm up while your tricep relaxes!'
        : ageGroup === 'little'
          ? 'Relax! Your back tricep muscle pulls your arm straight again!'
          : 'Tricep contracts and pulls your forearm straight while the bicep relaxes!'
    );
    onLabProgress?.(nextCount >= 3, `${Math.min(nextCount, 3)} / 3 flex tests`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-orange-100/80 rounded-3xl p-4 border-4 border-orange-300 min-h-[260px]">
        <svg viewBox="0 0 280 200" className="w-full max-w-[300px] h-52 select-none">
          {/* Shoulder & Upper Arm Skin */}
          <rect x="28" y="88" width="128" height="58" rx="29" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
          {/* Upper Arm Bone (Humerus) */}
          <rect x="44" y="110" width="104" height="14" rx="7" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />

          {/* Bicep (top) */}
          <path
            d={
              isFlexed
                ? 'M56 110 Q96 58 136 110 Q96 112 56 110Z'
                : 'M56 110 Q96 86 136 110 Q96 114 56 110Z'
            }
            fill={isFlexed ? '#EF4444' : '#FB7185'}
            stroke="#991B1B"
            strokeWidth="2.5"
            className="transition-all duration-300"
          />

          {/* Tricep (bottom) */}
          <path
            d={
              isFlexed
                ? 'M56 124 Q96 138 136 124 Q96 122 56 124Z'
                : 'M56 124 Q96 156 136 124 Q96 122 56 124Z'
            }
            fill={isFlexed ? '#FB923C' : '#EA580C'}
            stroke="#9A3412"
            strokeWidth="2.5"
            className="transition-all duration-300"
          />

          {/* Forearm rotating around elbow (148, 117) */}
          <g
            style={{
              transformOrigin: '148px 117px',
              transform: isFlexed ? 'rotate(-68deg)' : 'rotate(-6deg)',
              transition: 'transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <rect x="140" y="96" width="102" height="42" rx="21" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
            <rect x="148" y="111" width="84" height="12" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="242" cy="117" r="16" fill="#FCD34D" stroke="#F59E0B" strokeWidth="3" />
          </g>

          {/* Elbow joint */}
          <circle cx="148" cy="117" r="9" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.5" />
          {/* Labels */}
          <text x="96" y="75" textAnchor="middle" fontSize="11" fontWeight="800" fill="#991B1B">
            BICEP {isFlexed ? '(PULLING!)' : '(relaxed)'}
          </text>
          <text x="96" y="168" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
            TRICEP {isFlexed ? '(relaxed)' : '(PULLING!)'}
          </text>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`btn-chunky py-3.5 px-4 rounded-2xl font-display font-bold text-lg border-b-4 ${
                flexed
                  ? 'bg-red-500 text-white border-red-700 shadow-md'
                  : 'bg-white text-red-700 border-red-300'
              }`}
            >
              💪 FLEX!
            </button>
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`btn-chunky py-3.5 px-4 rounded-2xl font-display font-bold text-lg border-b-4 ${
                !flexed
                  ? 'bg-orange-500 text-white border-orange-700 shadow-md'
                  : 'bg-white text-orange-700 border-orange-300'
              }`}
            >
              🙌 RELAX!
            </button>
          </div>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-orange-200 shadow-sm">
          <div className="font-display font-bold text-orange-950 text-lg mb-1">
            {isFlexed ? 'Bicep Pulls Up!' : 'Tricep Pulls Straight!'}
          </div>
          <p className="text-slate-700 leading-relaxed">
            {isFlexed
              ? ageGroup === 'little'
                ? 'Look! Your bicep gets short and bumpy to pull your arm up, while your tricep stretches out!'
                : 'Your bicep contracts (shortens) and pulls on the tendon to lift your forearm while your tricep relaxes.'
              : ageGroup === 'little'
                ? 'Now your back tricep pulls your arm straight again! Muscles always work in buddy pairs!'
                : 'Because muscles can only pull, your tricep contracts to straighten your arm while the bicep lengthens.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. PUMPING HEART & CIRCULATION VISUAL & LAB                                */
/* -------------------------------------------------------------------------- */
export const HeartVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [fastMode, setFastMode] = useState(false);
  const [pumps, setPumps] = useState(0);

  const isFast = !interactive && sceneStep !== undefined ? sceneStep === 3 : fastMode;

  const handlePump = () => {
    if (!interactive) return;
    playHeartbeat();
    const next = pumps + 1;
    setPumps(next);
    if (next === 4) playCorrect();
    onLabProgress?.(next >= 4, `${Math.min(next, 4)} / 4 heartbeats pumped`);
  };

  const handleMode = (fast: boolean) => {
    if (!interactive) return;
    playHeartbeat();
    setFastMode(fast);
    speak(
      fast
        ? 'Jumping jacks! Your muscles want more oxygen, so your heart beats fast!'
        : 'Resting mode! Slow and steady thump-thump!'
    );
    onLabProgress?.(pumps >= 2 || fast, fast ? 'Exercise mode tested!' : 'Resting mode');
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-rose-100/80 rounded-3xl p-4 border-4 border-rose-300 min-h-[260px]">
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-rose-700 font-extrabold text-xs border border-rose-200">
          {isFast ? '⚡ ~140 BPM (Exercise)' : '😌 ~80 BPM (Resting)'}
        </div>
        <svg viewBox="0 0 280 220" className="w-full max-w-[300px] h-56 select-none">
          {/* Lungs icon top */}
          <rect x="98" y="14" width="84" height="32" rx="14" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="2.5" />
          <text x="140" y="35" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F766E">
            🫁 LUNGS (+O₂)
          </text>

          {/* Body muscles icon bottom */}
          <rect x="86" y="176" width="108" height="32" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <text x="140" y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">
            💪 BODY MUSCLES
          </text>

          {/* Artery loop (oxygen-rich red, left side going down) */}
          <path
            d="M115 105 C50 105, 42 188, 86 192"
            fill="none"
            stroke="#EF4444"
            strokeWidth="7"
            strokeLinecap="round"
            className={isFast ? 'anim-flow-fast' : 'anim-flow'}
          />
          {/* Vein loop (returning blue, right side going up) */}
          <path
            d="M194 192 C238 188, 230 105, 165 105"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="7"
            strokeLinecap="round"
            className={isFast ? 'anim-flow-fast' : 'anim-flow'}
          />
          {/* Heart <-> Lungs */}
          <path
            d="M126 84 L126 46 M154 46 L154 84"
            fill="none"
            stroke="#F43F5E"
            strokeWidth="5"
            strokeLinecap="round"
            className={isFast ? 'anim-flow-fast' : 'anim-flow'}
          />

          {/* Pumping Heart */}
          <g
            onClick={handlePump}
            className={`${interactive ? 'cursor-pointer' : ''} ${
              isFast ? 'anim-heartbeat-fast' : 'anim-heartbeat-rest'
            }`}
          >
            <path
              d="M140 152 C140 152 96 124 96 95 C96 78 110 68 124 68 C133 68 138 74 140 79 C142 74 147 68 156 68 C170 68 184 78 184 95 C184 124 140 152 140 152Z"
              fill="#E11D48"
              stroke="#9F1239"
              strokeWidth="3"
            />
            <text x="140" y="112" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">
              HEART
            </text>
          </g>

          <text x="34" y="142" fontSize="10" fontWeight="800" fill="#DC2626">
            Artery
          </text>
          <text x="218" y="142" fontSize="10" fontWeight="800" fill="#2563EB">
            Vein
          </text>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleMode(false)}
                className={`btn-chunky py-3 px-3 rounded-2xl font-display font-bold border-b-4 ${
                  !fastMode
                    ? 'bg-rose-500 text-white border-rose-700'
                    : 'bg-white text-rose-700 border-rose-200'
                }`}
              >
                😌 Resting
              </button>
              <button
                type="button"
                onClick={() => handleMode(true)}
                className={`btn-chunky py-3 px-3 rounded-2xl font-display font-bold border-b-4 ${
                  fastMode
                    ? 'bg-rose-600 text-white border-rose-800'
                    : 'bg-white text-rose-700 border-rose-200'
                }`}
              >
                🏃 Jumping Jacks!
              </button>
            </div>
            <button
              type="button"
              onClick={handlePump}
              className="btn-chunky py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display font-bold text-lg border-b-4 border-amber-600"
            >
              💓 Tap to Pump Blood! ({pumps}/4)
            </button>
          </>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-rose-200 shadow-sm">
          <p className="text-slate-700 leading-relaxed">
            {isFast
              ? ageGroup === 'little'
                ? 'Zoom! Your heart beats super fast to rush extra red oxygen blood to your jumping muscles!'
                : 'During exercise, your heart rate jumps so arteries rush oxygen-rich blood faster to hard-working muscles.'
              : ageGroup === 'little'
                ? 'Red arteries carry fresh oxygen away from your heart, and blue veins bring blood back for a refill!'
                : 'Arteries carry oxygen-rich blood away to your body, while veins return oxygen-poor blood to your heart and lungs.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. RESPIRATORY / LUNGS VISUAL & LAB                                        */
/* -------------------------------------------------------------------------- */
export const LungsVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [inhaling, setInhaling] = useState(true);
  const [breaths, setBreaths] = useState(0);

  const isInhale = !interactive && sceneStep !== undefined ? sceneStep % 2 === 0 : inhaling;

  const handleBreath = (nextInhale: boolean) => {
    if (!interactive) return;
    playTap();
    setInhaling(nextInhale);
    const next = breaths + 1;
    setBreaths(next);
    if (next === 3) playCorrect();
    speak(
      nextInhale
        ? 'Breathe in! Diaphragm pulls down and lungs fill with fresh oxygen!'
        : 'Breathe out! Diaphragm pushes up and carbon dioxide whooshes out!'
    );
    onLabProgress?.(next >= 3, `${Math.min(next, 3)} / 3 deep breaths`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-teal-100/80 rounded-3xl p-4 border-4 border-teal-300 min-h-[260px]">
        <svg viewBox="0 0 260 220" className="w-full max-w-[280px] h-56 select-none">
          {/* Windpipe / Trachea */}
          <rect x="120" y="18" width="20" height="58" rx="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          {[28, 38, 48, 58].map((y) => (
            <line key={y} x1="122" y1={y} x2="138" y2={y} stroke="#94A3B8" strokeWidth="2" />
          ))}
          {/* Bronchi branches */}
          <path d="M130 72 L96 98 M130 72 L164 98" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />

          {/* Left & Right Lungs */}
          <g
            style={{
              transformOrigin: '130px 115px',
              transform: isInhale ? 'scale(1.12)' : 'scale(0.88)',
              transition: 'transform 0.7s ease-in-out',
            }}
          >
            {/* Right lung (viewer's left) */}
            <path
              d="M118 78 C84 72, 54 102, 56 144 C58 164, 96 168, 118 154 Z"
              fill="#FDA4AF"
              stroke="#E11D48"
              strokeWidth="3"
            />
            {/* Left lung (viewer's right, slightly smaller for heart) */}
            <path
              d="M142 78 C176 72, 204 102, 202 144 C200 162, 168 165, 146 154 C140 144, 144 132, 142 122 Z"
              fill="#FDA4AF"
              stroke="#E11D48"
              strokeWidth="3"
            />
            <text x="88" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="#881337">
              {isInhale ? 'O₂ ✨' : 'CO₂'}
            </text>
            <text x="172" y="128" textAnchor="middle" fontSize="13" fontWeight="800" fill="#881337">
              {isInhale ? 'O₂ ✨' : 'CO₂'}
            </text>
          </g>

          {/* Diaphragm Muscle */}
          <path
            d={isInhale ? 'M50 184 Q130 198 210 184' : 'M50 184 Q130 156 210 184'}
            fill="none"
            stroke="#0F766E"
            strokeWidth="9"
            strokeLinecap="round"
            className="transition-all duration-700"
          />
          <text x="130" y="210" textAnchor="middle" fontSize="11" fontWeight="800" fill="#115E59">
            DIAPHRAGM ({isInhale ? 'PULLS DOWN ↓' : 'PUSHES UP ↑'})
          </text>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleBreath(true)}
              className={`btn-chunky py-3.5 px-3 rounded-2xl font-display font-bold text-base border-b-4 ${
                inhaling
                  ? 'bg-teal-500 text-white border-teal-700'
                  : 'bg-white text-teal-800 border-teal-200'
              }`}
            >
              🌬️ Breathe IN
            </button>
            <button
              type="button"
              onClick={() => handleBreath(false)}
              className={`btn-chunky py-3.5 px-3 rounded-2xl font-display font-bold text-base border-b-4 ${
                !inhaling
                  ? 'bg-cyan-600 text-white border-cyan-800'
                  : 'bg-white text-cyan-800 border-cyan-200'
              }`}
            >
              💨 Breathe OUT
            </button>
          </div>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-teal-200 shadow-sm">
          <div className="font-display font-bold text-teal-950 text-lg mb-1">
            {isInhale ? 'Inhale: Fresh Oxygen In!' : 'Exhale: Carbon Dioxide Out!'}
          </div>
          <p className="text-slate-700 leading-relaxed">
            {isInhale
              ? ageGroup === 'little'
                ? 'Your diaphragm pulls DOWN so your pink lungs puff up like big balloons full of oxygen!'
                : 'Your diaphragm flattens downward, expanding your chest so fresh oxygen rushes down your trachea!'
              : ageGroup === 'little'
                ? 'Your diaphragm pushes UP to squeeze leftover carbon dioxide out so trees can breathe it!'
                : 'Your diaphragm relaxes upward, gently squeezing waste carbon dioxide back up your windpipe.'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. DIGESTIVE SYSTEM VISUAL & LAB                                           */
/* -------------------------------------------------------------------------- */
const DIGESTION_STOPS = [
  {
    name: 'Mouth & Teeth',
    emoji: '🍎',
    little: 'Chomp, chew! Teeth mash the apple and spit makes it soft and squishy!',
    big: 'Teeth mechanically break down the apple while saliva enzymes start digesting starch!',
  },
  {
    name: 'Esophagus Slide',
    emoji: '🛝',
    little: 'Whoosh! The apple slides down your stretchy food slide toward your tummy!',
    big: 'Muscular waves (peristalsis) squeeze chewed food down the esophagus to your stomach!',
  },
  {
    name: 'Stomach Blender',
    emoji: '🥣',
    little: 'Squish and swirl! Strong tummy juices turn the apple into yummy energy soup!',
    big: 'Stomach muscles churn food with strong hydrochloric acid and enzymes into liquid chyme!',
  },
  {
    name: 'Small Intestine',
    emoji: '🌀',
    little: 'This super-long winding tunnel grabs all the vitamins and energy for your blood!',
    big: 'Inside this 20-foot winding tube, millions of tiny villi absorb vitamins & fuel into your blood!',
  },
  {
    name: 'Large Intestine + Energy!',
    emoji: '⚡',
    little: 'The large intestine saves leftover water, and you get super energy to play!',
    big: 'The large intestine absorbs remaining water while your cells use the apple’s energy to power you!',
  },
];

export const DigestionVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [stopIdx, setStopIdx] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);

  const activeIdx = !interactive && sceneStep !== undefined ? Math.min(4, sceneStep) : stopIdx;
  const current = DIGESTION_STOPS[activeIdx];

  const handleNext = () => {
    if (!interactive) return;
    playTap();
    const next = (stopIdx + 1) % DIGESTION_STOPS.length;
    setStopIdx(next);
    const nextVisited = visited.includes(next) ? visited : [...visited, next];
    setVisited(nextVisited);
    if (nextVisited.length === DIGESTION_STOPS.length) {
      playCorrect();
    }
    speak(`${DIGESTION_STOPS[next].name}! ${DIGESTION_STOPS[next][ageGroup]}`);
    onLabProgress?.(nextVisited.length >= 5, `${nextVisited.length} / 5 stops explored`);
  };

  const appleCoords = [
    { x: 115, y: 32 },
    { x: 115, y: 74 },
    { x: 136, y: 116 },
    { x: 115, y: 164 },
    { x: 158, y: 184 },
  ][activeIdx];

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-amber-100/80 rounded-3xl p-4 border-4 border-amber-300 min-h-[260px]">
        <svg viewBox="0 0 230 220" className="w-56 h-56 select-none">
          {/* Torso outline */}
          <rect x="48" y="14" width="134" height="196" rx="45" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
          {/* Mouth */}
          <ellipse cx="115" cy="32" rx="22" ry="11" fill="#FCA5A5" stroke="#E11D48" strokeWidth="2.5" />
          {/* Esophagus */}
          <rect x="108" y="42" width="14" height="52" rx="6" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
          {/* Stomach */}
          <path
            d="M112 92 C148 84, 168 112, 146 132 C126 146, 98 134, 108 110 Z"
            fill="#FB7185"
            stroke="#BE123C"
            strokeWidth="2.5"
          />
          {/* Small intestine */}
          <path
            d="M90 152 Q115 142 140 152 Q115 162 90 168 Q115 178 140 170"
            fill="none"
            stroke="#F472B6"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Large intestine frame */}
          <path
            d="M74 188 L74 146 Q115 138 156 146 L156 190"
            fill="none"
            stroke="#D97706"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Moving Apple Marker */}
          <g
            style={{
              transform: `translate(${appleCoords.x}px, ${appleCoords.y}px)`,
              transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
            <text x="0" y="5" textAnchor="middle" fontSize="15">
              {current.emoji}
            </text>
          </g>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <button
            type="button"
            onClick={handleNext}
            className="btn-chunky py-3.5 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white font-display font-bold text-lg border-b-4 border-amber-700 shadow-md"
          >
            🍎 Next Digestion Stop! ({activeIdx + 1}/5)
          </button>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 shadow-sm">
          <div className="font-display font-bold text-amber-950 text-lg mb-1">
            {current.emoji} Stop {activeIdx + 1}: {current.name}
          </div>
          <p className="text-slate-700 leading-relaxed">{current[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. BRAIN & NERVOUS SYSTEM VISUAL & LAB                                     */
/* -------------------------------------------------------------------------- */
const SENSE_BUTTONS = [
  {
    id: 'sight',
    label: 'Rainbow!',
    emoji: '🌈',
    little: 'Your eyes spot a bright rainbow and zip a picture signal to your brain!',
    big: 'Photoreceptors in your eyes convert light waves into electrical signals for your visual cortex!',
  },
  {
    id: 'sound',
    label: 'Drumbeat!',
    emoji: '🥁',
    little: 'Sound waves tickle your eardrums and send a boom-boom message to your brain!',
    big: 'Sound vibrations travel through tiny ear bones and fire auditory nerves to your brain!',
  },
  {
    id: 'touch',
    label: 'Soft Puppy!',
    emoji: '🐶',
    little: 'Skin nerves in your hand zoom up your arm to say: "Ooo, fluffy puppy!"',
    big: 'Touch receptors shoot electrical impulses up your spinal cord at 200+ mph: "Soft fur!"',
  },
  {
    id: 'taste',
    label: 'Sweet Berry!',
    emoji: '🍓',
    little: 'Taste buds on your tongue shout "YUM, sweet strawberry!" right to your brain!',
    big: 'Thousands of taste buds signal your brain’s taste center to recognize sweet berry flavor!',
  },
  {
    id: 'smell',
    label: 'Warm Cocoa!',
    emoji: '☕',
    little: 'Your nose sniffs yummy chocolate and tells your brain right away!',
    big: 'Olfactory nerves in your nose send instant smell signals straight to your brain’s memory center!',
  },
] as const;

export const BrainVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [activeSense, setActiveSense] = useState<string>('sight');
  const [triggered, setTriggered] = useState<string[]>([]);

  const currentId =
    !interactive && sceneStep !== undefined
      ? (SENSE_BUTTONS[sceneStep % SENSE_BUTTONS.length]?.id ?? 'sight')
      : activeSense;

  const sense = SENSE_BUTTONS.find((s) => s.id === currentId) ?? SENSE_BUTTONS[0];

  const handleZap = (id: string) => {
    if (!interactive) return;
    playZap();
    setActiveSense(id);
    const chosen = SENSE_BUTTONS.find((s) => s.id === id);
    if (chosen) speak(`${chosen.label} ${chosen[ageGroup]}`);
    if (!triggered.includes(id)) {
      const next = [...triggered, id];
      setTriggered(next);
      if (next.length === SENSE_BUTTONS.length) playCorrect();
      onLabProgress?.(next.length >= 5, `${next.length} / 5 senses zapped`);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-purple-950 rounded-3xl p-4 border-4 border-purple-300 min-h-[260px]">
        <svg viewBox="0 0 240 220" className="w-56 h-56 select-none">
          {/* Nerve branches */}
          <path
            d="M120 112 L120 206"
            stroke="#FDE047"
            strokeWidth="7"
            strokeLinecap="round"
            className="anim-flow-fast"
          />
          <path
            d="M120 132 Q70 140 36 168 M120 132 Q170 140 204 168 M120 165 Q65 182 42 204 M120 165 Q175 182 198 204"
            fill="none"
            stroke="#C084FC"
            strokeWidth="4"
            strokeLinecap="round"
            className="anim-flow-fast"
          />
          {/* Brain lobes */}
          <g className="anim-pulse-glow">
            <path
              d="M72 78 C62 46, 94 28, 118 36 C138 26, 174 42, 168 76 C180 94, 166 116, 142 114 C128 118, 112 118, 98 114 C74 116, 62 96, 72 78Z"
              fill="#F472B6"
              stroke="#FDF4FF"
              strokeWidth="3"
            />
            <path
              d="M90 58 Q104 70 92 84 M118 44 L118 106 M146 58 Q134 72 148 86"
              fill="none"
              stroke="#9D174D"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
          <text x="120" y="24" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FDE047">
            ⚡ {sense.emoji} {sense.label.toUpperCase()}
          </text>
          <text x="120" y="216" textAnchor="middle" fontSize="11" fontWeight="800" fill="#E9D5FF">
            SPINAL CORD SUPERHIGHWAY
          </text>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="flex flex-wrap gap-2">
            {SENSE_BUTTONS.map((btn) => {
              const active = currentId === btn.id;
              const done = triggered.includes(btn.id);
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleZap(btn.id)}
                  className={`btn-chunky px-3 py-2 rounded-2xl border-2 font-bold text-sm flex items-center gap-1.5 ${
                    active
                      ? 'bg-purple-600 text-white border-purple-800 shadow-md'
                      : done
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                        : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  <span>{btn.emoji}</span>
                  <span>{btn.label}</span>
                  {done && <span>✓</span>}
                </button>
              );
            })}
          </div>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-purple-200 shadow-sm">
          <div className="font-display font-bold text-purple-950 text-lg mb-1">
            {sense.emoji} {sense.label}
          </div>
          <p className="text-slate-700 leading-relaxed">{sense[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. IMMUNE SYSTEM VISUAL & GERM-ZAPPER LAB                                  */
/* -------------------------------------------------------------------------- */
const INITIAL_GERMS = [
  { id: 1, x: 52, y: 60, color: '#84CC16' },
  { id: 2, x: 186, y: 54, color: '#A3E635' },
  { id: 3, x: 76, y: 158, color: '#22C55E' },
  { id: 4, x: 196, y: 148, color: '#4ADE80' },
  { id: 5, x: 130, y: 108, color: '#65A30D' },
];

export const ImmuneVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [zappedIds, setZappedIds] = useState<number[]>([]);
  const [defenderPos, setDefenderPos] = useState<{ x: number; y: number }>({ x: 120, y: 190 });

  const effectiveZapped =
    !interactive && sceneStep !== undefined
      ? sceneStep === 0
        ? []
        : sceneStep === 1
          ? [1, 2]
          : [1, 2, 3, 4]
      : zappedIds;

  const handleZapGerm = (germ: (typeof INITIAL_GERMS)[number]) => {
    if (!interactive || zappedIds.includes(germ.id)) return;
    playZap();
    setDefenderPos({ x: germ.x, y: germ.y });
    const next = [...zappedIds, germ.id];
    setZappedIds(next);
    if (next.length === INITIAL_GERMS.length) {
      playCorrect();
      speak('Awesome! Your superhero white blood cells cleared all the germs!');
    }
    onLabProgress?.(next.length >= INITIAL_GERMS.length, `${next.length} / 5 germs zapped!`);
  };

  const resetGerms = () => {
    playTap();
    setZappedIds([]);
    setDefenderPos({ x: 120, y: 190 });
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-rose-950 rounded-3xl p-4 border-4 border-emerald-300 min-h-[260px]">
        <div className="absolute top-3 left-3 text-xs font-extrabold px-2.5 py-1 rounded-full bg-emerald-500 text-white">
          🛡️ Germ Zapper ({effectiveZapped.length}/5)
        </div>
        <svg viewBox="0 0 240 210" className="w-full max-w-[280px] h-52 select-none">
          {/* Bloodstream backdrop red cells */}
          <ellipse cx="40" cy="110" rx="14" ry="9" fill="#E11D48" opacity="0.45" />
          <ellipse cx="205" cy="95" rx="14" ry="9" fill="#E11D48" opacity="0.45" />
          <ellipse cx="135" cy="34" rx="13" ry="8" fill="#E11D48" opacity="0.45" />

          {/* Germs */}
          {INITIAL_GERMS.map((g) => {
            const zapped = effectiveZapped.includes(g.id);
            if (zapped) {
              return (
                <text key={g.id} x={g.x} y={g.y + 6} textAnchor="middle" fontSize="22">
                  ✨
                </text>
              );
            }
            return (
              <g
                key={g.id}
                onClick={() => handleZapGerm(g)}
                className={`${interactive ? 'cursor-pointer' : ''} anim-float`}
              >
                <circle cx={g.x} cy={g.y} r="17" fill={g.color} stroke="#ECFCCB" strokeWidth="2.5" />
                <circle cx={g.x - 5} cy={g.y - 3} r="2.8" fill="#0F172A" />
                <circle cx={g.x + 5} cy={g.y - 3} r="2.8" fill="#0F172A" />
                <path
                  d={`M${g.x - 6} ${g.y + 6} Q${g.x} ${g.y + 2} ${g.x + 6} ${g.y + 6}`}
                  stroke="#0F172A"
                  strokeWidth="2"
                  fill="none"
                />
              </g>
            );
          })}

          {/* White Blood Cell Superhero */}
          <g
            style={{
              transform: `translate(${defenderPos.x}px, ${defenderPos.y}px)`,
              transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="4" />
            <text x="0" y="6" textAnchor="middle" fontSize="18">
              🦸
            </text>
          </g>
        </svg>
      </div>

      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && effectiveZapped.length === INITIAL_GERMS.length && (
          <button
            type="button"
            onClick={resetGerms}
            className="btn-chunky py-2.5 px-4 rounded-2xl bg-emerald-500 text-white font-display font-bold border-b-4 border-emerald-700"
          >
            🔄 Play Again!
          </button>
        )}
        <div className="bg-white rounded-2xl p-4 border-2 border-emerald-200 shadow-sm">
          <div className="font-display font-bold text-emerald-950 text-lg mb-1">
            {effectiveZapped.length === 5 ? '🎉 Bloodstream Protected!' : '🦸 White Blood Cells Ready!'}
          </div>
          <p className="text-slate-700 leading-relaxed">
            {effectiveZapped.length === 5
              ? ageGroup === 'little'
                ? 'Hooray! Your white blood cells gobbled up every sneaky germ and remembered how to beat them!'
                : 'Mission accomplished! Your white blood cells cleared the invaders and stored antibody blueprints for next time!'
              : ageGroup === 'little'
                ? 'Tap each wiggly green germ to send your superhero White Blood Cell zooming over!'
                : 'Tap all 5 green germs to deploy White Blood Cells and build immune memory!'}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* DISPATCHER & FULL BODY MAP                                                 */
/* -------------------------------------------------------------------------- */
export const LessonVisualStage: React.FC<
  VisualProps & { labId: InteractiveLabId }
> = ({ labId, ...props }) => {
  switch (labId) {
    case 'skeleton':
      return <SkeletonVisual {...props} />;
    case 'muscles':
      return <MusclesVisual {...props} />;
    case 'heart':
      return <HeartVisual {...props} />;
    case 'lungs':
      return <LungsVisual {...props} />;
    case 'digestion':
      return <DigestionVisual {...props} />;
    case 'brain':
      return <BrainVisual {...props} />;
    case 'immune':
      return <ImmuneVisual {...props} />;
  }
};

export const FullBodyMap: React.FC<{ completedLessonIds: string[] }> = ({
  completedLessonIds,
}) => {
  const has = (id: string) => completedLessonIds.includes(id);

  return (
    <svg viewBox="0 0 180 220" className="w-36 h-44 drop-shadow-sm select-none">
      {/* Head & Body outline */}
      <circle cx="90" cy="36" r="24" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />
      <rect x="56" y="64" width="68" height="86" rx="28" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />
      <rect x="64" y="148" width="20" height="58" rx="10" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />
      <rect x="96" y="148" width="20" height="58" rx="10" fill="#FFF1F2" stroke="#FB7185" strokeWidth="3" />

      {/* Brain */}
      <circle cx="90" cy="32" r="13" fill={has('hb-brain') ? '#A855F7' : '#E2E8F0'} />
      {/* Lungs */}
      <ellipse cx="77" cy="92" rx="11" ry="15" fill={has('hb-lungs') ? '#14B8A6' : '#E2E8F0'} />
      <ellipse cx="103" cy="92" rx="11" ry="15" fill={has('hb-lungs') ? '#14B8A6' : '#E2E8F0'} />
      {/* Heart */}
      <circle cx="93" cy="94" r="8" fill={has('hb-heart') ? '#F43F5E' : '#CBD5E1'} />
      {/* Stomach */}
      <ellipse cx="90" cy="126" rx="15" ry="11" fill={has('hb-digestion') ? '#F59E0B' : '#E2E8F0'} />
      {/* Skeleton leg highlight */}
      <line
        x1="74"
        y1="156"
        x2="74"
        y2="196"
        stroke={has('hb-skeleton') ? '#0EA5E9' : '#CBD5E1'}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Muscle highlight */}
      <circle cx="106" cy="176" r="6" fill={has('hb-muscles') ? '#F97316' : '#CBD5E1'} />
      {/* Immune shield badge */}
      {has('hb-immune') && (
        <text x="128" y="42" fontSize="20">
          🛡️
        </text>
      )}
    </svg>
  );
};

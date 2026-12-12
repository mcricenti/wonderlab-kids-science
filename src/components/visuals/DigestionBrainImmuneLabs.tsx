import React, { useEffect, useRef, useState } from 'react';
import type { VisualProps } from './SkeletonAndMusclesLabs';
import {
  playBubblePop,
  playCorrect,
  playPowerUp,
  playSpark,
  playTap,
  playZap,
  speak,
} from '../../engine/audio';

/* -------------------------------------------------------------------------- */
/* 5. DIGESTIVE SYSTEM: SNACK PICKER + BUBBLING STOMACH + ENERGY BATTERY      */
/* -------------------------------------------------------------------------- */
const SNACKS = [
  { id: 'apple', emoji: '🍎', name: 'Crunchy Apple' },
  { id: 'carrot', emoji: '🥕', name: 'Super Carrot' },
  { id: 'berry', emoji: '🍓', name: 'Sweet Berry' },
  { id: 'broccoli', emoji: '🥦', name: 'Power Broccoli' },
] as const;

const DIGESTION_STOPS = [
  {
    name: 'Chomping Mouth',
    energy: 15,
    little: 'Chomp, chew! Teeth crunch your snack while spit turns it soft and mushy!',
    big: 'Teeth mechanically grind the snack while salivary enzymes begin breaking down starch!',
  },
  {
    name: 'Esophagus Slide',
    energy: 35,
    little: 'Whoosh! Muscular rings squeeze your snack down the smooth food slide!',
    big: 'Waves of smooth muscle (peristalsis) squeeze chewed food down the esophagus—even upside down!',
  },
  {
    name: 'Bubbly Stomach Blender',
    energy: 60,
    little: 'Squish and fizz! Tummy juices churn your snack into warm energy soup!',
    big: 'Stomach muscles mix the food with strong acid and enzymes into liquid chyme and stop germs!',
  },
  {
    name: 'Small Intestine Turbo-Tunnel',
    energy: 85,
    little: 'Sparkles! This super-long winding tube sends vitamins straight into your blood!',
    big: 'Tiny villi inside this 20-foot coil absorb sugars, protein, and vitamins into your bloodstream!',
  },
  {
    name: 'Large Intestine + 100% Fuel!',
    energy: 100,
    little: 'Water droplets saved! Now your muscles and brain have 100% Super Energy!',
    big: 'The large intestine reclaims leftover water while your body cells run on 100% fresh fuel!',
  },
];

export const DigestionVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [snackIdx, setSnackIdx] = useState(0);
  const [stopIdx, setStopIdx] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);

  const snack = SNACKS[snackIdx];
  const activeIdx = !interactive && sceneStep !== undefined ? Math.min(4, sceneStep) : stopIdx;
  const current = DIGESTION_STOPS[activeIdx];

  const handleNext = () => {
    if (!interactive) return;
    playBubblePop();
    const next = (stopIdx + 1) % DIGESTION_STOPS.length;
    setStopIdx(next);
    const nextVisited = visited.includes(next) ? visited : [...visited, next];
    setVisited(nextVisited);
    if (nextVisited.length === DIGESTION_STOPS.length) {
      playPowerUp();
    }
    speak(`${DIGESTION_STOPS[next].name}! ${DIGESTION_STOPS[next][ageGroup]}`);
    onLabProgress?.(nextVisited.length >= 5, `${nextVisited.length} / 5 stations explored`);
  };

  const snackPos = [
    { x: 118, y: 36, scale: 1.05 },
    { x: 118, y: 78, scale: 0.92 },
    { x: 140, y: 122, scale: 0.88 },
    { x: 118, y: 168, scale: 0.8 },
    { x: 166, y: 192, scale: 0.95 },
  ][activeIdx];

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-amber-100 via-yellow-50 to-orange-100 rounded-3xl p-4 border-4 border-amber-300 shadow-lg min-h-[295px] w-full">
        {/* Energy Battery Meter */}
        <div className="absolute top-3 right-3 bg-white/95 rounded-2xl px-3 py-1.5 border-2 border-emerald-300 shadow-sm flex items-center gap-2">
          <span className="text-xs font-extrabold text-emerald-900">⚡ Fuel</span>
          <div className="w-16 h-3 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-500"
              style={{ width: `${current.energy}%` }}
            />
          </div>
          <span className="text-xs font-black text-emerald-700">{current.energy}%</span>
        </div>

        <svg viewBox="0 0 250 230" className="w-60 h-58 select-none">
          <defs>
            <linearGradient id="stomachGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>

          {/* Friendly Torso Cutaway */}
          <rect x="46" y="10" width="146" height="208" rx="52" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3.5" />

          {/* Chomping Mouth with animated lower teeth */}
          <ellipse cx="118" cy="34" rx="28" ry="15" fill="#9F1239" stroke="#E11D48" strokeWidth="3" />
          <path d="M98 28h40" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeDasharray="5 4" />
          <path
            d="M98 40h40"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="5 4"
            className={activeIdx === 0 ? 'anim-chew' : ''}
          />

          {/* Esophagus Tube */}
          <rect x="110" y="48" width="16" height="52" rx="7" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
          {activeIdx === 1 && (
            <ellipse cx="118" cy="76" rx="12" ry="8" fill="#FB923C" opacity="0.7" className="anim-pulse-glow" />
          )}

          {/* Bubbling Stomach Cauldron */}
          <path
            d="M114 96 C158 86, 178 118, 152 140 C130 156, 98 140, 110 114 Z"
            fill="url(#stomachGrad)"
            stroke="#9F1239"
            strokeWidth="3"
          />
          {activeIdx === 2 && (
            <g>
              <circle cx="132" cy="126" r="4" fill="#FEF08A" className="anim-bubble-rise" />
              <circle cx="146" cy="130" r="3" fill="#FEF08A" className="anim-bubble-rise" />
              <circle cx="138" cy="118" r="3.5" fill="#FFFFFF" className="anim-bubble-rise" />
            </g>
          )}

          {/* Small Intestine Glowing Coils */}
          <path
            d="M88 158 Q118 146 148 158 Q118 168 88 176 Q118 188 148 178"
            fill="none"
            stroke={activeIdx === 3 ? '#EC4899' : '#F472B6'}
            strokeWidth="13"
            strokeLinecap="round"
          />
          {activeIdx === 3 && (
            <g className="anim-pulse-glow">
              <text x="66" y="166" fontSize="14">✨</text>
              <text x="162" y="166" fontSize="14">⚡</text>
            </g>
          )}

          {/* Large Intestine Frame */}
          <path
            d="M72 200 L72 152 Q118 142 164 152 L164 200"
            fill="none"
            stroke={activeIdx === 4 ? '#10B981' : '#D97706'}
            strokeWidth="11"
            strokeLinecap="round"
            opacity="0.9"
          />
          {activeIdx === 4 && (
            <g className="anim-float">
              <text x="54" y="186" fontSize="14">💧</text>
              <text x="174" y="186" fontSize="14">💧</text>
            </g>
          )}

          {/* Moving Snack Orb */}
          <g
            style={{
              transform: `translate(${snackPos.x}px, ${snackPos.y}px) scale(${snackPos.scale})`,
              transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3.5" />
            <text x="0" y="6" textAnchor="middle" fontSize="18">
              {activeIdx === 4 ? '⚡' : snack.emoji}
            </text>
          </g>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="flex gap-2">
              {SNACKS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setSnackIdx(idx);
                    setStopIdx(0);
                  }}
                  className={`btn-chunky flex-1 py-2 px-1.5 rounded-2xl border-2 text-center ${
                    snackIdx === idx
                      ? 'bg-amber-200 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="text-2xl">{s.emoji}</div>
                  <div className="text-[11px] font-extrabold text-slate-700 truncate">
                    {s.name.split(' ')[1]}
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="btn-chunky py-3.5 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white font-display font-bold text-lg border-b-4 border-amber-700 shadow-md"
            >
              {snack.emoji} Send to Next Stop! ({activeIdx + 1}/5)
            </button>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 shadow-sm">
          <div className="font-display font-bold text-amber-950 text-lg mb-1">
            Stop {activeIdx + 1}: {current.name}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold">{current[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. BRAIN COMMAND CENTER: NEON NEURAL SPARKS + LIVE REFLEX TEST             */
/* -------------------------------------------------------------------------- */
const SENSE_BUTTONS = [
  {
    id: 'sight',
    label: 'Rainbow',
    emoji: '🌈',
    thought: 'WHOA! SO BRIGHT!',
    lobeColor: '#38BDF8',
    pathId: 'nerveSight',
    little: 'Your eyes spot a bright rainbow and zap a picture straight to your brain!',
    big: 'Eye photoreceptors convert rainbow light into lightning-fast signals for your visual cortex!',
  },
  {
    id: 'sound',
    label: 'Drumbeat',
    emoji: '🥁',
    thought: 'BOOM! BOOM! 🎵',
    lobeColor: '#F59E0B',
    pathId: 'nerveSound',
    little: 'Sound waves wiggle your eardrums and race to your brain’s music zone!',
    big: 'Sound vibrations travel through tiny ear bones and fire auditory neurons to your brain!',
  },
  {
    id: 'touch',
    label: 'Soft Puppy',
    emoji: '🐶',
    thought: 'SO FLUFFY!! 💛',
    lobeColor: '#34D399',
    pathId: 'nerveTouch',
    little: 'Skin nerves zoom up your arm and backbone: "Ooo, fluffy puppy!"',
    big: 'Touch nerves fire up your spinal cord at 200+ mph so your brain feels soft fur instantly!',
  },
  {
    id: 'taste',
    label: 'Sweet Berry',
    emoji: '🍓',
    thought: 'YUM! SWEET!',
    lobeColor: '#FB7185',
    pathId: 'nerveTaste',
    little: 'Taste buds on your tongue shout "YUM, sweet strawberry!" to your brain!',
    big: 'Thousands of taste buds signal your brain’s taste center to identify sweet berry flavor!',
  },
  {
    id: 'smell',
    label: 'Warm Cocoa',
    emoji: '☕',
    thought: 'SMELLS COZY!',
    lobeColor: '#C084FC',
    pathId: 'nerveSmell',
    little: 'Your nose sniffs yummy chocolate and wakes up your brain’s memory spot!',
    big: 'Olfactory nerves wire directly to your brain’s smell and memory headquarters!',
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
  const [sparkCount, setSparkCount] = useState(0);

  // Fun Reflex Mini-Game State
  const [reflexState, setReflexState] = useState<'idle' | 'waiting' | 'go' | 'result'>('idle');
  const [reflexMs, setReflexMs] = useState<number | null>(null);
  const reflexStartRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentId =
    !interactive && sceneStep !== undefined
      ? (SENSE_BUTTONS[sceneStep % SENSE_BUTTONS.length]?.id ?? 'sight')
      : activeSense;
  const sense = SENSE_BUTTONS.find((s) => s.id === currentId) ?? SENSE_BUTTONS[0];

  const handleZap = (id: string) => {
    if (!interactive) return;
    playSpark();
    setActiveSense(id);
    setSparkCount((c) => c + 1);
    const chosen = SENSE_BUTTONS.find((s) => s.id === id);
    if (chosen) speak(`${chosen.label}! ${chosen[ageGroup]}`);
    if (!triggered.includes(id)) {
      const next = [...triggered, id];
      setTriggered(next);
      if (next.length === SENSE_BUTTONS.length) playPowerUp();
      onLabProgress?.(next.length >= 5, `${next.length} / 5 senses zapped`);
    }
  };

  const startReflex = () => {
    playTap();
    setReflexState('waiting');
    setReflexMs(null);
    const delay = 1000 + Math.floor(Math.random() * 1400);
    timerRef.current = window.setTimeout(() => {
      reflexStartRef.current = performance.now();
      playSpark();
      setReflexState('go');
    }, delay);
  };

  const tapReflex = () => {
    if (reflexState !== 'go') return;
    const ms = Math.round(performance.now() - reflexStartRef.current);
    setReflexMs(ms);
    setReflexState('result');
    playCorrect();
    speak(`Whoa! Your brain and finger nerves fired in ${ms} milliseconds!`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-indigo-950 via-purple-950 to-slate-950 rounded-3xl p-4 border-4 border-purple-300 shadow-lg min-h-[295px] w-full overflow-hidden">
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-purple-500/30 border border-purple-300/40 text-purple-100 text-xs font-extrabold">
          ⚡ 200 MPH Nerve Network
        </div>

        <svg viewBox="0 0 280 230" className="w-full max-w-[300px] h-58 select-none">
          <defs>
            <path id="nerveSight" d="M46 168 Q78 134 114 82" />
            <path id="nerveSound" d="M234 168 Q202 134 166 82" />
            <path id="nerveTouch" d="M140 218 L140 108" />
            <path id="nerveTaste" d="M74 206 Q116 176 140 112" />
            <path id="nerveSmell" d="M206 206 Q164 176 140 112" />
            <filter id="neonGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Thought Bubble at Top */}
          <g key={`thought-${sparkCount}`}>
            <rect x="64" y="6" width="152" height="28" rx="14" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="140" y="25" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">
              {sense.emoji} {sense.thought}
            </text>
          </g>

          {/* Nerve Paths */}
          {SENSE_BUTTONS.map((s) => {
            const isActive = s.id === currentId;
            return (
              <g key={s.id}>
                <use
                  href={`#${s.pathId}`}
                  fill="none"
                  stroke={isActive ? s.lobeColor : '#6B21A8'}
                  strokeWidth={isActive ? 5.5 : 3}
                  strokeLinecap="round"
                  opacity={isActive ? 1 : 0.65}
                  filter={isActive ? 'url(#neonGlow)' : undefined}
                />
                {isActive && (
                  <circle r="6" fill="#FEF08A" filter="url(#neonGlow)">
                    <animateMotion dur="0.75s" repeatCount="indefinite">
                      <mpath href={`#${s.pathId}`} />
                    </animateMotion>
                  </circle>
                )}
              </g>
            );
          })}

          {/* Glowing Multi-Lobe Brain */}
          <g className="anim-pulse-glow">
            <path
              d="M86 88 C74 52, 110 34, 138 44 C162 34, 202 50, 194 86 C208 106, 192 130, 164 128 C148 132, 132 132, 116 128 C88 130, 74 108, 86 88Z"
              fill="#F472B6"
              stroke="#FDF4FF"
              strokeWidth="3.5"
            />
            {/* Glowing Active Lobe Highlight */}
            <circle cx="140" cy="84" r="24" fill={sense.lobeColor} opacity="0.45" filter="url(#neonGlow)" />
            {/* Brain Wrinkles & Cute Eyes */}
            <path
              d="M104 64 Q120 76 106 90 M140 48 L140 120 M176 64 Q160 76 174 90"
              fill="none"
              stroke="#831843"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="126" cy="86" r="4" fill="#1E293B" />
            <circle cx="154" cy="86" r="4" fill="#1E293B" />
            <circle cx="127.5" cy="84.5" r="1.5" fill="#FFFFFF" />
            <circle cx="155.5" cy="84.5" r="1.5" fill="#FFFFFF" />
            <path d="M132 98 Q140 106 148 98" fill="none" stroke="#831843" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Sensory Nodes along bottom */}
          <text x="38" y="182" textAnchor="middle" fontSize="22">🌈</text>
          <text x="242" y="182" textAnchor="middle" fontSize="22">🥁</text>
          <text x="72" y="220" textAnchor="middle" fontSize="20">🍓</text>
          <text x="140" y="224" textAnchor="middle" fontSize="22">🐶</text>
          <text x="208" y="220" textAnchor="middle" fontSize="20">☕</text>
        </svg>
      </div>

      {/* Controls + Reflex Speed Tester */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="flex flex-wrap gap-2">
              {SENSE_BUTTONS.map((btn) => {
                const active = currentId === btn.id;
                const done = triggered.includes(btn.id);
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => handleZap(btn.id)}
                    className={`btn-chunky px-3 py-2 rounded-2xl border-b-4 font-bold text-sm flex items-center gap-1.5 ${
                      active
                        ? 'bg-purple-600 text-white border-purple-800 shadow-md'
                        : done
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <span className="text-lg">{btn.emoji}</span>
                    <span>{btn.label}</span>
                    {done && <span className="text-emerald-600 font-black">✓</span>}
                  </button>
                );
              })}
            </div>

            {/* Interactive Reflex Speed Mini-Game */}
            <div className="bg-indigo-50 rounded-2xl p-3 border-2 border-indigo-200 flex items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-bold text-indigo-950">
                {reflexState === 'idle' && '⚡ Test YOUR real nerve speed!'}
                {reflexState === 'waiting' && '👀 Wait for the GOLDEN STAR...'}
                {reflexState === 'go' && '⭐ TAP NOW! GO GO GO!'}
                {reflexState === 'result' && `🚀 Lightning fast: ${reflexMs} ms!`}
              </div>
              {reflexState === 'go' ? (
                <button
                  type="button"
                  onClick={tapReflex}
                  className="btn-chunky px-4 py-2 rounded-xl bg-amber-400 text-amber-950 font-display font-bold border-b-4 border-amber-600 animate-pulse shrink-0"
                >
                  ⭐ TAP NOW!
                </button>
              ) : (
                <button
                  type="button"
                  disabled={reflexState === 'waiting'}
                  onClick={startReflex}
                  className="btn-chunky px-3.5 py-2 rounded-xl bg-indigo-500 text-white font-display font-bold text-sm border-b-4 border-indigo-700 disabled:opacity-50 shrink-0"
                >
                  {reflexState === 'waiting' ? 'Ready...' : '⚡ Reflex Test'}
                </button>
              )}
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-purple-200 shadow-sm">
          <div className="font-display font-bold text-purple-950 text-lg mb-1">
            {sense.emoji} {sense.label} Signal
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold">{sense[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. IMMUNE SYSTEM: GERM-ZAPPER ARCADE + SOAP BUBBLE POWER-UP                */
/* -------------------------------------------------------------------------- */
const INITIAL_GERMS = [
  { id: 1, x: 52, y: 58, color: '#84CC16', delay: '0s' },
  { id: 2, x: 196, y: 52, color: '#A3E635', delay: '0.4s' },
  { id: 3, x: 74, y: 158, color: '#22C55E', delay: '0.8s' },
  { id: 4, x: 204, y: 150, color: '#4ADE80', delay: '0.2s' },
  { id: 5, x: 130, y: 98, color: '#65A30D', delay: '0.6s' },
  { id: 6, x: 142, y: 168, color: '#16A34A', delay: '1.0s' },
];

export const ImmuneVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [zappedIds, setZappedIds] = useState<number[]>([]);
  const [defenderPos, setDefenderPos] = useState<{ x: number; y: number }>({ x: 130, y: 192 });
  const [soapWave, setSoapWave] = useState(false);

  const effectiveZapped =
    !interactive && sceneStep !== undefined
      ? sceneStep === 0
        ? []
        : sceneStep === 1
          ? [1, 2]
          : [1, 2, 3, 4, 5]
      : zappedIds;

  const handleZapGerm = (germ: (typeof INITIAL_GERMS)[number]) => {
    if (!interactive || zappedIds.includes(germ.id)) return;
    playZap();
    setDefenderPos({ x: germ.x, y: germ.y });
    const next = [...zappedIds, germ.id];
    setZappedIds(next);
    if (next.length >= 5) {
      playPowerUp();
      if (next.length === INITIAL_GERMS.length) {
        speak('Woohoo! Your superhero white blood cells cleared every single germ!');
      }
    }
    onLabProgress?.(next.length >= 5, `${next.length} / ${INITIAL_GERMS.length} germs zapped!`);
  };

  const handleSoapBlast = () => {
    if (!interactive) return;
    playBubblePop();
    setSoapWave(true);
    const remaining = INITIAL_GERMS.filter((g) => !zappedIds.includes(g.id)).slice(0, 2);
    const next = [...zappedIds, ...remaining.map((r) => r.id)];
    setZappedIds(next);
    if (next.length >= 5) playPowerUp();
    speak('Bubble blast! Soap pops germs right apart!');
    onLabProgress?.(next.length >= 5, `${next.length} / ${INITIAL_GERMS.length} germs zapped!`);
    window.setTimeout(() => setSoapWave(false), 900);
  };

  const resetGerms = () => {
    playTap();
    setZappedIds([]);
    setDefenderPos({ x: 130, y: 192 });
  };

  const allCleared = effectiveZapped.length === INITIAL_GERMS.length;

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-gradient-to-br from-rose-900 via-red-950 to-rose-950 rounded-3xl p-4 border-4 border-emerald-300 shadow-lg min-h-[290px] w-full overflow-hidden">
        <div className="absolute top-3 left-3 text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-500 text-white shadow z-10">
          🛡️ Germ Zapper ({effectiveZapped.length}/{INITIAL_GERMS.length})
        </div>

        <svg viewBox="0 0 260 220" className="w-full max-w-[300px] h-56 select-none">
          {/* Drifting Red Blood Cells Background */}
          <g opacity="0.45" className="anim-float">
            <ellipse cx="42" cy="112" rx="16" ry="10" fill="#FB7185" />
            <ellipse cx="42" cy="112" rx="8" ry="4" fill="#BE123C" />
            <ellipse cx="218" cy="96" rx="16" ry="10" fill="#FB7185" />
            <ellipse cx="218" cy="96" rx="8" ry="4" fill="#BE123C" />
            <ellipse cx="132" cy="30" rx="14" ry="8" fill="#FB7185" />
          </g>

          {/* Soap Bubble Wave Effect */}
          {soapWave && (
            <g className="anim-bubble-rise">
              {[45, 95, 145, 195, 225].map((bx, i) => (
                <circle
                  key={bx}
                  cx={bx}
                  cy={140 - i * 14}
                  r={14 + (i % 3) * 4}
                  fill="#E0F2FE"
                  stroke="#38BDF8"
                  strokeWidth="2.5"
                  opacity="0.8"
                />
              ))}
            </g>
          )}

          {/* Goofy Spiky Germs */}
          {INITIAL_GERMS.map((g) => {
            const zapped = effectiveZapped.includes(g.id);
            if (zapped) {
              return (
                <g key={g.id}>
                  <text x={g.x} y={g.y + 6} textAnchor="middle" fontSize="22">
                    ✨
                  </text>
                </g>
              );
            }
            return (
              <g
                key={g.id}
                onClick={() => handleZapGerm(g)}
                className={`${interactive ? 'cursor-pointer' : ''} anim-germ-drift`}
                style={{ animationDelay: g.delay }}
              >
                {/* Spiky Germ Crown */}
                <circle cx={g.x} cy={g.y - 18} r="4" fill={g.color} />
                <circle cx={g.x + 17} cy={g.y - 6} r="4" fill={g.color} />
                <circle cx={g.x - 17} cy={g.y - 6} r="4" fill={g.color} />
                <circle cx={g.x + 12} cy={g.y + 14} r="3.5" fill={g.color} />
                <circle cx={g.x - 12} cy={g.y + 14} r="3.5" fill={g.color} />
                {/* Germ Body */}
                <circle cx={g.x} cy={g.y} r="17" fill={g.color} stroke="#ECFCCB" strokeWidth="2.5" />
                {/* Goofy Eyes & Mischievous Grin */}
                <circle cx={g.x - 5.5} cy={g.y - 3} r="4" fill="#FFFFFF" />
                <circle cx={g.x + 5.5} cy={g.y - 3} r="4" fill="#FFFFFF" />
                <circle cx={g.x - 4.5} cy={g.y - 3} r="2" fill="#0F172A" />
                <circle cx={g.x + 6.5} cy={g.y - 3} r="2" fill="#0F172A" />
                <path
                  d={`M${g.x - 6} ${g.y + 7} Q${g.x} ${g.y + 2} ${g.x + 6} ${g.y + 7}`}
                  stroke="#0F172A"
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            );
          })}

          {/* Caped Superhero White Blood Cell */}
          <g
            style={{
              transform: `translate(${defenderPos.x}px, ${defenderPos.y}px)`,
              transition: 'transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {/* Hero Cape */}
            <path d="M-16 8 L-24 22 L0 16 L24 22 L16 8 Z" fill="#0EA5E9" />
            <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="4" />
            <text x="0" y="7" textAnchor="middle" fontSize="20">
              🦸
            </text>
          </g>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="flex gap-2.5">
            {!allCleared ? (
              <button
                type="button"
                onClick={handleSoapBlast}
                className="btn-chunky flex-1 py-3 px-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-base border-b-4 border-sky-700 shadow"
              >
                🧼 Soap Bubble Blast!
              </button>
            ) : (
              <button
                type="button"
                onClick={resetGerms}
                className="btn-chunky flex-1 py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-base border-b-4 border-emerald-700 shadow"
              >
                🔄 Play Germ-Zapper Again!
              </button>
            )}
          </div>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-emerald-200 shadow-sm">
          <div className="font-display font-bold text-emerald-950 text-lg mb-1">
            {allCleared ? '🎉 Bloodstream 100% Safe!' : '🦸 Tap Germs to Zap Them!'}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold">
            {allCleared
              ? ageGroup === 'little'
                ? 'Hooray! Your white blood cell superheroes gobbled up every single germ and built super memory shields!'
                : 'Victory! Your white blood cells cleared the invaders and stored antibody blueprints to stop them even faster next time!'
              : ageGroup === 'little'
                ? 'Tap each wiggly green germ to zoom your White Blood Cell hero over—or press Soap Bubble Blast!'
                : 'Tap the drifting germs to deploy White Blood Cells, or trigger Soap Bubble Blast to help wash invaders away!'}
          </p>
        </div>
      </div>
    </div>
  );
};

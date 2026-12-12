import React, { useState } from 'react';
import type { VisualProps } from './SkeletonAndMusclesLabs';
import { playHeartbeat, playPowerUp, playWhoosh, speak } from '../../engine/audio';

/* -------------------------------------------------------------------------- */
/* 3. PUMPING HEART: 4 SPEEDS + ANIMATED BLOOD CELL SPRITES                   */
/* -------------------------------------------------------------------------- */
const HEART_MODES = [
  {
    id: 'sleep',
    label: 'Sleeping',
    emoji: '😴',
    bpm: 60,
    animClass: 'anim-heartbeat-slow',
    cellDur: '3.6s',
    little: 'Shhh! While you sleep, your heart beats nice and slow—thump... thump...',
    big: 'During deep sleep, resting muscles need less oxygen, so your heart slows to ~60 BPM!',
  },
  {
    id: 'walk',
    label: 'Walking',
    emoji: '🚶',
    bpm: 90,
    animClass: 'anim-heartbeat-rest',
    cellDur: '2.4s',
    little: 'Steady walking! Red blood trucks cruise smoothly with oxygen!',
    big: 'A steady ~90 BPM keeps red blood cells cruising smoothly through arteries and veins.',
  },
  {
    id: 'run',
    label: 'Running',
    emoji: '🏃',
    bpm: 135,
    animClass: 'anim-heartbeat-fast',
    cellDur: '1.4s',
    little: 'Zoom! Running muscles shout for extra oxygen—your heart pumps faster!',
    big: 'Running muscles burn energy fast, so your heart accelerates to ~135 BPM to rush O₂!',
  },
  {
    id: 'sprint',
    label: 'Turbo Sprint!',
    emoji: '⚡',
    bpm: 170,
    animClass: 'anim-heartbeat-turbo',
    cellDur: '0.85s',
    little: 'WHOA! Turbo speed! Look at those oxygen trucks zooming around the track!',
    big: 'Maximum effort! At ~170 BPM your heart pumps gallons of oxygen-rich blood every minute!',
  },
] as const;

export const HeartVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [modeIdx, setModeIdx] = useState(1);
  const [pumps, setPumps] = useState(0);
  const [popId, setPopId] = useState(0);

  const activeIdx =
    !interactive && sceneStep !== undefined ? Math.min(3, sceneStep) : modeIdx;
  const mode = HEART_MODES[activeIdx];

  const handlePump = () => {
    if (!interactive) return;
    playHeartbeat();
    const next = pumps + 1;
    setPumps(next);
    setPopId((n) => n + 1);
    if (next === 4) playPowerUp();
    onLabProgress?.(next >= 4, `${Math.min(next, 4)} / 4 heartbeats pumped`);
  };

  const handleSelectMode = (idx: number) => {
    if (!interactive) return;
    playHeartbeat();
    setModeIdx(idx);
    const nextPumps = Math.max(pumps, idx >= 2 ? 2 : pumps);
    setPumps(nextPumps);
    speak(`${HEART_MODES[idx].label}! ${HEART_MODES[idx][ageGroup]}`);
    onLabProgress?.(pumps >= 3 || idx >= 2, `${HEART_MODES[idx].label} (${HEART_MODES[idx].bpm} BPM)`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-gradient-to-br from-rose-100 via-pink-50 to-sky-100 rounded-3xl p-4 border-4 border-rose-300 shadow-lg min-h-[290px] w-full">
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-rose-700 font-extrabold text-xs border-2 border-rose-200 shadow-sm">
          💓 {mode.bpm} BPM • {mode.emoji} {mode.label}
        </div>
        {interactive && (
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-300 text-amber-950 font-extrabold text-xs shadow-sm">
            🚚 {pumps} O₂ Deliveries
          </div>
        )}

        <svg viewBox="0 0 300 240" className="w-full max-w-[320px] h-60 select-none">
          <defs>
            <linearGradient id="heartBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="55%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>
            <path
              id="arteryPath"
              d="M126 112 C42 112, 34 202, 102 204"
            />
            <path
              id="veinPath"
              d="M198 204 C266 202, 258 112, 174 112"
            />
            <path
              id="lungUpPath"
              d="M164 88 C176 62, 166 40, 156 36"
            />
            <path
              id="lungDownPath"
              d="M144 36 C134 40, 124 62, 136 88"
            />
          </defs>

          {/* Lungs Station (Top) */}
          <rect x="96" y="12" width="108" height="38" rx="18" fill="#CCFBF1" stroke="#14B8A6" strokeWidth="3" />
          <text x="150" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F766E">
            🫁 LUNGS (+O₂)
          </text>

          {/* Muscles Station (Bottom) */}
          <rect x="86" y="186" width="128" height="38" rx="18" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
          <text x="150" y="210" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400E">
            💪 BODY MUSCLES
          </text>

          {/* Vessel Tubes (Outer Glow + Inner Track) */}
          <use href="#arteryPath" fill="none" stroke="#FCA5A5" strokeWidth="15" strokeLinecap="round" />
          <use href="#arteryPath" fill="none" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" />

          <use href="#veinPath" fill="none" stroke="#93C5FD" strokeWidth="15" strokeLinecap="round" />
          <use href="#veinPath" fill="none" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />

          <use href="#lungUpPath" fill="none" stroke="#60A5FA" strokeWidth="7" strokeLinecap="round" />
          <use href="#lungDownPath" fill="none" stroke="#F43F5E" strokeWidth="7" strokeLinecap="round" />

          {/* REAL MOVING RED BLOOD CELLS WITH O₂ BUBBLES! */}
          {[0, 0.33, 0.66].map((offset) => (
            <g key={`rbc-${offset}-${mode.id}`}>
              <circle r="7" fill="#DC2626" stroke="#FEF08A" strokeWidth="2">
                <animateMotion
                  dur={mode.cellDur}
                  repeatCount="indefinite"
                  begin={`${offset * parseFloat(mode.cellDur)}s`}
                >
                  <mpath href="#arteryPath" />
                </animateMotion>
              </circle>
              <circle r="2.5" fill="#FEF08A">
                <animateMotion
                  dur={mode.cellDur}
                  repeatCount="indefinite"
                  begin={`${offset * parseFloat(mode.cellDur)}s`}
                >
                  <mpath href="#arteryPath" />
                </animateMotion>
              </circle>
            </g>
          ))}

          {/* MOVING RETURNING BLUE BLOOD CELLS! */}
          {[0, 0.5].map((offset) => (
            <circle key={`vbc-${offset}-${mode.id}`} r="6.5" fill="#1D4ED8" stroke="#DBEAFE" strokeWidth="2">
              <animateMotion
                dur={mode.cellDur}
                repeatCount="indefinite"
                begin={`${offset * parseFloat(mode.cellDur)}s`}
              >
                <mpath href="#veinPath" />
              </animateMotion>
            </circle>
          ))}

          {/* Cute Smiling Glossy Heart */}
          <g
            onClick={handlePump}
            className={`${interactive ? 'cursor-pointer' : ''} ${mode.animClass}`}
          >
            <path
              d="M150 164 C150 164 100 132 100 100 C100 81 116 69 132 69 C142 69 148 76 150 82 C152 76 158 69 168 69 C184 69 200 81 200 100 C200 132 150 164 150 164Z"
              fill="url(#heartBody)"
              stroke="#881337"
              strokeWidth="3.5"
            />
            {/* Glossy shine */}
            <ellipse cx="122" cy="90" rx="8" ry="5" transform="rotate(-28 122 90)" fill="#FFFFFF" opacity="0.45" />
            {/* Cute Heart Face */}
            <circle cx="136" cy="108" r="4.5" fill="#1E293B" />
            <circle cx="164" cy="108" r="4.5" fill="#1E293B" />
            <circle cx="137.5" cy="106.5" r="1.6" fill="#FFFFFF" />
            <circle cx="165.5" cy="106.5" r="1.6" fill="#FFFFFF" />
            <path
              d={activeIdx >= 2 ? 'M140 120 Q150 131 160 120Z' : 'M141 121 Q150 129 159 121'}
              fill={activeIdx >= 2 ? '#FEF08A' : 'none'}
              stroke="#FFFFFF"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>

          {/* Labels */}
          <text x="20" y="156" fontSize="11" fontWeight="900" fill="#DC2626">
            ARTERY
          </text>
          <text x="20" y="168" fontSize="9.5" fontWeight="800" fill="#991B1B">
            (O₂ Away!)
          </text>
          <text x="242" y="156" fontSize="11" fontWeight="900" fill="#1D4ED8">
            VEIN
          </text>
          <text x="234" y="168" fontSize="9.5" fontWeight="800" fill="#1E40AF">
            (Back!)
          </text>

          {/* Pop-up THUMP! when tapped */}
          {popId > 0 && (
            <text
              key={popId}
              x="150"
              y="72"
              textAnchor="middle"
              fontSize="16"
              fontWeight="900"
              fill="#E11D48"
              className="anim-pop-up"
            >
              💓 THUMP-THUMP!
            </text>
          )}
        </svg>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-2">
              {HEART_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMode(idx)}
                  className={`btn-chunky py-2.5 px-3 rounded-2xl font-display font-bold text-sm sm:text-base border-b-4 flex items-center justify-center gap-1.5 ${
                    modeIdx === idx
                      ? 'bg-rose-500 text-white border-rose-700 shadow-md'
                      : 'bg-white text-rose-800 border-rose-200 hover:border-rose-300'
                  }`}
                >
                  <span className="text-lg">{m.emoji}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePump}
              className="btn-chunky py-3.5 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display font-bold text-lg border-b-4 border-amber-600 shadow"
            >
              💓 Tap to Pump a Heartbeat! ({Math.min(pumps, 4)}/4)
            </button>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-rose-200 shadow-sm">
          <div className="font-display font-bold text-rose-950 text-lg mb-1">
            {mode.emoji} {mode.label} ({mode.bpm} Beats / Min)
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold">{mode[ageGroup]}</p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. RESPIRATORY LUNGS + GROWING CO₂-LOVING TREE                             */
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
  const treeScale = Math.min(1.35, 0.72 + breaths * 0.16);

  const handleBreath = (nextInhale: boolean) => {
    if (!interactive) return;
    playWhoosh(nextInhale);
    setInhaling(nextInhale);
    const next = breaths + 1;
    setBreaths(next);
    if (next === 3) playPowerUp();
    speak(
      nextInhale
        ? 'Breathe in! Diaphragm pulls down and your pink lungs fill up with oxygen!'
        : 'Breathe out! Carbon dioxide whooshes out—and helps the little tree grow!'
    );
    onLabProgress?.(next >= 3, `${Math.min(next, 3)} / 3 full breaths`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex items-center justify-center bg-gradient-to-b from-sky-100 via-teal-50 to-emerald-100 rounded-3xl p-4 border-4 border-teal-300 shadow-lg min-h-[290px] w-full">
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-teal-800 font-extrabold text-xs border border-teal-200">
          {isInhale ? '🌬️ INHALING O₂' : '💨 EXHALING CO₂'}
        </div>

        <svg viewBox="0 0 320 230" className="w-full max-w-[330px] h-58 select-none">
          <defs>
            <linearGradient id="lungGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FECDD3" />
              <stop offset="60%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#FB7185" />
            </linearGradient>
          </defs>

          {/* Animated Air Flow Particles at Windpipe Top */}
          {isInhale ? (
            <g className="anim-float">
              <circle cx="105" cy="14" r="9" fill="#38BDF8" opacity="0.9" />
              <text x="105" y="18" textAnchor="middle" fontSize="9" fontWeight="900" fill="#FFFFFF">O₂</text>
              <circle cx="132" cy="10" r="8" fill="#0EA5E9" opacity="0.85" />
              <text x="132" y="14" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FFFFFF">O₂</text>
            </g>
          ) : (
            <g className="anim-bubble-rise">
              <circle cx="148" cy="24" r="10" fill="#A855F7" opacity="0.85" />
              <text x="148" y="28" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#FFFFFF">CO₂</text>
              <path d="M162 24 Q205 16 238 66" fill="none" stroke="#A855F7" strokeWidth="3" strokeDasharray="5 5" />
            </g>
          )}

          {/* Ringed Windpipe (Trachea) */}
          <rect x="108" y="24" width="22" height="60" rx="7" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          {[34, 44, 54, 64, 74].map((y) => (
            <line key={y} x1="110" y1={y} x2="128" y2={y} stroke="#94A3B8" strokeWidth="2.5" />
          ))}

          {/* Lungs Inflate / Deflate Group */}
          <g
            style={{
              transformOrigin: '119px 124px',
              transform: isInhale ? 'scale(1.13)' : 'scale(0.87)',
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {/* Right Lung (Viewer's left) */}
            <path
              d="M107 82 C70 76, 38 106, 40 150 C42 172, 82 176, 107 160 Z"
              fill="url(#lungGrad)"
              stroke="#E11D48"
              strokeWidth="3"
            />
            {/* Left Lung (Viewer's right, slightly smaller for heart) */}
            <path
              d="M131 82 C166 76, 196 106, 194 150 C192 170, 160 173, 136 160 C130 148, 134 136, 131 124 Z"
              fill="url(#lungGrad)"
              stroke="#E11D48"
              strokeWidth="3"
            />

            {/* Glowing Bronchial Trees Inside Lungs */}
            <path
              d="M119 78 L84 106 M84 106 L64 118 M84 106 L74 142 M119 78 L152 106 M152 106 L172 118 M152 106 L160 140"
              fill="none"
              stroke="#FFF1F2"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Cute Lung Faces */}
            <circle cx="72" cy="128" r="3" fill="#881337" />
            <circle cx="88" cy="128" r="3" fill="#881337" />
            <path d="M76 138 Q80 144 84 138" fill="none" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="150" cy="128" r="3" fill="#881337" />
            <circle cx="166" cy="128" r="3" fill="#881337" />
            <path d="M154 138 Q158 144 162 138" fill="none" stroke="#881337" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Animated Diaphragm Muscle */}
          <path
            d={isInhale ? 'M36 190 Q119 208 202 190' : 'M36 190 Q119 158 202 190'}
            fill="none"
            stroke="#0F766E"
            strokeWidth="10"
            strokeLinecap="round"
            className="transition-all duration-700"
          />
          <text x="119" y="220" textAnchor="middle" fontSize="11" fontWeight="900" fill="#115E59">
            DIAPHRAGM ({isInhale ? 'PULLS DOWN ↓' : 'PUSHES UP ↑'})
          </text>

          {/* Cute Growing Tree Buddy That Loves Your Exhaled CO₂! */}
          <g
            style={{
              transformOrigin: '266px 195px',
              transform: `scale(${treeScale})`,
              transition: 'transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <rect x="258" y="148" width="16" height="46" rx="5" fill="#92400E" />
            <circle cx="266" cy="126" r="30" fill="#22C55E" stroke="#15803D" strokeWidth="3" />
            <circle cx="246" cy="138" r="18" fill="#4ADE80" />
            <circle cx="286" cy="138" r="18" fill="#4ADE80" />
            {/* Happy Tree Face */}
            <circle cx="258" cy="124" r="2.8" fill="#14532D" />
            <circle cx="274" cy="124" r="2.8" fill="#14532D" />
            <path d="M261 133 Q266 138 271 133" fill="none" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
            {breaths >= 2 && <text x="245" y="114" fontSize="14">🌸</text>}
            {breaths >= 3 && <text x="276" y="116" fontSize="14">🌼</text>}
          </g>
          <text x="266" y="214" textAnchor="middle" fontSize="10" fontWeight="800" fill="#166534">
            Tree Buddy 🌳
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleBreath(true)}
              className={`btn-chunky py-4 px-3 rounded-2xl font-display font-bold text-lg border-b-4 ${
                inhaling
                  ? 'bg-teal-500 text-white border-teal-700 shadow-md'
                  : 'bg-white text-teal-800 border-teal-200'
              }`}
            >
              🌬️ Breathe IN
            </button>
            <button
              type="button"
              onClick={() => handleBreath(false)}
              className={`btn-chunky py-4 px-3 rounded-2xl font-display font-bold text-lg border-b-4 ${
                !inhaling
                  ? 'bg-purple-500 text-white border-purple-700 shadow-md'
                  : 'bg-white text-purple-800 border-purple-200'
              }`}
            >
              💨 Breathe OUT
            </button>
          </div>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-teal-200 shadow-sm space-y-1.5">
          <div className="font-display font-bold text-teal-950 text-lg">
            {isInhale ? '🌬️ Inhale: Fresh Oxygen In!' : '🌳 Exhale: CO₂ Feeds the Tree!'}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold">
            {isInhale
              ? ageGroup === 'little'
                ? 'Watch your diaphragm pull DOWN! Your pink spongy lungs puff up big with fresh oxygen!'
                : 'Your diaphragm flattens downward, creating space so fresh oxygen rushes down your trachea into your bronchioles!'
              : ageGroup === 'little'
                ? 'Look! The carbon dioxide you breathe out helps your Tree Buddy grow taller and bloom flowers!'
                : 'Your diaphragm pushes upward to exhale waste CO₂—and trees absorb that CO₂ to make fresh oxygen for us!'}
          </p>
        </div>
      </div>
    </div>
  );
};

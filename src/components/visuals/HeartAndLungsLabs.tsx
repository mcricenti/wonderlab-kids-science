import React, { useState } from 'react';
import type { VisualProps } from './SkeletonAndMusclesLabs';
import { playHeartbeat, playPowerUp, playTap, playWhoosh, speak } from '../../engine/audio';

/* -------------------------------------------------------------------------- */
/* 3. CIRCULATORY SYSTEM: REAL 3D HUMAN HEART + LIVE EKG + REAL SEM CELLS     */
/* -------------------------------------------------------------------------- */
const HEART_MODES = [
  {
    id: 'sleep',
    label: 'Sleep',
    emoji: '😴',
    bpm: 60,
    animClass: 'anim-heartbeat-slow',
    ekgDur: '2.2s',
    outputLpm: '4.5 L/min',
    little: 'At 60 beats per minute, your real heart muscle squeezes gently while you sleep!',
    big: 'Resting Bradycardia/Sleep (60 BPM): Your ventricles pump ~4.5 liters of blood per minute through the aorta.',
  },
  {
    id: 'walk',
    label: 'Walk',
    emoji: '🚶',
    bpm: 90,
    animClass: 'anim-heartbeat-rest',
    ekgDur: '1.5s',
    outputLpm: '7.2 L/min',
    little: 'Steady 90 beats per minute! Notice the red aorta on top sending fresh oxygen out to your body!',
    big: 'Active Resting/Walking (90 BPM): Oxygenated blood surges out the red Arch of Aorta while blue Vena Cava returns venous blood.',
  },
  {
    id: 'run',
    label: 'Run',
    emoji: '🏃',
    bpm: 135,
    animClass: 'anim-heartbeat-fast',
    ekgDur: '0.95s',
    outputLpm: '13.5 L/min',
    little: 'Fast 135 beats per minute! Look how fast the green hospital heart monitor spikes!',
    big: 'Aerobic Exercise (135 BPM): Coronary arteries on the surface feed the myocardium itself as cardiac output doubles!',
  },
  {
    id: 'sprint',
    label: 'Sprint!',
    emoji: '⚡',
    bpm: 170,
    animClass: 'anim-heartbeat-turbo',
    ekgDur: '0.65s',
    outputLpm: '18.0 L/min',
    little: '170 beats per minute! Your fist-sized heart muscle is pumping rivers of oxygen every minute!',
    big: 'Peak Sprint (170 BPM): Maximum ventricular contraction pumps ~18 liters per minute to fuel sprinting leg muscles!',
  },
] as const;

export const HeartVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [modeIdx, setModeIdx] = useState(1);
  const [viewTab, setViewTab] = useState<'heart' | 'sem'>('heart');
  const [pumps, setPumps] = useState(0);

  const activeIdx =
    !interactive && sceneStep !== undefined ? Math.min(3, sceneStep) : modeIdx;
  const effectiveTab =
    !interactive && sceneStep === 1 ? 'sem' : viewTab;
  const mode = HEART_MODES[activeIdx];

  const handlePump = () => {
    if (!interactive) return;
    playHeartbeat();
    const next = pumps + 1;
    setPumps(next);
    if (next === 4) playPowerUp();
    onLabProgress?.(next >= 4, `${Math.min(next, 4)} / 4 cardiac cycles tested`);
  };

  const handleSelectMode = (idx: number) => {
    if (!interactive) return;
    playHeartbeat();
    setModeIdx(idx);
    setViewTab('heart');
    speak(`${HEART_MODES[idx].bpm} beats per minute! ${HEART_MODES[idx][ageGroup]}`);
    onLabProgress?.(pumps >= 2 || idx >= 2, `${HEART_MODES[idx].bpm} BPM tested`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Realistic 3D Heart + Live Hospital ECG Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-between rounded-3xl p-3 border-4 border-rose-400/70 bg-slate-950 shadow-xl min-h-[340px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200">
            {effectiveTab === 'sem'
              ? '🔬 NCI Electron Microscope (SEM)'
              : '🫀 Real 3D Anterior Human Heart'}
          </span>
          <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-300 font-mono">
            ♥ {mode.bpm} BPM • {mode.outputLpm}
          </span>
        </div>

        {effectiveTab === 'sem' ? (
          <div className="w-full max-w-[320px] rounded-2xl overflow-hidden border-2 border-rose-400/50 bg-black space-y-1.5 p-2">
            <img
              src="/images/anatomy/blood-cells-sem.jpg"
              alt="Real National Cancer Institute colorized Scanning Electron Microscope photograph of a Red Blood Cell (left), Platelet (center), and White Blood Cell (right)"
              className="w-full h-48 object-cover rounded-xl"
            />
            <div className="grid grid-cols-3 text-center text-[11px] font-extrabold text-slate-200 pt-1">
              <span className="text-rose-400">● Red Blood Cell (O₂)</span>
              <span className="text-amber-300">● Platelet (Clots)</span>
              <span className="text-sky-300">● White Cell (Defense)</span>
            </div>
          </div>
        ) : (
          <div
            onClick={handlePump}
            className={`relative w-full max-w-[300px] rounded-2xl overflow-hidden bg-white p-2 border-2 border-slate-700 ${
              interactive ? 'cursor-pointer' : ''
            }`}
          >
            <img
              src="/images/anatomy/heart-3d.jpg"
              alt="Realistic 3D anatomical anterior view of the human heart showing aorta, vena cava, pulmonary trunk, and coronary vessels"
              className={`w-full h-52 object-contain ${mode.animClass}`}
            />
          </div>
        )}

        {/* Live Hospital ECG / EKG Waveform Monitor */}
        <div className="w-full max-w-[320px] mt-2 bg-slate-900 border border-emerald-500/40 rounded-xl px-3 py-1.5 flex items-center gap-3">
          <span className="text-[10px] font-mono font-bold text-emerald-400 shrink-0">
            ECG II
          </span>
          <svg viewBox="0 0 220 36" className="w-full h-7 overflow-hidden">
            <path
              d="M0 20 L24 20 L30 15 L36 20 L44 20 L48 27 L54 4 L60 32 L65 20 L76 20 L84 12 L92 20 L120 20 L144 20 L150 15 L156 20 L164 20 L168 27 L174 4 L180 32 L185 20 L196 20 L204 12 L212 20 L220 20"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="anim-flow-fast"
              style={{ animationDuration: mode.ekgDur }}
            />
          </svg>
        </div>
      </div>

      {/* Controls & Clinical Facts */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setViewTab('heart');
                }}
                className={`btn-chunky py-2 px-3 rounded-xl font-bold text-xs sm:text-sm border-b-4 ${
                  viewTab === 'heart'
                    ? 'bg-rose-600 text-white border-rose-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🫀 3D Human Heart
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setViewTab('sem');
                  speak(
                    ageGroup === 'little'
                      ? 'Whoa! This is a real electron microscope photo of a donut-shaped red blood cell, a yellow platelet, and a blue white blood cell!'
                      : 'Real Scanning Electron Microscope photo from the National Cancer Institute: see the biconcave red blood cell, clotting platelet, and white blood cell!'
                  );
                }}
                className={`btn-chunky py-2 px-3 rounded-xl font-bold text-xs sm:text-sm border-b-4 ${
                  viewTab === 'sem'
                    ? 'bg-sky-600 text-white border-sky-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🔬 Real Blood Cells (SEM)
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {HEART_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMode(idx)}
                  className={`btn-chunky py-2 px-1.5 rounded-2xl font-display font-bold text-xs border-b-4 text-center ${
                    modeIdx === idx
                      ? 'bg-rose-500 text-white border-rose-700 shadow'
                      : 'bg-white text-rose-900 border-rose-200'
                  }`}
                >
                  <div className="text-base">{m.emoji}</div>
                  <div>{m.label}</div>
                  <div className="text-[10px] opacity-85">{m.bpm}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePump}
              className="btn-chunky py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-display font-bold text-base border-b-4 border-amber-600 shadow"
            >
              💓 Squeeze Ventricles (Systole)! ({Math.min(pumps, 4)}/4)
            </button>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-rose-200 shadow-sm space-y-1">
          {effectiveTab === 'sem' ? (
            <>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                Real Electron Microscope Photo (NCI)
              </div>
              <div className="font-display font-bold text-slate-900 text-lg">
                3 Real Cells Inside Every Drop of Blood
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-semibold">
                {ageGroup === 'little'
                  ? 'Red blood cells look like squishy red donuts carrying oxygen! The spiky yellow platelet fixes scrapes, and the fuzzy blue white blood cell fights germs!'
                  : 'Erythrocytes (red) have a biconcave disc shape to maximize oxygen surface area; platelets (yellow) form clots; leukocytes (blue) hunt pathogens.'}
              </p>
            </>
          ) : (
            <>
              <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                Cardiac Output: {mode.outputLpm} at {mode.bpm} BPM
              </div>
              <div className="font-display font-bold text-slate-900 text-lg">
                {mode.emoji} {mode.label} Physiology
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-semibold">
                {mode[ageGroup]}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. RESPIRATORY SYSTEM: REALISTIC 3D LUNGS, BRONCHIAL TREE & SPIROMETER     */
/* -------------------------------------------------------------------------- */
interface LungHotspot {
  id: string;
  name: string;
  medicalTerm: string;
  xPct: number;
  yPct: number;
  little: string;
  big: string;
}

const LUNG_HOTSPOTS: LungHotspot[] = [
  {
    id: 'trachea',
    name: 'Windpipe',
    medicalTerm: 'Cartilaginous Trachea & Larynx',
    xPct: 50,
    yPct: 24,
    little: 'See those white rings? Stiff cartilage rings keep your windpipe open like a sturdy air hose!',
    big: 'Trachea: C-shaped hyaline cartilage rings keep your airway from collapsing when you inhale strongly.',
  },
  {
    id: 'bronchi',
    name: 'Bronchial Tree',
    medicalTerm: 'Bronchi & Bronchioles',
    xPct: 33,
    yPct: 50,
    little: 'Look inside the pink lung—air tubes branch out just like an upside-down tree!',
    big: 'Bronchial Tree: Your airway branches over 20 times into tiny bronchioles ending in 300 million microscopic alveoli air sacs!',
  },
  {
    id: 'cardiac-notch',
    name: 'Left Lung Curve',
    medicalTerm: 'Left Lung & Cardiac Notch',
    xPct: 66,
    yPct: 54,
    little: 'See the curved scoop on the right side of the photo (your left lung)? That cozy space holds your heart!',
    big: 'Cardiac Notch: Notice how the left lung has 2 lobes instead of 3 and curves inward to make room for the heart’s apex!',
  },
  {
    id: 'diaphragm',
    name: 'Diaphragm Muscle',
    medicalTerm: 'Thoracic Diaphragm Dome',
    xPct: 50,
    yPct: 79,
    little: 'This curved red muscle dome under your lungs pulls DOWN to suck fresh air in!',
    big: 'Thoracic Diaphragm: Contracting flattens this muscular dome downward, dropping chest pressure so outside air rushes in.',
  },
];

export const LungsVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [inhaling, setInhaling] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('bronchi');
  const [breaths, setBreaths] = useState(0);

  const isInhale = !interactive && sceneStep !== undefined ? sceneStep % 2 === 0 : inhaling;
  const activeId =
    !interactive && sceneStep !== undefined
      ? (LUNG_HOTSPOTS[sceneStep % LUNG_HOTSPOTS.length]?.id ?? 'bronchi')
      : selectedId;
  const activeSpot = LUNG_HOTSPOTS.find((s) => s.id === activeId) ?? LUNG_HOTSPOTS[1];
  const volumeMl = isInhale ? 2400 : 1200;

  const handleBreath = (nextInhale: boolean) => {
    if (!interactive) return;
    playWhoosh(nextInhale);
    setInhaling(nextInhale);
    const next = breaths + 1;
    setBreaths(next);
    if (next === 3) playPowerUp();
    speak(
      nextInhale
        ? 'Inhale! Diaphragm contracts downward and lungs expand to 2,400 milliliters!'
        : 'Exhale! Diaphragm relaxes upward and your springy lungs let carbon dioxide flow out!'
    );
    onLabProgress?.(next >= 3, `${Math.min(next, 3)} / 3 respiratory cycles`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Realistic 3D Respiratory System Viewport */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-teal-400/70 bg-slate-950 shadow-xl min-h-[340px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200">
            🫁 3D Bronchial Tree &amp; Diaphragm
          </span>
          <span className="text-xs font-black font-mono px-2.5 py-1 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-200">
            Vol: {volumeMl} mL
          </span>
        </div>

        <div className="relative w-full max-w-[295px] aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
          <img
            src="/images/anatomy/lungs.jpg"
            alt="Realistic 3D anatomical view of human trachea, translucent pink spongy lungs showing branching bronchial tree, and muscular diaphragm"
            className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
            style={{
              transform: isInhale ? 'scale(1.06)' : 'scale(0.94)',
            }}
          />

          {/* Live Gas Exchange Flow Overlay */}
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
            <path
              d={isInhale ? 'M50 8 L50 42 L34 55 M50 42 L66 55' : 'M34 55 L50 42 L50 8 M66 55 L50 42'}
              fill="none"
              stroke={isInhale ? '#38BDF8' : '#C084FC'}
              strokeWidth="1.8"
              strokeDasharray="3 3"
              className="anim-flow-fast"
            />
          </svg>

          {/* Interactive Anatomical Pins */}
          {LUNG_HOTSPOTS.map((spot, idx) => {
            const isSelected = activeId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                disabled={!interactive}
                onClick={() => {
                  playTap();
                  setSelectedId(spot.id);
                  speak(`${spot.name}. ${spot[ageGroup]}`);
                }}
                style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                aria-label={`Inspect ${spot.name} (${spot.medicalTerm})`}
                aria-pressed={isSelected}
                className="-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 flex items-center justify-center focus:outline-none"
              >
                <span
                  className={`rounded-full font-display font-bold text-[10px] flex items-center justify-center transition-all ${
                    isSelected
                      ? 'w-7 h-7 bg-amber-400/20 text-amber-200 border-2 border-amber-300 shadow-[0_0_12px_#fbbf24] z-20'
                      : 'w-5 h-5 bg-slate-950/75 text-teal-200 border border-teal-300 hover:scale-110 z-10'
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Spirometer Bar */}
        <div className="w-full max-w-[295px] mt-2 bg-slate-900 border border-teal-500/30 rounded-xl px-3 py-1.5 flex items-center gap-2">
          <span className="text-[10px] font-extrabold text-teal-300 uppercase">Spirometer</span>
          <div className="flex-1 h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-700 rounded-full ${
                isInhale ? 'bg-cyan-400 w-4/5' : 'bg-purple-400 w-2/5'
              }`}
            />
          </div>
          <span className="text-[11px] font-mono font-bold text-white">
            {isInhale ? '+O₂ IN' : '-CO₂ OUT'}
          </span>
        </div>
      </div>

      {/* Controls & Anatomy Readout */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleBreath(true)}
                className={`btn-chunky py-3.5 px-3 rounded-2xl font-display font-bold text-base border-b-4 ${
                  inhaling
                    ? 'bg-teal-500 text-white border-teal-700 shadow-md'
                    : 'bg-white text-teal-800 border-teal-200'
                }`}
              >
                🌬️ Inhale (+O₂)
              </button>
              <button
                type="button"
                onClick={() => handleBreath(false)}
                className={`btn-chunky py-3.5 px-3 rounded-2xl font-display font-bold text-base border-b-4 ${
                  !inhaling
                    ? 'bg-purple-600 text-white border-purple-800 shadow-md'
                    : 'bg-white text-purple-800 border-purple-200'
                }`}
              >
                💨 Exhale (-CO₂)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {LUNG_HOTSPOTS.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setSelectedId(spot.id);
                    speak(`${spot.name}. ${spot[ageGroup]}`);
                  }}
                  className={`btn-chunky p-2 rounded-xl border-b-4 text-left font-bold text-xs flex items-center gap-1.5 ${
                    activeId === spot.id
                      ? 'bg-teal-600 text-white border-teal-800'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-black/15 inline-flex items-center justify-center font-black shrink-0">
                    {idx + 1}
                  </span>
                  <span className="truncate">{spot.name}</span>
                </button>
              ))}
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-teal-200 shadow-sm space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-teal-600">
            {activeSpot.medicalTerm}
          </div>
          <div className="font-display font-bold text-slate-900 text-lg">
            {activeSpot.name}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {activeSpot[ageGroup]}
          </p>
        </div>
      </div>
    </div>
  );
};

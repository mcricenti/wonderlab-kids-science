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
/* 5. DIGESTIVE SYSTEM: REAL 3D HUMAN GI TRACT + BOLUS TRACKER                */
/* -------------------------------------------------------------------------- */
const SNACKS = [
  { id: 'apple', emoji: '🍎', name: 'Apple' },
  { id: 'carrot', emoji: '🥕', name: 'Carrot' },
  { id: 'berry', emoji: '🍓', name: 'Berry' },
  { id: 'broccoli', emoji: '🥦', name: 'Broccoli' },
] as const;

const DIGESTION_STOPS = [
  {
    name: 'Oral Cavity & Salivary Glands',
    shortName: 'Mouth',
    metric: 'pH 7.0 • Amylase Enzymes',
    xPct: 56,
    yPct: 18,
    energy: 15,
    little: 'Look at the real mouth & salivary glands at the top! Teeth grind food while saliva starts digesting it!',
    big: 'Oral Cavity & Salivary Glands: Teeth break food down mechanically while salivary amylase begins splitting complex carbohydrates.',
  },
  {
    name: 'Muscular Esophagus',
    shortName: 'Esophagus',
    metric: '25 cm Peristalsis Tube',
    xPct: 51,
    yPct: 31,
    energy: 35,
    little: 'Follow the pink tube behind the chest! Smooth muscles squeeze food down to the stomach in about 6 seconds!',
    big: 'Esophagus: Coordinated muscular waves (peristalsis) push the food bolus down behind the trachea into the stomach.',
  },
  {
    name: 'Stomach, Liver & Gallbladder',
    shortName: 'Stomach',
    metric: 'pH 2.0 Hydrochloric Acid',
    xPct: 55,
    yPct: 45,
    energy: 60,
    little: 'See the J-shaped pink stomach tucked next to the reddish-brown liver? Strong stomach juices churn food into liquid!',
    big: 'Stomach & Liver: Gastric acid (pH ~2) and pepsin digest proteins into liquid chyme while killing bacteria; the liver makes bile.',
  },
  {
    name: 'Coiled Small Intestine',
    shortName: 'Small Intestine',
    metric: '~6 Meters (20 ft) • Villi',
    xPct: 50,
    yPct: 60,
    energy: 90,
    little: 'Look at all those pink loops in the middle! Your 20-foot small intestine absorbs almost all vitamins and fuel into your blood!',
    big: 'Small Intestine (Duodenum, Jejunum, Ileum): Microscopic finger-like villi absorb sugars, amino acids, and vitamins into capillaries.',
  },
  {
    name: 'Large Intestine (Colon)',
    shortName: 'Large Intestine',
    metric: '1.5 Meters • H₂O Reclaimed',
    xPct: 42,
    yPct: 57,
    energy: 100,
    little: 'See the wider tube framing the outside? The large intestine saves water so your body stays hydrated and energized!',
    big: 'Large Intestine (Colon): Absorbs remaining water and electrolytes with help from billions of friendly gut bacteria!',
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

  const goToStop = (next: number) => {
    if (!interactive) return;
    playBubblePop();
    setStopIdx(next);
    const nextVisited = visited.includes(next) ? visited : [...visited, next];
    setVisited(nextVisited);
    if (nextVisited.length === DIGESTION_STOPS.length) {
      playPowerUp();
    }
    speak(`${DIGESTION_STOPS[next].name}. ${DIGESTION_STOPS[next][ageGroup]}`);
    onLabProgress?.(nextVisited.length >= 5, `${nextVisited.length} / 5 GI organs traced`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Realistic 3D GI Tract Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-amber-400/70 bg-slate-950 shadow-xl min-h-[340px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200">
            🔬 3D Gastrointestinal Tract
          </span>
          <span className="text-xs font-black font-mono px-2.5 py-1 rounded-full bg-emerald-950 border border-emerald-400 text-emerald-300">
            ⚡ Cellular Fuel: {current.energy}%
          </span>
        </div>

        <div className="relative w-full max-w-[310px] aspect-square rounded-2xl overflow-hidden bg-white border-2 border-slate-700">
          <img
            src="/images/anatomy/digestion-3d.jpg"
            alt="Realistic 3D anatomical diagram of the human digestive system inside a translucent body showing mouth, esophagus, liver, stomach, pancreas, small intestine, and large intestine"
            className="w-full h-full object-contain"
          />

          {/* Clickable Station Hotspots */}
          {DIGESTION_STOPS.map((st, idx) => {
            const isCurrent = idx === activeIdx;
            const isDone = visited.includes(idx);
            return (
              <button
                key={st.name}
                type="button"
                disabled={!interactive}
                onClick={() => goToStop(idx)}
                style={{ left: `${st.xPct}%`, top: `${st.yPct}%` }}
                aria-label={`Station ${idx + 1}: ${st.name}`}
                aria-pressed={isCurrent}
                className="-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 flex items-center justify-center focus:outline-none"
              >
                <span
                  className={`rounded-full flex items-center justify-center transition-all ${
                    isCurrent
                      ? 'w-7 h-7 bg-amber-300/85 ring-2 ring-rose-600 shadow-lg text-sm z-20'
                      : isDone
                        ? 'w-5 h-5 bg-emerald-600/85 text-white font-bold text-[10px] border border-white z-10'
                        : 'w-5 h-5 bg-slate-900/75 text-white font-bold text-[10px] border border-white z-10 hover:scale-110'
                  }`}
                >
                  {isCurrent ? (idx === 4 ? '⚡' : snack.emoji) : idx + 1}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls & GI Physiology Card */}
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
                  }}
                  className={`btn-chunky flex-1 py-2 px-1.5 rounded-2xl border-2 text-center ${
                    snackIdx === idx
                      ? 'bg-amber-200 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="text-xl">{s.emoji}</div>
                  <div className="text-[11px] font-extrabold text-slate-800">{s.name}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToStop((activeIdx + 1) % DIGESTION_STOPS.length)}
              className="btn-chunky py-3.5 px-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white font-display font-bold text-base sm:text-lg border-b-4 border-amber-700 shadow-md"
            >
              {snack.emoji} Advance Bolus to Next Organ! ({activeIdx + 1}/5)
            </button>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-amber-200 shadow-sm space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
            Station {activeIdx + 1} • {current.metric}
          </div>
          <div className="font-display font-bold text-slate-900 text-lg">
            {current.name}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {current[ageGroup]}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. BRAIN & NERVOUS SYSTEM: REAL HUMAN BRAIN PHOTO + 3D CORTEX LOBES        */
/* -------------------------------------------------------------------------- */
const BRAIN_REGIONS = [
  {
    id: 'sight',
    senseLabel: 'Vision (Rainbow)',
    emoji: '🌈',
    lobeName: 'Occipital Lobe (Visual Cortex)',
    xPct: 83,
    yPct: 50,
    color: '#38BDF8',
    little: 'Surprise! Eyes are in front, but the real Visual Cortex that sees rainbows sits at the very BACK of your brain!',
    big: 'Occipital Lobe: Optic nerves carry retina signals all the way to the back of your cerebral cortex to decode color, shape, and motion!',
  },
  {
    id: 'sound',
    senseLabel: 'Hearing (Drumbeat)',
    emoji: '🥁',
    lobeName: 'Temporal Lobe (Auditory Cortex)',
    xPct: 49,
    yPct: 60,
    color: '#F59E0B',
    little: 'Right near your ears! This side fold of your real brain decodes music, voices, and drumbeats!',
    big: 'Temporal Lobe: Processes sound frequencies from the cochlea, understands spoken language, and connects closely with memory!',
  },
  {
    id: 'touch',
    senseLabel: 'Touch (Soft Fur)',
    emoji: '🐶',
    lobeName: 'Parietal Lobe (Somatosensory Strip)',
    xPct: 55,
    yPct: 26,
    color: '#34D399',
    little: 'At the top-middle of your brain! Signals race up your spinal cord to this fold when your fingers pet a puppy!',
    big: 'Parietal Somatosensory Cortex: Receives touch, temperature, and pressure impulses from every inch of your skin, the fastest at about 180 mph!',
  },
  {
    id: 'thinking',
    senseLabel: 'Thinking & Taste/Smell',
    emoji: '🧠',
    lobeName: 'Frontal Lobe (Prefrontal Cortex)',
    xPct: 23,
    yPct: 43,
    color: '#F472B6',
    little: 'Right behind your forehead! Your Frontal Lobe solves puzzles, plans movements, and teams up with smell & taste!',
    big: 'Frontal Lobe & Motor Cortex: Commands voluntary muscles, solves science problems, focuses attention, and integrates smell & taste!',
  },
  {
    id: 'balance',
    senseLabel: 'Balance & Coordination',
    emoji: '🤸',
    lobeName: 'Cerebellum ("Little Brain")',
    xPct: 78,
    yPct: 80,
    color: '#C084FC',
    little: 'Look at the tightly striped little lobe tucked underneath at the back! That keeps you balanced when you ride a bike!',
    big: 'Cerebellum: Notice its fine leaf-like folds—it packs over half of all your brain’s neurons to fine-tune balance and fast sports skills!',
  },
] as const;

export const BrainVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [activeRegionId, setActiveRegionId] = useState<string>('sight');
  const [photoMode, setPhotoMode] = useState<'real-photo' | 'lobes-map'>('real-photo');
  const [triggered, setTriggered] = useState<string[]>([]);

  // Live Millisecond Nerve Reflex Timer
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
      ? (BRAIN_REGIONS[sceneStep % BRAIN_REGIONS.length]?.id ?? 'sight')
      : activeRegionId;
  const effectiveMode =
    !interactive && sceneStep === 2 ? 'lobes-map' : photoMode;

  const region = BRAIN_REGIONS.find((r) => r.id === currentId) ?? BRAIN_REGIONS[0];

  const handleSelectRegion = (id: string) => {
    if (!interactive) return;
    playSpark();
    setActiveRegionId(id);
    const chosen = BRAIN_REGIONS.find((r) => r.id === id);
    if (chosen) speak(`${chosen.lobeName}. ${chosen[ageGroup]}`);
    if (!triggered.includes(id)) {
      const next = [...triggered, id];
      setTriggered(next);
      if (next.length >= 4) playPowerUp();
      onLabProgress?.(next.length >= 4, `${next.length} / 5 brain regions mapped`);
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
    speak(`Visual cortex to motor finger nerves in ${ms} milliseconds!`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Real Human Brain Photograph + 3D Lobes Viewport */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-purple-400/70 bg-slate-950 shadow-xl min-h-[325px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200">
            {effectiveMode === 'real-photo'
              ? '📸 Real Human Brain Photograph (Lateral)'
              : '🗺️ 3D Functional Brain Lobes Map'}
          </span>
          <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-300 text-amber-950">
            86B Neurons
          </span>
        </div>

        <div
          className={`relative w-full max-w-[330px] rounded-2xl overflow-hidden border-2 border-slate-700 ${
            effectiveMode === 'lobes-map' ? 'bg-white p-1' : 'bg-slate-900'
          }`}
        >
          <img
            src={
              effectiveMode === 'real-photo'
                ? '/images/anatomy/brain-photo.jpg'
                : '/images/anatomy/brain-lobes.jpg'
            }
            alt={
              effectiveMode === 'real-photo'
                ? 'Real lateral photograph of a human brain showing folded cerebral cortex gyri, sulci, and cerebellum'
                : '3D anatomical map of the human brain lobes: Frontal, Parietal, Occipital, Temporal, Cerebellum, and Brainstem'
            }
            className="w-full h-56 object-contain"
          />

          {/* Neural Activation Cortical Hotspots on Real Brain Photo */}
          {effectiveMode === 'real-photo' &&
            BRAIN_REGIONS.map((r) => {
              const isSelected = r.id === currentId;
              return (
                <button
                  key={r.id}
                  type="button"
                  disabled={!interactive}
                  onClick={() => handleSelectRegion(r.id)}
                  style={{ left: `${r.xPct}%`, top: `${r.yPct}%` }}
                  aria-label={`Activate ${r.lobeName}`}
                  aria-pressed={isSelected}
                  className="-translate-x-1/2 -translate-y-1/2 absolute w-10 h-10 flex items-center justify-center focus:outline-none"
                >
                  <span
                    className={`rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? 'w-8 h-8 bg-cyan-400/20 border-2 border-amber-300 shadow-[0_0_14px_#fbbf24] text-sm z-20'
                        : 'w-5 h-5 bg-slate-950/70 text-white border border-white/85 text-[11px] hover:scale-110 z-10'
                    }`}
                  >
                    {r.emoji}
                  </span>
                </button>
              );
            })}
        </div>
      </div>

      {/* Controls + Reflex Speedometer */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setPhotoMode('real-photo');
                }}
                className={`btn-chunky py-2 px-3 rounded-xl font-bold text-xs sm:text-sm border-b-4 ${
                  photoMode === 'real-photo'
                    ? 'bg-purple-600 text-white border-purple-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                📸 Real Brain Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setPhotoMode('lobes-map');
                }}
                className={`btn-chunky py-2 px-3 rounded-xl font-bold text-xs sm:text-sm border-b-4 ${
                  photoMode === 'lobes-map'
                    ? 'bg-indigo-600 text-white border-indigo-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🗺️ 3D Lobe Labels
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BRAIN_REGIONS.map((btn) => {
                const active = currentId === btn.id;
                const done = triggered.includes(btn.id);
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => {
                      setPhotoMode('real-photo');
                      handleSelectRegion(btn.id);
                    }}
                    className={`btn-chunky px-2.5 py-2 rounded-xl border-b-4 font-bold text-xs flex items-center gap-1 ${
                      active
                        ? 'bg-purple-600 text-white border-purple-800 shadow'
                        : done
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{btn.emoji}</span>
                    <span>{btn.senseLabel.split(' ')[0]}</span>
                    {done && <span className="text-emerald-600 font-black">✓</span>}
                  </button>
                );
              })}
            </div>

            {/* Live Nerve Reflex Timer */}
            <div className="bg-indigo-50 rounded-2xl p-2.5 border-2 border-indigo-200 flex items-center justify-between gap-2">
              <div className="text-xs font-bold text-indigo-950">
                {reflexState === 'idle' && '⚡ Measure your real nerve speed (ms)!'}
                {reflexState === 'waiting' && '👀 Watch for the signal...'}
                {reflexState === 'go' && '⚡ SIGNAL! TAP NOW!'}
                {reflexState === 'result' && `⚡ Eye → Brain → Finger: ${reflexMs} ms!`}
              </div>
              {reflexState === 'go' ? (
                <button
                  type="button"
                  onClick={tapReflex}
                  className="btn-chunky px-3.5 py-1.5 rounded-xl bg-amber-400 text-amber-950 font-display font-bold text-xs border-b-4 border-amber-600 animate-pulse shrink-0"
                >
                  ⭐ TAP!
                </button>
              ) : (
                <button
                  type="button"
                  disabled={reflexState === 'waiting'}
                  onClick={startReflex}
                  className="btn-chunky px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-display font-bold text-xs border-b-4 border-indigo-800 disabled:opacity-50 shrink-0"
                >
                  {reflexState === 'waiting' ? 'Wait...' : '⚡ Reflex Test'}
                </button>
              )}
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-purple-200 shadow-sm space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-purple-700">
            Active Cortex: {region.lobeName}
          </div>
          <div className="font-display font-bold text-slate-900 text-lg">
            {region.emoji} {region.senseLabel}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {region[ageGroup]}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. IMMUNE SYSTEM: REAL NIH SCANNING ELECTRON MICROSCOPE (SEM) PHOTOGRAPHY  */
/* -------------------------------------------------------------------------- */
const PATHOGEN_TARGETS = [
  { id: 1, xPct: 44, yPct: 46, label: 'Bacterium Alpha' },
  { id: 2, xPct: 58, yPct: 71, label: 'Dividing Bacterium' },
  { id: 3, xPct: 38, yPct: 60, label: 'Surface Receptor Site' },
  { id: 4, xPct: 26, yPct: 36, label: 'Neutrophil Pseudopod Arm' },
  { id: 5, xPct: 68, yPct: 40, label: 'Neutrophil Trap Fiber' },
];

export const ImmuneVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [neutralizedIds, setNeutralizedIds] = useState<number[]>([]);
  const [slideType, setSlideType] = useState<'attack' | 'blood'>('attack');
  const [soapWash, setSoapWash] = useState(false);

  const effectiveNeutralized =
    !interactive && sceneStep !== undefined
      ? sceneStep === 0
        ? []
        : sceneStep === 1
          ? [1, 2]
          : [1, 2, 3, 4, 5]
      : neutralizedIds;

  const effectiveSlide =
    !interactive && sceneStep === 0 ? 'blood' : slideType;

  const handleTagTarget = (id: number) => {
    if (!interactive || neutralizedIds.includes(id)) return;
    playZap();
    const next = [...neutralizedIds, id];
    setNeutralizedIds(next);
    if (next.length === PATHOGEN_TARGETS.length) {
      playPowerUp();
      speak(
        ageGroup === 'little'
          ? 'All 5 targets tagged! In this real microscope photo, the blue white blood cell grabs the red germ and eats it!'
          : 'Phagocytosis complete! All 5 microscopic targets tagged on the real NIAID electron micrograph!'
      );
    }
    onLabProgress?.(
      next.length >= PATHOGEN_TARGETS.length,
      `${next.length} / ${PATHOGEN_TARGETS.length} SEM targets tagged`
    );
  };

  const handleAntibodySweep = () => {
    if (!interactive) return;
    playBubblePop();
    setSoapWash(true);
    setSlideType('attack');
    const all = PATHOGEN_TARGETS.map((p) => p.id);
    setNeutralizedIds(all);
    playPowerUp();
    speak('Antibody tag complete! White blood cells engulfed the invading bacteria!');
    onLabProgress?.(true, '5 / 5 SEM targets tagged');
    window.setTimeout(() => setSoapWash(false), 900);
  };

  const allTagged = effectiveNeutralized.length === PATHOGEN_TARGETS.length;

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Real NIH/NIAID Scanning Electron Microscope Viewport */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-emerald-400/70 bg-slate-950 shadow-xl min-h-[330px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
            {effectiveSlide === 'attack'
              ? '🔬 Real NIAID SEM: White Cell Capturing Bacteria'
              : '🔬 Real NCI SEM: Red & White Blood Cells'}
          </span>
          <span className="text-xs font-mono font-black px-2.5 py-1 rounded-full bg-slate-900 border border-emerald-400 text-emerald-300">
            10,000× SEM
          </span>
        </div>

        <div className="relative w-full max-w-[300px] aspect-square rounded-2xl overflow-hidden border-2 border-emerald-500/40 bg-black flex items-center justify-center">
          {effectiveSlide === 'blood' ? (
            <img
              src="/images/anatomy/blood-cells-sem.jpg"
              alt="Real Scanning Electron Microscope photo comparing Red Blood Cell, Platelet, and White Blood Cell"
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <img
                src="/images/anatomy/immune-sem.jpg"
                alt="Real NIAID colorized Scanning Electron Microscope photograph of a human neutrophil white blood cell (blue) engulfing Klebsiella bacteria (red)"
                className="w-full h-full object-cover"
              />

              {/* Microscope Crosshair Grid Overlay */}
              <div className="absolute inset-0 pointer-events-none border border-emerald-400/20 rounded-2xl" />

              {soapWash && (
                <div className="absolute inset-0 bg-cyan-400/25 backdrop-blur-[1px] flex items-center justify-center font-display font-bold text-white text-xl">
                  🛡️ ANTIBODIES DEPLOYED!
                </div>
              )}

              {/* Interactive Electron Microscope Targeting Reticles */}
              {PATHOGEN_TARGETS.map((t) => {
                const tagged = effectiveNeutralized.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => handleTagTarget(t.id)}
                    style={{ left: `${t.xPct}%`, top: `${t.yPct}%` }}
                    aria-label={tagged ? `${t.label} neutralized` : `Deploy antibody to ${t.label}`}
                    className="-translate-x-1/2 -translate-y-1/2 absolute w-10 h-10 flex items-center justify-center focus:outline-none"
                  >
                    <span
                      className={`rounded-full flex items-center justify-center transition-all ${
                        tagged
                          ? 'w-6 h-6 bg-emerald-500/80 text-white border border-white font-bold text-xs z-10'
                          : 'w-8 h-8 bg-transparent border-2 border-dashed border-amber-300 shadow-[0_0_10px_#fbbf24] animate-pulse text-[11px] z-20 hover:scale-110'
                      }`}
                    >
                      {tagged ? '✓' : '+'}
                    </span>
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Microscope Controls & Real Immunology Explanation */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setSlideType('attack');
                }}
                className={`btn-chunky py-2 px-2.5 rounded-xl font-bold text-xs border-b-4 ${
                  slideType === 'attack'
                    ? 'bg-emerald-600 text-white border-emerald-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🔬 Germ Capture (SEM)
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setSlideType('blood');
                }}
                className={`btn-chunky py-2 px-2.5 rounded-xl font-bold text-xs border-b-4 ${
                  slideType === 'blood'
                    ? 'bg-sky-600 text-white border-sky-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🩸 Blood Cells (SEM)
              </button>
            </div>

            {!allTagged ? (
              <button
                type="button"
                onClick={handleAntibodySweep}
                className="btn-chunky py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-base border-b-4 border-emerald-700 shadow"
              >
                🛡️ Deploy Antibody Tagging! ({effectiveNeutralized.length}/5)
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setNeutralizedIds([]);
                }}
                className="btn-chunky py-3 px-4 rounded-2xl bg-sky-500 text-white font-display font-bold text-base border-b-4 border-sky-700"
              >
                🔄 Reset Microscope Scan
              </button>
            )}
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-emerald-200 shadow-sm space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            Real Electron Micrograph (NIH / NIAID)
          </div>
          <div className="font-display font-bold text-slate-900 text-lg">
            {allTagged
              ? '✅ Phagocytosis: White Cell Engulfing Bacteria!'
              : '🎯 Tap All 5 Targets on the Real Micrograph!'}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {ageGroup === 'little'
              ? 'This is a REAL photograph zoomed in 10,000 times! The blue tentacles belong to a real human White Blood Cell reaching out to trap and eat two red bacteria germs!'
              : 'Real Scanning Electron Microscope image from NIH/NIAID: a human Neutrophil (colorized blue) extends sticky pseudopods to trap and digest rod-shaped bacteria (red)!'}
          </p>
        </div>
      </div>
    </div>
  );
};

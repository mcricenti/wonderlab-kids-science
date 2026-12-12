import React, { useState } from 'react';
import type { AgeGroup } from '../../types/science';
import { playBoneClack, playPowerUp, playTap, speak } from '../../engine/audio';

export interface VisualProps {
  ageGroup: AgeGroup;
  sceneStep?: number;
  interactive?: boolean;
  onLabProgress?: (completed: boolean, label: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SKELETAL SYSTEM: REAL MUSEUM SKELETON PHOTO + REAL HOSPITAL CHEST X-RAY */
/* -------------------------------------------------------------------------- */
interface BoneHotspot {
  id: string;
  name: string;
  medicalTerm: string;
  xPct: number;
  yPct: number;
  little: string;
  big: string;
}

const SKELETON_HOTSPOTS: BoneHotspot[] = [
  {
    id: 'skull',
    name: 'Skull',
    medicalTerm: 'Cranium & Mandible',
    xPct: 39,
    yPct: 16,
    little: 'Real skull photograph! 22 hard bones lock together like a helmet around your brain!',
    big: 'Cranium & Mandible: 22 fused cranial and facial bones form rigid armor protecting your brain and eyes.',
  },
  {
    id: 'ribs',
    name: 'Rib Cage',
    medicalTerm: 'Thoracic Cage & Clavicle',
    xPct: 40,
    yPct: 43,
    little: 'Look at all 12 pairs of curved ribs! They form a real bone shield around your heart and lungs!',
    big: 'Thoracic Cage: 12 pairs of ribs attach to the sternum and spine, flexing slightly with every breath you take.',
  },
  {
    id: 'spine',
    name: 'Backbone',
    medicalTerm: 'Vertebral Column',
    xPct: 41,
    yPct: 60,
    little: 'See the stacked bones down the middle? Your spine holds you upright and lets you bend!',
    big: 'Vertebral Column: 33 stacked vertebrae separated by shock-absorbing cartilage discs protect your spinal cord.',
  },
  {
    id: 'arms',
    name: 'Arm & Hand Bones',
    medicalTerm: 'Humerus, Radius, Ulna & Carpals',
    xPct: 19,
    yPct: 83,
    little: 'Count the real finger bones! Each hand has 27 small bones so you can grip, write, and catch!',
    big: 'Upper Limb: Notice the two parallel forearm bones (radius & ulna) that cross over when you twist your wrist, plus 27 hand bones!',
  },
  {
    id: 'pelvis-femur',
    name: 'Pelvis & Thigh Bone',
    medicalTerm: 'Pelvic Girdle & Femur',
    xPct: 43,
    yPct: 79,
    little: 'See the ball-shaped hip joint? Your femur (thigh bone) is the longest, strongest bone in your body!',
    big: 'Pelvis & Femur: Ball-and-socket hip joints connect your pelvis to the femur—ounce for ounce stronger than reinforced concrete!',
  },
];

export const SkeletonVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [selectedId, setSelectedId] = useState<string>('skull');
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'museum' | 'xray-filter' | 'hospital-xray'>('museum');

  const activeId =
    !interactive && sceneStep !== undefined
      ? (['skull', 'ribs', 'arms', 'pelvis-femur'][sceneStep % 4] ?? 'skull')
      : selectedId;

  const effectiveMode =
    !interactive && sceneStep !== undefined
      ? sceneStep === 1
        ? 'hospital-xray'
        : sceneStep === 3
          ? 'xray-filter'
          : 'museum'
      : viewMode;

  const activeSpot = SKELETON_HOTSPOTS.find((s) => s.id === activeId) ?? SKELETON_HOTSPOTS[0];

  const handleSelectBone = (spot: BoneHotspot) => {
    if (!interactive) return;
    playBoneClack();
    setSelectedId(spot.id);
    if (viewMode === 'hospital-xray') setViewMode('museum');
    speak(`${spot.name}. ${spot[ageGroup]}`);

    if (!discovered.includes(spot.id)) {
      const next = [...discovered, spot.id];
      setDiscovered(next);
      if (next.length === SKELETON_HOTSPOTS.length) {
        playPowerUp();
      }
      onLabProgress?.(next.length >= 5, `${next.length} / 5 real bones inspected`);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Realistic Medical Photography Viewport */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-sky-400/70 shadow-xl bg-slate-950 min-h-[340px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200">
            {effectiveMode === 'hospital-xray'
              ? '🩻 Clinical Chest Radiograph (X-Ray)'
              : effectiveMode === 'xray-filter'
                ? '🔬 Radiographic Bone Density Scan'
                : '📸 Real Human Skeleton Photograph'}
          </span>
          {interactive && (
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-300 text-amber-950">
              {discovered.length}/5 Inspected
            </span>
          )}
        </div>

        {/* Photo Stage */}
        <div className="relative w-full max-w-[260px] aspect-[536/900] max-h-[320px] rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 shadow-inner flex items-center justify-center">
          {effectiveMode === 'hospital-xray' ? (
            <img
              src="/images/anatomy/chest-xray.jpg"
              alt="Real clinical posteroanterior chest X-ray showing ribs, clavicles, spine, and heart silhouette"
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <img
                src="/images/anatomy/skeleton-real.jpg"
                alt="Real museum photograph of a human skeleton"
                className="w-full h-full object-cover transition-all duration-500"
                style={
                  effectiveMode === 'xray-filter'
                    ? {
                        filter:
                          'invert(1) hue-rotate(175deg) saturate(2.4) contrast(1.35) brightness(0.95)',
                      }
                    : undefined
                }
              />

              {/* Interactive Anatomical Pins on Real Skeleton Photo */}
              {SKELETON_HOTSPOTS.map((spot, idx) => {
                const isSelected = activeId === spot.id;
                const isFound = discovered.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() => handleSelectBone(spot)}
                    style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                    aria-label={`Inspect ${spot.name} (${spot.medicalTerm})`}
                    aria-pressed={isSelected}
                    className="-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 flex items-center justify-center focus:outline-none"
                  >
                    <span
                      className={`rounded-full font-display font-bold text-[10px] flex items-center justify-center transition-all ${
                        isSelected
                          ? 'w-7 h-7 bg-amber-400/25 text-amber-200 border-2 border-amber-300 shadow-[0_0_12px_#fbbf24] z-20'
                          : isFound
                            ? 'w-5 h-5 bg-emerald-600/80 text-white border border-white z-10'
                            : 'w-5 h-5 bg-slate-950/75 text-sky-200 border border-sky-300 hover:scale-110 z-10'
                      }`}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Controls & Realistic Anatomy Readout */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            {/* Imaging Mode Switcher */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setViewMode('museum');
                }}
                className={`btn-chunky py-2 px-2 rounded-xl font-bold text-xs border-b-4 ${
                  viewMode === 'museum'
                    ? 'bg-sky-600 text-white border-sky-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                📸 Real Photo
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setViewMode('xray-filter');
                }}
                className={`btn-chunky py-2 px-2 rounded-xl font-bold text-xs border-b-4 ${
                  viewMode === 'xray-filter'
                    ? 'bg-cyan-600 text-white border-cyan-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🔬 X-Ray Filter
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setViewMode('hospital-xray');
                  speak(
                    ageGroup === 'little'
                      ? 'This is a real hospital X-ray! White ribs wrap safely around the dark air-filled lungs!'
                      : 'Real hospital chest radiograph! Dense bones block X-rays and look bright white, while air-filled lungs look dark.'
                  );
                }}
                className={`btn-chunky py-2 px-2 rounded-xl font-bold text-xs border-b-4 ${
                  viewMode === 'hospital-xray'
                    ? 'bg-indigo-600 text-white border-indigo-800'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                🩻 Chest X-Ray
              </button>
            </div>

            {/* Anatomical Region Buttons */}
            <div className="flex flex-wrap gap-2">
              {SKELETON_HOTSPOTS.map((spot, idx) => {
                const isSelected = activeId === spot.id && viewMode !== 'hospital-xray';
                const isFound = discovered.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectBone(spot)}
                    className={`btn-chunky px-3 py-2 rounded-2xl border-b-4 font-bold text-xs sm:text-sm flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-sky-500 text-white border-sky-700 shadow-md'
                        : isFound
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-slate-900/15 inline-flex items-center justify-center text-xs font-black">
                      {idx + 1}
                    </span>
                    <span>{spot.name}</span>
                    {isFound && <span className="text-emerald-600 font-black">✓</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-sky-200 shadow-sm space-y-1">
          {effectiveMode === 'hospital-xray' ? (
            <>
              <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                Real Hospital Chest Radiograph
              </div>
              <div className="font-display text-lg font-bold text-slate-900">
                How Doctors See Inside Without Surgery
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-semibold">
                {ageGroup === 'little'
                  ? 'In a real X-ray camera, hard calcium bones show up bright white! Count the curved white ribs hugging the dark lungs and the white heart shadow in the center!'
                  : 'Calcium-dense ribs, clavicles, and vertebrae absorb X-ray beams and appear bright white, while air-filled lungs let rays pass through and appear dark.'}
              </p>
            </>
          ) : (
            <>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                Anatomical Term: {activeSpot.medicalTerm}
              </div>
              <div className="font-display text-lg font-bold text-slate-900">
                {activeSpot.name}
              </div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-semibold">
                {activeSpot[ageGroup]}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. MUSCULAR SYSTEM: REALISTIC 3D MUSCLE FIBERS, TENDONS & BIOMECHANICS     */
/* -------------------------------------------------------------------------- */
interface MuscleStructure {
  id: string;
  name: string;
  medicalTerm: string;
  xPct: number;
  yPct: number;
  roleOnFlex: string;
  little: string;
  big: string;
}

const MUSCLE_STRUCTURES: MuscleStructure[] = [
  {
    id: 'biceps',
    name: 'Bicep Muscle',
    medicalTerm: 'Biceps Brachii (Agonist)',
    xPct: 44,
    yPct: 48,
    roleOnFlex: 'CONTRACTING (Pulling Up)',
    little: 'See the red stripes? Thousands of tiny muscle fibers bundle together to pull your forearm up!',
    big: 'Biceps Brachii: Parallel striated muscle fibers shorten (contract) to pull on the radius bone and flex your elbow.',
  },
  {
    id: 'triceps',
    name: 'Tricep Muscle',
    medicalTerm: 'Triceps Brachii (Antagonist)',
    xPct: 28,
    yPct: 48,
    roleOnFlex: 'RELAXING (Lengthening)',
    little: 'This muscle on the back of your arm relaxes when you bend, then pulls to straighten your arm back out!',
    big: 'Triceps Brachii: The opposing partner on the back of your humerus—it contracts to pull your elbow straight.',
  },
  {
    id: 'deltoid',
    name: 'Shoulder Muscle',
    medicalTerm: 'Deltoid & Clavicle Attachment',
    xPct: 33,
    yPct: 24,
    roleOnFlex: 'STABILIZING SHOULDER',
    little: 'Your thick shoulder muscle wraps over the ball joint so you can lift your whole arm high!',
    big: 'Deltoid: Wraps over the ball-and-socket shoulder joint, anchoring to your collarbone (clavicle) and shoulder blade.',
  },
  {
    id: 'tendons',
    name: 'White Tendons',
    medicalTerm: 'Fibrous Collagen Tendons',
    xPct: 36,
    yPct: 71,
    roleOnFlex: 'TRANSMITTING FORCE TO BONE',
    little: 'Look at the shiny white cords at the elbow and wrist! Those tough tendons tie red muscles onto hard bone!',
    big: 'Collagen Tendons: Notice how red muscle fibers transition into glistening white tendons that anchor directly into bone.',
  },
];

export const MusclesVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [selectedId, setSelectedId] = useState<string>('biceps');
  const [contractionPct, setContractionPct] = useState<number>(65);
  const [inspected, setInspected] = useState<string[]>([]);

  const activeId =
    !interactive && sceneStep !== undefined
      ? (['deltoid', 'biceps', 'triceps', 'tendons'][sceneStep % 4] ?? 'biceps')
      : selectedId;

  const effectiveFlex =
    !interactive && sceneStep !== undefined ? (sceneStep % 2 === 1 ? 90 : 25) : contractionPct;

  const activeStruct =
    MUSCLE_STRUCTURES.find((m) => m.id === activeId) ?? MUSCLE_STRUCTURES[0];
  const isFlexing = effectiveFlex >= 50;

  const handleInspect = (m: MuscleStructure) => {
    if (!interactive) return;
    playTap();
    setSelectedId(m.id);
    speak(`${m.name}. ${m[ageGroup]}`);
    if (!inspected.includes(m.id)) {
      const next = [...inspected, m.id];
      setInspected(next);
      if (next.length >= 3) playPowerUp();
      onLabProgress?.(next.length >= 3, `${next.length} / 4 structures examined`);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Realistic 3D Musculature Viewport */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-3 border-4 border-orange-400/70 bg-slate-950 shadow-xl min-h-[330px] w-full overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 px-1 pb-2 z-10">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-200">
            🔬 Real Striated Muscle &amp; Tendon Anatomy
          </span>
          <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-500 text-white">
            Force: {effectiveFlex}%
          </span>
        </div>

        <div className="relative w-full max-w-[300px] aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
          <img
            src="/images/anatomy/muscles.jpg"
            alt="Realistic 3D anatomical view of human shoulder, biceps, triceps, white tendons, and arm bones"
            className="w-full h-full object-cover transition-transform duration-300"
            style={{
              transform: `scale(${1 + (effectiveFlex - 50) * 0.001})`,
              filter: `saturate(${0.95 + (effectiveFlex / 100) * 0.35})`,
            }}
          />

          {/* Dynamic Biomechanical Force Vector Overlay */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {isFlexing ? (
              <g>
                {/* Biceps contraction glow & inward force arrows */}
                <ellipse
                  cx="44"
                  cy="47"
                  rx="8"
                  ry="16"
                  fill="#EF4444"
                  opacity={(effectiveFlex / 100) * 0.35}
                />
                <path
                  d="M44 62 L44 35"
                  stroke="#FDE047"
                  strokeWidth="1.6"
                  strokeDasharray="2.5 2"
                />
              </g>
            ) : (
              <g>
                {/* Triceps extension highlight */}
                <ellipse cx="28" cy="48" rx="7" ry="15" fill="#38BDF8" opacity="0.3" />
                <path
                  d="M28 36 L28 62"
                  stroke="#38BDF8"
                  strokeWidth="1.6"
                  strokeDasharray="2.5 2"
                />
              </g>
            )}
          </svg>

          {/* Interactive Anatomical Hotspot Pins */}
          {MUSCLE_STRUCTURES.map((m, idx) => {
            const isSelected = activeId === m.id;
            const isDone = inspected.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                disabled={!interactive}
                onClick={() => handleInspect(m)}
                style={{ left: `${m.xPct}%`, top: `${m.yPct}%` }}
                aria-label={`Inspect ${m.name} (${m.medicalTerm})`}
                aria-pressed={isSelected}
                className="-translate-x-1/2 -translate-y-1/2 absolute w-9 h-9 flex items-center justify-center focus:outline-none"
              >
                <span
                  className={`rounded-full font-display font-bold text-[10px] flex items-center justify-center transition-all ${
                    isSelected
                      ? 'w-7 h-7 bg-amber-400/20 text-amber-200 border-2 border-amber-300 shadow-[0_0_12px_#fbbf24] z-20'
                      : isDone
                        ? 'w-5 h-5 bg-emerald-600/80 text-white border border-white z-10'
                        : 'w-5 h-5 bg-slate-950/75 text-orange-200 border border-orange-300 hover:scale-110 z-10'
                  }`}
                >
                  {idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Biomechanical Contraction Slider */}
        {interactive && (
          <div className="w-full max-w-[300px] mt-2.5 bg-slate-900 border border-orange-400/30 rounded-2xl px-3 py-2 flex items-center gap-2.5">
            <span className="text-[11px] font-extrabold text-sky-300">Tricep Pull</span>
            <input
              type="range"
              min={10}
              max={100}
              value={contractionPct}
              onChange={(e) => {
                const v = Number(e.target.value);
                setContractionPct(v);
                setSelectedId(v >= 50 ? 'biceps' : 'triceps');
                if ((v >= 85 || v <= 20) && inspected.length < 3) {
                  onLabProgress?.(true, 'Muscle pair tension tested!');
                }
              }}
              className="kid-slider flex-1 bg-gradient-to-r from-sky-400 via-amber-300 to-rose-500"
              aria-label="Muscle Contraction Force"
            />
            <span className="text-[11px] font-extrabold text-rose-300">Bicep Pull</span>
          </div>
        )}
      </div>

      {/* Controls & Medical Anatomy Readout */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <div className="grid grid-cols-2 gap-2">
            {MUSCLE_STRUCTURES.map((m, idx) => {
              const isSelected = activeId === m.id;
              const isDone = inspected.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleInspect(m)}
                  className={`btn-chunky p-2.5 rounded-2xl border-b-4 text-left font-bold text-xs sm:text-sm flex items-center gap-2 ${
                    isSelected
                      ? 'bg-orange-500 text-white border-orange-700 shadow-md'
                      : isDone
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                        : 'bg-white text-slate-800 border-slate-200'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-black/15 inline-flex items-center justify-center text-xs font-black shrink-0">
                    {idx + 1}
                  </span>
                  <span className="truncate">{m.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Agonist / Antagonist Live Telemetry */}
        <div className="grid grid-cols-2 gap-2 text-xs font-extrabold">
          <div
            className={`rounded-xl p-2.5 border-2 ${
              isFlexing
                ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <div>Biceps Brachii</div>
            <div className="text-sm font-black">
              {isFlexing ? '🔥 CONTRACTING' : '😌 Relaxed'}
            </div>
          </div>
          <div
            className={`rounded-xl p-2.5 border-2 ${
              !isFlexing
                ? 'bg-sky-50 border-sky-300 text-sky-900'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <div>Triceps Brachii</div>
            <div className="text-sm font-black">
              {!isFlexing ? '⚡ CONTRACTING' : '😌 Lengthening'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border-2 border-orange-200 shadow-sm space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
            {activeStruct.medicalTerm}
          </div>
          <div className="font-display font-bold text-slate-900 text-lg">
            {activeStruct.name}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {activeStruct[ageGroup]}
          </p>
        </div>
      </div>
    </div>
  );
};

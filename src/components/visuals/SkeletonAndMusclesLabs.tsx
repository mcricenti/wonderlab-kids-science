import React, { useState } from 'react';
import type { AgeGroup } from '../../types/science';
import { playBoneClack, playCorrect, playPowerUp, playTap, speak } from '../../engine/audio';

export interface VisualProps {
  ageGroup: AgeGroup;
  sceneStep?: number;
  interactive?: boolean;
  onLabProgress?: (completed: boolean, label: string) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SUPER SKELETON: X-RAY SCANNER + DANCE MODE                              */
/* -------------------------------------------------------------------------- */
const BONE_ZONES = [
  {
    id: 'skull',
    name: 'Skull',
    emoji: '🪖',
    color: '#FDE047',
    little: 'Your Skull is a super-hard helmet protecting your squishy brain!',
    big: 'Your Skull is 22 fused bones forming natural armor around your brain!',
  },
  {
    id: 'ribs',
    name: 'Rib Cage',
    emoji: '🛡️',
    color: '#FB7185',
    little: 'Your curved Rib Cage wraps around your heart and lungs like a cozy shield!',
    big: '12 pairs of curved Ribs + your sternum form a bouncy cage shielding your heart and lungs!',
  },
  {
    id: 'spine',
    name: 'Backbone (Spine)',
    emoji: '🪜',
    color: '#38BDF8',
    little: '33 stacked bones let you stand tall, bend, and do cartwheels!',
    big: 'Your Spine has 33 stacked vertebrae that flex like beads while guarding your spinal cord!',
  },
  {
    id: 'arms',
    name: 'Arm & Hand Bones',
    emoji: '✋',
    color: '#34D399',
    little: 'Each hand hides 27 tiny bones so you can draw, wave, and high-five!',
    big: 'Your humerus, radius, ulna, and 27 hand bones team up with hinge elbows for precise motion!',
  },
  {
    id: 'legs',
    name: 'Leg Bones (Femur)',
    emoji: '🦵',
    color: '#C084FC',
    little: 'Your thigh bone is the longest, strongest super-bone in your body!',
    big: 'Your Femur is the longest and strongest bone in your body—stronger than concrete ounce for ounce!',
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
  const [xrayScan, setXrayScan] = useState<number>(100);
  const [dancing, setDancing] = useState<boolean>(false);
  const [sparkleKey, setSparkleKey] = useState<number>(0);

  const activeId =
    !interactive && sceneStep !== undefined
      ? (['spine', 'skull', 'arms', 'legs'][sceneStep % 4] ?? 'skull')
      : selectedId;

  const activeZone = BONE_ZONES.find((z) => z.id === activeId) ?? BONE_ZONES[0];
  const effectiveXray = interactive ? xrayScan : 100;

  const handleSelect = (id: string) => {
    if (!interactive) return;
    playBoneClack();
    setSelectedId(id);
    setSparkleKey((k) => k + 1);
    if (xrayScan < 60) setXrayScan(100);
    const zone = BONE_ZONES.find((z) => z.id === id);
    if (zone) {
      speak(`${zone.name}. ${zone[ageGroup]}`);
    }
    if (!discovered.includes(id)) {
      const next = [...discovered, id];
      setDiscovered(next);
      if (next.length === BONE_ZONES.length) {
        playPowerUp();
      }
      onLabProgress?.(next.length >= 5, `${next.length} / 5 bone teams found`);
    }
  };

  const toggleDance = () => {
    if (!interactive) return;
    playBoneClack();
    setDancing((d) => {
      const next = !d;
      if (next) speak('Wiggle those joints! Bones and joints let you dance!');
      return next;
    });
  };

  const scanY = 270 - (effectiveXray / 100) * 265;

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      {/* Rich Interactive X-Ray Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-center rounded-3xl p-4 border-4 border-sky-300 shadow-lg min-h-[300px] overflow-hidden bg-gradient-to-b from-slate-900 via-sky-950 to-indigo-950 w-full">
        {/* Subtle grid & stars */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(#38BDF8 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/50 text-cyan-200">
            ✨ Magic X-Ray
          </span>
        </div>
        {interactive && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-300 text-amber-950 shadow">
              🦴 {discovered.length}/5 Found
            </span>
          </div>
        )}

        <svg
          viewBox="0 0 240 280"
          className={`w-60 h-68 select-none relative z-10 ${dancing ? 'anim-dance' : ''}`}
        >
          <defs>
            <linearGradient id="boneGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#DBEAFE" />
            </linearGradient>
            <linearGradient id="kidSkin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
            <linearGradient id="kidShirt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
            <clipPath id="xrayClip">
              <rect x="0" y={scanY} width="240" height={280 - scanY} />
            </clipPath>
            <filter id="cyanGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* NORMAL CARTOON KID LAYER (Revealed when X-Ray slider is pulled down) */}
          <g>
            {/* Friendly Hair */}
            <path d="M88 38 C88 12, 152 12, 152 38 Z" fill="#92400E" />
            {/* Head */}
            <circle cx="120" cy="46" r="28" fill="url(#kidSkin)" stroke="#D97706" strokeWidth="2.5" />
            {/* Happy Eyes & Cheeks */}
            <circle cx="110" cy="44" r="4" fill="#1E293B" />
            <circle cx="130" cy="44" r="4" fill="#1E293B" />
            <circle cx="111.5" cy="42.5" r="1.4" fill="#FFFFFF" />
            <circle cx="131.5" cy="42.5" r="1.4" fill="#FFFFFF" />
            <ellipse cx="102" cy="51" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.6" />
            <ellipse cx="138" cy="51" rx="4.5" ry="2.8" fill="#FB7185" opacity="0.6" />
            <path d="M111 55 Q120 63 129 55" fill="none" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" />

            {/* Shirt & Arms */}
            <rect x="86" y="76" width="68" height="82" rx="24" fill="url(#kidShirt)" stroke="#312E81" strokeWidth="2.5" />
            <text x="120" y="122" textAnchor="middle" fontSize="22">⭐</text>
            <path d="M86 86 L52 148" stroke="#FCD34D" strokeWidth="18" strokeLinecap="round" />
            <path d="M154 86 L188 148" stroke="#FCD34D" strokeWidth="18" strokeLinecap="round" />
            {/* Shorts & Legs */}
            <rect x="88" y="148" width="64" height="32" rx="12" fill="#0F766E" />
            <path d="M103 176 L98 252" stroke="#FCD34D" strokeWidth="18" strokeLinecap="round" />
            <path d="M137 176 L142 252" stroke="#FCD34D" strokeWidth="18" strokeLinecap="round" />
            {/* Sneakers */}
            <ellipse cx="95" cy="258" rx="15" ry="9" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
            <ellipse cx="145" cy="258" rx="15" ry="9" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          </g>

          {/* X-RAY SKELETON LAYER (Clipped by Magic X-Ray Scanner!) */}
          <g clipPath="url(#xrayClip)">
            {/* Dark cyan X-Ray body glow backdrop */}
            <circle cx="120" cy="46" r="30" fill="#082F49" stroke="#38BDF8" strokeWidth="2" opacity="0.95" />
            <rect x="82" y="74" width="76" height="90" rx="28" fill="#082F49" stroke="#38BDF8" strokeWidth="2" opacity="0.95" />
            <path d="M84 86 L48 156" stroke="#082F49" strokeWidth="24" strokeLinecap="round" />
            <path d="M156 86 L192 156" stroke="#082F49" strokeWidth="24" strokeLinecap="round" />
            <path d="M103 162 L96 258" stroke="#082F49" strokeWidth="24" strokeLinecap="round" />
            <path d="M137 162 L144 258" stroke="#082F49" strokeWidth="24" strokeLinecap="round" />

            {/* SKULL */}
            <g
              onClick={() => handleSelect('skull')}
              className={`${interactive ? 'cursor-pointer' : ''} ${activeId === 'skull' ? 'anim-wiggle' : ''}`}
              filter={activeId === 'skull' ? 'url(#cyanGlow)' : undefined}
            >
              <circle
                cx="120"
                cy="44"
                r="24"
                fill={activeId === 'skull' ? '#FEF08A' : 'url(#boneGrad)'}
                stroke={activeId === 'skull' ? '#F59E0B' : '#7DD3FC'}
                strokeWidth="3"
              />
              <rect
                x="107"
                y="58"
                width="26"
                height="13"
                rx="6"
                fill={activeId === 'skull' ? '#FEF08A' : 'url(#boneGrad)'}
                stroke={activeId === 'skull' ? '#F59E0B' : '#7DD3FC'}
                strokeWidth="2.5"
              />
              {/* Cute Expressive Skull Eyes */}
              <circle cx="110" cy="43" r="5.5" fill="#0F172A" />
              <circle cx="130" cy="43" r="5.5" fill="#0F172A" />
              <circle cx="112" cy="41" r="2" fill="#38BDF8" />
              <circle cx="132" cy="41" r="2" fill="#38BDF8" />
              <path d="M113 64h14M116 60v8M120 60v8M124 60v8" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* SPINE */}
            <g
              onClick={() => handleSelect('spine')}
              className={interactive ? 'cursor-pointer' : ''}
              filter={activeId === 'spine' ? 'url(#cyanGlow)' : undefined}
            >
              {[76, 86, 96, 106, 116, 126, 136, 146].map((y) => (
                <rect
                  key={y}
                  x="113"
                  y={y}
                  width="14"
                  height="7.5"
                  rx="3.5"
                  fill={activeId === 'spine' ? '#38BDF8' : '#E0F2FE'}
                  stroke={activeId === 'spine' ? '#FFFFFF' : '#38BDF8'}
                  strokeWidth="1.5"
                />
              ))}
            </g>

            {/* RIB CAGE */}
            <g
              onClick={() => handleSelect('ribs')}
              className={interactive ? 'cursor-pointer' : ''}
              filter={activeId === 'ribs' ? 'url(#cyanGlow)' : undefined}
            >
              {[84, 96, 108, 120].map((y, idx) => (
                <path
                  key={y}
                  d={`M112 ${y} C82 ${y - 3}, 80 ${y + 11}, 108 ${y + 12} M128 ${y} C158 ${y - 3}, 160 ${y + 11}, 132 ${y + 12}`}
                  fill="none"
                  stroke={activeId === 'ribs' ? '#FB7185' : '#F8FAFC'}
                  strokeWidth={5.5 - idx * 0.3}
                  strokeLinecap="round"
                />
              ))}
              {/* Sternum */}
              <rect
                x="116"
                y="84"
                width="8"
                height="36"
                rx="4"
                fill={activeId === 'ribs' ? '#FDA4AF' : '#E0F2FE'}
              />
            </g>

            {/* PELVIS */}
            <path
              d="M92 148 Q120 162 148 148 Q144 170 120 166 Q96 170 92 148Z"
              fill="url(#boneGrad)"
              stroke="#7DD3FC"
              strokeWidth="2.5"
            />

            {/* ARMS & HANDS */}
            <g
              onClick={() => handleSelect('arms')}
              className={interactive ? 'cursor-pointer' : ''}
              filter={activeId === 'arms' ? 'url(#cyanGlow)' : undefined}
            >
              {/* Left arm */}
              <line x1="88" y1="86" x2="64" y2="124" stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'} strokeWidth="9" strokeLinecap="round" />
              <line x1="64" y1="124" x2="50" y2="158" stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'} strokeWidth="7.5" strokeLinecap="round" />
              {/* Fingers */}
              <path d="M50 158 L41 168 M50 158 L48 171 M50 158 L56 169" stroke={activeId === 'arms' ? '#34D399' : '#E0F2FE'} strokeWidth="3.5" strokeLinecap="round" />
              {/* Right arm */}
              <line x1="152" y1="86" x2="176" y2="124" stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'} strokeWidth="9" strokeLinecap="round" />
              <line x1="176" y1="124" x2="190" y2="158" stroke={activeId === 'arms' ? '#34D399' : '#F8FAFC'} strokeWidth="7.5" strokeLinecap="round" />
              <path d="M190 158 L199 168 M190 158 L192 171 M190 158 L184 169" stroke={activeId === 'arms' ? '#34D399' : '#E0F2FE'} strokeWidth="3.5" strokeLinecap="round" />
              {/* Glowing elbow & shoulder joints */}
              <circle cx="88" cy="86" r="5" fill="#FDE047" />
              <circle cx="152" cy="86" r="5" fill="#FDE047" />
              <circle cx="64" cy="124" r="5.5" fill="#FDE047" />
              <circle cx="176" cy="124" r="5.5" fill="#FDE047" />
            </g>

            {/* LEGS (FEMUR + TIBIA + KNEECAPS) */}
            <g
              onClick={() => handleSelect('legs')}
              className={interactive ? 'cursor-pointer' : ''}
              filter={activeId === 'legs' ? 'url(#cyanGlow)' : undefined}
            >
              <line x1="103" y1="166" x2="98" y2="212" stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'} strokeWidth="11" strokeLinecap="round" />
              <line x1="98" y1="212" x2="95" y2="254" stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'} strokeWidth="8.5" strokeLinecap="round" />
              <line x1="137" y1="166" x2="142" y2="212" stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'} strokeWidth="11" strokeLinecap="round" />
              <line x1="142" y1="212" x2="145" y2="254" stroke={activeId === 'legs' ? '#C084FC' : '#F8FAFC'} strokeWidth="8.5" strokeLinecap="round" />
              {/* Knee joints */}
              <circle cx="98" cy="212" r="6.5" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
              <circle cx="142" cy="212" r="6.5" fill="#FDE047" stroke="#F59E0B" strokeWidth="2" />
            </g>
          </g>

          {/* Glowing Laser Scan Line */}
          {effectiveXray > 0 && effectiveXray < 100 && (
            <g>
              <line x1="20" y1={scanY} x2="220" y2={scanY} stroke="#22D3EE" strokeWidth="4" filter="url(#cyanGlow)" />
              <rect x="20" y={scanY - 4} width="200" height="8" fill="#22D3EE" opacity="0.25" />
            </g>
          )}

          {/* Pop-up Sparkle Badge on bone click */}
          {sparkleKey > 0 && interactive && (
            <text
              key={sparkleKey}
              x="120"
              y="26"
              textAnchor="middle"
              fontSize="16"
              fontWeight="800"
              fill="#FDE047"
              className="anim-pop-up"
            >
              ✨ {activeZone.name}! ✨
            </text>
          )}
        </svg>

        {/* Interactive X-Ray Scanner Slider right below the character */}
        {interactive && (
          <div className="w-full max-w-xs mt-2 bg-slate-900/70 border border-cyan-400/40 rounded-2xl px-3.5 py-2.5 flex items-center gap-3 z-10">
            <span className="text-xs font-extrabold text-cyan-200 whitespace-nowrap">
              🔦 X-Ray
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={xrayScan}
              onChange={(e) => setXrayScan(Number(e.target.value))}
              className="kid-slider flex-1 bg-gradient-to-r from-amber-300 to-cyan-400"
              aria-label="X-Ray Scanner Level"
            />
            <span className="text-xs font-extrabold text-amber-200 w-9 text-right">
              {xrayScan}%
            </span>
          </div>
        )}
      </div>

      {/* Controls & Info Card */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="flex flex-wrap gap-2">
              {BONE_ZONES.map((z) => {
                const isSelected = activeId === z.id;
                const isFound = discovered.includes(z.id);
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => handleSelect(z.id)}
                    className={`btn-chunky px-3.5 py-2.5 rounded-2xl border-b-4 font-bold text-sm flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-sky-500 text-white border-sky-700 shadow-md scale-[1.02]'
                        : isFound
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <span className="text-lg">{z.emoji}</span>
                    <span>{z.name}</span>
                    {isFound && <span className="text-emerald-600 font-black">✓</span>}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleDance}
              className={`btn-chunky py-2.5 px-4 rounded-2xl font-display font-bold text-base border-b-4 flex items-center justify-center gap-2 ${
                dancing
                  ? 'bg-amber-400 text-amber-950 border-amber-600'
                  : 'bg-indigo-500 text-white border-indigo-700'
              }`}
            >
              {dancing ? '⏸️ Pause Skeleton Dance' : '💃 Make Skeleton Dance!'}
            </button>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-sky-200 shadow-sm">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-sky-900 mb-1">
            <span className="text-2xl">{activeZone.emoji}</span>
            <span>{activeZone.name}</span>
          </div>
          <p className="text-slate-700 text-base leading-relaxed font-semibold">
            {activeZone[ageGroup]}
          </p>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. MIGHTY MUSCLES: FLEX SLIDER + WEIGHT LIFTING CHALLENGE                  */
/* -------------------------------------------------------------------------- */
const LIFT_ITEMS = [
  { id: 'feather', emoji: '🪶', label: 'Feather', weight: 'Super Light', effort: 1 },
  { id: 'melon', emoji: '🍉', label: 'Watermelon', weight: 'Medium Heavy', effort: 2 },
  { id: 'dumbbell', emoji: '🏋️', label: 'Super Weight', weight: 'Mega Heavy!', effort: 3 },
] as const;

export const MusclesVisual: React.FC<VisualProps> = ({
  ageGroup,
  sceneStep,
  interactive = true,
  onLabProgress,
}) => {
  const [flexPct, setFlexPct] = useState(15);
  const [itemIdx, setItemIdx] = useState(1);
  const [reps, setReps] = useState(0);

  const effectiveFlex =
    !interactive && sceneStep !== undefined ? (sceneStep % 2 === 1 ? 95 : 10) : flexPct;
  const item = LIFT_ITEMS[itemIdx];
  const isFlexed = effectiveFlex >= 55;

  const angle = -6 - (effectiveFlex / 100) * 72;
  const bicepBulge = 90 - (effectiveFlex / 100) * 38;
  const tricepBulge = 136 + ((100 - effectiveFlex) / 100) * 24;

  const triggerRep = (targetFlex: number) => {
    if (!interactive) return;
    playTap();
    setFlexPct(targetFlex);
    const next = reps + 1;
    setReps(next);
    if (next === 3) playPowerUp();
    speak(
      targetFlex > 50
        ? ageGroup === 'little'
          ? `Flex! Your front bicep pulls the ${item.label} right up!`
          : `Bicep contracts and pulls on the tendon to lift the ${item.label}!`
        : ageGroup === 'little'
          ? 'Relax! Now your back tricep pulls your arm straight again!'
          : 'Your tricep contracts to pull the forearm straight while the bicep relaxes!'
    );
    onLabProgress?.(next >= 3, `${Math.min(next, 3)} / 3 muscle curls`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-4 w-full">
      <div className="relative flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 rounded-3xl p-4 border-4 border-orange-300 shadow-lg min-h-[290px] w-full">
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-orange-800 font-extrabold text-xs border border-orange-200">
          💪 Muscle Power: {effectiveFlex}%
        </div>

        <svg viewBox="0 0 300 220" className="w-full max-w-[320px] h-56 select-none">
          <defs>
            <linearGradient id="bicepGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
            <linearGradient id="tricepGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
          </defs>

          {/* Upper arm skin sleeve */}
          <rect x="24" y="88" width="136" height="64" rx="32" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
          {/* Humerus bone */}
          <rect x="40" y="113" width="112" height="14" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />

          {/* Tendon White Cords */}
          <line x1="48" y1="114" x2="64" y2="112" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
          <line x1="132" y1="112" x2="152" y2="117" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />

          {/* Bicep Muscle with fiber stripes */}
          <path
            d={`M56 113 Q96 ${bicepBulge} 138 113 Q96 117 56 113Z`}
            fill="url(#bicepGrad)"
            stroke="#991B1B"
            strokeWidth="2.5"
          />
          <path
            d={`M70 109 Q96 ${bicepBulge + 12} 124 109`}
            fill="none"
            stroke="#FECACA"
            strokeWidth="2"
            strokeDasharray="6 4"
            opacity="0.8"
          />

          {/* Tricep Muscle */}
          <path
            d={`M56 127 Q96 ${tricepBulge} 138 127 Q96 124 56 127Z`}
            fill="url(#tricepGrad)"
            stroke="#9A3412"
            strokeWidth="2.5"
          />

          {/* Forearm rotating around elbow (152, 120) */}
          <g
            style={{
              transformOrigin: '152px 120px',
              transform: `rotate(${angle}deg)`,
              transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            <rect x="142" y="99" width="108" height="42" rx="21" fill="#FDE68A" stroke="#F59E0B" strokeWidth="3" />
            <rect x="150" y="114" width="88" height="12" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
            {/* Hand & Lifted Item */}
            <circle cx="246" cy="120" r="18" fill="#FCD34D" stroke="#F59E0B" strokeWidth="3" />
            <text x="248" y="128" textAnchor="middle" fontSize="26">
              {item.emoji}
            </text>
          </g>

          {/* Glowing Elbow Joint */}
          <circle cx="152" cy="120" r="10" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.5" />
          <circle cx="150" cy="118" r="3" fill="#FFFFFF" opacity="0.8" />

          {/* Power Sparks when flexed high */}
          {isFlexed && (
            <g className="anim-pulse-glow">
              <text x="96" y={bicepBulge - 6} textAnchor="middle" fontSize="15" fontWeight="900" fill="#DC2626">
                {item.effort === 3 ? '⚡ MEGA PULL! 💦' : '✨ BICEP PULLING!'}
              </text>
            </g>
          )}

          <text x="96" y="182" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">
            TRICEP {isFlexed ? '(resting 😌)' : '(PULLING STRAIGHT! 💪)'}
          </text>
        </svg>

        {/* Smooth Flex Slider */}
        {interactive && (
          <div className="w-full max-w-xs bg-white/90 rounded-2xl px-3.5 py-2 border-2 border-orange-200 flex items-center gap-2.5">
            <span className="text-xs font-extrabold text-orange-800">Relax</span>
            <input
              type="range"
              min={0}
              max={100}
              value={flexPct}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFlexPct(v);
                if (v > 80 && reps < 3) {
                  const next = reps + 1;
                  setReps(next);
                  if (next === 3) playCorrect();
                  onLabProgress?.(next >= 3, `${Math.min(next, 3)} / 3 muscle curls`);
                }
              }}
              className="kid-slider flex-1 bg-gradient-to-r from-amber-200 to-red-500"
              aria-label="Arm Flex Slider"
            />
            <span className="text-xs font-extrabold text-red-700">FLEX!</span>
          </div>
        )}
      </div>

      {/* Interactive Controls */}
      <div className="flex-1 flex flex-col gap-3 w-full">
        {interactive && (
          <>
            <div className="flex gap-2">
              {LIFT_ITEMS.map((obj, idx) => (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setItemIdx(idx);
                  }}
                  className={`btn-chunky flex-1 py-2 px-2 rounded-2xl border-2 text-center ${
                    itemIdx === idx
                      ? 'bg-amber-200 border-amber-500 shadow-sm'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="text-2xl">{obj.emoji}</div>
                  <div className="text-xs font-extrabold text-slate-800">{obj.label}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => triggerRep(95)}
                className={`btn-chunky py-3.5 px-4 rounded-2xl font-display font-bold text-lg border-b-4 ${
                  isFlexed
                    ? 'bg-red-500 text-white border-red-700 shadow-md'
                    : 'bg-white text-red-700 border-red-300'
                }`}
              >
                💪 FLEX UP!
              </button>
              <button
                type="button"
                onClick={() => triggerRep(8)}
                className={`btn-chunky py-3.5 px-4 rounded-2xl font-display font-bold text-lg border-b-4 ${
                  !isFlexed
                    ? 'bg-orange-500 text-white border-orange-700 shadow-md'
                    : 'bg-white text-orange-700 border-orange-300'
                }`}
              >
                🙌 STRETCH OUT!
              </button>
            </div>
          </>
        )}

        <div className="bg-white rounded-2xl p-4 border-2 border-orange-200 shadow-sm space-y-2">
          <div className="font-display font-bold text-orange-950 text-lg">
            {isFlexed ? `💪 Bicep Pulling the ${item.label}!` : '🙌 Tricep Pulling Arm Straight!'}
          </div>
          <p className="text-slate-700 leading-relaxed font-semibold text-sm sm:text-base">
            {isFlexed
              ? ageGroup === 'little'
                ? 'Look at the white tendon ropes! Your bicep gets short and bumpy to pull your bone up!'
                : 'Your bicep contracts and pulls through white tendons onto your forearm bone while your tricep relaxes.'
              : ageGroup === 'little'
                ? 'Muscles can NEVER push! So your back tricep pulls your arm straight again!'
                : 'Because muscle fibers only pull, your tricep contracts on the back to straighten your elbow.'}
          </p>
        </div>
      </div>
    </div>
  );
};

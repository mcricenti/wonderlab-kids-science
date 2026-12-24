import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playPowerUp, playTap, playWhoosh } from '../../../engine/audio';
import {
  Emoji,
  Person,
  SimAction,
  SimChoices,
  SimSlider,
  Txt,
  clamp,
  lerp,
  mixHex,
  range,
  scatter,
  useClock,
  usePlayback,
  useReducedMotion,
  useTried,
  type SimDef,
} from './kit';
import { gait, matchDinoBird, strideLengthM, type DinoBird, type DinoBirdParts } from './science';

/* ------------------------------------------------------------------ fossils -- */

const Bones: React.FC<{ x: number; y: number; color: string; edge: string; opacity?: number }> = ({ x, y, color, edge, opacity = 1 }) => {
  const stroke = (w: number) => (
    <>
      <path d="M-96 6 Q-20 -22 50 -10 Q92 -2 132 14 Q156 22 176 16" strokeWidth={w} />
      {range(6).map((i) => (
        <path key={i} d={`M${-28 + i * 13} ${-13 + Math.abs(i - 3)} q-10 20 2 ${32 - Math.abs(i - 2) * 3}`} strokeWidth={w * 0.62} />
      ))}
      <path d="M54 -8 L70 26 L50 44 L66 52 M42 -8 L34 28 L16 40 L30 50" strokeWidth={w} />
      <path d="M-34 2 L-48 24 L-62 22" strokeWidth={w * 0.7} />
    </>
  );
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <g stroke={edge}>{stroke(10)}</g>
      <g stroke={color}>{stroke(7)}</g>
      <path d="M-92 2 q-12 -28 -44 -20 q-28 8 -32 22 l34 4 l-28 8 q18 14 44 6 q22 -6 26 -20z" fill={color} stroke={edge} strokeWidth={2.5} />
      <circle cx={-120} cy={-4} r={6} fill={edge} />
    </g>
  );
};

const FOSSIL_STEPS = ['Long ago', 'Covered', 'Turning to stone', 'Uncovered', 'Dig!'];

export const fossilSim: SimDef = {
  lessonId: 'di-fossils',
  title: at('Make a Fossil!', 'Fossil Time Machine'),
  intro: at(
    'Move time forward and watch bones turn into stone!',
    'Choose what happens to the bones, then run time forward over millions of years.'
  ),
  missions: [
    at('Cover the bones with mud, then turn them to stone.', 'Bury the bones quickly and run time forward until minerals turn them to stone.'),
    at('Brush all the dirt off the fossil!', 'Go to dig day and brush the fossil clean.'),
    at('Try it with no mud. What happens?', 'Leave the bones uncovered and see why most animals never become fossils.'),
  ],
  note: at('This really takes a super, super long time.', 'Each step here stands for thousands to millions of years.'),
  useSim: () => {
    const [mud, setMud] = useState<'yes' | 'no'>('yes');
    const [step, setStep] = useState(0);
    const [brushed, setBrushed] = useState(0);
    const buried = mud === 'yes';
    const clean = brushed >= 5;

    const id = !buried ? (step === 0 ? 'start' : step === 1 ? 'open' : 'gone') : ['start', 'buried', 'stone', 'uncovered', clean ? 'clean' : 'dig'][step];
    const text: Record<string, ReturnType<typeof at>> = {
      start: at('A dinosaur died by a river long ago. Only its bones are left. Slide time forward!', 'A dinosaur has died beside a river. Slide time forward to see what happens to its bones.'),
      buried: at('Mud and sand cover the bones and keep them safe.', 'A flood buries the bones in mud and sand, safe from hungry animals and weather. More layers pile on top.'),
      stone: at('Water brings tiny bits of rock into the bones. They turn to stone!', 'Water seeping through the ground carries minerals. They fill or replace the bone, bit by bit, until it is stone.'),
      uncovered: at('Wind and rain wash the top layers away. Peekaboo, fossil!', 'Much later, wind, rain, and rivers wear the upper layers away, and part of the fossil shows.'),
      dig: at('Scientists found it! Tap Brush to clean it gently.', 'Paleontologists have found it. Brush carefully so the fossil doesn’t break.'),
      clean: at('Wow! You dug up a fossil!', 'Beautiful work. Next, a real team would wrap it in plaster and take it to a museum.'),
      open: at('With no mud on top, animals and weather take the bones away.', 'With nothing covering them, scavengers scatter the bones, and sun and rain crumble them.'),
      gone: at('All gone. No fossil this time.', 'Nothing is left to turn into stone. That is why fossils are rare: most animals are never buried in time.'),
    };

    const groundY = 220;
    const stoneT = step >= 2 ? 1 : 0;
    const boneColor = mixHex('#FFF7E0', '#8B5E3C', stoneT);
    const boneEdge = mixHex('#A8A08C', '#3F2A1D', stoneT);
    // Layers above the bones, listed from the oldest up.
    const layers = [
      { y: 196, h: 40, c: '#A98B5D' },
      { y: 152, h: 44, c: '#C9A66B' },
      { y: 108, h: 44, c: '#8F7350' },
      { y: 70, h: 38, c: '#B8935A' },
    ];
    const shownLayers = !buried ? 0 : step === 0 ? 0 : step === 1 ? 2 : step === 2 ? 4 : 0;
    const surface = shownLayers ? layers[shownLayers - 1].y : groundY;

    return {
      alt: `${FOSSIL_STEPS[step]}. ${text[id].big}`,
      stage: (
        <>
          <rect width={640} height={360} fill={step >= 3 ? '#FED7AA' : '#BAE6FD'} />
          {step === 0 && (
            <>
              <path d="M0 220 q100 -10 200 0 t220 -4 t220 4 V360 H0Z" fill="#D6B981" />
              <path d="M470 220 q60 10 170 -4 V262 q-90 12 -190 2z" fill="#38BDF8" />
              <Emoji x={70} y={182} size={70}>🌴</Emoji>
              <Emoji x={570} y={186} size={54}>🌿</Emoji>
            </>
          )}
          <rect y={groundY + 16} width={640} height={124} fill="#D6B981" />
          <rect y={286} width={640} height={74} fill="#7C6A52" />
          <rect y={322} width={640} height={38} fill="#5B4B3A" />
          {layers.slice(0, shownLayers).map((l, i) => (
            <g key={i}>
              <rect y={l.y} width={640} height={l.h + 2} fill={l.c} />
              {range(26).map((k) => (
                <circle key={k} cx={scatter(k, i + 3) * 640} cy={l.y + 5 + scatter(k, i + 9) * (l.h - 10)} r={1.5 + scatter(k, i + 5) * 2.5} fill="#000" opacity={0.13} />
              ))}
            </g>
          ))}
          {shownLayers > 0 && <Emoji x={530} y={surface - 24} size={50}>{step === 2 ? '🌳' : '🌿'}</Emoji>}
          {step === 1 && buried && <Emoji x={130} y={70} size={56}>🌧️</Emoji>}

          {(buried || step === 0) && <Bones x={300} y={224} color={boneColor} edge={boneEdge} />}
          {step === 2 && buried &&
            range(20).map((k) => {
              const x = 150 + scatter(k, 4) * 320;
              return <path key={k} d={`M${x} ${110 + scatter(k, 6) * 80} q4 10 0 14 q-6 0 -4 -6z`} fill="#38BDF8" stroke="#0369A1" strokeWidth={0.8} />;
            })}
          {step >= 3 && buried && (
            <>
              <Emoji x={564} y={208} size={56}>{step === 3 ? '🌬️' : '⛺'}</Emoji>
              {step === 3 && <path d="M0 208 q90 -26 200 0 q70 24 100 26 q120 -4 200 -10 l140 -6 V300 H0Z" fill="#C9A66B" opacity={0.96} />}
              {step === 3 && <Bones x={300} y={224} color={boneColor} edge={boneEdge} opacity={0.28} />}
              {step === 4 &&
                range(5).map((i) =>
                  i < brushed ? null : <ellipse key={i} cx={[168, 236, 306, 376, 446][i]} cy={[218, 232, 226, 238, 236][i]} rx={52} ry={38} fill="#C9A66B" stroke="#A98B5D" strokeWidth={2} />
                )}
              {step === 4 && !clean && <Emoji x={[168, 236, 306, 376, 446][brushed]} y={196} size={54}>🖌️</Emoji>}
              {step === 4 && clean && <Txt x={300} y={150} size={28} fill="#7C2D12" outline="#fff">You found a fossil!</Txt>}
              {step === 4 && <Person x={92} y={240} h={92} shirt="#0EA5E9" />}
            </>
          )}
          {!buried && step === 1 && (
            <>
              <g opacity={0.75}>
                <path d="M200 226 l34 8 M320 236 l30 -10 M416 230 l28 8" stroke="#FFF7E0" strokeWidth={9} strokeLinecap="round" />
              </g>
              <Emoji x={250} y={186} size={62}>🦎</Emoji>
              <Emoji x={420} y={86} size={54}>☀️</Emoji>
              <Emoji x={130} y={92} size={54}>🌧️</Emoji>
            </>
          )}
          {!buried && step >= 2 && (
            <>
              <path d="M280 236 l10 3 M344 238 l8 -2" stroke="#EADFC4" strokeWidth={4} strokeLinecap="round" />
              <Emoji x={320} y={150} size={64}>🤷</Emoji>
            </>
          )}
          <rect x={210} y={12} width={220} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={320} y={37} size={19}>{buried || step === 0 ? FOSSIL_STEPS[step] : step === 1 ? 'Left out' : step === 2 ? 'Much later' : 'Today'}</Txt>
        </>
      ),
      caption: { id: `${mud}-${id}`, text: text[id] },
      checks: [buried && step >= 2, buried && step === 4 && clean, !buried && step >= 2],
      controls: (
        <>
          <SimChoices
            label="Do the bones get covered fast?"
            value={mud}
            onChange={(v) => { setMud(v); setStep(0); setBrushed(0); }}
            options={[
              { id: 'yes', emoji: '🌊', label: 'Yes, by mud' },
              { id: 'no', emoji: '☀️', label: 'No, left out' },
            ]}
          />
          <SimSlider label="Time" value={step} min={0} max={4} onChange={(v) => { playWhoosh(); setStep(v); if (v < 4) setBrushed(0); }} display={buried || step === 0 ? FOSSIL_STEPS[step] : step === 1 ? 'Left out' : step === 2 ? 'Much later' : 'Today'} from="🦕 Long ago" to="Today 🧑‍🔬" color="#B45309" />
          {buried && step === 4 && (
            <SimAction disabled={clean} onClick={() => { playBoneClack(); setBrushed((b) => Math.min(5, b + 1)); }}>
              {clean ? '🦴 All clean!' : `🖌️ Brush gently (${brushed}/5)`}
            </SimAction>
          )}
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------- tracks -- */

/** Side-view theropod facing right, standing with its feet at (0, 0) and hips 100 units up. */
const Theropod: React.FC<{ x: number; y: number; s: number; legs: number; color: string; dark: string }> = ({ x, y, s, legs, color, dark }) => {
  const leg = (swing: number, fill: string) => {
    const foot = swing * 46;
    return (
      <path d={`M-4 -96 L${foot * 0.35 + 16} -56 L${foot * 0.7 - 8} -26 L${foot} -4 L${foot + 24} -3`} fill="none" stroke={fill} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {leg(-legs, dark)}
      <path d="M-190 -112 Q-90 -136 -30 -132 Q20 -140 52 -150 Q66 -178 96 -180 Q138 -182 150 -160 Q150 -150 132 -148 L104 -146 Q88 -120 62 -98 Q30 -74 -14 -80 Q-60 -92 -190 -112Z" fill={color} />
      <path d="M104 -152 L146 -152" stroke={dark} strokeWidth={3} strokeLinecap="round" />
      <circle cx={110} cy={-166} r={5.5} fill="#FEF3C7" />
      <circle cx={111} cy={-166} r={2.6} fill="#0F172A" />
      <path d="M58 -108 L72 -92 L84 -94" fill="none" stroke={dark} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      {leg(legs, color)}
    </g>
  );
};

const Track: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#7C5A34" strokeWidth={5.5} strokeLinecap="round" fill="none">
    <path d="M-8 0 L14 0 M-6 -3 L9 -11 M-6 3 L9 11" />
  </g>
);

const DINO_SIZES = {
  small: { hip: 0.5 },
  big: { hip: 2 },
} as const;

export const tracksSim: SimDef = {
  lessonId: 'di-looks',
  title: at('Dino Footprint Maker', 'Trackway Detective'),
  intro: at(
    'Make the dinosaur walk or run. Watch how its footprints change!',
    'Change the dinosaur’s speed and size, then read its footprints the way a paleontologist does.'
  ),
  missions: [
    at('Make a slow, walking dinosaur. Are the prints close together?', 'Make a walking trackway, with short steps.'),
    at('Make it run! Look how far apart the prints are.', 'Make a running trackway, with the prints far apart.'),
    at('Make a whole group walk together!', 'Make a herd’s trackways: several paths side by side.'),
  ],
  note: at(
    'Scientists use footprints to guess how fast dinosaurs moved.',
    'Stride lengths come from a real formula scientists use to estimate speed from footprints and hip height.'
  ),
  useSim: ({ active }) => {
    const [speed, setSpeed] = useState(5);
    const [size, setSize] = useState<'small' | 'big'>('big');
    const [herd, setHerd] = useState<'one' | 'many'>('one');
    const t = useClock(active);
    const { hip } = DINO_SIZES[size];
    const stride = strideLengthM(speed, hip);
    const mode = gait(speed, hip);
    // The view is 7 hip heights wide, so both dinosaurs fill the picture and the ruler shows the real size.
    const pxPerM = 640 / (hip * 7);
    const stepPx = (stride / 2) * pxPerM;
    const scale = (hip * pxPerM) / 100;
    const travel = t * speed * pxPerM * 0.5;
    const legs = Math.sin((travel / (stepPx * 2)) * Math.PI * 2 + 0.9);
    const lanes = herd === 'many' ? [268, 304, 340] : [304];
    const count = Math.ceil(640 / stepPx) + 3;

    return {
      alt: `A dinosaur ${mode === 'run' ? 'running' : mode === 'trot' ? 'trotting' : 'walking'} at ${speed} meters per second. Its stride is ${stride.toFixed(1)} meters.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#BAE6FD" />
          <path d="M0 170 q120 -60 240 -20 t240 -10 t160 10 V250 H0Z" fill="#86EFAC" />
          <Emoji x={74} y={150} size={58}>🌋</Emoji>
          <rect y={232} width={640} height={128} fill="#E3C592" />
          <rect y={232} width={640} height={8} fill="#C9A66B" />
          {lanes.map((laneY, lane) =>
            range(count).map((i) => {
              const x = i * stepPx - (travel % (stepPx * 2)) + lane * stepPx * 0.35 - 20;
              return <Track key={`${lane}-${i}`} x={x} y={laneY + (i % 2 ? 7 : -7)} s={herd === 'many' ? 0.8 : 1.15} />;
            })
          )}
          {herd === 'many' && <Theropod x={150} y={244} s={scale * 0.92} legs={-legs} color="#65A30D" dark="#3F6212" />}
          {herd === 'many' && <Theropod x={490} y={246} s={scale * 0.92} legs={-legs} color="#4D7C0F" dark="#365314" />}
          <Theropod x={320} y={252} s={scale} legs={legs * (mode === 'run' ? 1.25 : mode === 'trot' ? 1 : 0.7)} color="#84CC16" dark="#4D7C0F" />
          <rect x={12} y={12} width={210} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={117} y={36} size={17}>{mode === 'run' ? '🏃 Running' : mode === 'trot' ? '🐾 Trotting' : '🚶 Walking'}</Txt>
          <rect x={418} y={12} width={210} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={523} y={36} size={17}>{`Stride: ${stride.toFixed(1)} m`}</Txt>
        </>
      ),
      caption: {
        id: herd === 'many' ? `herd-${mode === 'run'}` : `${mode}-${size}`,
        text:
          herd === 'many'
            ? at('Lots of footprints going the same way! These dinosaurs traveled together.', 'Several trackways side by side, heading the same way, are a clue that these dinosaurs traveled in a group.')
            : mode === 'run'
              ? at('Running! The footprints are far apart.', `Running: the stride is ${stride.toFixed(1)} meters, about 3 or more times the leg length. Longer gaps mean faster movement.`)
              : mode === 'trot'
                ? at('Going faster. The footprints are spreading out.', 'Trotting: the steps are getting longer as the dinosaur speeds up.')
                : at('Walking slowly. The footprints are close together.', `Walking: the stride is only ${stride.toFixed(1)} meters. Short gaps mean slow movement.`),
      },
      checks: [mode === 'walk', mode === 'run', herd === 'many'],
      controls: (
        <>
          <SimSlider label="Speed" value={speed} min={0.5} max={10} step={0.5} onChange={setSpeed} display={`${speed} m/s`} from="🐢 Slow" to="Fast 🏃" color="#84CC16" />
          <SimChoices
            label="How big?"
            value={size}
            onChange={setSize}
            options={[
              { id: 'small', emoji: '🦃', label: 'Little dino' },
              { id: 'big', emoji: '🦖', label: 'Big dino' },
            ]}
          />
          <SimChoices
            label="How many?"
            value={herd}
            onChange={setHerd}
            options={[
              { id: 'one', emoji: '👣', label: 'Just one' },
              { id: 'many', emoji: '🐾', label: 'A group' },
            ]}
          />
        </>
      ),
    };
  },
};

/* --------------------------------------------------------- build a dino-bird -- */

const DinoBirdFigure: React.FC<DinoBirdParts & { flap: number; xray: boolean }> = ({ arms, tail, mouth, flap, xray }) => {
  const body = '#B45309';
  const light = '#FDBA74';
  const dark = '#7C2D12';
  return (
    <g>
      {/* legs with three forward toes stay the same for every animal here */}
      {[-14, 22].map((dx) => (
        <g key={dx} fill="none" stroke="#F59E0B" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${dx} 34 l12 30 l-16 26 l6 30`} />
          <path d={`M${dx + 2} 120 l28 2 M${dx + 2} 120 l22 10 M${dx + 2} 120 l22 -8`} strokeWidth={6} />
        </g>
      ))}
      {tail === 'long' ? (
        <g>
          <path d="M-62 -4 Q-140 -26 -226 -16 Q-140 4 -58 24Z" fill={body} stroke={dark} strokeWidth={2.5} />
          {range(7).map((i) => <path key={i} d={`M${-110 - i * 17} ${-14 + i * 0.6} q-12 -14 -24 -14 M${-110 - i * 17} ${2 - i * 1.6} q-12 12 -24 12`} stroke={light} strokeWidth={6} strokeLinecap="round" fill="none" />)}
        </g>
      ) : (
        <g>
          {range(6).map((i) => (
            <path key={i} d={`M-60 6 q${-40} ${-54 + i * 13} ${-66} ${-66 + i * 19}`} stroke={i % 2 ? light : dark} strokeWidth={15} strokeLinecap="round" fill="none" />
          ))}
        </g>
      )}
      <path d="M-74 6 Q-60 -44 4 -42 Q40 -44 62 -76 L96 -66 Q92 -18 62 22 Q30 52 -20 44 Q-62 38 -74 6Z" fill={body} stroke={dark} strokeWidth={2.5} />
      {range(16).map((i) => <path key={i} d={`M${-52 + (i % 6) * 21} ${-16 + Math.floor(i / 6) * 19} q7 9 14 0`} stroke={light} strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
      {/* head */}
      <path d="M54 -74 Q56 -118 94 -118 Q118 -118 126 -96 L122 -78 Q100 -60 74 -58Z" fill={body} stroke={dark} strokeWidth={2.5} />
      <circle cx={98} cy={-96} r={8} fill="#FEF3C7" />
      <circle cx={100} cy={-96} r={4} fill="#0F172A" />
      {mouth === 'beak' ? (
        <path d="M122 -104 L162 -90 L122 -78Z" fill="#FBBF24" stroke="#92400E" strokeWidth={2.5} strokeLinejoin="round" />
      ) : (
        <g>
          <path d="M120 -108 Q160 -106 176 -92 L172 -86 L122 -86Z M122 -84 L166 -82 Q150 -72 118 -72Z" fill={body} stroke={dark} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M130 -86 l4 8 l4 -8 l4 8 l4 -8 l4 8 l4 -8 l4 8 l4 -8" fill="#fff" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" />
        </g>
      )}
      {/* arms */}
      {arms === 'wings' ? (
        <g transform={`rotate(${flap} 24 -18)`}>
          {range(9).map((i) => (
            <path key={i} d={`M${24 - i * 3} ${-16} Q${-20 - i * 9} ${-10 + i * 5} ${-96 + i * 11} ${-64 + i * 17}`} stroke={i % 2 ? '#9A3412' : light} strokeWidth={17} strokeLinecap="round" fill="none" />
          ))}
          <path d="M30 -22 Q-10 -36 -66 -60" stroke={dark} strokeWidth={11} strokeLinecap="round" fill="none" />
        </g>
      ) : (
        <g>
          <path d="M44 -10 L72 14 L96 2" fill="none" stroke={dark} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
          {range(4).map((i) => <path key={i} d={`M${62 + i * 9} ${10 - i * 2} q-4 14 -16 20`} stroke={light} strokeWidth={6} strokeLinecap="round" fill="none" />)}
          <path d="M96 2 l14 -4 M96 2 l14 4 M96 2 l9 11" stroke="#1C1917" strokeWidth={4.5} strokeLinecap="round" />
        </g>
      )}
      {xray && (
        <g>
          <circle cx={56} cy={-20} r={31} fill="#0F172A" opacity={0.9} stroke="#38BDF8" strokeWidth={4} />
          <path d="M40 -38 Q46 -14 56 -8 Q66 -14 72 -38" fill="none" stroke="#F8FAFC" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 -8 V2" stroke="#F8FAFC" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

const DINO_BIRD_NAMES: Record<DinoBird, string> = {
  velociraptor: 'Velociraptor!',
  archaeopteryx: 'Archaeopteryx!',
  chicken: 'Chicken!',
  mystery: 'Mystery mix',
};

export const birdSim: SimDef = {
  lessonId: 'di-birds',
  title: at('Build a Dino-Bird!', 'Dino-Bird Builder'),
  intro: at(
    'Swap the arms, tail, and mouth. Which animal did you make?',
    'Swap three body parts and see how a feathered dinosaur compares with a living bird.'
  ),
  missions: [
    at('Build Velociraptor: grabby arms, a long tail, and teeth.', 'Build Velociraptor: clawed arms, a long bony tail, and teeth.'),
    at('Build Archaeopteryx: wings, but still teeth and a long tail!', 'Build Archaeopteryx, the winged animal with a long bony tail and teeth.'),
    at('Build a chicken!', 'Build a modern bird, then use the X-ray to find its wishbone.'),
  ],
  note: at(
    'The real animals were different sizes, and we made up the colors.',
    'Everything is drawn the same size and color to compare body parts. Real change took millions of years and many in-between animals. No single animal swapped parts.'
  ),
  useSim: ({ active }) => {
    const [parts, setParts] = useState<DinoBirdParts>({ arms: 'claws', tail: 'short', mouth: 'teeth' });
    const [xray, setXray] = useState<'off' | 'on'>('off');
    const t = useClock(active);
    const match = matchDinoBird(parts);
    const text: Record<DinoBird, ReturnType<typeof at>> = {
      velociraptor: at('Velociraptor! A turkey-sized dinosaur with feathers.', 'Velociraptor, about 75 million years ago: feathered, turkey-sized, with grasping claws, teeth, and a long stiff tail. It couldn’t fly.'),
      archaeopteryx: at('Archaeopteryx! It had wings AND teeth.', 'Archaeopteryx, about 150 million years ago: feathered wings like a bird, but teeth, wing claws, and a long bony tail like other dinosaurs.'),
      chicken: at('A chicken! It is a living dinosaur.', 'A chicken: wings, a short tail with a fan of feathers, and a toothless beak. It is a living dinosaur.'),
      mystery: at('Hmm, a mystery mix! Swap another part.', 'That mix doesn’t match one of our three animals. Swap a part and try again.'),
    };
    return {
      alt: `A feathered animal with ${parts.arms === 'wings' ? 'wings' : 'clawed arms'}, a ${parts.tail} tail and ${parts.mouth === 'teeth' ? 'teeth' : 'a beak'}: ${DINO_BIRD_NAMES[match]}`,
      stage: (
        <>
          <rect width={640} height={360} fill="#FEF3C7" />
          <circle cx={560} cy={60} r={34} fill="#FBBF24" />
          <path d="M0 306 q160 -20 320 -4 t320 -4 V360 H0Z" fill="#A3E635" />
          <Emoji x={64} y={272} size={72}>🌿</Emoji>
          <g transform="translate(316 184)">
            <DinoBirdFigure {...parts} flap={Math.sin(t * 5) * 9} xray={xray === 'on'} />
          </g>
          {xray === 'on' && <Txt x={470} y={214} size={18} fill="#0369A1" outline="#FEF3C7">Wishbone</Txt>}
          <rect x={16} y={14} width={250} height={42} rx={21} fill={match === 'mystery' ? '#fff' : '#16A34A'} />
          <Txt x={141} y={42} size={21} fill={match === 'mystery' ? '#334155' : '#fff'}>{DINO_BIRD_NAMES[match]}</Txt>
        </>
      ),
      caption:
        xray === 'on'
          ? { id: `xray-${match}`, text: at('Look inside! All of these animals have a wishbone. They are family!', 'The wishbone is two collarbones joined together. Velociraptor, Archaeopteryx, and chickens all have one, and so did T. rex.') }
          : { id: match, text: text[match] },
      checks: [match === 'velociraptor', match === 'archaeopteryx', match === 'chicken'],
      controls: (
        <>
          <SimChoices label="Arms" value={parts.arms} onChange={(arms) => setParts((p) => ({ ...p, arms }))} options={[{ id: 'claws', emoji: '🐾', label: 'Grabby claws' }, { id: 'wings', emoji: '🪽', label: 'Wings' }]} />
          <SimChoices label="Tail" value={parts.tail} onChange={(tail) => setParts((p) => ({ ...p, tail }))} options={[{ id: 'long', emoji: '🦎', label: 'Long and bony' }, { id: 'short', emoji: '🪶', label: 'Short with a fan' }]} />
          <SimChoices label="Mouth" value={parts.mouth} onChange={(mouth) => setParts((p) => ({ ...p, mouth }))} options={[{ id: 'teeth', emoji: '🦷', label: 'Teeth' }, { id: 'beak', emoji: '🐥', label: 'Beak' }]} />
          <SimChoices label="X-ray" value={xray} onChange={setXray} options={[{ id: 'off', emoji: '👀', label: 'Outside' }, { id: 'on', emoji: '🩻', label: 'Look inside' }]} />
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- asteroid -- */

type RockSize = 'pebble' | 'stadium' | 'city';
const ROCKS: { id: RockSize; emoji: string; label: string }[] = [
  { id: 'pebble', emoji: '🌠', label: 'Tiny pebble' },
  { id: 'stadium', emoji: '🪨', label: 'Big as a stadium' },
  { id: 'city', emoji: '☄️', label: 'Big as a city' },
];
const AFTER = ['Just before', 'Impact day', 'Months later', 'Years later', 'Much, much later'];

export const asteroidSim: SimDef = {
  lessonId: 'di-asteroid',
  title: at('Space Rock Crash!', 'Asteroid Impact Simulator'),
  intro: at(
    'Drop space rocks of different sizes, then see what happens next!',
    'Compare three space rocks. Then follow what happened after the big one, 66 million years ago.'
  ),
  missions: [
    at('Drop a tiny pebble. Does it reach the ground?', 'Drop a pebble-sized space rock.'),
    at('Drop the city-sized rock!', 'Drop the 10-kilometer asteroid.'),
    at('Slide time all the way to see who lived.', 'After the big impact, move time forward to see who survived.'),
  ],
  note: at(
    'The crater is drawn smaller than it really was.',
    'Not to scale. The real crater, Chicxulub, is roughly 150 to 200 kilometers wide. Scientists still study exactly how long the darkness lasted.'
  ),
  useSim: ({ active }) => {
    const [size, setSize] = useState<RockSize>('pebble');
    const [when, setWhen] = useState(0);
    const [dropped, addDrop] = useTried<RockSize>();
    const t = useClock(active);
    const reduced = useReducedMotion();
    const fall = usePlayback(1.6, active);
    const hit = fall.finished;
    const big = size === 'city' && hit;
    const stage = big ? when : 0;

    const sun = big ? [1, 0.45, 0.12, 0.55, 1][stage] : 1;
    const sky = mixHex('#1C1917', '#7DD3FC', sun);
    const ground = big && stage >= 2 ? (stage === 4 ? '#4ADE80' : mixHex('#57534E', '#4ADE80', sun * 0.6)) : '#4ADE80';
    const burnt = size === 'pebble';
    const fx = lerp(560, burnt ? 420 : 340, fall.progress);
    const fy = lerp(-20, burnt ? 110 : 262, fall.progress);
    const rockR = { pebble: 6, stadium: 13, city: 40 }[size];
    const shake = fall.runs > 0 && fall.progress > 0.97 && !hit && !reduced ? 4 : 0;

    const id = !hit ? (fall.playing ? 'falling' : 'ready') : size === 'city' ? `city-${stage}` : size;
    const text: Record<string, ReturnType<typeof at>> = {
      ready: at('Pick a rock and press Drop!', 'Pick a size and drop it. Small rocks hit our air every single day.'),
      falling: at('Here it comes!', 'It is coming in at many kilometers per second!'),
      pebble: at('It burned up in the air! That is a shooting star.', 'It slams into the air so fast that it heats up, glows, and burns away. That streak is a meteor, or shooting star.'),
      stadium: at('Boom! It made a hole, but only the land close by was hurt.', 'A rock this big digs a crater a kilometer or two wide. It wrecks the area nearby, but life goes on elsewhere.'),
      'city-0': at('Now slide time forward!', 'That was the big one. Slide time forward to see what happened next.'),
      'city-1': at('CRASH! Dust and smoke shoot up into the sky.', 'The impact blasts rock, dust, and gas high above the air. Fires, giant waves, and earthquakes follow.'),
      'city-2': at('The dust blocks the Sun. It is dark and cold, and plants can’t grow.', 'Dust and soot spread around the planet and block the sunlight. It turns cold, and plants stop growing.'),
      'city-3': at('The big dinosaurs ran out of food. Small animals found enough to eat.', 'Plant-eaters starve, then the meat-eaters that hunt them. Small animals that need little food hang on.'),
      'city-4': at('The Sun is back! Birds, mammals, turtles, and crocodiles made it.', 'Survivors spread into the empty places. Mammals grow into many new shapes, and birds, the last dinosaurs, are still here.'),
    };

    return {
      alt: big ? `${AFTER[stage]}: ${text[`city-${stage}`].big}` : `A space rock ${hit ? 'has landed' : 'above a land of dinosaurs'}.`,
      stage: (
        <g transform={`translate(${shake} ${shake})`}>
          <rect width={640} height={360} fill={sky} />
          <circle cx={90} cy={70} r={32} fill="#FBBF24" opacity={0.25 + sun * 0.75} />
          <path d="M0 262 q160 -18 320 0 t320 -4 V360 H0Z" fill={ground} />
          {(size !== 'pebble' && hit) && (
            <g>
              <ellipse cx={340} cy={276} rx={size === 'city' ? 116 : 34} ry={size === 'city' ? 30 : 9} fill={stage === 4 ? '#0EA5E9' : '#57534E'} stroke={stage === 4 ? '#65A30D' : '#292524'} strokeWidth={size === 'city' ? 8 : 4} />
              {big && stage === 1 && <Emoji x={340} y={196} size={170}>💥</Emoji>}
              {size === 'stadium' && <Emoji x={340} y={236} size={56}>💨</Emoji>}
            </g>
          )}
          {big && stage > 0 && stage < 4 &&
            range(26).map((i) => (
              <ellipse key={i} cx={(scatter(i, 1) * 740 + t * (6 + scatter(i, 5) * 8)) % 740 - 50} cy={20 + scatter(i, 2) * 90} rx={60 + scatter(i, 3) * 50} ry={18 + scatter(i, 4) * 16} fill="#292524" opacity={[0, 0.3, 0.42, 0.16][stage]} />
            ))}
          {/* plants */}
          {[60, 180, 500, 600].map((x, i) => (
            <Emoji key={x} x={x} y={246 + (i % 2) * 40} size={50}>{big && (stage === 2 || stage === 3) ? '🥀' : big && stage === 4 ? '🌳' : '🌴'}</Emoji>
          ))}
          {/* big dinosaurs */}
          {(!big || stage < 3) && (
            <g opacity={big && stage === 2 ? 0.75 : 1}>
              <Emoji x={130} y={296} size={86}>🦕</Emoji>
              <Emoji x={536} y={302} size={78}>🦖</Emoji>
            </g>
          )}
          {/* small survivors */}
          {(!big || stage < 4 ? ['🐁', '🐦', '🐢', '🐊'] : ['🐘', '🐦', '🐢', '🐊']).map((e, i) => (
            <Emoji key={i} x={[232, 280, 420, 456][i]} y={[326, 306, 326, 336][i]} size={big && stage === 4 ? [92, 36, 40, 54][i] : [26, 26, 32, 42][i]}>{e}</Emoji>
          ))}
          {fall.runs > 0 && !hit && (
            <g>
              <path d={`M${fx} ${fy} L${fx + 110} ${fy - 126}`} stroke="#FDBA74" strokeWidth={rockR * 1.6} strokeLinecap="round" opacity={0.55} />
              <circle cx={fx} cy={fy} r={burnt ? rockR * (1 - fall.progress * 0.8) : rockR} fill="#78350F" stroke="#F97316" strokeWidth={4} />
            </g>
          )}
          {hit && burnt && (
            <g>
              <path d="M424 106 L560 -40" stroke="#FEF08A" strokeWidth={5} strokeLinecap="round" strokeDasharray="2 12" />
              <Emoji x={420} y={110} size={44}>✨</Emoji>
            </g>
          )}
          {big && (
            <>
              <rect x={210} y={12} width={220} height={36} rx={18} fill="#fff" opacity={0.93} />
              <Txt x={320} y={37} size={18}>{AFTER[stage]}</Txt>
            </>
          )}
        </g>
      ),
      caption: { id, text: text[id] },
      checks: [dropped.has('pebble') && (size !== 'pebble' || hit), dropped.has('city') && size === 'city' && hit, big && stage === 4],
      controls: (
        <>
          <SimChoices label="Pick a space rock" value={size} onChange={(s) => { setSize(s); fall.reset(); setWhen(0); }} options={ROCKS} />
          <div className="space-y-3">
            <SimAction disabled={fall.playing} onClick={() => { if (size === 'pebble') playTap(); else playPowerUp(); setWhen(size === 'city' ? 1 : 0); addDrop(size); fall.play(); }}>☄️ Drop it!</SimAction>
            {big && (
              <SimSlider label="Time after the crash" value={stage} min={1} max={4} onChange={(v) => setWhen(clamp(v, 1, 4))} display={AFTER[stage]} from="Impact" to="Much later" color="#EA580C" />
            )}
          </div>
        </>
      ),
    };
  },
};

export const DINO_SIMS: SimDef[] = [fossilSim, tracksSim, birdSim, asteroidSim];

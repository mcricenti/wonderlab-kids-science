import { useEffect, useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playCorrect, playTap, playWhoosh } from '../../../engine/audio';
import {
  Emoji,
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
import { sleepStage, type SleepStage } from './science';

/* --------------------------------------------------------------- illusions -- */

export const illusionSim: SimDef = {
  lessonId: 'bs-illusions',
  title: at('Trick Your Brain!', 'Illusion Workshop'),
  intro: at(
    'Can your eyes fool you? Try three tricks!',
    'Test your own eyes and brain with a line trick, an upside-down eye, and your real blind spot.'
  ),
  missions: [
    at('Make the two lines look the same. Then check with the ruler!', 'Adjust the line until both look equal, then measure your guess.'),
    at('Look inside the eye. Which way up is the picture?', 'Move the candle and watch the image inside the eye.'),
    at('Make the dot disappear with your blind spot!', 'Find your own blind spot.'),
  ],
  note: at(
    'Sit back and take breaks if your eyes get tired.',
    'The eye picture is simplified: light also bends at the clear front of the eye. The blind spot test works best on a big screen, with the page held level.'
  ),
  useSim: () => {
    const [mode, setMode] = useState<'lines' | 'eye' | 'blind'>('lines');
    const [len, setLen] = useState(150);
    const [checked, setChecked] = useState(false);
    const [candle, setCandle] = useState(5);
    const [moved, setMoved] = useState(false);
    const [vanished, setVanished] = useState(false);
    const [guesses, addGuess] = useTried<string>();

    const target = 220;
    const diff = Math.round(((len - target) / target) * 100);
    const fin = (x: number, y: number, dir: 1 | -1) => `M${x} ${y} l${dir * 34} -30 M${x} ${y} l${dir * 34} 30`;

    // Pinhole-style ray picture: the image shrinks as the candle moves away, and is always flipped.
    const lensX = 420;
    const retinaX = 566;
    const cx = lerp(244, 60, (candle - 1) / 9);
    const objH = 84;
    const imgH = objH * ((retinaX - lensX) / (lensX - cx));

    const id = mode === 'lines' ? (checked ? (Math.abs(diff) <= 3 ? 'line-right' : diff < 0 ? 'line-short' : 'line-long') : 'line-try') : mode === 'eye' ? (candle <= 3 ? 'eye-near' : candle >= 8 ? 'eye-far' : 'eye') : vanished ? 'blind-yes' : 'blind-try';
    const pct = Math.abs(diff);
    const text: Record<string, ReturnType<typeof at>> = {
      'line-try': at('Slide until the bottom line looks just as long as the top line. Then press Check!', 'Ignore the arrow ends. Slide until the two lines look equally long to you, then check.'),
      'line-right': at('Wow, just right! You beat the trick!', `Within ${pct}%. You saw past the arrows!`),
      'line-short': at('Tricked! The bottom line is really shorter. The arrows fooled your brain.', `Your line is ${pct}% shorter than the top one. The outward tails make a line look longer, so your brain told you to stop early.`),
      'line-long': at('Tricked! The bottom line is really longer. Try again!', `Your line is ${pct}% longer than the top one. Try again, and ignore the arrow ends.`),
      eye: at('The picture inside the eye is upside down! Your brain knows what to do with it.', 'Light from the top of the candle lands at the bottom of the retina, and the other way around. So the image is upside down.'),
      'eye-near': at('Close up, the picture in the eye gets big. It is still upside down!', 'A close candle makes a big image. Your brain reads the flipped pattern as right side up.'),
      'eye-far': at('Far away, the picture in the eye gets tiny. It is still upside down!', 'A far candle makes a tiny image. That is one clue your brain uses to judge distance.'),
      'blind-try': at('Close your LEFT eye. Look only at the X. Move closer slowly. Does the dot vanish?', 'Close your left eye and stare at the X with your right. Start about an arm’s length away and move closer slowly. Don’t look at the dot!'),
      'blind-yes': at('You found your blind spot! Your brain painted over the hole.', 'That is where the optic nerve leaves your eye, so there are no light sensors. Your brain filled the gap with the lines around it.'),
    };

    return {
      alt: { lines: `Two horizontal lines with arrow ends. The bottom line can change length${checked ? ` and is now ${pct}% ${diff < 0 ? 'shorter' : 'longer'} than the top line` : ''}.`, eye: 'A candle in front of an eye, with rays crossing at the lens and a small upside-down candle on the retina.', blind: 'An X on the left and a dot on the right, for finding your blind spot.' }[mode],
      stage:
        mode === 'lines' ? (
          <>
            <rect width={640} height={360} fill="#FEFCE8" />
            <g fill="none" strokeWidth={8} strokeLinecap="round" stroke="#1E293B">
              <path d={`M${320 - target / 2} 110 H${320 + target / 2}`} />
              <path d={`M${320 - len / 2} 240 H${320 + len / 2}`} />
              <g opacity={checked ? 0.16 : 1}>
                <path d={fin(320 - target / 2, 110, 1)} />
                <path d={fin(320 + target / 2, 110, -1)} />
                <path d={fin(320 - len / 2, 240, -1)} />
                <path d={fin(320 + len / 2, 240, 1)} />
              </g>
            </g>
            {checked && (
              <g>
                <path d={`M${320 - target / 2} 60 V300 M${320 + target / 2} 60 V300`} stroke="#DC2626" strokeWidth={3} strokeDasharray="8 7" />
                <Txt x={320} y={184} size={24} fill={Math.abs(diff) <= 3 ? '#16A34A' : '#DC2626'}>{Math.abs(diff) <= 3 ? 'Equal!' : `${pct}% ${diff < 0 ? 'too short' : 'too long'}`}</Txt>
              </g>
            )}
            <Txt x={320} y={336} size={16} fill="#64748B">{checked ? 'The red lines are the ruler' : 'Which line is longer?'}</Txt>
          </>
        ) : mode === 'eye' ? (
          <>
            <rect width={640} height={360} fill="#0F172A" />
            <circle cx={486} cy={180} r={92} fill="#FEF3F2" stroke="#F8FAFC" strokeWidth={6} />
            <path d="M546 111 A92 92 0 0 1 546 249" fill="none" stroke="#F87171" strokeWidth={10} strokeLinecap="round" />
            <path d="M574 200 q40 10 74 6" stroke="#FBBF24" strokeWidth={20} fill="none" />
            <path d="M404 138 Q374 180 404 222" fill="#BAE6FD" stroke="#7DD3FC" strokeWidth={4} opacity={0.75} />
            <path d="M408 132 V162 M408 198 V228" stroke="#2563EB" strokeWidth={10} strokeLinecap="round" />
            <ellipse cx={lensX} cy={180} rx={12} ry={30} fill="#93C5FD" stroke="#3B82F6" strokeWidth={3} />
            {/* candle */}
            <g transform={`translate(${cx} 180)`}>
              <rect x={-11} y={-objH / 2 + 26} width={22} height={objH - 26} rx={4} fill="#C084FC" />
              <path d={`M0 ${-objH / 2 - 2} q14 18 0 28 q-14 -10 0 -28z`} fill="#FBBF24" />
            </g>
            <g fill="none" strokeWidth={3.5} strokeLinecap="round">
              <path d={`M${cx} ${180 - objH / 2} L${lensX} 180 L${retinaX} ${180 + imgH / 2}`} stroke="#FBBF24" />
              <path d={`M${cx} ${180 + objH / 2} L${lensX} 180 L${retinaX} ${180 - imgH / 2}`} stroke="#C084FC" />
            </g>
            <g transform={`translate(${retinaX} 180) rotate(180) scale(${imgH / objH})`}>
              <rect x={-11} y={-objH / 2 + 26} width={22} height={objH - 26} rx={4} fill="#A855F7" />
              <path d={`M0 ${-objH / 2 - 2} q14 18 0 28 q-14 -10 0 -28z`} fill="#F59E0B" />
            </g>
            <Txt x={cx} y={266} size={16} fill="#fff">Candle</Txt>
            <Txt x={420} y={64} size={15} fill="#93C5FD">Lens</Txt>
            <Txt x={552} y={64} size={15} fill="#FCA5A5">Retina</Txt>
            <Txt x={574} y={318} size={15} fill="#FDE68A">To the brain 🧠</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#fff" />
            {range(9).map((i) => <line key={i} x1={0} x2={640} y1={20 + i * 40} y2={20 + i * 40} stroke="#BAE6FD" strokeWidth={5} />)}
            <path d="M88 158 l44 44 M132 158 l-44 44" stroke="#0F172A" strokeWidth={11} strokeLinecap="round" />
            <circle cx={530} cy={180} r={20} fill="#DC2626" />
            <rect x={150} y={302} width={340} height={40} rx={20} fill="#0F172A" />
            <Txt x={320} y={328} size={17} fill="#fff">{vanished ? 'You found your blind spot!' : 'Look only at the X'}</Txt>
          </>
        ),
      caption: { id: `${id}-${checked ? len : ''}`, text: text[id] },
      checks: [guesses.has('line'), mode === 'eye' && moved, vanished],
      controls: (
        <>
          <SimChoices
            label="Pick a trick"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'lines', emoji: '↔️', label: 'Line trick' },
              { id: 'eye', emoji: '👁️', label: 'Inside your eye' },
              { id: 'blind', emoji: '🔴', label: 'Blind spot' },
            ]}
          />
          {mode === 'lines' && (
            <div className="space-y-3">
              <SimSlider label="Bottom line" value={len} min={130} max={280} step={2} onChange={(v) => { setLen(v); setChecked(false); }} display={checked ? `${pct}% off` : 'Looks equal?'} from="Shorter" to="Longer" color="#6366F1" />
              <SimAction onClick={() => { playTap(); setChecked(true); addGuess('line'); }}>📏 Check!</SimAction>
            </div>
          )}
          {mode === 'eye' && <SimSlider label="Move the candle" value={candle} min={1} max={10} onChange={(v) => { setCandle(v); setMoved(true); }} display={candle <= 3 ? 'Close' : candle >= 8 ? 'Far' : 'In between'} from="Close" to="Far" color="#A855F7" />}
          {mode === 'blind' && <SimAction onClick={() => { playCorrect(); setVanished((v) => !v); }}>{vanished ? '🔁 Try again' : '🫥 The dot vanished!'}</SimAction>}
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------ taste + smell -- */

type Food = 'strawberry' | 'cherry' | 'lemon' | 'cheese' | 'pretzel';
const FOODS: { id: Food; emoji: string; label: string; tastes: [number, number, number, number, number]; tongue: string; full: string }[] = [
  // sweet, sour, salty, bitter, umami
  { id: 'strawberry', emoji: '🍓', label: 'Strawberry candy', tastes: [5, 2, 0, 0, 0], tongue: 'Sweet and a bit sour', full: 'Strawberry!' },
  { id: 'cherry', emoji: '🍒', label: 'Cherry candy', tastes: [5, 2, 0, 0, 0], tongue: 'Sweet and a bit sour', full: 'Cherry!' },
  { id: 'lemon', emoji: '🍋', label: 'Lemon', tastes: [1, 5, 0, 1, 0], tongue: 'Very sour', full: 'Lemon!' },
  { id: 'cheese', emoji: '🧀', label: 'Cheese', tastes: [0, 1, 3, 0, 5], tongue: 'Savory and salty', full: 'Cheese!' },
  { id: 'pretzel', emoji: '🥨', label: 'Pretzel', tastes: [1, 0, 5, 1, 1], tongue: 'Salty', full: 'Toasty pretzel!' },
];
const TASTES = [
  { name: 'Sweet', color: '#EC4899' },
  { name: 'Sour', color: '#EAB308' },
  { name: 'Salty', color: '#0EA5E9' },
  { name: 'Bitter', color: '#65A30D' },
  { name: 'Umami', color: '#B45309' },
];

export const tasteSim: SimDef = {
  lessonId: 'bs-taste',
  title: at('Pinch Your Nose!', 'Flavor Lab: Tongue + Nose'),
  intro: at(
    'Eat a snack with your nose pinched, then let go!',
    'Pick a food and see which signals reach the brain with the nose open and pinched.'
  ),
  missions: [
    at('Pinch the nose and eat a strawberry candy.', 'Taste strawberry candy with the nose pinched.'),
    at('Let go of the nose. Pop! What flavor is it?', 'Taste it again with the nose open.'),
    at('With a pinched nose, find another candy that tastes the same!', 'With the nose pinched, find a different food your tongue can’t tell from strawberry candy.'),
  ],
  note: at(
    'Try it for real with a grown-up and two jelly beans!',
    'Taste levels are rough guesses for each food. All five tastes can be sensed all over the tongue.'
  ),
  useSim: ({ active }) => {
    const [food, setFood] = useState<Food>('strawberry');
    const [nose, setNose] = useState<'open' | 'pinched'>('open');
    const chew = usePlayback(1.8, active);
    const [tasted, addTasted] = useTried<string>();
    const t = useClock(active);
    const reduced = useReducedMotion();
    const f = FOODS.find((x) => x.id === food)!;
    const done = chew.finished;
    useEffect(() => {
      if (done) addTasted(`${food}-${nose}`);
    }, [done, food, nose, addTasted]);
    const signal = chew.runs ? clamp(chew.progress * 1.6 - 0.3, 0, 1) : 0;
    const pinched = nose === 'pinched';
    const candy = food === 'strawberry' || food === 'cherry';
    const id = !done ? (chew.playing ? 'chewing' : 'ready') : `${food}-${nose}`;
    const doneText = pinched
      ? candy
        ? at('With your nose pinched, it is just sweet. You can’t tell which candy it is!', 'Tongue only: sweet and a little sour. Strawberry and cherry candy seem just the same!')
        : at(`With your nose pinched, all you get is: ${f.tongue.toLowerCase()}.`, `Tongue only: ${f.tongue.toLowerCase()}. The rest of the flavor is missing.`)
      : at(`${f.full} Your nose and tongue work as a team!`, `${f.full} As you chew, smells drift up the back of your throat to your nose. The brain blends smell and taste into flavor.`);
    return {
      alt: `A face eating ${f.label.toLowerCase()} with the nose ${nose}. ${done ? `The brain says: ${pinched ? f.tongue : f.full}` : ''}`,
      stage: (
        <>
          <rect width={640} height={360} fill="#FFF7ED" />
          {/* face in profile, looking left */}
          <path d="M260 360 V318 Q196 320 184 290 Q178 272 192 262 L176 252 Q172 244 184 238 L176 230 Q172 222 188 216 L190 206 L150 194 Q146 186 156 176 L186 138 Q184 40 292 26 Q414 22 424 142 Q426 226 380 260 V360Z" fill="#F4C7A1" stroke="#C98B62" strokeWidth={4} strokeLinejoin="round" />
          <path d="M186 138 Q180 26 292 18 Q424 14 428 142 Q430 200 404 236 Q410 150 380 108 Q300 104 250 72 Q224 104 186 138Z" fill="#7C4A2D" />
          <circle cx={222} cy={160} r={7} fill="#1C1917" />
          {/* mouth, tongue and the passage up to the nose */}
          <path d="M184 240 Q250 226 316 250 Q328 300 322 360 H298 Q300 306 284 286 Q240 292 192 264Z" fill="#7F1D1D" />
          <path d="M200 262 Q240 244 288 262 Q296 276 284 284 Q240 288 200 262Z" fill="#F87171" />
          <path d="M160 190 Q220 176 280 188 Q312 200 316 250 Q300 246 290 244 Q288 214 268 206 Q220 198 176 202Z" fill={pinched ? '#D6A98A' : '#FBCFE8'} stroke="#C98B62" strokeWidth={2} />
          <ellipse cx={262} cy={184} rx={22} ry={6} fill={!pinched && signal > 0.4 ? '#A855F7' : '#D8B4FE'} />
          {/* brain */}
          <g transform="translate(316 112)">
            <path d="M-66 18 Q-84 -10 -58 -30 Q-46 -58 -10 -52 Q20 -70 48 -48 Q82 -42 78 -8 Q90 20 58 32 Q30 48 -4 34 Q-46 44 -66 18Z" fill={done ? '#F9A8D4' : '#FBCFE8'} stroke="#DB2777" strokeWidth={4} />
            <path d="M-40 -22 q18 -14 32 4 q18 -16 34 2 q18 -10 30 6 M-44 8 q18 14 36 0 q18 14 34 -2 q18 12 34 -2" stroke="#DB2777" strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>
          {/* smell going up the back of the throat */}
          {chew.runs > 0 && !pinched && range(9).map((i) => {
            const k = reduced ? i / 9 : (chew.playing ? clamp(chew.progress * 1.5 - i * 0.05, 0, 1) : (t * 0.35 + i / 9) % 1);
            const x = k < 0.4 ? lerp(262, 306, k / 0.4) : k < 0.7 ? 306 - (k - 0.4) * 60 : lerp(288, 250, (k - 0.7) / 0.3);
            const y = k < 0.4 ? lerp(256, 246, k / 0.4) : k < 0.7 ? lerp(246, 208, (k - 0.4) / 0.3) : lerp(208, 190, (k - 0.7) / 0.3);
            return <circle key={i} cx={x} cy={y} r={5} fill="#A855F7" opacity={0.85} />;
          })}
          {/* signals to the brain */}
          {signal > 0 && <path d="M286 270 Q340 230 326 150" stroke="#EC4899" strokeWidth={6} fill="none" strokeDasharray="8 8" strokeDashoffset={-t * 40} strokeLinecap="round" />}
          {signal > 0 && !pinched && <path d="M268 178 Q276 158 290 144" stroke="#A855F7" strokeWidth={6} fill="none" strokeDasharray="8 8" strokeDashoffset={-t * 40} strokeLinecap="round" />}
          <Emoji x={chew.runs ? lerp(120, 236, chew.progress * 2) : 120} y={lerp(262, 254, chew.progress)} size={chew.runs ? lerp(54, 26, chew.progress * 2) : 54}>{f.emoji}</Emoji>
          {pinched && <Emoji x={130} y={188} size={58} rotate={8}>🤏</Emoji>}

          <rect x={452} width={188} height={360} fill="#0F172A" />
          <rect x={452} width={3} height={360} fill="#fff" />
          <Txt x={546} y={32} size={16} fill="#FBCFE8">Tongue</Txt>
          {TASTES.map((taste, i) => (
            <g key={taste.name}>
              <Txt x={526} y={64 + i * 28} size={14} anchor="end" fill="#fff">{taste.name}</Txt>
              <rect x={534} y={52 + i * 28} width={90} height={15} rx={7.5} fill="#334155" />
              <rect x={534} y={52 + i * 28} width={(f.tastes[i] / 5) * 90 * signal} height={15} rx={7.5} fill={taste.color} />
            </g>
          ))}
          <Txt x={546} y={214} size={16} fill="#D8B4FE">Nose</Txt>
          <Txt x={546} y={240} size={18} fill="#fff">{pinched ? 'Blocked' : signal > 0.4 ? `Smells ${f.emoji}` : 'Ready'}</Txt>
          <rect x={466} y={264} width={162} height={78} rx={16} fill="#F9A8D4" />
          <Txt x={547} y={288} size={14} fill="#831843">The brain says</Txt>
          <Txt x={547} y={318} size={f.tongue.length > 14 && pinched ? 13 : 18} fill="#831843">{!done ? '…' : pinched ? f.tongue : f.full}</Txt>
        </>
      ),
      caption: {
        id,
        text: !done
          ? chew.playing
            ? at('Chew, chew, chew…', 'Chewing releases tastes onto the tongue and smells into the air behind it.')
            : at('Pick a snack and press Eat!', 'Choose a food, pinch the nose or leave it open, and eat.')
          : doneText,
      },
      checks: [tasted.has('strawberry-pinched'), tasted.has('strawberry-pinched') && tasted.has('strawberry-open'), tasted.has('strawberry-pinched') && tasted.has('cherry-pinched')],
      controls: (
        <>
          <SimChoices label="Pick a snack" value={food} onChange={(x) => { setFood(x); chew.reset(); }} options={FOODS} />
          <div className="space-y-3">
            <SimChoices
              label="The nose"
              value={nose}
              onChange={(n) => { setNose(n); chew.reset(); }}
              options={[
                { id: 'open', emoji: '👃', label: 'Open' },
                { id: 'pinched', emoji: '🤏', label: 'Pinched' },
              ]}
            />
            <SimAction disabled={chew.playing} onClick={() => { playBubblePop(); chew.play(); }}>😋 Eat it!</SimAction>
          </div>
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------- sleep -- */

const STAGE_LEVEL: Record<SleepStage, number> = { awake: 0, rem: 1, light: 2, deep: 3 };
const STAGE_NAME: Record<SleepStage, string> = { awake: 'Awake', light: 'Light sleep', deep: 'Deep sleep', rem: 'Dream sleep (REM)' };
const STAGE_COLOR: Record<SleepStage, string> = { awake: '#FBBF24', light: '#38BDF8', deep: '#818CF8', rem: '#E879F9' };

export const sleepSim: SimDef = {
  lessonId: 'bs-dreams',
  title: at('A Night Inside Your Brain', 'Sleep Lab: One Whole Night'),
  intro: at(
    'Slide through the night. When do dreams happen?',
    'Move through a night’s sleep and watch the brain waves, eyes, muscles, and memories.'
  ),
  missions: [
    at('Find deep, deep sleep. That is when you grow!', 'Find deep sleep, with its big slow waves.'),
    at('Find a dream! Watch the eyes.', 'Find REM sleep, when the eyes dart around.'),
    at('Sleep all the way to morning.', 'Finish a full 10-hour night.'),
  ],
  note: at(
    'Everyone’s night is a little different.',
    'A typical pattern, with cycles of roughly 90 minutes. Real nights vary, and kids’ cycles can be shorter.'
  ),
  useSim: ({ active }) => {
    const [quarter, setQuarter] = useState(0);
    const t = useClock(active);
    const reduced = useReducedMotion();
    const hours = quarter / 4;
    const stage = sleepStage(hours);
    const morning = hours >= 10;
    const minutes = 20 * 60 + quarter * 15; // bedtime is 8:00 PM
    const h24 = Math.floor(minutes / 60) % 24;
    const clock = `${h24 % 12 === 0 ? 12 : h24 % 12}:${String(minutes % 60).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;

    const wave = range(81)
      .map((i) => {
        const x = i / 80;
        const p = x * 40 + t * 4;
        const v = {
          awake: Math.sin(p * 3.1) * 4 + Math.sin(p * 5.3) * 3,
          light: Math.sin(p * 1.5) * 8 + Math.sin(p * 3.7) * 3,
          deep: Math.sin(p * 0.62) * 22 + Math.sin(p * 1.4) * 3,
          rem: Math.sin(p * 2.7) * 5 + Math.sin(p * 4.9) * 4,
        }[stage];
        return `${i ? 'L' : 'M'}${370 + x * 250} ${118 + v}`;
      })
      .join(' ');

    const nightPath = range(quarter + 1)
      .map((q) => {
        const s = sleepStage(q / 4);
        const x = 40 + (q / 40) * 570;
        const y = 268 + STAGE_LEVEL[s] * 22;
        return q === 0 ? `M${x} ${y}` : `H${x} V${y}`;
      })
      .join(' ');

    const sorted = Math.round(clamp(hours / 9.5, 0, 1) * 8);
    const id = morning ? 'morning' : hours === 0 ? 'bedtime' : stage;
    const text: Record<string, ReturnType<typeof at>> = {
      bedtime: at('Bedtime! Your brain is full of toys from today. Slide through the night.', 'Lights out. Today’s memories are still scattered around. Move through the night.'),
      awake: at('Almost asleep…', 'Settling down. Brain waves are small and quick.'),
      light: at('Light sleep. You are drifting off, and a noise could wake you.', 'Light sleep: waves are slowing, and it is easy to wake you.'),
      deep: at('Deep sleep! Slow, big waves. Your body grows and fixes itself.', 'Deep sleep: big, slow waves. Growth hormone is released, and the brain replays and stores memories.'),
      rem: at('Dream time! The eyes zip around, but the body stays still.', 'REM sleep: the brain is almost as busy as when awake, the eyes dart around, and most muscles switch off so you don’t act out the dream.'),
      morning: at('Good morning! The memories are tidied up, and you are ready to play!', 'Morning! About 10 hours: right in the range for kids. Memories are sorted and you are ready to learn.'),
    };
    const eye = stage === 'rem' && !reduced ? Math.sin(t * 9) * 5 + Math.sin(t * 5.3) * 3 : 0;

    return {
      alt: `${clock}: ${morning ? 'morning, awake' : STAGE_NAME[stage]}. ${text[id].big}`,
      stage: (
        <>
          <rect width={640} height={360} fill={morning ? '#7DD3FC' : mixHex('#1E1B4B', '#312E81', hours / 10)} />
          {!morning && range(24).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={scatter(i, 2) * 90} r={0.8 + scatter(i, 3)} fill="#fff" opacity={0.7} />)}
          <Emoji x={46} y={44} size={44}>{morning ? '☀️' : '🌙'}</Emoji>
          {/* bed */}
          <rect x={20} y={128} width={16} height={104} rx={6} fill="#92400E" />
          <rect x={28} y={186} width={312} height={30} rx={8} fill="#B45309" />
          <rect x={40} y={152} width={86} height={38} rx={16} fill="#fff" />
          <circle cx={98} cy={142} r={34} fill="#F4C7A1" stroke="#C98B62" strokeWidth={3} />
          <path d="M66 136 Q64 100 100 102 Q134 102 132 136 Q114 118 66 136Z" fill="#7C4A2D" />
          {morning || hours === 0 ? (
            <g fill="#1C1917"><circle cx={86} cy={144} r={4.5} /><circle cx={112} cy={144} r={4.5} /></g>
          ) : (
            <g>
              <ellipse cx={86} cy={143} rx={11} ry={7} fill="#EDB48A" />
              <ellipse cx={112} cy={143} rx={11} ry={7} fill="#EDB48A" />
              {stage === 'rem' && <g fill="#C98B62"><circle cx={86 + eye} cy={142} r={4.5} /><circle cx={112 + eye} cy={142} r={4.5} /></g>}
              <path d="M75 144 q11 8 22 0 M101 144 q11 8 22 0" stroke="#7C4A2D" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          )}
          <path d={morning ? 'M90 160 q9 9 18 0' : 'M93 162 q6 4 12 0'} stroke="#7C2D12" strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M128 192 Q140 ${146 + (reduced ? 0 : Math.sin(t * 1.5) * 4)} 220 156 Q320 160 340 192 V214 H128Z`} fill="#A855F7" />
          <path d="M128 192 Q160 178 200 192 T272 192 T340 192" stroke="#D8B4FE" strokeWidth={5} fill="none" />
          {stage === 'rem' && !morning && (
            <g>
              <circle cx={136} cy={104} r={6} fill="#fff" /><circle cx={150} cy={90} r={9} fill="#fff" />
              <ellipse cx={226} cy={58} rx={78} ry={42} fill="#fff" />
              <Emoji x={200} y={58} size={42}>🦄</Emoji>
              <Emoji x={250} y={56} size={38}>🚀</Emoji>
            </g>
          )}
          {(stage === 'light' || stage === 'deep') && !morning && <Emoji x={172} y={92 + (reduced ? 0 : Math.sin(t) * 5)} size={stage === 'deep' ? 54 : 36}>💤</Emoji>}

          <rect x={362} y={12} width={266} height={150} rx={18} fill="#0F172A" />
          <Txt x={495} y={40} size={19} fill={STAGE_COLOR[morning ? 'awake' : stage]}>{morning ? 'Awake!' : STAGE_NAME[stage]}</Txt>
          <Txt x={495} y={66} size={15} fill="#CBD5E1">{clock}</Txt>
          <path d={wave} fill="none" stroke={STAGE_COLOR[morning ? 'awake' : stage]} strokeWidth={3.5} strokeLinejoin="round" />
          <Txt x={495} y={156} size={12} fill="#94A3B8">Brain waves</Txt>

          {/* memories tidied onto a shelf overnight */}
          <rect x={362} y={214} width={266} height={8} rx={4} fill="#92400E" />
          {['🎨', '⚽', '🎵', '🐶', '🔢', '📚', '🚲', '🧩'].map((e, i) => {
            const tidy = i < sorted;
            return <Emoji key={e} x={tidy ? 382 + i * 32.5 : 372 + scatter(i, 3) * 240} y={tidy ? 198 : 182 + scatter(i, 4) * 20} size={26} rotate={tidy ? 0 : scatter(i, 5) * 160 - 80} opacity={tidy ? 1 : 0.65}>{e}</Emoji>;
          })}

          {/* the night so far */}
          <rect x={0} y={248} width={640} height={112} fill="#0F172A" />
          {(['awake', 'rem', 'light', 'deep'] as const).map((s) => (
            <g key={s}>
              <line x1={40} x2={610} y1={268 + STAGE_LEVEL[s] * 22} y2={268 + STAGE_LEVEL[s] * 22} stroke="#334155" strokeWidth={2} />
              <circle cx={18} cy={268 + STAGE_LEVEL[s] * 22} r={6} fill={STAGE_COLOR[s]} />
            </g>
          ))}
          <path d={nightPath} fill="none" stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={40 + (quarter / 40) * 570} cy={268 + STAGE_LEVEL[stage] * 22} r={8} fill={STAGE_COLOR[stage]} stroke="#fff" strokeWidth={3} />
          <Txt x={40} y={353} size={12} anchor="start" fill="#94A3B8">8 PM</Txt>
          <Txt x={610} y={353} size={12} anchor="end" fill="#94A3B8">6 AM</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [stage === 'deep', stage === 'rem', morning],
      controls: (
        <SimSlider label="Time of night" value={quarter} min={0} max={40} onChange={(q) => { if (q === 40 && quarter !== 40) playWhoosh(); setQuarter(q); }} display={clock} from="🛏️ Bedtime" to="Morning ☀️" color="#A855F7" />
      ),
    };
  },
};

export const BRAIN_SIMS: SimDef[] = [illusionSim, tasteSim, sleepSim];

import { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playWhoosh } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, Person, SimAction, SimChoices, SimSlider, Stars, Txt, clamp, lerp, range, usePlayback, type SimDef } from './kit';
import {
  RAMP_LENGTH_M,
  dropSeconds,
  leverLiftKg,
  pulleyPullKg,
  rollSeconds,
  seesawTurn,
  slideDistanceM,
  type Floor,
} from './science';

type Lines = Record<string, AgeText>;

/* --------------------------------------------------------------- friction -- */

const FLOORS: Record<Floor, { name: string; top: string; body: string }> = {
  ice: { name: 'Ice', top: '#E0F2FE', body: '#7DD3FC' },
  wood: { name: 'Wood', top: '#D6A26B', body: '#A16B3A' },
  carpet: { name: 'Carpet', top: '#A78BFA', body: '#7C3AED' },
};
const PUSH_SPEED = [1, 1.5, 2, 2.5, 3];
const PUSH_NAME = ['Tiny', 'Small', 'Medium', 'Big', 'Giant'];
const SLIDE_X0 = 96;
const PX_PER_M = 50;

export const slideSim: SimDef = {
  lessonId: 'fm-push',
  title: at('Slide the Box!', 'Friction Test Track'),
  intro: at(
    'Pick a floor, pick a push, and watch the box slide!',
    'Give a box one push and let friction do the rest. Change the floor or the push and compare.'
  ),
  missions: [
    at('Give a giant push on the ice!', 'Slide the box more than 8 meters on ice.'),
    at('Do the same giant push on the carpet.', 'Try the same giant push on carpet. Compare the distance.'),
    at('Make the box stop on the star!', 'Get the box to stop on the star, 4 meters away.'),
  ],
  note: at(
    'One push, and then nobody touches the box.',
    'Uses typical friction for a box: about 0.05 on ice, 0.25 on wood, and 0.5 on carpet. Real floors vary.'
  ),
  useSim: ({ active }) => {
    const [floor, setFloor] = useState<Floor>('wood');
    const [push, setPush] = useState(1);
    const run = usePlayback(2.2, active);
    const dist = slideDistanceM(PUSH_SPEED[push], floor);
    // Friction slows the box evenly, so it covers most of the distance early on.
    const now = dist * (1 - (1 - run.progress) ** 2);
    const x = SLIDE_X0 + now * PX_PER_M;
    const onStar = run.finished && Math.abs(dist - 4) <= 0.45;
    const f = FLOORS[floor];
    const id = run.playing ? 'going' : !run.finished ? `ready-${floor}` : onStar ? 'star' : `done-${floor}`;
    const far = `${dist.toFixed(1)} meters`;
    const text: Lines = {
      going: at('Whee! Friction is slowing it down.', 'The push is over. Now friction is the only thing slowing the box.'),
      'ready-ice': at('Slippery ice! Tap Push.', 'Ice: very low friction. Pick a push and let go.'),
      'ready-wood': at('A smooth wood floor. Tap Push!', 'Wood: medium friction. Pick a push and let go.'),
      'ready-carpet': at('Fuzzy carpet! Tap Push.', 'Carpet: high friction. Pick a push and let go.'),
      star: at('You did it! It stopped right on the star!', `Bullseye! It slid ${far} and stopped on the star.`),
      'done-ice': at('Wow! Ice hardly rubs, so the box slid far.', `It slid ${far}. With so little friction, the box takes a long time to stop.`),
      'done-wood': at('The wood rubbed the box and it stopped.', `It slid ${far}. Wood has about five times as much friction as ice.`),
      'done-carpet': at('Stop! The fuzzy carpet rubs a lot.', `Only ${far}. Rough carpet makes lots of friction, so the box stops fast.`),
    };
    return {
      alt: `A box on ${f.name.toLowerCase()} has slid ${now.toFixed(1)} meters.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#FEF9C3" />
          <rect y={250} width={640} height={110} fill={f.body} />
          <rect y={250} width={640} height={16} fill={f.top} />
          {floor === 'carpet' && range(80).map((i) => <path key={i} d={`M${i * 8 + 2} 252 l${i % 2 ? 3 : -3} -9`} stroke="#C4B5FD" strokeWidth={3} strokeLinecap="round" />)}
          {floor === 'wood' && range(6).map((i) => <path key={i} d={`M${i * 116 + 30} 266 V360`} stroke="#7C4A2D" strokeWidth={3} opacity={0.5} />)}
          {floor === 'ice' && range(7).map((i) => <path key={i} d={`M${i * 92 + 20} 300 l34 -20`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />)}
          {range(11).map((m) => (
            <g key={m}>
              <path d={`M${SLIDE_X0 + m * PX_PER_M} 316 v12`} stroke="#0F172A" strokeWidth={3} />
              <Txt x={SLIDE_X0 + m * PX_PER_M} y={348} size={16} outline="#fff">{m}</Txt>
            </g>
          ))}
          <Txt x={14} y={348} size={14} anchor="start" outline="#fff">meters</Txt>
          <Emoji x={SLIDE_X0 + 4 * PX_PER_M} y={292} size={40}>⭐</Emoji>
          <Person x={42} y={252} h={104} rotate={run.playing && run.progress < 0.15 ? 8 : 0} />
          {(run.playing || run.finished) && now > 0.4 && (
            <path d={`M${SLIDE_X0} 236 H${x - 34}`} stroke="#F97316" strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
          )}
          <g transform={`translate(${x} 250)`}>
            <rect x={-30} y={-58} width={60} height={56} rx={7} fill="#F59E0B" stroke="#92400E" strokeWidth={4} />
            <path d="M-30 -30 H30 M0 -58 V-2" stroke="#FDE68A" strokeWidth={6} />
          </g>
          {run.playing && (
            <g>
              <path d={`M${x + 34} 222 h-26`} stroke="#DC2626" strokeWidth={6} />
              <path d={`M${x + 4} 222 l12 -9 v18 Z`} fill="#DC2626" />
            </g>
          )}
          <rect x={200} y={20} width={300} height={62} rx={20} fill="#fff" stroke="#FDBA74" strokeWidth={3} />
          <Txt x={350} y={60} size={26}>{`${now.toFixed(1)} meters`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [
        run.finished && floor === 'ice' && dist > 8,
        run.finished && floor === 'carpet' && push === 4,
        onStar,
      ],
      controls: (
        <>
          <SimChoices
            label="Pick a floor"
            value={floor}
            onChange={(v) => { setFloor(v); run.reset(); }}
            options={[
              { id: 'ice', emoji: '🧊', label: 'Ice' },
              { id: 'wood', emoji: '🪵', label: 'Wood' },
              { id: 'carpet', emoji: '🧶', label: 'Carpet' },
            ]}
          />
          <div className="space-y-3">
            <SimSlider label="How big a push?" value={push} min={0} max={4} onChange={(v) => { setPush(v); run.reset(); }} display={PUSH_NAME[push]} from="Tiny" to="Giant" color="#F97316" />
            <SimAction disabled={run.playing} onClick={() => { playWhoosh(); run.play(); }}>👐 Push!</SimAction>
          </div>
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------ ramps -- */

const RAMP_BOTTOM: [number, number] = [520, 300];
const RAMP_PX = 400;

export const rampSim: SimDef = {
  lessonId: 'fm-ramps',
  title: at('Ramp Race & Moon Drop', 'Ramp Race & Drop Test'),
  intro: at(
    'Race a big ball and a little ball. Then drop a hammer and a feather!',
    'Does a heavy ball beat a light one? Test it, then drop a hammer and a feather on two worlds.'
  ),
  missions: [
    at('Race the big ball and the marble!', 'Race the bowling ball against the marble. Who wins?'),
    at('Make the ramp steep for a super fast race!', 'Make the ramp steep enough to finish in under 1.3 seconds.'),
    at('Drop the hammer and feather on the Moon!', 'Drop the hammer and the feather on the Moon.'),
  ],
  note: at(
    'The balls are both solid, and they roll without slipping.',
    'Real times for solid balls rolling 2 meters, and for a 1.5-meter drop. The feather’s fall on Earth is a typical time, since feathers flutter.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'ramp' | 'drop'>('ramp');
    const [height, setHeight] = useState(3);
    const [place, setPlace] = useState<'earth' | 'moon'>('earth');
    const roll = rollSeconds(height / 10);
    const run = usePlayback(roll, active);
    const longest = Math.max(dropSeconds('hammer', place), dropSeconds('feather', place));
    const drop = usePlayback(longest, active);
    const go = () => { playWhoosh(false); (mode === 'ramp' ? run : drop).play(); };

    const angle = Math.asin(height / 10 / RAMP_LENGTH_M);
    const top: [number, number] = [RAMP_BOTTOM[0] - RAMP_PX * Math.cos(angle), RAMP_BOTTOM[1] - RAMP_PX * Math.sin(angle)];
    const s = run.progress ** 2;
    const ball = (r: number, lane: number) => {
      const along = lerp(0.06, 1, s) * RAMP_PX;
      const px = RAMP_BOTTOM[0] - (RAMP_PX - along) * Math.cos(angle);
      const py = RAMP_BOTTOM[1] - (RAMP_PX - along) * Math.sin(angle);
      return { x: px + Math.sin(angle) * -r + lane * 34, y: py - Math.cos(angle) * r - lane * 30, spin: ((along / r) * 180) / Math.PI };
    };
    const [big, small] = [ball(24, 0), ball(10, 1)];
    const fall = (thing: 'hammer' | 'feather') => {
      const t = drop.progress * longest;
      const need = dropSeconds(thing, place);
      const p = clamp(t / need, 0, 1);
      // On Earth, air makes the feather drift down at a steady speed. Everything else speeds up.
      return place === 'earth' && thing === 'feather' ? p : p * p;
    };
    const floorY = 306;
    const dropY = (p: number) => lerp(96, floorY - 16, p);
    const rampId = run.playing ? 'rolling' : !run.finished ? 'ready' : roll < 1.3 ? 'steep' : 'tie';
    const dropId = drop.playing ? `falling-${place}` : !drop.finished ? `hold-${place}` : `landed-${place}`;
    const text: Lines = {
      ready: at('Two balls, one ramp. Who will win?', 'A bowling ball and a marble at the same starting line. Make a guess, then let go.'),
      rolling: at('Go, go, go!', 'Gravity pulls straight down, and the ramp turns part of that pull into a roll.'),
      tie: at('It’s a tie! Big and small solid balls roll together.', `A tie, in ${roll.toFixed(1)} seconds! For solid balls, weight and size cancel out.`),
      steep: at('Zoom! Steep ramps are fast. And it’s still a tie!', `Just ${roll.toFixed(1)} seconds. A steeper ramp lets gravity speed the balls up more. Still a tie!`),
      'hold-earth': at('This is Earth. It has air. Drop them!', 'Earth has air, and air pushes back on falling things. Predict which lands first.'),
      'hold-moon': at('This is the Moon. There is no air here. Drop them!', 'The Moon has no air, and gravity is about one sixth of Earth’s. Predict which lands first.'),
      'falling-earth': at('Down they go!', 'Air pushes up on the wide, light feather and slows it.'),
      'falling-moon': at('Down they go, nice and slow!', 'Nothing is in the way. Gravity speeds both up the same.'),
      'landed-earth': at('The hammer landed first. Air slowed the feather!', 'The hammer won, but not because heavy things fall faster. Air slowed the feather.'),
      'landed-moon': at('They landed together! There is no air to slow the feather.', 'Together! That is just what Apollo 15 astronaut David Scott saw in 1971.'),
    };
    const moon = place === 'moon';
    return {
      alt: mode === 'ramp' ? `A bowling ball and a marble on a ramp ${height * 10} centimeters high.` : `A hammer and a feather being dropped on ${moon ? 'the Moon' : 'Earth'}.`,
      stage:
        mode === 'ramp' ? (
          <>
            <rect width={640} height={360} fill="#DBEAFE" />
            <rect y={300} width={640} height={60} fill="#86EFAC" />
            <path d={`M${top[0] + 34} ${top[1] - 30} L${RAMP_BOTTOM[0] + 34} ${RAMP_BOTTOM[1] - 30} L${RAMP_BOTTOM[0]} ${RAMP_BOTTOM[1]} L${top[0]} ${top[1]} Z`} fill="#FCD34D" stroke="#B45309" strokeWidth={3} strokeLinejoin="round" />
            <path d={`M${top[0]} ${top[1]} L${RAMP_BOTTOM[0]} ${RAMP_BOTTOM[1]} H${top[0]} Z`} fill="#F59E0B" stroke="#B45309" strokeWidth={3} strokeLinejoin="round" />
            <g transform={`translate(${small.x} ${small.y}) rotate(${small.spin})`}>
              <circle r={11} fill="#22D3EE" stroke="#0E7490" strokeWidth={2.5} />
              <path d="M-7 0 Q0 -7 7 0" stroke="#fff" strokeWidth={3} fill="none" />
            </g>
            <g transform={`translate(${big.x} ${big.y}) rotate(${big.spin})`}>
              <circle r={24} fill="#7C3AED" stroke="#4C1D95" strokeWidth={3} />
              <circle cx={-6} cy={-9} r={3.5} fill="#1E1B4B" /><circle cx={5} cy={-11} r={3.5} fill="#1E1B4B" /><circle cx={0} cy={0} r={3.5} fill="#1E1B4B" />
            </g>
            <path d="M574 300 V228" stroke="#334155" strokeWidth={5} />
            <Emoji x={588} y={222} size={40}>🏁</Emoji>
            <path d={`M${top[0] - 22} ${top[1]} V300`} stroke="#1E3A8A" strokeWidth={3} strokeDasharray="6 6" />
            <Txt x={top[0] - 30} y={(top[1] + 300) / 2 + 6} size={18} anchor="end" fill="#1E3A8A">{`${height * 10} cm`}</Txt>
            <rect x={420} y={20} width={196} height={58} rx={20} fill="#fff" stroke="#93C5FD" strokeWidth={3} />
            <Txt x={518} y={58} size={26}>{`⏱ ${(run.progress * roll).toFixed(1)} s`}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={moon ? '#0B1026' : '#BAE6FD'} />
            {moon ? <Stars count={46} /> : <Emoji x={90} y={70} size={56}>☁️</Emoji>}
            {moon && <circle cx={96} cy={74} r={28} fill="#3B82F6" stroke="#93C5FD" strokeWidth={4} />}
            <rect y={floorY} width={640} height={60} fill={moon ? '#A8A29E' : '#4ADE80'} />
            {moon && [[120, 330, 34], [330, 344, 24], [540, 326, 40]].map(([cx, cy, r]) => <ellipse key={cx} cx={cx} cy={cy} rx={r} ry={r / 4} fill="#78716C" />)}
            <Person x={320} y={floorY} h={188} suit={moon ? 'space' : 'kid'} />
            <Emoji x={216} y={dropY(fall('hammer'))} size={56} rotate={-20}>🔨</Emoji>
            <Emoji x={424 + (moon ? 0 : Math.sin(fall('feather') * 14) * 16)} y={dropY(fall('feather'))} size={50} rotate={moon ? 0 : Math.sin(fall('feather') * 14) * 26}>🪶</Emoji>
            <Txt x={320} y={40} size={24} fill={moon ? '#fff' : '#0C4A6E'}>{moon ? 'The Moon: no air' : 'Earth: lots of air'}</Txt>
          </>
        ),
      caption: mode === 'ramp' ? { id: rampId, text: text[rampId] } : { id: dropId, text: text[dropId] },
      checks: [mode === 'ramp' && run.finished, mode === 'ramp' && run.finished && roll < 1.3, mode === 'drop' && drop.finished && moon],
      controls: (
        <>
          <SimChoices
            label="Pick a test"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'ramp', emoji: '🎳', label: 'Ramp race' },
              { id: 'drop', emoji: '🔨', label: 'Drop test' },
            ]}
          />
          {mode === 'ramp' ? (
            <SimSlider label="Ramp height" value={height} min={1} max={10} onChange={(v) => { setHeight(v); run.reset(); }} display={`${height * 10} cm`} from="Gentle" to="Steep" color="#F59E0B" />
          ) : (
            <SimChoices
              label="Where are we?"
              value={place}
              onChange={(v) => { setPlace(v); drop.reset(); }}
              options={[
                { id: 'earth', emoji: '🌍', label: 'Earth' },
                { id: 'moon', emoji: '🌙', label: 'Moon' },
              ]}
            />
          )}
          <SimAction disabled={run.playing || drop.playing} onClick={go}>{mode === 'ramp' ? '🏁 Let go!' : '🫳 Drop them!'}</SimAction>
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- levers -- */

const LITTLE_KG = 20;
const BIG_KG = 40;
const ROCK_KG = 100;
const PUSH_KG = 25;
const LEVER_M = 3;

export const leverSim: SimDef = {
  lessonId: 'fm-levers',
  title: at('Seesaw & Rock Lifter', 'Seesaw & Rock Lifter'),
  intro: at(
    'Balance two kids on a seesaw. Then lift a giant rock!',
    'Balance the seesaw by moving the kids. Then use a lever to lift a rock four times as heavy as your push.'
  ),
  missions: [
    at('Make the seesaw balance!', 'Balance the seesaw with both kids on it.'),
    at('Push with the fulcrum in the middle. Does the rock move?', 'Push with the fulcrum in the middle of the lever.'),
    at('Slide the fulcrum and lift the rock!', 'Move the fulcrum until your push lifts the rock.'),
  ],
  note: at(
    'The orange triangle is the fulcrum.',
    'The small kid is 20 kg and the big kid is 40 kg. The rock is 100 kg, and you push with the weight of 25 kg on a 3-meter lever.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'seesaw' | 'rock'>('seesaw');
    const [small, setSmall] = useState(2);
    const [big, setBig] = useState(3);
    const [arm, setArm] = useState(6);
    const push = usePlayback(0.9, active);
    const turn = seesawTurn(LITTLE_KG, small / 2, BIG_KG, big / 2);
    const tilt = clamp(turn / 3.2, -13, 13);
    const rockArm = arm / 4; // meters from the rock to the fulcrum
    const canLift = leverLiftKg(PUSH_KG, LEVER_M - rockArm, rockArm) >= ROCK_KG;
    const p = push.finished || push.playing ? push.progress : 0;

    const seeId = turn === 0 ? 'balanced' : turn > 0 ? 'big-down' : 'small-down';
    const rockId = p === 0 ? 'rock-ready' : push.playing ? 'pushing' : canLift ? 'lifted' : arm === 6 ? 'stuck-middle' : 'stuck';
    const text: Lines = {
      balanced: at('Balanced! The small kid sits far out and the big kid sits close.', `Balanced! ${LITTLE_KG} × ${small / 2} = ${BIG_KG} × ${big / 2}. Half the weight, twice the distance.`),
      'big-down': at('The big kid’s side is down. Move the big kid in, or the small kid out!', `Right side wins: ${BIG_KG} × ${big / 2} = ${(BIG_KG * big) / 2}, but ${LITTLE_KG} × ${small / 2} is only ${(LITTLE_KG * small) / 2}.`),
      'small-down': at('The small kid’s side is down! Little kids can win far out.', `Left side wins: ${LITTLE_KG} × ${small / 2} = ${(LITTLE_KG * small) / 2}, but ${BIG_KG} × ${big / 2} is only ${(BIG_KG * big) / 2}. Distance matters!`),
      'rock-ready': at('A giant rock! Slide the orange fulcrum, then push down.', 'The rock is four times heavier than your push. Where should the fulcrum go?'),
      pushing: at('Push!', 'You push down, and the lever turns around the fulcrum.'),
      lifted: at('Up it goes! The long side made your push strong.', `Lifted! Your side is ${((LEVER_M - rockArm) / rockArm).toFixed(1)} times longer, so your push is multiplied. But your end moves farther, too.`),
      'stuck-middle': at('It won’t move! Both sides are the same length.', 'Stuck. With the fulcrum in the middle, your push isn’t multiplied at all.'),
      stuck: at('Still too heavy! Slide the fulcrum closer to the rock.', `Not yet. Your side is only ${((LEVER_M - rockArm) / rockArm).toFixed(1)} times as long. You need 4 times.`),
    };
    // Lever drawing: rock on the left at x = 110, hands on the right at x = 530.
    const fx = 110 + rockArm * 140;
    const maxTurn = Math.min(16, (Math.asin(clamp(58 / (530 - fx), 0, 1)) * 180) / Math.PI);
    const leverTurn = canLift ? p * maxTurn : Math.sin(p * Math.PI) * 1.2;
    return {
      alt: mode === 'seesaw' ? `Two kids on a seesaw. ${text[seeId].little}` : `A lever under a big rock. The fulcrum is ${rockArm} meters from the rock.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#E0F2FE" />
          <rect y={302} width={640} height={58} fill="#86EFAC" />
          {mode === 'seesaw' ? (
            <>
              <path d="M320 226 L356 304 H284 Z" fill="#F97316" stroke="#9A3412" strokeWidth={4} strokeLinejoin="round" />
              <g transform={`rotate(${tilt} 320 222)`}>
                <rect x={76} y={214} width={488} height={16} rx={8} fill="#A16207" stroke="#713F12" strokeWidth={3} />
                {range(9).map((i) => i !== 4 && <path key={i} d={`M${320 + (i - 4) * 56} 214 v16`} stroke="#FDE68A" strokeWidth={3} />)}
                <Person x={320 - small * 56} y={215} h={82} shirt="#22C55E" />
                <Person x={320 + big * 56} y={215} h={122} shirt="#8B5CF6" face="🧑" />
              </g>
              <Txt x={320 - small * 56} y={340} size={17}>{`${LITTLE_KG} kg`}</Txt>
              <Txt x={320 + big * 56} y={340} size={17}>{`${BIG_KG} kg`}</Txt>
              {turn === 0 && <Emoji x={320} y={70} size={56}>🎉</Emoji>}
            </>
          ) : (
            <>
              <g transform={`rotate(${leverTurn} ${fx} 238)`}>
                <rect x={92} y={230} width={452} height={15} rx={7} fill="#A16207" stroke="#713F12" strokeWidth={3} />
                <path d="M46 230 Q40 168 88 148 Q138 126 168 168 Q190 202 174 230 Z" fill="#94A3B8" stroke="#475569" strokeWidth={4} />
                <path d="M78 178 l22 -12 M122 160 l20 14" stroke="#64748B" strokeWidth={4} strokeLinecap="round" />
                <Txt x={112} y={212} size={18} fill="#0F172A">{`${ROCK_KG} kg`}</Txt>
                <g transform={`translate(526 ${p > 0 ? 210 : 176})`}>
                  <path d="M0 -34 V4" stroke="#DC2626" strokeWidth={9} />
                  <path d="M-15 0 L0 22 L15 0 Z" fill="#DC2626" />
                </g>
              </g>
              <path d={`M${fx} 246 L${fx + 28} 304 H${fx - 28} Z`} fill="#F97316" stroke="#9A3412" strokeWidth={4} strokeLinejoin="round" />
              <Txt x={(110 + fx) / 2} y={336} size={15}>{`${rockArm} m`}</Txt>
              <Txt x={(530 + fx) / 2} y={336} size={15}>{`${LEVER_M - rockArm} m`}</Txt>
              <Txt x={526} y={118} size={17} fill="#991B1B">Your push</Txt>
              {rockId === 'lifted' && <Emoji x={320} y={76} size={56}>💪</Emoji>}
            </>
          )}
        </>
      ),
      caption: mode === 'seesaw' ? { id: seeId, text: text[seeId] } : { id: rockId, text: text[rockId] },
      checks: [mode === 'seesaw' && turn === 0, mode === 'rock' && rockId === 'stuck-middle', mode === 'rock' && rockId === 'lifted'],
      controls: (
        <>
          <SimChoices
            label="Pick a lever"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'seesaw', emoji: '⚖️', label: 'Seesaw' },
              { id: 'rock', emoji: '🪨', label: 'Lift a rock' },
            ]}
          />
          {mode === 'seesaw' ? (
            <div className="space-y-3">
              <SimSlider label="Small kid’s seat" value={small} min={1} max={4} onChange={setSmall} display={`${small / 2} m out`} from="Close" to="Far" color="#22C55E" />
              <SimSlider label="Big kid’s seat" value={big} min={1} max={4} onChange={setBig} display={`${big / 2} m out`} from="Close" to="Far" color="#8B5CF6" />
            </div>
          ) : (
            <div className="space-y-3">
              <SimSlider label="Fulcrum to rock" value={arm} min={1} max={10} onChange={(v) => { setArm(v); push.reset(); }} display={`${rockArm} m`} from="By the rock" to="By your hands" color="#F97316" />
              <SimAction disabled={push.playing} onClick={() => { playBoneClack(); push.play(); }}>👇 Push down!</SimAction>
            </div>
          )}
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------------- pulleys -- */

const PIANO_KG = 200;
const LIFT_M = 3;

export const pulleySim: SimDef = {
  lessonId: 'fm-wheels',
  title: at('Lift the Piano!', 'Piano Lift'),
  intro: at(
    'Lift a heavy piano with ropes and wheels. More ropes make it easier!',
    'Lift a 200 kg piano to the window. Change how many ropes hold it, and find the smallest pull that works.'
  ),
  missions: [
    at('Lift the piano with just 1 rope. Pull super hard!', 'Lift the piano with 1 rope.'),
    at('Use 2 ropes and pull half as hard.', 'Lift it with 2 ropes and half the pull (100 kg).'),
    at('Use 4 ropes and an easy pull!', 'Lift it with 4 ropes and only a 50 kg pull.'),
  ],
  note: at(
    'A pretend piano. Real ones need movers!',
    'This model leaves out friction and the weight of the pulleys, so a real lift needs a bit more pull. A 200 kg pull is the weight of about 200 liters of water.'
  ),
  useSim: ({ active }) => {
    const [ropes, setRopes] = useState<'1' | '2' | '4'>('1');
    const [pull, setPull] = useState(2);
    const run = usePlayback(2.4, active);
    const n = Number(ropes);
    const pullKg = pull * 25;
    const need = pulleyPullKg(PIANO_KG, n);
    const works = pullKg >= need;
    const up = works ? run.progress : 0;
    const ropeM = LIFT_M * n * up;
    const id = run.playing ? 'pulling' : !run.finished ? `ready-${ropes}` : !works ? 'stuck' : pullKg > need ? 'easy' : `up-${ropes}`;
    const text: Lines = {
      'ready-1': at('One rope holds the whole piano. That’s heavy!', 'One rope holds all 200 kg. The pulley only changes your pull from up to down.'),
      'ready-2': at('Two ropes share the piano!', 'Two ropes share the weight, so each holds half.'),
      'ready-4': at('Four ropes share the piano!', 'Four ropes share the weight, so each holds a quarter.'),
      pulling: at('Pull, pull, pull!', works ? 'Down comes the rope, and up goes the piano.' : 'You’re pulling, but the piano isn’t moving.'),
      stuck: at('It won’t move! Pull harder or use more ropes.', `Stuck. With ${n} rope${n > 1 ? 's' : ''} you need a pull of ${need} kg.`),
      easy: at('Up it goes! Could you pull less hard?', `It’s up, but you pulled harder than you had to. ${need} kg would be enough.`),
      'up-1': at('Up it goes! But that was a super hard pull.', 'Up 3 meters! One rope: the whole weight, and just 3 meters of rope.'),
      'up-2': at('Up it goes with half the pull!', 'Up 3 meters with half the force. The trade: you pulled 6 meters of rope.'),
      'up-4': at('So easy! But look at all that rope you pulled.', 'Up 3 meters with a quarter of the force. The trade: you pulled 12 meters of rope!'),
    };
    const y = lerp(268, 128, up);
    const xs = n === 1 ? [250] : n === 2 ? [232, 268] : [214, 238, 262, 286];
    return {
      alt: `A piano hanging from ${n} rope${n > 1 ? 's' : ''}, lifted ${(LIFT_M * up).toFixed(1)} meters.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#BAE6FD" />
          <rect x={0} y={0} width={150} height={320} fill="#FCA5A5" />
          {range(8).map((r) => range(4).map((c) => <rect key={`${r}-${c}`} x={c * 40 - (r % 2) * 20} y={r * 40 + 2} width={36} height={36} rx={3} fill="#F87171" />))}
          <rect x={52} y={86} width={78} height={84} rx={6} fill="#FEF3C7" stroke="#7F1D1D" strokeWidth={6} />
          <rect y={318} width={640} height={42} fill="#94A3B8" />
          <path d="M150 34 H372" stroke="#475569" strokeWidth={16} strokeLinecap="round" />
          {xs.map((x) => <path key={x} d={`M${x} 60 V${y - 46}`} stroke="#92400E" strokeWidth={5} />)}
          <path d={`M${xs[xs.length - 1] + 16} 56 H340 L434 262`} fill="none" stroke="#92400E" strokeWidth={5} strokeLinejoin="round" />
          {[250, 340].map((x) => (
            <g key={x}>
              <circle cx={x} cy={56} r={x === 250 ? 18 + n * 5 : 18} fill="#FBBF24" stroke="#92400E" strokeWidth={4} />
              <circle cx={x} cy={56} r={5} fill="#92400E" />
            </g>
          ))}
          {n > 1 && <circle cx={250} cy={y - 44} r={14 + n * 4} fill="#FBBF24" stroke="#92400E" strokeWidth={4} />}
          <Emoji x={250} y={y} size={96}>🎹</Emoji>
          <Person x={476} y={320} h={150} rotate={run.playing ? 12 : 0} />
          <g fill="none" stroke="#92400E" strokeWidth={5}>
            {range(Math.round(ropeM)).map((i) => <ellipse key={i} cx={566} cy={312 - i * 7} rx={34} ry={8} />)}
          </g>
          <rect x={398} y={16} width={226} height={74} rx={18} fill="#fff" stroke="#FBBF24" strokeWidth={3} />
          <Txt x={511} y={46} size={18}>{`Your pull: ${pullKg} kg`}</Txt>
          <Txt x={511} y={74} size={18}>{`Rope pulled: ${ropeM.toFixed(0)} m`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [
        run.finished && works && n === 1,
        run.finished && n === 2 && pullKg === 100,
        run.finished && n === 4 && pullKg === 50,
      ],
      controls: (
        <>
          <SimChoices
            label="How many ropes hold it?"
            value={ropes}
            onChange={(v) => { setRopes(v); run.reset(); }}
            options={[
              { id: '1', emoji: '1️⃣', label: '1 rope' },
              { id: '2', emoji: '2️⃣', label: '2 ropes' },
              { id: '4', emoji: '4️⃣', label: '4 ropes' },
            ]}
          />
          <div className="space-y-3">
            <SimSlider label="How hard do you pull?" value={pull} min={1} max={8} onChange={(v) => { setPull(v); run.reset(); }} display={`${pullKg} kg`} from="Easy" to="Super hard" color="#EF4444" />
            <SimAction disabled={run.playing} onClick={() => { playWhoosh(); run.play(); }}>🏗️ Pull!</SimAction>
          </div>
        </>
      ),
    };
  },
};

export const FORCE_SIMS: SimDef[] = [slideSim, rampSim, leverSim, pulleySim];

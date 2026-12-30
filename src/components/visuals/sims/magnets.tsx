import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playSpark, playTap, playWhoosh, playZap } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, Person, SimAction, SimChoices, SimSlider, Stars, Txt, clamp, lerp, range, scatter, useClock, usePlayback, useTried, type SimDef } from './kit';
import { CONDUCTS, compassAngle, type GapFiller } from './science';

type Lines = Record<string, AgeText>;

/* ------------------------------------------------------------------ poles -- */

const N_RED = '#EF4444';
const S_BLUE = '#3B82F6';

const BarMagnet: React.FC<{ x: number; y: number; w?: number; flip?: boolean; h?: number }> = ({ x, y, w = 170, flip, h = 58 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} rx={6} fill={flip ? S_BLUE : N_RED} />
    <rect x={0} y={-h / 2} width={w / 2} height={h} rx={6} fill={flip ? N_RED : S_BLUE} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="none" stroke="#1E293B" strokeWidth={4} />
    <Txt x={-w / 4} y={h * 0.18} size={h * 0.52} fill="#fff">{flip ? 'S' : 'N'}</Txt>
    <Txt x={w / 4} y={h * 0.18} size={h * 0.52} fill="#fff">{flip ? 'N' : 'S'}</Txt>
  </g>
);

const Arrow: React.FC<{ x: number; y: number; len: number; right: boolean; color: string }> = ({ x, y, len, right, color }) => (
  <g transform={`translate(${x} ${y}) scale(${right ? 1 : -1} 1)`}>
    <path d={`M0 0 H${len}`} stroke={color} strokeWidth={9} strokeLinecap="round" />
    <path d={`M${len} -15 L${len + 22} 0 L${len} 15 Z`} fill={color} />
  </g>
);

const STUFF = [
  { id: 'clip', emoji: '📎', label: 'Steel paper clip', sticks: true },
  { id: 'nail', emoji: '🔩', label: 'Iron bolt', sticks: true },
  { id: 'can', emoji: '🥫', label: 'Steel can', sticks: true },
  { id: 'wood', emoji: '🪵', label: 'Wood', sticks: false },
  { id: 'soda', emoji: '🥤', label: 'Aluminum can', sticks: false },
  { id: 'duck', emoji: '🦆', label: 'Plastic duck', sticks: false },
] as const;
type Stuff = (typeof STUFF)[number]['id'];

export const poleSim: SimDef = {
  lessonId: 'me-poles',
  title: at('Snap or Push?', 'Magnet Lab'),
  intro: at(
    'Slide two magnets together. Then flip one around and try again!',
    'Bring two magnets together, flip one, and compare. Then hunt for what a magnet can pull.'
  ),
  missions: [
    at('Make the magnets snap together!', 'Bring opposite poles close enough to snap.'),
    at('Flip one and make them push apart!', 'Flip a magnet and feel matching poles push.'),
    at('Find 2 things that stick, and 1 that doesn’t.', 'Find 2 things that a magnet pulls, and 1 that it doesn’t.'),
  ],
  note: at(
    'Real little magnets are never for mouths. Swallowing them is very dangerous.',
    'Magnets pull steel, iron, nickel, and cobalt. Keep small, strong magnets away from little kids: swallowed magnets are very dangerous.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'pair' | 'stick' | 'cut'>('pair');
    const [flip, setFlip] = useState(false);
    const [close, setClose] = useState(1);
    const [thing, setThing] = useState<Stuff | null>(null);
    const [tried, addTried] = useTried<Stuff>();
    const [cuts, setCuts] = useState(0);
    const t = useClock(active && mode === 'pair');
    const near = close >= 7;
    const strength = clamp((close - 2) / 6, 0, 1);
    const snapped = !flip && near;
    const pushed = flip && near;
    const item = STUFF.find((s) => s.id === thing);
    const good = [...tried].filter((id) => STUFF.find((s) => s.id === id)?.sticks).length;

    const gap = snapped ? 0 : flip ? lerp(250, 84, close / 10) : lerp(250, 60, close / 10);
    const shake = pushed ? Math.sin(t * 22) * 2.5 : 0;
    const id =
      mode === 'pair'
        ? snapped ? 'snap' : pushed ? 'push' : close > 3 ? (flip ? 'feel-push' : 'feel-pull') : flip ? 'far-same' : 'far-opp'
        : mode === 'stick' ? (item ? `stick-${item.id}` : 'stick-none') : `cut-${cuts}`;
    const text: Lines = {
      'far-opp': at('Red N and blue S face each other. Slide them closer!', 'A south pole faces a north pole. Slide the magnets closer.'),
      'far-same': at('Now two S ends face each other. Slide them closer!', 'Now two south poles face each other. Slide them closer.'),
      'feel-pull': at('They are starting to pull!', 'The pull grows quickly as they get closer.'),
      'feel-push': at('They are starting to push away!', 'The push grows quickly as they get closer.'),
      snap: at('SNAP! North and south love to stick together.', 'Snap! Opposite poles attract.'),
      push: at('They push apart! Two of the same end won’t touch.', 'Matching poles repel. You have to push hard to hold them close.'),
      'stick-none': at('What will the magnet pull? Tap something!', 'Pick something to hold under the magnet.'),
      'stick-clip': at('It sticks! A paper clip is steel.', 'Steel is mostly iron, so the magnet pulls it.'),
      'stick-nail': at('It sticks! The bolt is iron.', 'Iron is strongly pulled by magnets.'),
      'stick-can': at('It sticks! This can is steel.', 'Most food cans are steel, so a magnet pulls them. That helps sort recycling.'),
      'stick-wood': at('Nope! Wood doesn’t stick.', 'Wood isn’t magnetic, so nothing happens.'),
      'stick-soda': at('Nope! This drink can is metal, but it doesn’t stick.', 'Surprise! Aluminum is a metal, but magnets don’t pull it.'),
      'stick-duck': at('Nope! Plastic doesn’t stick.', 'Plastic isn’t magnetic.'),
      'cut-0': at('Can you cut off the N end? Try it!', 'Can you get a north pole all by itself? Cut the magnet and see.'),
      'cut-1': at('Two magnets! Each has an N and an S.', 'Two whole magnets! Each piece still has a north and a south pole.'),
      'cut-2': at('Four little magnets, and each still has an N and an S!', 'Four magnets, each with two poles. However small you cut, you never get just one pole.'),
    };
    const pieces = 2 ** cuts;
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill="#F1F5F9" />
          {mode === 'pair' && (
            <>
              {range(4).map((i) => (
                <g key={i} fill="none" stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="5 9" opacity={0.35 + strength * 0.5}>
                  <path d={`M${320 - gap / 2 - 10} ${180 - 34 - i * 16} Q320 ${flip ? 180 - 60 - i * 34 : 180 - 34 - i * 16} ${320 + gap / 2 + 10} ${180 - 34 - i * 16}`} />
                  <path d={`M${320 - gap / 2 - 10} ${180 + 34 + i * 16} Q320 ${flip ? 180 + 60 + i * 34 : 180 + 34 + i * 16} ${320 + gap / 2 + 10} ${180 + 34 + i * 16}`} />
                </g>
              ))}
              <BarMagnet x={320 - gap / 2 - 85 - shake} y={180} />
              <BarMagnet x={320 + gap / 2 + 85 + shake} y={180} flip={flip} />
              {strength > 0 && !snapped && (
                <>
                  <Arrow x={320 - gap / 2 - 85} y={262} len={16 + strength * 56} right={!flip} color={flip ? '#DC2626' : '#16A34A'} />
                  <Arrow x={320 + gap / 2 + 85} y={262} len={16 + strength * 56} right={flip} color={flip ? '#DC2626' : '#16A34A'} />
                </>
              )}
              {snapped && [[320, 92], [260, 104], [380, 104]].map(([x, y]) => <Emoji key={x} x={x} y={y} size={36}>✨</Emoji>)}
              <Txt x={320} y={44} size={26}>{snapped ? 'Snap!' : pushed ? 'Push!' : flip ? 'S and S' : 'S and N'}</Txt>
            </>
          )}
          {mode === 'stick' && (
            <>
              <g transform="translate(320 92)">
                <path d="M-70 60 V-6 A70 70 0 0 1 70 -6 V60 H34 V-6 A34 34 0 0 0 -34 -6 V60 Z" fill={N_RED} stroke="#1E293B" strokeWidth={4} />
                <rect x={-70} y={36} width={36} height={26} fill="#E2E8F0" stroke="#1E293B" strokeWidth={4} />
                <rect x={34} y={36} width={36} height={26} fill="#E2E8F0" stroke="#1E293B" strokeWidth={4} />
              </g>
              <rect y={300} width={640} height={60} fill="#CBD5E1" />
              {item && <Emoji x={320} y={item.sticks ? 190 : 266} size={74}>{item.emoji}</Emoji>}
              {item && <Txt x={320} y={340} size={22}>{`${item.label}: ${item.sticks ? 'sticks!' : 'does not stick'}`}</Txt>}
              {STUFF.map((s, i) => tried.has(s.id) && (
                <g key={s.id}>
                  <Emoji x={s.sticks ? 540 : 90} y={70 + (i % 3) * 66} size={38}>{s.emoji}</Emoji>
                </g>
              ))}
              <Txt x={90} y={34} size={16}>Doesn’t stick</Txt>
              <Txt x={540} y={34} size={16}>Sticks</Txt>
            </>
          )}
          {mode === 'cut' && (
            <>
              {range(pieces).map((i) => {
                const w = 480 / pieces;
                return <BarMagnet key={`${cuts}-${i}`} x={80 + w / 2 + i * w + (i - (pieces - 1) / 2) * 14} y={190} w={w} h={90 - cuts * 12} />;
              })}
              <Txt x={320} y={70} size={24}>{pieces === 1 ? '1 magnet' : `${pieces} magnets`}</Txt>
            </>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [mode === 'pair' && snapped, mode === 'pair' && pushed, mode === 'stick' && good >= 2 && tried.size > good],
      controls: (
        <>
          <SimChoices
            label="Pick a test"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'pair', emoji: '🧲', label: 'Two magnets' },
              { id: 'stick', emoji: '📎', label: 'What sticks?' },
              { id: 'cut', emoji: '✂️', label: 'Cut a magnet' },
            ]}
          />
          {mode === 'pair' && (
            <div className="space-y-3">
              <SimSlider label="Slide them together" value={close} min={0} max={10} onChange={(v) => { if (v >= 7 && close < 7) (flip ? playWhoosh : playBoneClack)(); setClose(v); }} display={near ? 'Very close' : close > 3 ? 'Close' : 'Far apart'} from="Far" to="Close" color="#6366F1" />
              <SimAction onClick={() => { playTap(); setFlip((f) => !f); setClose(1); }}>🔄 Flip one magnet</SimAction>
            </div>
          )}
          {mode === 'stick' && (
            <SimChoices label="Hold it to the magnet" value={thing} onChange={(v) => { setThing(v); addTried(v); }} options={STUFF.map(({ id: sid, emoji, label }) => ({ id: sid, emoji, label }))} />
          )}
          {mode === 'cut' && (
            <SimAction onClick={() => { playBoneClack(); setCuts((c) => (c >= 2 ? 0 : c + 1)); }}>{cuts >= 2 ? '🧲 Start with a whole one' : '✂️ Cut in half'}</SimAction>
          )}
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------- Earth's magnet -- */

const WIND = ['Calm', 'Breezy', 'Gusty', 'Stormy'];
const SPOT_NAME = ['the North Pole', 'the upper right', 'the equator', 'the lower right', 'the South Pole', 'the lower left', 'the equator', 'the upper left'];

export const earthMagnetSim: SimDef = {
  lessonId: 'me-earth',
  title: at('Giant Magnet Earth', 'Earth’s Magnetic Shield'),
  intro: at(
    'Fly a compass around Earth. Then make the sky glow!',
    'Fly a compass around Earth, turn up the wind from the Sun, and visit a time when north was south.'
  ),
  missions: [
    at('Fly the compass all the way around Earth.', 'Take the compass to the equator, a pole, and the other side.'),
    at('Turn the Sun’s wind up to stormy. Look at the poles!', 'Turn the solar wind to stormy and find the auroras.'),
    at('Go back in time. Which way does the compass point?', 'Go back 800,000 years and check the compass.'),
  ],
  note: at(
    'Pretend picture. Space is much bigger!',
    'Simplified: Earth’s real magnetic field leans a little compared with its spin, and the solar wind stretches it into a long tail. A flat pocket compass only shows the sideways part of the field.'
  ),
  useSim: ({ active }) => {
    const [spot, setSpot] = useState(1);
    const [wind, setWind] = useState(0);
    const [era, setEra] = useState<'now' | 'past'>('now');
    const [seen, addSeen] = useTried<string>();
    const t = useClock(active);
    const flipped = era === 'past';
    const deg = spot * 45;
    const needle = compassAngle(deg, flipped);
    const [cx, cy] = [340, 184];
    const a = ((deg - 90) * Math.PI) / 180;
    const [nx, ny] = [cx + Math.cos(a) * 128, cy + Math.sin(a) * 128];
    const id = flipped ? 'past' : wind === 3 ? 'storm' : wind > 0 ? 'wind' : spot === 0 ? 'north' : spot === 4 ? 'south' : spot % 4 === 2 ? 'equator' : 'between';
    const text: Lines = {
      equator: at('The red end points up to the north!', 'At the equator, the field runs straight from south to north, so the red end points north.'),
      north: at('At the North Pole, the needle wants to point down, right into Earth!', 'Near the north magnetic pole, the field dives into the ground, and so does the needle’s red end.'),
      south: at('At the South Pole, the field comes out of the ground.', 'Near the south magnetic pole, the field comes out of the ground, so the red end points away from Earth.'),
      between: at('The needle follows the magnet lines around Earth.', 'The needle always lines up with the field lines that loop from south to north.'),
      wind: at('Tiny bits are blowing in from the Sun. Earth’s magnet pushes them around!', 'The solar wind is a stream of charged particles. Earth’s field steers most of it around us.'),
      storm: at('Look! The sky glows green near the poles. Auroras!', 'Auroras! The field guides some particles toward the poles, where they hit the air and make it glow.'),
      past: at('The compass points the other way! Long ago, Earth’s magnet was flipped.', 'About 800,000 years ago, before the last big flip, a compass would have pointed south!'),
    };
    const loops = [64, 104, 150];
    return {
      alt: `A compass near ${SPOT_NAME[spot]}. ${text[id].big}`,
      stage: (
        <>
          <rect width={640} height={360} fill="#0B1026" />
          <Stars count={40} />
          <circle cx={-30} cy={184} r={82} fill="#FBBF24" />
          <circle cx={-30} cy={184} r={98} fill="#FDE68A" opacity={0.3} />
          <g fill="none" stroke={flipped ? '#C084FC' : '#7DD3FC'} strokeWidth={2.5} opacity={0.75}>
            {loops.map((r) => (
              <g key={r}>
                <path d={`M${cx} ${cy - 60} C${cx + r * 1.5} ${cy - 60 - r * 0.75} ${cx + r * 1.5} ${cy + 60 + r * 0.75} ${cx} ${cy + 60}`} />
                <path d={`M${cx} ${cy - 60} C${cx - r * 1.5} ${cy - 60 - r * 0.75} ${cx - r * 1.5} ${cy + 60 + r * 0.75} ${cx} ${cy + 60}`} />
              </g>
            ))}
          </g>
          {wind > 0 &&
            range(wind * 12).map((i) => {
              // Particles fly in from the Sun and slide around Earth's magnetic bubble.
              const p = (scatter(i, 1) + t * 0.16) % 1;
              const y0 = (scatter(i, 2) - 0.5) * 300;
              const x = 60 + p * 580;
              const near = Math.exp(-(((x - cx) / 130) ** 2));
              const bend = near * Math.max(0, 150 - Math.abs(y0)) * (y0 < 0 ? -1 : 1);
              return <circle key={i} cx={x} cy={184 + y0 + bend} r={3.4} fill="#FDE047" />;
            })}
          <circle cx={cx} cy={cy} r={62} fill="#2563EB" stroke="#93C5FD" strokeWidth={3} />
          <path d={`M${cx - 34} ${cy - 38} q26 -14 40 4 q-4 22 -18 24 q-22 -4 -22 -28Z M${cx - 4} ${cy + 6} q26 -6 30 12 q-10 28 -22 24 q-12 -18 -8 -36Z`} fill="#22C55E" />
          {wind > 0 && [-1, 1].map((s) => range(11).map((i) => {
            // Glowing curtains of light standing on a ring around each pole.
            const x = cx + (i - 5) * 8;
            const y = cy + s * Math.sqrt(62 ** 2 - ((i - 5) * 8) ** 2);
            const tall = (8 + wind * 9) * (0.7 + 0.3 * Math.sin(i * 1.7 + t * 3));
            return <path key={`${s}-${i}`} d={`M${x} ${y} v${s * tall}`} stroke={i % 3 ? '#4ADE80' : '#A7F3D0'} strokeWidth={7} strokeLinecap="round" opacity={0.3 * wind} />;
          }))}
          <Txt x={cx} y={cy - 108} size={17} fill="#fff" outline="#0B1026">North</Txt>
          <Txt x={cx} y={cy + 122} size={17} fill="#fff" outline="#0B1026">South</Txt>
          <circle cx={nx} cy={ny} r={35} fill="#F8FAFC" stroke="#F59E0B" strokeWidth={6} />
          <g transform={`translate(${nx} ${ny}) rotate(${needle})`}>
            <path d="M-8 0 L0 -26 L8 0 Z" fill={N_RED} />
            <path d="M-8 0 L0 26 L8 0 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth={1.5} />
            <circle r={4} fill="#1E293B" />
          </g>
          <rect x={14} y={14} width={186} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={107} y={39} size={17}>{flipped ? '800,000 years ago' : 'Today'}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [seen.has('e') && seen.has('p') && seen.has('w'), wind === 3, flipped],
      controls: (
        <>
          <div className="space-y-3">
            <SimSlider
              label="Fly the compass"
              value={spot}
              min={0}
              max={7}
              onChange={(v) => {
                setSpot(v);
                if (v === 2) addSeen('e');
                if (v % 4 === 0) addSeen('p');
                if (v > 4) addSeen('w');
              }}
              display={SPOT_NAME[spot].replace('the ', '')}
              from="North Pole"
              to="Around"
              color="#F59E0B"
            />
            <SimSlider label="Wind from the Sun" value={wind} min={0} max={3} onChange={(v) => { if (v === 3) playSpark(); setWind(v); }} display={WIND[wind]} from="Calm" to="Stormy" color="#22C55E" />
          </div>
          <SimChoices
            label="When are we?"
            value={era}
            onChange={setEra}
            options={[
              { id: 'now', emoji: '📱', label: 'Today' },
              { id: 'past', emoji: '🦣', label: 'Long ago' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- static -- */

export const staticSim: SimDef = {
  lessonId: 'me-static',
  title: at('Balloon Hair & Zaps', 'Static Charge Lab'),
  intro: at(
    'Rub a balloon on your hair and watch your hair stand up!',
    'Move electrons by rubbing. Then make a balloon cling to a wall and a spark jump to a doorknob.'
  ),
  missions: [
    at('Rub the balloon until the hair stands up!', 'Rub until the hair stands on end.'),
    at('Stick the balloon to the wall.', 'Charge the balloon, then stick it to the wall.'),
    at('Shuffle on the rug and zap the doorknob!', 'Shuffle across the rug, then touch the doorknob.'),
  ],
  note: at(
    'The little minus signs are electrons. Real ones are too tiny to see!',
    'Only a few of the billions of moving electrons are drawn. Little shocks like this don’t hurt you, but never play with wall outlets.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'balloon' | 'door'>('balloon');
    const [rubs, setRubs] = useState(0);
    const [where, setWhere] = useState<'hair' | 'wall'>('hair');
    const [steps, setSteps] = useState(0);
    const zap = usePlayback(0.8, active);
    const t = useClock(active);
    const charged = rubs >= 4;
    const up = clamp(rubs / 8, 0, 1);
    const stuck = where === 'wall' && charged;
    const zapped = zap.finished && steps >= 5;
    const ballId = where === 'wall' ? (charged ? 'stuck' : 'falls') : rubs === 0 ? 'start' : rubs < 8 ? 'rubbing' : 'hair-up';
    const doorId = zap.playing ? 'zapping' : zap.finished ? (steps >= 5 ? 'zapped' : 'no-zap') : steps === 0 ? 'rug' : steps < 5 ? 'some' : 'ready';
    const text: Lines = {
      start: at('Slide to rub the balloon on the hair!', 'Nothing is charged yet. Slide to rub the balloon on the hair.'),
      rubbing: at('Tiny electrons are moving from the hair to the balloon.', 'Rubbing moves electrons from the hair onto the balloon. The balloon gets a negative charge.'),
      'hair-up': at('The hair stands up! Each hair is pushing the others away.', 'Every hair lost electrons, so they all have the same charge. Matching charges repel, so the hairs spread out.'),
      falls: at('Plop! It fell. Rub it more first.', 'Not enough charge, so it falls. Rub the balloon at least 4 times first.'),
      stuck: at('It sticks to the wall! No tape needed.', 'The balloon’s extra electrons push the wall’s electrons back a little, so the wall’s surface pulls on the balloon.'),
      rug: at('Slide to shuffle your socks on the rug!', 'Shuffling in socks on carpet can move electrons onto you.'),
      some: at('Keep shuffling! You are picking up electrons.', 'Your body is collecting extra electrons. Keep going!'),
      ready: at('You are full of extra electrons. Touch the doorknob!', 'Lots of extra electrons, and metal lets them go easily. Touch the doorknob.'),
      zapping: at('Zap!', 'The electrons jump all at once!'),
      zapped: at('ZAP! The electrons jumped to the doorknob. A tiny lightning!', 'Zap! Extra electrons jumped through the air in a tiny spark. Lightning is a giant one.'),
      'no-zap': at('No zap. Shuffle more first!', 'No spark. You didn’t have enough extra electrons. Shuffle more.'),
    };
    const minus = (x: number, y: number, key: number) => (
      <g key={key}>
        <circle cx={x} cy={y} r={9} fill="#FDE047" stroke="#A16207" strokeWidth={2} />
        <path d={`M${x - 4} ${y} h8`} stroke="#713F12" strokeWidth={3} strokeLinecap="round" />
      </g>
    );
    const bx = where === 'wall' ? 548 : 330 + Math.sin(rubs * 2.1) * 26;
    const by = where === 'wall' ? (charged ? 150 : 296) : 108;
    return {
      alt: mode === 'balloon' ? text[ballId].big : text[doorId].big,
      stage: (
        <>
          <rect width={640} height={360} fill={mode === 'balloon' ? '#FCE7F3' : '#FEF3C7'} />
          <rect y={318} width={640} height={42} fill="#D6A26B" />
          {mode === 'balloon' ? (
            <>
              <rect x={592} width={48} height={320} fill="#A5B4FC" />
              <g>
                {range(17).map((i) => {
                  const a = lerp(-78, 78, i / 16);
                  const lift = up * (where === 'hair' ? 1 : 0.6);
                  const len = 34 + lift * (46 + scatter(i, 3) * 26);
                  const rad = ((a * (0.72 + lift * 0.4) - 90) * Math.PI) / 180;
                  const [x0, y0] = [210 + Math.cos(((a - 90) * Math.PI) / 180) * 56, 190 + Math.sin(((a - 90) * Math.PI) / 180) * 56];
                  const droop = (1 - lift) * 30;
                  return <path key={i} d={`M${x0} ${y0} q${Math.cos(rad) * len * 0.5} ${Math.sin(rad) * len * 0.5} ${Math.cos(rad) * len + Math.sign(a || 1) * droop * 0.6} ${Math.sin(rad) * len + droop}`} fill="none" stroke="#92400E" strokeWidth={7} strokeLinecap="round" />;
                })}
                <circle cx={210} cy={194} r={58} fill="#F8C9A0" stroke="#C98B62" strokeWidth={3} />
                <circle cx={190} cy={190} r={6} fill="#1E293B" /><circle cx={230} cy={190} r={6} fill="#1E293B" />
                <path d={up > 0.9 ? 'M188 214 Q210 240 232 214 Z' : 'M190 214 Q210 230 230 214'} fill={up > 0.9 ? '#BE123C' : 'none'} stroke="#7F1D1D" strokeWidth={4} strokeLinecap="round" />
                <path d="M150 318 Q152 256 210 254 Q268 256 270 318 Z" fill="#22C55E" />
              </g>
              <path d={`M${bx} ${by + 52} q10 30 -6 62`} stroke="#64748B" strokeWidth={3} fill="none" opacity={by > 200 ? 0 : 1} />
              <ellipse cx={bx} cy={by} rx={43} ry={51} fill="#F43F5E" stroke="#9F1239" strokeWidth={3} />
              <path d={`M${bx - 20} ${by - 26} q8 -14 20 -14`} stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.8} />
              {range(rubs).map((i) => minus(bx - 20 + (i % 4) * 14, by - 14 + Math.floor(i / 4) * 21 + Math.sin(t * 3 + i) * 1.5, i))}
              {stuck && <Emoji x={466} y={66} size={40}>✨</Emoji>}
            </>
          ) : (
            <>
              <rect x={60} y={304} width={330} height={24} rx={10} fill="#8B5CF6" />
              {range(20).map((i) => <path key={i} d={`M${68 + i * 16.5} 304 v-7`} stroke="#C4B5FD" strokeWidth={5} strokeLinecap="round" />)}
              <rect x={470} y={60} width={140} height={260} rx={6} fill="#B45309" stroke="#78350F" strokeWidth={5} />
              <circle cx={492} cy={204} r={16} fill="#FBBF24" stroke="#92400E" strokeWidth={4} />
              <Person x={zap.runs > 0 && (zap.playing || zap.finished) ? 396 : 150 + Math.min(steps, 10) * 16} y={304} h={172} />
              {range(steps).map((i) => !zapped && minus((zap.playing || zap.finished ? 396 : 150 + Math.min(steps, 10) * 16) - 28 + (i % 4) * 18, 196 + Math.floor(i / 4) * 24 + Math.sin(t * 3 + i) * 2, i))}
              {steps >= 5 && (zap.playing || zap.finished) && (
                <path d="M436 226 L450 210 L446 224 L464 204 L460 218 L478 206" fill="none" stroke="#FACC15" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
              )}
              {zapped && <Emoji x={440} y={150} size={60}>⚡</Emoji>}
            </>
          )}
        </>
      ),
      caption: mode === 'balloon' ? { id: ballId, text: text[ballId] } : { id: doorId, text: text[doorId] },
      checks: [mode === 'balloon' && ballId === 'hair-up', mode === 'balloon' && stuck, mode === 'door' && zapped],
      controls: (
        <>
          <SimChoices
            label="Pick a test"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'balloon', emoji: '🎈', label: 'Balloon' },
              { id: 'door', emoji: '🚪', label: 'Doorknob' },
            ]}
          />
          {mode === 'balloon' ? (
            <div className="space-y-3">
              <SimSlider label="Rub, rub, rub!" value={rubs} min={0} max={10} onChange={(v) => { setRubs(v); setWhere('hair'); }} display={`${rubs} rubs`} from="0" to="10" color="#F43F5E" />
              <SimChoices
                label="Put the balloon"
                value={where}
                onChange={setWhere}
                options={[
                  { id: 'hair', emoji: '💇', label: 'By the hair' },
                  { id: 'wall', emoji: '🧱', label: 'On the wall' },
                ]}
              />
            </div>
          ) : (
            <div className="space-y-3">
              <SimSlider label="Shuffle your socks" value={steps} min={0} max={10} onChange={(v) => { setSteps(v); zap.reset(); }} display={`${steps} shuffles`} from="0" to="10" color="#8B5CF6" />
              <SimAction disabled={zap.playing} onClick={() => { if (steps >= 5) playZap(); else playTap(); zap.play(); }}>👉 Touch the doorknob</SimAction>
            </div>
          )}
        </>
      ),
    };
  },
};

/* --------------------------------------------------------------- circuits -- */

const FILLERS: { id: GapFiller; emoji: string; label: string }[] = [
  { id: 'nothing', emoji: '🚫', label: 'Nothing' },
  { id: 'clip', emoji: '📎', label: 'Paper clip' },
  { id: 'stick', emoji: '🥢', label: 'Wood stick' },
  { id: 'foil', emoji: '🍫', label: 'Foil' },
  { id: 'rubber', emoji: '🎈', label: 'Rubber' },
];
// The wire's path, starting at the battery: used for the wire and the moving electrons.
const LOOP: [number, number][] = [[250, 292], [90, 292], [90, 92], [270, 92], [370, 92], [550, 92], [550, 292], [390, 292]];

function loopPoint(p: number): [number, number] {
  const legs = LOOP.slice(1).map(([x, y], i) => Math.hypot(x - LOOP[i][0], y - LOOP[i][1]));
  let d = (((p % 1) + 1) % 1) * legs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < legs.length; i++) {
    if (d <= legs[i]) {
      const k = d / legs[i];
      return [lerp(LOOP[i][0], LOOP[i + 1][0], k), lerp(LOOP[i][1], LOOP[i + 1][1], k)];
    }
    d -= legs[i];
  }
  return LOOP[LOOP.length - 1];
}

export const circuitSim: SimDef = {
  lessonId: 'me-circuits',
  title: at('Light the Bulb!', 'Circuit Builder'),
  intro: at(
    'Fill the gap, flip the switch, and light the bulb!',
    'Close the loop to light the bulb. Test which materials let electricity through.'
  ),
  missions: [
    at('Make the bulb light up!', 'Complete the circuit and light the bulb.'),
    at('Find 2 things that keep the bulb dark.', 'With the switch on, find 2 things that block electricity.'),
    at('Use 3 batteries for a super bright light!', 'Use 3 batteries for the brightest light.'),
  ],
  note: at(
    'This is for little batteries only. Never put anything in a wall outlet!',
    'Small AA batteries are safe for circuits like this. Never experiment with a wall outlet: it is powerful enough to kill. Never join a battery’s two ends with just metal, because it gets very hot.'
  ),
  useSim: ({ active }) => {
    const [gap, setGap] = useState<GapFiller>('nothing');
    const [on, setOn] = useState(false);
    const [cells, setCells] = useState(1);
    const [blocked, addBlocked] = useTried<GapFiller>();
    const t = useClock(active);
    const flows = on && CONDUCTS[gap];
    const pick = (g: GapFiller, isOn: boolean) => {
      if (isOn && !CONDUCTS[g] && g !== 'nothing') addBlocked(g);
      if (isOn && CONDUCTS[g]) playSpark();
    };
    const id = flows ? (cells === 3 ? 'bright' : 'lit') : !on ? (CONDUCTS[gap] ? 'switch-off' : 'off') : gap === 'nothing' ? 'gap' : 'blocked';
    const text: Lines = {
      off: at('There is a gap in the loop! Put something in it, then turn the switch on.', 'The loop has two breaks: the open switch and the empty gap. Fix both.'),
      'switch-off': at('That could work. Now turn the switch on!', 'The gap is filled with metal, but the open switch still breaks the loop.'),
      gap: at('The switch is on, but there is still a gap. Electricity can’t jump it!', 'The switch is closed, but air fills the gap, and a small battery can’t push electricity through air.'),
      lit: at('It lights up! The electricity goes all the way around.', 'A complete loop! Electrons flow all the way around, and the bulb turns their energy into light.'),
      bright: at('Wow, super bright! More batteries push harder.', 'Three batteries push three times as hard, so more electricity flows and the bulb glows brighter.'),
      blocked: at('Still dark. That stuff blocks electricity.', 'No flow. This is an insulator: it doesn’t let electricity through.'),
    };
    return {
      alt: `A battery, a switch that is ${on ? 'on' : 'off'}, and a bulb that is ${flows ? 'lit' : 'dark'}.`,
      stage: (
        <>
          <rect width={640} height={360} fill={flows ? '#1E293B' : '#334155'} />
          {flows && <circle cx={320} cy={92} r={60 + cells * 34} fill="#FDE047" opacity={0.12 + cells * 0.06} />}
          <path d="M250 292 H90 V214 M90 154 V92 H296 M344 92 H550 V154 M550 214 V292 H390" fill="none" stroke="#F59E0B" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          {/* switch on the left */}
          <circle cx={90} cy={214} r={9} fill="#CBD5E1" /><circle cx={90} cy={154} r={9} fill="#CBD5E1" />
          <path d={on ? 'M90 214 L90 154' : 'M90 214 L48 166'} stroke="#CBD5E1" strokeWidth={9} strokeLinecap="round" />
          <Txt x={132} y={190} size={17} fill="#fff" anchor="start">{on ? 'Switch on' : 'Switch off'}</Txt>
          {/* gap on the right */}
          <circle cx={550} cy={154} r={9} fill="#CBD5E1" /><circle cx={550} cy={214} r={9} fill="#CBD5E1" />
          {gap === 'nothing' ? <Txt x={510} y={190} size={17} fill="#fff" anchor="end">Gap</Txt> : <Emoji x={550} y={184} size={62}>{FILLERS.find((f) => f.id === gap)!.emoji}</Emoji>}
          {/* bulb */}
          <circle cx={320} cy={78} r={42} fill={flows ? ['#FDE68A', '#FDE047', '#FEF9C3'][cells - 1] : '#94A3B8'} stroke="#F8FAFC" strokeWidth={4} />
          <path d="M304 92 L312 66 L320 88 L328 66 L336 92" fill="none" stroke={flows ? '#EA580C' : '#475569'} strokeWidth={4} strokeLinejoin="round" />
          <rect x={300} y={114} width={40} height={24} rx={5} fill="#CBD5E1" stroke="#64748B" strokeWidth={3} />
          {/* batteries */}
          {range(cells).map((i) => {
            const w = 140 / cells;
            return (
              <g key={`${cells}-${i}`} transform={`translate(${250 + i * w} 268)`}>
                <rect width={w - 6} height={48} rx={7} fill="#16A34A" stroke="#052E16" strokeWidth={3} />
                <rect x={w - 6} y={15} width={6} height={18} fill="#FBBF24" />
                <Txt x={(w - 6) * 0.24} y={30} size={18} fill="#fff">−</Txt>
                <Txt x={(w - 6) * 0.76} y={30} size={18} fill="#fff">+</Txt>
              </g>
            );
          })}
          <Txt x={320} y={346} size={17} fill="#fff">{`${cells} ${cells === 1 ? 'battery' : 'batteries'}`}</Txt>
          {flows && range(16).map((i) => {
            const [x, y] = loopPoint(i / 16 + t * 0.05 * cells);
            return <circle key={i} cx={x} cy={y} r={6} fill="#67E8F9" stroke="#0E7490" strokeWidth={2} />;
          })}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [flows, blocked.size >= 2, flows && cells === 3],
      controls: (
        <>
          <SimChoices label="What goes in the gap?" value={gap} onChange={(g) => { setGap(g); pick(g, on); }} options={FILLERS} />
          <div className="space-y-3">
            <SimAction onClick={() => { playTap(); setOn(!on); pick(gap, !on); }}>{on ? '⭕ Switch off' : '🔘 Switch on'}</SimAction>
            <SimSlider label="Batteries" value={cells} min={1} max={3} onChange={setCells} display={`${cells}`} from="1" to="3" color="#16A34A" />
          </div>
        </>
      ),
    };
  },
};

export const MAGNET_SIMS: SimDef[] = [poleSim, earthMagnetSim, staticSim, circuitSim];

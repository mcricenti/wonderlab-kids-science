import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playSpark, playTap, playWhoosh } from '../../../engine/audio';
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
import { bearState, germCount, type BearPlace } from './science';

/* ---------------------------------------------------------------- microbes -- */

const Germ: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; face?: boolean }> = ({ x, y, s = 1, rot = 0, color = '#22C55E', face }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-17} y={-9} width={34} height={18} rx={9} fill={color} stroke="#14532D" strokeWidth={2} />
    {face && (
      <g fill="#14532D">
        <circle cx={-5} cy={-2} r={2} />
        <circle cx={5} cy={-2} r={2} />
        <path d="M-4 3 q4 3.5 8 0" fill="none" stroke="#14532D" strokeWidth={1.6} strokeLinecap="round" />
      </g>
    )}
  </g>
);

export const microbeSim: SimDef = {
  lessonId: 'tl-microbes',
  title: at('Germ Party & Hand Wash', 'Germ Growth & Soap Lab'),
  intro: at(
    'Watch one germ turn into lots! Then wash them off your hands.',
    'Start with a single bacterium and let time pass. Then test how long to scrub with soap.'
  ),
  missions: [
    at('Leave the food out until there are more than 1,000 germs!', 'On the warm counter, grow one bacterium past 1,000.'),
    at('Now put the food in the fridge. What changes?', 'Run the same 5 hours in the fridge.'),
    at('Scrub with soap for 20 seconds.', 'Scrub with soap for at least 20 seconds, then rinse.'),
  ],
  note: at(
    'Real germs are far too small to see.',
    'Some food bacteria really can double about every 20 minutes when warm. Fridges slow them a lot but don’t stop them. The hand picture is a model: washing removes most germs, never every last one.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'grow' | 'wash'>('grow');
    const [place, setPlace] = useState<'warm' | 'fridge'>('warm');
    const [doublings, setDoublings] = useState(0);
    const [scrub, setScrub] = useState(0);
    const rinse = usePlayback(1.6, active);
    const t = useClock(active);
    const minutes = doublings * 20;
    const count = germCount(minutes, place);
    const drawn = Math.min(count, 420);
    const size = count <= 4 ? 1.7 : count <= 16 ? 1.25 : count <= 64 ? 0.8 : count <= 256 ? 0.46 : 0.36;
    const clock = `${Math.floor(minutes / 60)} h ${minutes % 60} min`;

    const germs = 40;
    const loosened = Math.round(germs * clamp(scrub / 20, 0, 1) * 0.95);
    const rinsed = rinse.finished;
    const left = rinsed ? germs - loosened : germs;

    const growId = place === 'fridge' ? (minutes >= 200 ? 'cold-long' : 'cold') : count === 1 ? 'one' : count < 1000 ? 'some' : 'party';
    const growText: Record<string, ReturnType<typeof at>> = {
      one: at('Just one tiny germ on some food. Slide time forward!', 'One bacterium lands on food left on a warm counter. Slide time forward.'),
      some: at('Each germ splits into two. And those split again!', 'Every 20 minutes or so, each bacterium splits in two: 1, 2, 4, 8, 16…'),
      party: at('Wow, so many germs! That is why we don’t leave food out.', `From 1 to ${count.toLocaleString('en-US')} in ${clock}. That is doubling at work, and why food shouldn’t sit out.`),
      cold: at('Brr! In the fridge germs grow very slowly.', 'Cold slows bacteria down, so they take many hours to double.'),
      'cold-long': at('Still hardly any germs! The fridge keeps food safe longer.', 'Hours later, there are hardly any more. That is why we keep food in the fridge.'),
    };
    const washId = !rinsed ? (scrub === 0 ? 'dirty' : scrub < 20 ? 'soapy' : 'ready') : scrub < 20 ? 'missed' : 'clean';
    const washText: Record<string, ReturnType<typeof at>> = {
      dirty: at('Germs are hiding on this hand. Slide to scrub with soap!', 'Germs stick to the natural oil on skin. Scrub with soap to loosen them.'),
      soapy: at('Scrub, scrub! Soap is grabbing the germs.', 'Soap grabs oil and germs and lifts them off the skin. Keep going to 20 seconds.'),
      ready: at('20 seconds! Now rinse.', '20 seconds: soap has had time to reach everywhere. Now rinse.'),
      missed: at('Oops, some germs are still there. Scrub longer!', 'Too quick! Germs are still stuck between the fingers. Scrub for 20 seconds.'),
      clean: at('Sparkly clean! The germs went down the drain.', 'Water carried away the soap and nearly all the germs with it.'),
    };

    return {
      alt: mode === 'grow' ? `${count.toLocaleString('en-US')} germs on food after ${clock} ${place === 'warm' ? 'on a warm counter' : 'in the fridge'}.` : `A hand with ${left} germs left after ${scrub} seconds of scrubbing.`,
      stage:
        mode === 'grow' ? (
          <>
            <rect width={640} height={360} fill={place === 'warm' ? '#FEF3C7' : '#DBEAFE'} />
            <circle cx={400} cy={184} r={164} fill="#fff" stroke="#94A3B8" strokeWidth={8} />
            <circle cx={400} cy={184} r={156} fill={place === 'warm' ? '#FEF9C3' : '#EFF6FF'} />
            {range(drawn).map((i) => {
              // A sunflower spiral fills the dish evenly from the middle out.
              const r = count === 1 ? 0 : clamp(146 * Math.sqrt((i + 0.5) / Math.max(drawn, 10)), 0, 144);
              const a = i * 2.39996;
              return <Germ key={i} x={400 + Math.cos(a) * r} y={184 + Math.sin(a) * r} s={size} rot={scatter(i, 2) * 180 + Math.sin(t * 2 + i) * 8} face={count <= 32} color={i % 3 ? '#22C55E' : '#4ADE80'} />;
            })}
            {count > 420 && <circle cx={400} cy={184} r={154} fill="#16A34A" opacity={clamp(Math.log2(count / 420) * 0.09, 0, 0.6)} />}
            <Emoji x={110} y={96} size={92}>{place === 'warm' ? '🥪' : '🧊'}</Emoji>
            <Txt x={110} y={176} size={19}>{place === 'warm' ? 'Warm counter' : 'Cold fridge'}</Txt>
            <Txt x={110} y={226} size={30} fill="#166534">{count.toLocaleString('en-US')}</Txt>
            <Txt x={110} y={250} size={17} fill="#166534">{count === 1 ? 'germ' : 'germs'}</Txt>
            <Txt x={110} y={306} size={19}>{`⏰ ${clock}`}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#E0F2FE" />
            <g stroke="#C98B62" strokeWidth={3} fill="#F4C7A1" strokeLinejoin="round">
              <path d="M236 360 V250 Q196 214 178 176 Q172 154 190 150 Q206 148 220 172 L246 202 V84 Q246 62 264 62 Q282 62 282 84 V180 V52 Q282 30 301 30 Q320 30 320 52 V180 V60 Q320 38 338 38 Q357 38 357 60 V188 V96 Q357 78 373 78 Q390 78 390 96 V250 Q390 290 372 312 V360Z" />
            </g>
            {range(germs).map((i) => {
              const spot = [
                [264, 90 + (i % 7) * 18],
                [301, 60 + (i % 9) * 17],
                [338, 68 + (i % 8) * 17],
                [373, 106 + (i % 6) * 18],
                [262 + scatter(i, 4) * 108, 212 + scatter(i, 5) * 108],
              ][i % 5];
              // Every fifth or so germ sits in a crease and is the last to let go.
              const loose = i < loosened;
              const gone = rinse.runs > 0 && loose;
              const drop = gone ? rinse.progress : 0;
              if (gone && rinsed) return null;
              return <Germ key={i} x={spot[0] + (scatter(i, 6) - 0.5) * 20 + drop * 170} y={spot[1] + drop * 260} s={0.52} rot={scatter(i, 7) * 180} color={loose ? '#A7F3D0' : '#22C55E'} />;
            })}
            {scrub > 0 && !rinsed &&
              range(Math.round(scrub * 1.7)).map((i) => (
                <circle key={i} cx={196 + scatter(i, 1) * 206} cy={60 + scatter(i, 2) * 270} r={8 + scatter(i, 3) * 15} fill="#fff" stroke="#BAE6FD" strokeWidth={2} opacity={0.85 * (1 - rinse.progress)} transform={`translate(${Math.sin(t * 4 + i) * 4} 0)`} />
              ))}
            {rinse.playing && range(14).map((i) => <path key={i} d={`M${190 + i * 16} ${(rinse.progress * 700 + i * 60) % 360} v34`} stroke="#38BDF8" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
            {rinsed && scrub >= 20 && [[170, 90], [430, 70], [440, 240], [156, 260]].map(([x, y]) => <Emoji key={`${x}`} x={x} y={y} size={40}>✨</Emoji>)}
            <Txt x={536} y={90} size={18}>Scrub time</Txt>
            <Txt x={536} y={132} size={38} fill={scrub >= 20 ? '#16A34A' : '#EA580C'}>{`${scrub} s`}</Txt>
            <Txt x={536} y={200} size={18}>Germs left</Txt>
            <Txt x={536} y={238} size={26} fill="#166534">{!rinsed ? 'Lots' : left <= 3 ? 'Hardly any' : 'Too many'}</Txt>
            <Emoji x={84} y={110} size={76}>🧼</Emoji>
          </>
        ),
      caption: mode === 'grow' ? { id: `grow-${growId}`, text: growText[growId] } : { id: `wash-${washId}`, text: washText[washId] },
      checks: [mode === 'grow' && place === 'warm' && count > 1000, mode === 'grow' && place === 'fridge' && minutes >= 300, mode === 'wash' && washId === 'clean'],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'grow', emoji: '🦠', label: 'Grow germs' },
              { id: 'wash', emoji: '🧼', label: 'Wash hands' },
            ]}
          />
          {mode === 'grow' ? (
            <>
              <SimChoices
                label="Where is the food?"
                value={place}
                onChange={setPlace}
                options={[
                  { id: 'warm', emoji: '🥪', label: 'Warm counter' },
                  { id: 'fridge', emoji: '🧊', label: 'Fridge' },
                ]}
              />
              <SimSlider label="Time" value={doublings} min={0} max={15} onChange={setDoublings} display={clock} from="Now" to="5 hours" color="#22C55E" />
            </>
          ) : (
            <div className="space-y-3">
              <SimSlider label="Scrub with soap" value={scrub} min={0} max={30} onChange={(s) => { setScrub(s); rinse.reset(); }} display={`${scrub} seconds`} from="0" to="30" color="#38BDF8" />
              <SimAction disabled={rinse.playing} onClick={() => { playBubblePop(); rinse.play(); }}>🚿 Rinse!</SimAction>
            </div>
          )}
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------- tardigrade -- */

const WaterBear: React.FC<{ t: number; worried?: boolean; walking?: boolean }> = ({ t, worried, walking }) => (
  <g>
    {[-78, -30, 20, 66].map((x, i) => {
      const step = walking ? Math.sin(t * 4 + i * 1.6) * 7 : 0;
      return (
        <g key={x} transform={`translate(${step} 0)`}>
          <path d={`M${x} 34 Q${x - 6} 70 ${x + 4} 78 Q${x + 26} 78 ${x + 28} 34Z`} fill="#C08457" stroke="#7C4A2D" strokeWidth={3} />
          <path d={`M${x + 4} 78 l-5 11 M${x + 11} 79 l0 12 M${x + 18} 78 l5 11`} stroke="#44220F" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      );
    })}
    <path d="M-116 10 Q-120 -40 -66 -54 Q-10 -72 46 -56 Q92 -52 118 -36 Q146 -20 142 6 Q136 34 96 40 Q0 60 -76 48 Q-114 42 -116 10Z" fill="#D9A06F" stroke="#7C4A2D" strokeWidth={3.5} />
    {[-66, -20, 26, 72].map((x) => <path key={x} d={`M${x} -52 q-14 46 2 96`} fill="none" stroke="#B07A4C" strokeWidth={3.5} />)}
    <circle cx={104} cy={-14} r={5} fill="#1C1917" />
    <ellipse cx={142} cy={2} rx={9} ry={11} fill="#B07A4C" stroke="#7C4A2D" strokeWidth={3} />
    {worried && <Emoji x={150} y={-62} size={36}>💦</Emoji>}
  </g>
);

export const tardigradeSim: SimDef = {
  lessonId: 'tl-tardigrades',
  title: at('Water Bear Adventure', 'Tardigrade Survival Lab'),
  intro: at(
    'Dry the water bear into a tiny ball, then send it to space!',
    'Test when a tardigrade is tough. Add or remove water, then pick a place.'
  ),
  missions: [
    at('Dry it out so it curls into a ball.', 'Dry the tardigrade until it curls into a tun.'),
    at('Send the dry ball to space.', 'Send it to space safely, as a tun.'),
    at('Bring it home and add water. Wake up!', 'After its space trip, bring it back to moss and add water.'),
  ],
  note: at(
    'A real water bear is smaller than a grain of sand.',
    'Real tardigrades are under a millimeter long. In the 2007 space test many tuns revived, though strong ultraviolet sunlight killed most of those it hit. So "tough" doesn’t mean "always survives".'
  ),
  useSim: ({ active }) => {
    const [wet, setWet] = useState(true);
    const [place, setPlace] = useState<BearPlace>('moss');
    const [trip, setTrip] = useState<'none' | 'space'>('none');
    const [dried, addDried] = useTried<string>();
    const t = useClock(active);
    const reduced = useReducedMotion();
    const state = bearState(wet, place);
    const woke = state === 'awake' && trip === 'space';
    const go = (next: BearPlace) => {
      playWhoosh();
      setPlace(next);
      if (next === 'space' && !wet) setTrip('space');
      if (next === 'space' && wet) setTrip('none');
    };
    const id = woke ? 'woke' : `${state}-${place}`;
    const text: Record<string, ReturnType<typeof at>> = {
      woke: at('It woke up and walked away! What a trip!', 'Rehydrated! Its cells start working again, and off it goes. Many of the real space tardigrades did this too.'),
      'awake-moss': at('A happy water bear walking in wet moss. It has eight legs!', 'Awake in a film of water on moss: eight stubby legs, tiny claws, slowly looking for food.'),
      'tun-moss': at('It curled up into a dry little ball. It is waiting for water.', 'Now it is a tun: legs pulled in, almost all its water gone, its body nearly stopped. It can wait like this for years.'),
      'tun-space': at('The dry ball is in space, and it is okay!', 'No air, terrible cold, and it is still okay, because the tun has almost nothing running that could break.'),
      'tun-freezer': at('Super cold! But the dry ball doesn’t mind.', 'In lab tests, tuns have survived temperatures close to absolute zero.'),
      'danger-space': at('Oh no, not while it is awake! Bring it back and dry it first.', 'Too risky! An active, watery tardigrade is soft and can be hurt. Bring it back, then dry it into a tun first.'),
      'danger-freezer': at('Brr! It is safer as a dry ball. Take the water away.', 'Some kinds can survive being frozen while wet, but ice can damage their cells. The dried tun is far tougher.'),
    };
    const bg = { moss: '#D9F99D', space: '#0B1026', freezer: '#DBEAFE' }[place];
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={bg} />
          {place === 'moss' && (
            <>
              {range(46).map((i) => <path key={i} d={`M${i * 14.5} 360 q${(scatter(i, 1) - 0.5) * 30} -50 ${(scatter(i, 2) - 0.5) * 26} ${-70 - scatter(i, 3) * 46}`} stroke={i % 2 ? '#4D7C0F' : '#65A30D'} strokeWidth={8} strokeLinecap="round" fill="none" />)}
              {wet && <rect y={92} width={640} height={268} fill="#38BDF8" opacity={0.28} />}
              {wet && range(12).map((i) => <circle key={i} cx={scatter(i, 5) * 640} cy={reduced ? 120 + scatter(i, 6) * 200 : 350 - ((scatter(i, 6) * 250 + t * 20) % 250)} r={3 + scatter(i, 7) * 4} fill="#fff" opacity={0.6} />)}
              {!wet && <Emoji x={560} y={64} size={70}>☀️</Emoji>}
            </>
          )}
          {place === 'space' && (
            <>
              {range(50).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={scatter(i, 2) * 360} r={0.8 + scatter(i, 3) * 1.5} fill="#fff" />)}
              <circle cx={320} cy={620} r={330} fill="#2563EB" />
              <circle cx={320} cy={620} r={340} fill="none" stroke="#93C5FD" strokeWidth={9} opacity={0.5} />
              <Emoji x={548} y={88} size={84}>🛰️</Emoji>
            </>
          )}
          {place === 'freezer' && range(20).map((i) => <Emoji key={i} x={scatter(i, 1) * 640} y={reduced ? scatter(i, 2) * 340 : (scatter(i, 2) * 360 + t * 16) % 380} size={20 + scatter(i, 3) * 16} opacity={0.7}>❄️</Emoji>)}
          <g transform={`translate(${320 + (place === 'space' ? Math.sin(t * 0.7) * 14 : 0)} ${place === 'space' ? 170 : 226}) rotate(${place === 'space' ? Math.sin(t * 0.5) * 10 : 0})`}>
            {state === 'tun' ? (
              <g>
                <path d="M-52 6 Q-54 -42 0 -46 Q54 -42 52 6 Q46 44 0 46 Q-46 44 -52 6Z" fill="#B45309" stroke="#713F12" strokeWidth={4} />
                {[-26, -8, 10, 28].map((y) => <path key={y} d={`M-46 ${y} q46 13 92 0`} fill="none" stroke="#713F12" strokeWidth={3.5} />)}
                {place === 'moss' && <Emoji x={62} y={-54} size={34}>💤</Emoji>}
              </g>
            ) : (
              <WaterBear t={t} worried={state === 'danger'} walking={state === 'awake'} />
            )}
          </g>
          {woke && <Txt x={400} y={62} size={28} fill="#166534" outline="#fff">Good morning!</Txt>}
          <rect x={12} y={12} width={196} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={110} y={36} size={17}>{state === 'tun' ? 'Dry ball (a tun)' : 'Awake and wet'}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [dried.has('dry') || !wet, place === 'space' && state === 'tun', woke],
      controls: (
        <>
          <SimAction onClick={() => { if (wet) playTap(); else playSpark(); if (wet) addDried('dry'); setWet((w) => !w); }}>{wet ? '☀️ Dry it out' : '💧 Add water'}</SimAction>
          <SimChoices
            label="Where should it go?"
            value={place}
            onChange={go}
            options={[
              { id: 'moss', emoji: '🌿', label: 'Moss home' },
              { id: 'space', emoji: '🚀', label: 'Space' },
              { id: 'freezer', emoji: '🧊', label: 'Freezer' },
            ]}
          />
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------------- skin -- */

export const skinSim: SimDef = {
  lessonId: 'tl-skin',
  title: at('Inside Your Skin', 'Skin Shield Cutaway'),
  intro: at(
    'Ride a new skin cell to the top, then help fix a cut!',
    'Follow one new skin cell on its month-long trip. Then see how a cut opens the door to germs.'
  ),
  missions: [
    at('Ride the gold cell all the way to the top.', 'Follow the gold cell until it flakes off.'),
    at('Make a small cut. What do the germs do?', 'Open a small cut and watch the germs.'),
    at('Wash it and put on a bandage.', 'Clean and cover the cut.'),
  ],
  note: at(
    'Cells are far too tiny to see like this.',
    'A simplified model, hugely magnified. The outer layer replaces itself roughly every month.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'grow' | 'cut'>('grow');
    const [day, setDay] = useState(0);
    const [care, setCare] = useState<'whole' | 'open' | 'covered'>('whole');
    const t = useClock(active);
    const reduced = useReducedMotion();
    const rows = 7;
    const rowH = 27;
    const surface = 116;
    const rise = (day / 28) * rows; // one row about every 4 days
    const flaked = day >= 28;

    const growId = day === 0 ? 'born' : flaked ? 'flake' : day < 14 ? 'rising' : 'flat';
    const growText: Record<string, ReturnType<typeof at>> = {
      born: at('A brand-new gold skin cell was just made at the bottom. Slide the days!', 'New cells are made at the bottom of the outer skin. One is colored gold so you can track it.'),
      rising: at('Newer cells push it up, up, up!', 'New cells keep forming underneath and push it toward the surface.'),
      flat: at('It is getting flat and tough, like a tiny shield.', 'As it rises it flattens, fills with tough keratin, and dies. That makes it part of your shield.'),
      flake: at('It reached the top and flaked off! New skin is already underneath.', 'About a month later it flakes away. You shed tiny flakes like this all day long.'),
    };
    const cutText = {
      whole: at('Your skin is like a wall. The bad germs can’t get in!', 'Unbroken skin: the tough outer cells keep germs out, and friendly bacteria take up the space.'),
      open: at('Uh-oh! The cut is a door, and germs can sneak in. Clean and cover it!', 'A cut breaks the wall, so germs can slip in. White blood cells rush over, but you can help.'),
      covered: at('Good job! Clean and covered. The germs are shut out while the skin heals.', 'Washing rinsed the germs away, and the bandage closes the door while new cells fill the gap.'),
    }[care];

    const cell = (row: number, col: number, gold: boolean) => {
      // row 0 is the surface. Deep cells are round, surface cells are flat.
      const deep = clamp(row / rows, 0, 1);
      const w = 60;
      const x = col * w + (Math.round(row) % 2 ? 30 : 0) - 30;
      const y = surface + row * rowH;
      return (
        <rect
          key={`${row}-${col}`}
          x={x + 2}
          y={y + 2}
          width={w - 4}
          height={rowH - 4}
          rx={lerp(4, 12, deep)}
          fill={gold ? '#FBBF24' : mixHex('#E7B58E', '#F9A8A8', deep)}
          stroke={gold ? '#B45309' : '#C98B62'}
          strokeWidth={gold ? 3.5 : 1.5}
        />
      );
    };
    const frac = rise % 1;
    const goldRow = rows - rise; // starts just in the bottom row, ends above the surface

    const inCut = (x: number, y: number) => care !== 'whole' && Math.abs(x - 320) < lerp(54, 6, (y - surface) / 180);

    return {
      alt: mode === 'grow' ? `A cutaway of skin on day ${day}. ${growText[growId].big}` : `A cutaway of skin. ${cutText.big}`,
      stage: (
        <>
          <rect width={640} height={360} fill="#E0F2FE" />
          <rect y={surface + rows * rowH - 2} width={640} height={70} fill="#F87171" />
          {range(4).map((i) => <path key={i} d={`M${i * 180 - 40} 336 q45 -22 90 0 t90 0`} stroke="#B91C1C" strokeWidth={10} fill="none" />)}
          <Txt x={320} y={352} size={14} fill="#fff">Deeper skin, with blood vessels</Txt>
          {mode === 'grow' ? (
            <>
              <clipPath id="sim-skin">
                <rect y={surface} width={640} height={rows * rowH} />
              </clipPath>
              <g clipPath="url(#sim-skin)">
                <g transform={`translate(0 ${-frac * rowH})`}>
                  {range(rows + 1).map((r) => range(12).map((c) => cell(r, c, false)))}
                </g>
              </g>
              {!flaked && (
                <rect x={292} y={clamp(surface + (goldRow - 1) * rowH + 2, surface, 400)} width={56} height={rowH - 4} rx={lerp(4, 12, goldRow / rows)} fill="#FBBF24" stroke="#B45309" strokeWidth={4} />
              )}
              {flaked && <g transform={`rotate(-18 366 78) translate(0 ${reduced ? 0 : Math.sin(t * 2) * 6})`}><rect x={338} y={68} width={56} height={15} rx={5} fill="#FBBF24" stroke="#B45309" strokeWidth={4} /></g>}
              {range(4).map((i) => <rect key={i} x={70 + i * 150} y={78 + (i % 2) * 14} width={34} height={8} rx={4} fill="#E7B58E" transform={`rotate(${i * 25 - 30} ${87 + i * 150} 84)`} opacity={day > 0 ? 0.8 : 0} />)}
              <rect x={12} y={12} width={150} height={36} rx={18} fill="#fff" opacity={0.95} />
              <Txt x={87} y={36} size={18}>{`Day ${day}`}</Txt>
            </>
          ) : (
            <>
              {range(rows).map((r) => range(12).map((c) => cell(r, c, false)))}
              {care !== 'whole' && <path d={`M262 ${surface - 1} H378 L330 ${surface + 182} H314Z`} fill={care === 'open' ? '#B91C1C' : '#F59E9E'} stroke="#7F1D1D" strokeWidth={3} />}
              {range(9).map((i) => {
                const baseX = 40 + i * 70;
                const wob = Math.sin(t * 1.4 + i) * 8;
                const sneaking = care === 'open' && i >= 3 && i <= 5;
                if (care === 'covered' && i >= 3 && i <= 5) return null;
                const x = sneaking ? 320 + (i - 4) * 18 : baseX + wob;
                const y = sneaking ? surface + 26 + (i - 3) * 38 + Math.sin(t * 2 + i) * 6 : 82 + (i % 3) * 9;
                return <Emoji key={i} x={x} y={y} size={34}>🦠</Emoji>;
              })}
              {care !== 'covered' && range(10).map((i) => { const x = 34 + i * 64; return inCut(x, surface) ? null : <circle key={i} cx={x} cy={surface - 5} r={7} fill="#4ADE80" stroke="#166534" strokeWidth={2} />; })}
              {care === 'open' && [[268, 306], [376, 306]].map(([x, y]) => <g key={x}><circle cx={x + (reduced ? 0 : Math.sin(t * 2) * 6)} cy={y} r={17} fill="#fff" stroke="#818CF8" strokeWidth={3.5} /><circle cx={x + (reduced ? 0 : Math.sin(t * 2) * 6)} cy={y} r={7} fill="#818CF8" /></g>)}
              {care === 'covered' && (
                <g>
                  <rect x={206} y={surface - 26} width={228} height={28} rx={14} fill="#F9C79B" stroke="#C98B62" strokeWidth={3} />
                  <rect x={278} y={surface - 23} width={84} height={22} rx={5} fill="#FEF3E2" />
                </g>
              )}
            </>
          )}
        </>
      ),
      caption: mode === 'grow' ? { id: `grow-${growId}`, text: growText[growId] } : { id: `cut-${care}`, text: cutText },
      checks: [mode === 'grow' && flaked, mode === 'cut' && care === 'open', mode === 'cut' && care === 'covered'],
      controls: (
        <>
          <SimChoices
            label="What do you want to see?"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'grow', emoji: '🧱', label: 'New skin' },
              { id: 'cut', emoji: '🩹', label: 'A small cut' },
            ]}
          />
          {mode === 'grow' ? (
            <SimSlider label="Days" value={day} min={0} max={28} onChange={setDay} display={`Day ${day}`} from="New cell" to="4 weeks" color="#FBBF24" />
          ) : (
            <SimAction onClick={() => { playTap(); setCare((c) => (c === 'whole' ? 'open' : c === 'open' ? 'covered' : 'whole')); }}>
              {care === 'whole' ? '✂️ Make a pretend cut' : care === 'open' ? '🩹 Wash and cover it' : '✨ Healed! Start again'}
            </SimAction>
          )}
        </>
      ),
    };
  },
};

export const TINY_SIMS: SimDef[] = [microbeSim, tardigradeSim, skinSim];

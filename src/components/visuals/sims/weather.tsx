import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playBubblePop, playWhoosh, playZap } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, Person, SimAction, SimChoices, SimSlider, Stars, Sun, Txt, clamp, lerp, mixHex, range, scatter, useClock, usePlayback, type SimDef } from './kit';
import { daylightHours, rainbowTopDeg, risingAirC, seasonOf, thunderSeconds, type Season } from './science';

type Lines = Record<string, AgeText>;

const Cloud: React.FC<{ x: number; y: number; s?: number; color?: string; opacity?: number }> = ({ x, y, s = 1, color = '#fff', opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={opacity}>
    <circle cx={-46} cy={6} r={28} /><circle cx={-12} cy={-14} r={38} /><circle cx={34} cy={-4} r={32} /><circle cx={62} cy={12} r={22} />
    <rect x={-72} y={4} width={154} height={30} rx={15} />
  </g>
);

/* ------------------------------------------------------------ water cycle -- */

// The drop's journey around the picture: sea, up, cloud, down, river, sea.
const TRIP: [number, number][] = [[120, 300], [128, 220], [150, 130], [230, 84], [360, 78], [470, 92], [490, 170], [500, 238], [420, 276], [320, 296], [220, 306], [120, 308]];

export const cycleSim: SimDef = {
  lessonId: 'wx-cycle',
  title: at('Ride a Water Drop!', 'Water Cycle Ride'),
  intro: at(
    'Turn up the Sun, then ride a drop up to the clouds and back!',
    'Water needs energy to start its trip. Turn up the Sun, then follow one drop all the way around.'
  ),
  missions: [
    at('Make the Sun strong. Watch the water float up!', 'Turn the Sun up until lots of water evaporates.'),
    at('Ride the drop up into the cloud.', 'Follow the drop until it condenses into a cloud.'),
    at('Come all the way back to the sea!', 'Finish the trip: rain, river, and back to the sea.'),
  ],
  note: at(
    'A real trip can take days, or many, many years!',
    'You can’t really see water vapor: it’s an invisible gas. A real drop might wait in the ocean for thousands of years, but once it evaporates it usually falls again within a couple of weeks.'
  ),
  useSim: ({ active }) => {
    const [sun, setSun] = useState(1);
    const [step, setStep] = useState(0);
    const t = useClock(active);
    // With no sunshine, the drop can't leave the sea.
    const stuckInSea = sun === 0 && step > 0 && step < TRIP.length - 1;
    const s = sun === 0 ? 0 : step;
    const [dx, dy] = TRIP[s];
    const phase = s === 0 ? 'sea' : s <= 2 ? 'evap' : s <= 5 ? 'cond' : s <= 7 ? 'rain' : s < 11 ? 'river' : 'home';
    const id = stuckInSea || (sun === 0 && step === 0) ? 'no-sun' : phase === 'sea' && sun >= 4 ? 'strong' : phase;
    const text: Lines = {
      'no-sun': at('No sunshine, so the drop stays in the sea. Turn up the Sun!', 'Without heat from the Sun, almost nothing evaporates. Turn it up!'),
      sea: at('Our drop is in the sea. Slide to start the ride!', 'The Sun warms the sea, and a little water evaporates. Follow the drop.'),
      strong: at('Hot, hot! Lots of water is floating up as a gas.', 'A strong Sun means fast evaporation: liquid water becomes water vapor.'),
      evap: at('Up we go! The Sun turned the drop into a gas.', 'Evaporation: the drop is now water vapor, an invisible gas, rising with the warm air.'),
      cond: at('Brr, it’s cold up here! The gas turned into tiny drops: a cloud.', 'Condensation: high up it’s cold, so the vapor turns back into tiny liquid drops. That’s a cloud.'),
      rain: at('Drip, drop! The drops got heavy, so it’s raining.', 'Precipitation: the cloud drops grew too heavy to stay up, so down they come.'),
      river: at('Into the river! It’s running to the sea.', 'Runoff: rain flows downhill in streams and rivers. Some soaks into the ground, too.'),
      home: at('Back in the sea! And around it goes again, forever.', 'Home again! Earth has reused the same water over and over for billions of years.'),
    };
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={mixHex('#64748B', '#BAE6FD', clamp(sun / 3, 0, 1))} />
          <g opacity={0.35 + sun * 0.13}><Sun x={74} y={64} r={20 + sun * 5} /></g>
          <path d="M360 300 L470 150 L540 216 L590 170 L660 250 V360 H360 Z" fill="#65A30D" />
          <path d="M440 191 L470 150 L506 183 L478 186 Z" fill="#fff" />
          <path d="M260 360 Q300 268 400 300 L660 262 V360 Z" fill="#84CC16" />
          <path d="M496 236 Q470 262 420 274 T300 304 L250 312 V326 Q330 318 436 288 Q500 268 512 238 Z" fill="#38BDF8" />
          <path d="M0 290 Q60 282 130 290 T300 306 V360 H0 Z" fill="#0284C7" />
          {range(sun * 5).map((i) => {
            const p = (scatter(i, 1) + t * (0.06 + sun * 0.03)) % 1;
            return <circle key={i} cx={24 + scatter(i, 2) * 210 + Math.sin(p * 9 + i) * 8} cy={290 - p * 190} r={4 + p * 3} fill="#E0F2FE" opacity={0.8 * (1 - p * 0.7)} />;
          })}
          <Cloud x={300} y={84} s={0.62 + sun * 0.09} opacity={sun === 0 ? 0.35 : 0.95} />
          <Cloud x={476} y={82} s={0.75 + sun * 0.08} color={phase === 'rain' ? '#94A3B8' : '#F1F5F9'} opacity={sun === 0 ? 0.35 : 1} />
          {phase === 'rain' && range(18).map((i) => <path key={i} d={`M${428 + scatter(i, 3) * 110} ${112 + ((scatter(i, 4) + t * 0.9) % 1) * 116} l-3 13`} stroke="#0284C7" strokeWidth={4} strokeLinecap="round" />)}
          <path d={`M${TRIP.map(([x, y]) => `${x} ${y}`).join(' L')}`} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="3 11" strokeLinecap="round" opacity={0.75} />
          <g transform={`translate(${dx} ${dy})`} opacity={phase === 'evap' ? 0.72 : 1}>
            <path d="M0 -27 C16 -6 21 3 21 11 A21 21 0 0 1 -21 11 C-21 3 -16 -6 0 -27Z" fill="#2563EB" stroke="#fff" strokeWidth={4} />
            <circle cx={-7} cy={9} r={3.2} fill="#fff" /><circle cx={7} cy={9} r={3.2} fill="#fff" />
            <path d="M-6 17 q6 6 12 0" stroke="#fff" strokeWidth={2.6} fill="none" strokeLinecap="round" />
          </g>
          <rect x={384} y={312} width={244} height={36} rx={18} fill="#fff" opacity={0.94} />
          <Txt x={506} y={336} size={17}>{{ sea: 'In the sea', evap: 'Evaporation', cond: 'Condensation', rain: 'Precipitation', river: 'Runoff', home: 'Back in the sea' }[phase]}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [sun >= 4, sun > 0 && phase === 'cond', sun > 0 && phase === 'home'],
      controls: (
        <>
          <SimSlider label="Sunshine" value={sun} min={0} max={5} onChange={setSun} display={['None', 'Weak', 'Mild', 'Warm', 'Strong', 'Super strong'][sun]} from="None" to="Strong" color="#F59E0B" />
          <SimSlider label="Ride the drop" value={step} min={0} max={11} onChange={setStep} display={`Stop ${s} of 11`} from="The sea" to="All the way around" color="#2563EB" />
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- clouds -- */

const GROUND_C = 24;
const BASE_KM = 1.5;

const Flake: React.FC<{ x: number; y: number; r: number; turn?: number }> = ({ x, y, r, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} stroke="#fff" strokeWidth={Math.max(1.6, r / 11)} strokeLinecap="round">
    {range(6).map((i) => (
      <path key={i} transform={`rotate(${i * 60})`} d={`M0 0 V${-r} M0 ${-r * 0.5} l${r * 0.24} ${-r * 0.2} M0 ${-r * 0.5} l${-r * 0.24} ${-r * 0.2} M0 ${-r * 0.76} l${r * 0.17} ${-r * 0.14} M0 ${-r * 0.76} l${-r * 0.17} ${-r * 0.14}`} />
    ))}
  </g>
);

export const cloudSim: SimDef = {
  lessonId: 'wx-clouds',
  title: at('Make a Cloud!', 'Cloud Factory'),
  intro: at(
    'Lift warm air up high until it makes a cloud. Then make it rain!',
    'Lift a bubble of warm, damp air and watch it cool. Then bump droplets together until they fall.'
  ),
  missions: [
    at('Lift the air until a cloud pops out!', 'Lift the air until a cloud forms.'),
    at('Bump the tiny drops together until it rains.', 'Grow the droplets until they fall as rain.'),
    at('Now make it a cold winter day. What falls?', 'Try it on a freezing day and count a snowflake’s arms.'),
  ],
  note: at(
    'Real cloud drops are much too small to see one by one.',
    'Rising air cools about 10°C per kilometer, and about 6°C per kilometer inside a cloud. Growing a raindrop really takes about a million cloud droplets.'
  ),
  useSim: ({ active }) => {
    const [km2, setKm2] = useState(0); // half kilometers
    const [bumps, setBumps] = useState(0);
    const [day, setDay] = useState<'warm' | 'cold'>('warm');
    const t = useClock(active);
    const km = km2 / 2;
    const cold = day === 'cold';
    const temp = risingAirC(cold ? 2 : GROUND_C, km, BASE_KM);
    const cloudy = km >= BASE_KM;
    const falls = cloudy && bumps >= 5;
    const id = !cloudy ? (km === 0 ? 'ground' : 'rising') : falls ? (cold ? 'snow' : 'rain') : bumps > 0 ? (cold ? 'growing-ice' : 'growing') : 'cloud';
    const text: Lines = {
      ground: at('Warm, damp air by the ground. Lift it up!', 'This bubble of air holds water vapor and specks of dust. Lift it and watch the temperature.'),
      rising: at('Up it goes! The air is getting colder.', `Rising air spreads out and cools. It’s ${Math.round(temp)}°C now. Keep lifting!`),
      cloud: at('Poof! A cloud! Tiny drops stuck to tiny bits of dust.', 'Cold enough! Water vapor condenses on specks of dust and makes tiny droplets. That’s a cloud.'),
      growing: at('The drops bump and join. They’re getting bigger!', 'Droplets collide and merge. They’re still light enough to float. Keep bumping!'),
      'growing-ice': at('The ice crystals are growing bigger and bigger!', 'Water vapor keeps freezing onto the crystals, so they grow. Keep going!'),
      rain: at('Too heavy to float! It’s raining!', 'Now the drops are too heavy for the air to hold up. Rain!'),
      snow: at('Snow! Count the arms on the snowflake. There are six!', 'Snow! Water molecules freeze in a six-sided pattern, so snowflakes have six sides or arms.'),
    };
    const y = lerp(268, 100, km / 3);
    const size = 5 + bumps * 3.2;
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={cold ? '#93C5FD' : '#7DD3FC'} />
          <rect y={312} width={640} height={48} fill={cold ? '#F8FAFC' : '#86EFAC'} />
          {[1, 2, 3].map((k) => <g key={k}><path d={`M40 ${lerp(268, 100, k / 3)} H76`} stroke="#0C4A6E" strokeWidth={3} /><Txt x={82} y={lerp(268, 100, k / 3) + 6} size={15} anchor="start">{`${k} km`}</Txt></g>)}
          <Emoji x={150} y={290} size={56}>{cold ? '⛄' : '🌳'}</Emoji>
          {cloudy ? <Cloud x={300} y={y} s={1.4} color={falls ? '#94A3B8' : '#fff'} /> : <circle cx={300} cy={y} r={42 + km * 9} fill="#FDE68A" opacity={0.6} stroke="#F59E0B" strokeWidth={3} strokeDasharray="7 8" />}
          {falls && range(26).map((i) => {
            const p = (scatter(i, 1) + t * (cold ? 0.18 : 0.7)) % 1;
            const x = 208 + scatter(i, 2) * 210;
            const top = y + 48;
            return cold ? <Flake key={i} x={x + Math.sin(p * 8 + i) * 10} y={lerp(top, 318, p)} r={9} turn={p * 120} /> : <path key={i} d={`M${x} ${lerp(top, 306, p)} v12`} stroke="#1D4ED8" strokeWidth={4} strokeLinecap="round" />;
          })}
          <circle cx={528} cy={150} r={94} fill={cold ? '#1E40AF' : '#E0F2FE'} stroke="#0C4A6E" strokeWidth={6} />
          {!cloudy && range(16).map((i) => <circle key={i} cx={528 + Math.cos(i * 2.4 + t * 0.3) * Math.sqrt((i + 0.5) / 16) * 80} cy={150 + Math.sin(i * 2.4 + t * 0.3) * Math.sqrt((i + 0.5) / 16) * 80} r={3} fill={i % 4 ? '#38BDF8' : '#78350F'} />)}
          {cloudy && !(cold && falls) && range(Math.max(3, 15 - bumps * 2)).map((i, _, all) => {
            const rr = Math.sqrt((i + 0.4) / all.length) * 62;
            const [cx, cy] = [528 + Math.cos(i * 2.4 + bumps + t * 0.2) * rr, 150 + Math.sin(i * 2.4 + bumps + t * 0.2) * rr];
            return cold ? <Flake key={i} x={cx} y={cy} r={size + 3} turn={i * 20} /> : (
              <g key={i}><circle cx={cx} cy={cy} r={size} fill="#38BDF8" stroke="#0369A1" strokeWidth={2} /><circle cx={cx} cy={cy} r={2} fill="#78350F" /></g>
            );
          })}
          {cold && falls && <Flake x={528} y={150} r={76} />}
          <Txt x={528} y={274} size={16}>Zoomed in</Txt>
          <rect x={14} y={14} width={150} height={44} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={89} y={43} size={21}>{`${Math.round(temp)}°C`}</Txt>
        </>
      ),
      caption: { id: `${day}-${id}`, text: text[id] },
      checks: [cloudy, falls && !cold, falls && cold],
      controls: (
        <>
          <div className="space-y-3">
            <SimSlider label="Lift the air" value={km2} min={0} max={6} onChange={(v) => { setKm2(v); if (v < 3) setBumps(0); }} display={`${km} km up`} from="Ground" to="3 km" color="#0EA5E9" />
            <SimAction disabled={!cloudy || falls} onClick={() => { playBubblePop(); setBumps((b) => b + 1); }}>{cold ? '❄️ Grow the crystals' : '💧 Bump the drops!'}</SimAction>
          </div>
          <SimChoices
            label="What kind of day is it?"
            value={day}
            onChange={(v) => { setDay(v); setBumps(0); }}
            options={[
              { id: 'warm', emoji: '🌤️', label: 'Warm day' },
              { id: 'cold', emoji: '🥶', label: 'Freezing day' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- storms -- */

export const stormSim: SimDef = {
  lessonId: 'wx-storms',
  title: at('Flash, Boom, Rainbow!', 'Storm Spotter'),
  intro: at(
    'Make lightning flash, then count until the BOOM!',
    'Set how far away the storm is, then count from flash to boom. After the storm, find the rainbow.'
  ),
  missions: [
    at('Make a flash and wait for the boom!', 'Set off a flash and count until the thunder.'),
    at('Move the storm far away. Is the boom fast or slow?', 'Find how far a storm is when the boom takes 15 seconds.'),
    at('Storm’s over! Find the rainbow.', 'After the storm, turn until you find the rainbow.'),
  ],
  note: at(
    'When you hear thunder, go inside!',
    'The timer runs faster than real life so you don’t have to wait. If you can hear thunder, you’re close enough to be struck: go inside and wait 30 minutes after the last boom.'
  ),
  useSim: ({ age, active }) => {
    const [mode, setMode] = useState<'storm' | 'rainbow'>('storm');
    const [miles, setMiles] = useState(1);
    const [face, setFace] = useState<'sun' | 'rain'>('sun');
    const [sunDeg, setSunDeg] = useState(55);
    const secs = thunderSeconds(miles);
    const wait = usePlayback(1 + miles * 0.7, active);
    const t = useClock(active);
    const count = Math.floor(wait.progress * secs);
    const flash = wait.playing && wait.progress < 0.12;
    const boom = wait.finished;
    const bow = face === 'rain' && rainbowTopDeg(sunDeg) > 0;
    const id = mode === 'storm' ? (wait.playing ? 'counting' : boom ? (miles >= 3 ? 'boom-far' : 'boom-near') : 'waiting') : bow ? 'bow' : face === 'sun' ? 'facing-sun' : 'sun-high';
    const text: Lines = {
      waiting: at('Dark clouds! Tap to make a flash.', 'Inside the cloud, bits of ice bump together and build up electric charge. Set it off!'),
      counting: at('Flash! Count: one, two, three...', 'The light reached you almost at once. The sound is still on its way. Count the seconds!'),
      'boom-near': at('BOOM! That was quick. The storm is very close!', `Boom after ${secs} seconds. ${secs} ÷ 5 = ${miles} mile${miles > 1 ? 's' : ''} away. Way too close: get inside!`),
      'boom-far': at('Boom! It took a long time. The storm is far away, but go inside!', `Boom after ${secs} seconds. ${secs} ÷ 5 = ${miles} miles away. Lightning can still strike that far out, so stay inside.`),
      'facing-sun': at('The Sun is in front of you. Turn around!', 'Rainbows are always opposite the Sun. Put the Sun at your back.'),
      'sun-high': at('Good, the Sun is behind you! But it is too high. Make it lower.', 'Right direction, but the Sun is too high. Rainbows only show when the Sun is lower than about 42° up.'),
      bow: at('A rainbow! The Sun is behind you and the rain is in front.', 'There it is! Sunlight goes into each raindrop, splits into colors, and bounces back to you.'),
    };
    const kidX = 92;
    const stormX = lerp(230, 560, (miles - 1) / 4);
    const stormS = lerp(1.25, 0.72, (miles - 1) / 4);
    const wave = wait.playing || boom ? lerp(stormX, kidX + 20, wait.progress) : stormX;
    const bowH = rainbowTopDeg(sunDeg) * 6;
    return {
      alt: mode === 'storm' ? `A storm ${miles} ${miles === 1 ? 'mile' : 'miles'} away. ${text[id].big}` : text[id].big,
      stage:
        mode === 'storm' ? (
          <>
            <rect width={640} height={360} fill={flash ? '#C7D2FE' : '#334155'} />
            <rect y={302} width={640} height={58} fill="#3F6212" />
            <Cloud x={stormX} y={92} s={stormS} color="#64748B" />
            <Cloud x={stormX + 24} y={78} s={stormS * 0.8} color="#94A3B8" />
            {range(20).map((i) => <path key={i} d={`M${stormX - 70 * stormS + scatter(i, 1) * 150 * stormS} ${130 + ((scatter(i, 2) + t * 0.9) % 1) * 160} l-3 12`} stroke="#93C5FD" strokeWidth={3} strokeLinecap="round" />)}
            {wait.playing && wait.progress < 0.3 && <path d={`M${stormX} 116 l-20 62 h22 l-26 66 h20 l-26 62 l64 -80 h-22 l26 -52 h-22 l16 -58 Z`} fill="#FDE047" stroke="#F59E0B" strokeWidth={3} strokeLinejoin="round" />}
            {wait.playing && range(3).map((i) => <path key={i} d={`M${wave + i * 17} ${196 - i * 11} q-24 ${44 + i * 11} 0 ${88 + i * 22}`} fill="none" stroke="#F9A8D4" strokeWidth={6} strokeLinecap="round" />)}
            <Emoji x={72} y={248} size={132}>🏠</Emoji>
            <path d="M150 326 H590" stroke="#E2E8F0" strokeWidth={3} strokeDasharray="7 7" />
            <Txt x={370} y={350} size={18} fill="#fff">{`${miles} mile${miles > 1 ? 's' : ''}`}</Txt>
            <circle cx={74} cy={74} r={50} fill="#fff" stroke="#F59E0B" strokeWidth={5} />
            <Txt x={74} y={84} size={boom ? 21 : 34}>{boom ? 'BOOM!' : `${count}`}</Txt>
            <Txt x={74} y={146} size={16} fill="#fff">{boom ? `${secs} seconds` : 'seconds'}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={face === 'sun' ? '#BAE6FD' : '#64748B'} />
            <rect y={286} width={640} height={74} fill="#65A30D" />
            {face === 'sun' ? (
              <>
                <Sun x={320} y={lerp(262, 40, sunDeg / 70)} r={34} />
                <Cloud x={110} y={90} s={0.7} />
                <Txt x={150} y={338} size={17} fill="#fff">The Sun is in front of you</Txt>
              </>
            ) : (
              <>
                <Cloud x={150} y={50} s={1.3} color="#475569" /><Cloud x={470} y={44} s={1.4} color="#475569" />
                {bow && ['#8B5CF6', '#3B82F6', '#22C55E', '#FACC15', '#F97316', '#EF4444'].map((c, i) => (
                  <path key={c} d={`M${116 - i * 11} 286 A${204 + i * 11} ${bowH + i * 9} 0 0 1 ${524 + i * 11} 286`} fill="none" stroke={c} strokeWidth={11} opacity={0.85} />
                ))}
                {range(40).map((i) => <path key={i} d={`M${scatter(i, 1) * 640} ${70 + ((scatter(i, 2) + t * 0.8) % 1) * 210} l-2 10`} stroke="#DBEAFE" strokeWidth={2.5} strokeLinecap="round" />)}
                <Txt x={150} y={338} size={17} fill="#fff">The Sun is behind you</Txt>
              </>
            )}
            <Person x={320} y={330} h={96} face="🧑‍🦱" />
          </>
        ),
      caption: { id: `${mode}-${id}`, text: text[id] },
      checks: [mode === 'storm' && boom, mode === 'storm' && boom && (age === 'little' ? miles >= 3 : miles === 3), mode === 'rainbow' && bow],
      controls: (
        <>
          <SimChoices
            label="Pick a part"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'storm', emoji: '⛈️', label: 'Count the storm' },
              { id: 'rainbow', emoji: '🌈', label: 'Find the rainbow' },
            ]}
          />
          {mode === 'storm' ? (
            <div className="space-y-3">
              <SimSlider label="How far away?" value={miles} min={1} max={5} onChange={(v) => { setMiles(v); wait.reset(); }} display={`${miles} mile${miles > 1 ? 's' : ''}`} from="Close" to="Far" color="#6366F1" />
              <SimAction disabled={wait.playing} onClick={() => { playZap(); wait.play(); }}>⚡ Flash!</SimAction>
            </div>
          ) : (
            <div className="space-y-3">
              <SimChoices
                label="Which way do you look?"
                value={face}
                onChange={(v) => { playWhoosh(); setFace(v); }}
                options={[
                  { id: 'sun', emoji: '☀️', label: 'At the sunny side' },
                  { id: 'rain', emoji: '🌧️', label: 'At the rainy side' },
                ]}
              />
              <SimSlider label="How high is the Sun?" value={sunDeg} min={5} max={70} step={5} onChange={setSunDeg} display={`${sunDeg}° up`} from="Low" to="High" color="#F59E0B" />
            </div>
          )}
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------------- seasons -- */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SEASON: Record<Season, { emoji: string; name: string }> = {
  winter: { emoji: '⛄', name: 'Winter' },
  spring: { emoji: '🌷', name: 'Spring' },
  summer: { emoji: '🏖️', name: 'Summer' },
  fall: { emoji: '🍂', name: 'Fall' },
};

export const seasonSim: SimDef = {
  lessonId: 'wx-seasons',
  title: at('Tilt the Seasons & Make Wind', 'Season & Sea Breeze Lab'),
  intro: at(
    'Slide Earth around the Sun and watch summer turn to winter!',
    'Move Earth around the Sun and compare the two halves. Then make the wind blow at the beach.'
  ),
  missions: [
    at('Make it summer here in the north.', 'Find a summer month for the northern half.'),
    at('Now make it summer in Australia!', 'Find a summer month for Australia. What is it like in the north?'),
    at('Go to the beach and make a sea breeze.', 'At the beach, make the wind blow in from the sea.'),
  ],
  note: at(
    'The Sun and Earth are not drawn to size.',
    'Daylight is worked out for 40° north (like Denver) and 34° south (like Sydney). Earth’s path is almost a circle, and Earth is actually closest to the Sun in early January.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'orbit' | 'wind'>('orbit');
    const [month, setMonth] = useState(2);
    const [sunUp, setSunUp] = useState<'day' | 'night' | null>(null);
    const t = useClock(active);
    const north = seasonOf(month, 'north');
    const south = seasonOf(month, 'south');
    // June on the left with the north pole leaning right, toward the Sun; December on the right.
    const a = ((month - 5.7) / 12) * 2 * Math.PI;
    const [ex, ey] = [320 - Math.cos(a) * 208, 140 + Math.sin(a) * 84];
    const dayOfYear = 15 + month * 30.4;
    const light = [daylightHours(40, dayOfYear), daylightHours(-34, dayOfYear)];
    const id = mode === 'orbit' ? `orbit-${north}` : sunUp ? `wind-${sunUp}` : 'wind-none';
    const text: Lines = {
      'orbit-summer': at('Summer in the north! Our half leans toward the Sun.', `${MONTHS[month]}: the northern half leans toward the Sun, with ${Math.round(light[0])} hours of daylight. It’s winter in Australia.`),
      'orbit-winter': at('Winter in the north, and summer in Australia!', `${MONTHS[month]}: the northern half leans away, with only ${Math.round(light[0])} hours of daylight. Australia is having summer!`),
      'orbit-spring': at('Spring in the north! Days are getting longer.', `${MONTHS[month]}: spring in the north and fall in the south.`),
      'orbit-fall': at('Fall in the north! Days are getting shorter.', `${MONTHS[month]}: fall in the north and spring in the south.`),
      'wind-none': at('The beach is still. Pick day or night to make wind!', 'Land heats up and cools down faster than water. Pick a time of day.'),
      'wind-day': at('Hot sand warms the air. The air goes up, and cool sea air blows in!', 'Sea breeze! The land heats faster than the sea, so warm air rises over land and cool sea air slides in to replace it.'),
      'wind-night': at('At night the sand is cool, so the wind blows out to sea.', 'Land breeze! At night the land cools faster than the sea, so the air moves the other way.'),
    };
    const day = sunUp !== 'night';
    // The air loops: up over the warm side, across, down over the cool side, and back along the ground.
    const loop = (p: number): [number, number] => {
      const q = ((p % 1) + 1) % 1;
      const [l, r, top, low] = [150, 500, 96, 246];
      if (q < 0.35) return [lerp(l, r, q / 0.35), low];
      if (q < 0.5) return [r, lerp(low, top, (q - 0.35) / 0.15)];
      if (q < 0.85) return [lerp(r, l, (q - 0.5) / 0.35), top];
      return [l, lerp(top, low, (q - 0.85) / 0.15)];
    };
    return {
      alt: text[id].big,
      stage:
        mode === 'orbit' ? (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars count={44} />
            <ellipse cx={320} cy={140} rx={208} ry={84} fill="none" stroke="#64748B" strokeWidth={2.5} strokeDasharray="6 9" />
            {ey < 140 && <EarthBall x={ex} y={ey} />}
            <Sun x={320} y={140} r={27} />
            {ey >= 140 && <EarthBall x={ex} y={ey} />}
            <rect x={14} y={288} width={300} height={64} rx={20} fill="#1E3A8A" stroke="#60A5FA" strokeWidth={3} />
            <Emoji x={56} y={320} size={42}>{SEASON[north].emoji}</Emoji>
            <Txt x={92} y={315} size={18} anchor="start" fill="#fff">{`North: ${SEASON[north].name}`}</Txt>
            <Txt x={92} y={339} size={15} anchor="start" fill="#BFDBFE">{`${light[0].toFixed(0)} hours of daylight`}</Txt>
            <rect x={326} y={288} width={300} height={64} rx={20} fill="#14532D" stroke="#4ADE80" strokeWidth={3} />
            <Emoji x={368} y={320} size={42}>{SEASON[south].emoji}</Emoji>
            <Txt x={404} y={315} size={18} anchor="start" fill="#fff">{`Australia: ${SEASON[south].name}`}</Txt>
            <Txt x={404} y={339} size={15} anchor="start" fill="#BBF7D0">{`${light[1].toFixed(0)} hours of daylight`}</Txt>
            <Txt x={20} y={34} size={24} anchor="start" fill="#fff">{MONTHS[month]}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={day ? '#BAE6FD' : '#1E1B4B'} />
            {!day && <Stars count={26} />}
            {day ? <Sun x={574} y={48} r={26} /> : <Emoji x={574} y={50} size={54}>🌙</Emoji>}
            <path d="M0 268 H330 V360 H0 Z" fill="#0284C7" />
            <path d="M330 268 Q352 258 380 260 H640 V360 H310 Z" fill={day ? '#FBBF24' : '#A8A29E'} />
            <Emoji x={96} y={258} size={52}>⛵</Emoji>
            <Emoji x={590} y={226} size={84}>🌴</Emoji>
            <Txt x={150} y={330} size={18} fill="#fff">{day ? 'Cooler sea' : 'Warmer sea'}</Txt>
            <Txt x={490} y={330} size={18}>{day ? 'Hot sand' : 'Cool sand'}</Txt>
            {sunUp && range(16).map((i) => {
              const p = i / 16 + t * 0.07;
              const [x, y] = loop(day ? p : -p);
              const [x2, y2] = loop(day ? p + 0.012 : -p - 0.012);
              const deg = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI;
              // Red air is over the warm side, blue air is over the cool side.
              const hot = day ? x > 325 : x < 325;
              return <path key={i} transform={`translate(${x} ${y}) rotate(${deg})`} d="M-15 -8 L13 0 L-15 8 L-8 0 Z" fill={hot ? '#EF4444' : '#2563EB'} stroke="#fff" strokeWidth={2} />;
            })}
            {sunUp && <Txt x={325} y={214} size={21} fill={day ? '#0F172A' : '#fff'}>{day ? 'Sea breeze →' : '← Land breeze'}</Txt>}
          </>
        ),
      caption: { id: mode === 'orbit' ? id : id, text: text[id] },
      checks: [mode === 'orbit' && north === 'summer', mode === 'orbit' && south === 'summer', mode === 'wind' && sunUp === 'day'],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'orbit', emoji: '🌍', label: 'Seasons' },
              { id: 'wind', emoji: '💨', label: 'Beach wind' },
            ]}
          />
          {mode === 'orbit' ? (
            <SimSlider label="Month" value={month} min={0} max={11} onChange={(v) => { playBoneClack(); setMonth(v); }} display={MONTHS[month]} from="January" to="December" color="#6366F1" />
          ) : (
            <SimChoices
              label="What time is it?"
              value={sunUp}
              onChange={(v) => { playWhoosh(); setSunUp(v); }}
              options={[
                { id: 'day', emoji: '☀️', label: 'Sunny day' },
                { id: 'night', emoji: '🌙', label: 'Night' },
              ]}
            />
          )}
        </>
      ),
    };
  },
};

/** Earth with its lean, lit on the side that faces the Sun in the middle of the picture. */
const EarthBall: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const toSun = Math.atan2(140 - y, 320 - x);
  const deg = (toSun * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) scale(0.78)`}>
      <g transform="rotate(23.5)">
        <path d="M0 -62 V62" stroke="#F8FAFC" strokeWidth={4} strokeLinecap="round" />
        <circle r={44} fill="#2563EB" />
        <path d="M-26 -26 q18 -14 34 -4 q6 14 -8 22 q-22 4 -26 -18Z M10 14 q16 -4 18 8 q-8 14 -18 8Z" fill="#22C55E" />
        <path d="M-44 0 H44" stroke="#FDE047" strokeWidth={3} strokeDasharray="5 5" />
        <Emoji x={0} y={-72} size={24}>🐻‍❄️</Emoji>
        <Emoji x={0} y={74} size={24}>🐧</Emoji>
      </g>
      <path transform={`rotate(${deg})`} d="M0 -44 A44 44 0 0 0 0 44 Z" fill="#020617" opacity={0.6} />
      <circle r={44} fill="none" stroke="#93C5FD" strokeWidth={2.5} />
    </g>
  );
};

export const WEATHER_SIMS: SimDef[] = [cycleSim, cloudSim, stormSim, seasonSim];

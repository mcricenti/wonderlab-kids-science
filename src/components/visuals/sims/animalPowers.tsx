import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playSpark, playWhoosh } from '../../../engine/audio';
import {
  Emoji,
  SimAction,
  SimChoices,
  SimSlider,
  Txt,
  clamp,
  mixHex,
  range,
  scatter,
  useClock,
  usePlayback,
  useTried,
  type SimDef,
} from './kit';
import { daylightHours, echoMs } from './science';

/* ------------------------------------------------------------ echolocation -- */

export const echoSim: SimDef = {
  lessonId: 'as-echo',
  title: at('See With Sound!', 'Echolocation Lab'),
  intro: at(
    'Send out a squeak and watch the echo bounce back!',
    'Send a call, watch the echo return, and time it. Then compare air with water.'
  ),
  missions: [
    at('Find something close by. Fast echo!', 'Ping something 3 meters away or closer.'),
    at('Now move it far away. Does the echo take longer?', 'Ping something 15 meters away or farther, and compare the times.'),
    at('Try it with the dolphin in the water.', 'Ping with the dolphin and compare the time in water.'),
  ],
  note: at(
    'Real echoes come back faster than you can blink.',
    'The waves are slowed down about 60 times so you can see them. The times shown are real: sound goes about 343 meters a second in air and 1,500 in seawater.'
  ),
  useSim: ({ active }) => {
    const [who, setWho] = useState<'bat' | 'dolphin'>('bat');
    const [dist, setDist] = useState(8);
    const [heard, addHeard] = useTried<string>();
    const [lastMs, setLastMs] = useState<number | null>(null);
    const medium = who === 'bat' ? 'air' : 'water';
    const ms = echoMs(dist, medium);
    const ping = usePlayback(clamp(ms / 1000 * 60, 0.5, 7), active);
    const t = useClock(active);
    const ax = 92;
    const tx = 150 + (dist / 20) * 430;
    const y = 180;
    const p = ping.progress;
    const out = clamp(p * 2, 0, 1);
    const back = clamp(p * 2 - 1, 0, 1);
    const water = who === 'dolphin';
    const done = ping.finished && ping.runs > 0;
    const near = dist <= 3;
    const far = dist >= 15;

    const id = ping.playing ? 'flying' : done ? `${who}-${near ? 'near' : far ? 'far' : 'mid'}` : `ready-${who}`;
    const shown = ms < 10 ? ms.toFixed(1) : Math.round(ms).toString();
    const text: Record<string, ReturnType<typeof at>> = {
      'ready-bat': at('It is dark! Press Squeak to help the bat find the moth.', 'It is pitch dark. Send a call and wait for its echo to find the moth.'),
      'ready-dolphin': at('The fish is hiding. Press Click!', 'The water is murky. Send a click and listen for the echo.'),
      flying: at('There goes the sound… and here comes the echo!', 'The call travels out, bounces off, and the echo travels back.'),
      'bat-near': at('Found it! The echo came back super fast, so the moth is close.', `Found it! The echo took only ${shown} milliseconds, so the moth is close.`),
      'bat-mid': at('Found it! The echo told the bat where the moth is.', `Found it! The echo took ${shown} milliseconds to go there and back.`),
      'bat-far': at('Found it! The echo took longer, so the moth is far away.', `The echo took ${shown} milliseconds. A longer wait means the moth is farther away.`),
      'dolphin-near': at('Found it! Sound zooms in water, so the echo is super quick.', `Only ${shown} milliseconds! Sound travels more than 4 times faster in water than in air.`),
      'dolphin-mid': at('Found the fish! Sound goes much faster in water.', `Just ${shown} milliseconds. In air, the same trip would take ${Math.round(echoMs(dist, 'air'))}.`),
      'dolphin-far': at('Found the fish, even far away! Sound goes much faster in water.', `Just ${shown} milliseconds for a far target. In air it would take ${Math.round(echoMs(dist, 'air'))}.`),
    };
    const reveal = done ? 1 : clamp((p - 0.5) * 6, 0, 0.6);

    return {
      alt: `${who === 'bat' ? 'A bat in the dark' : 'A dolphin underwater'} with a target ${dist} meters away${done ? `. The echo took ${shown} milliseconds` : ''}.`,
      stage: (
        <>
          <rect width={640} height={360} fill={water ? '#082F49' : '#0F172A'} />
          {!water && range(26).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={scatter(i, 2) * 130} r={0.8 + scatter(i, 3)} fill="#fff" opacity={0.6} />)}
          {!water && [40, 250, 420, 610].map((x, i) => <path key={x} d={`M${x} 360 V${250 + i * 8} m0 20 l-24 -30 m24 46 l26 -34`} stroke="#1E293B" strokeWidth={12} strokeLinecap="round" fill="none" />)}
          {water && range(12).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={360 - ((scatter(i, 2) * 360 + t * 18) % 360)} r={2 + scatter(i, 3) * 4} fill="#fff" opacity={0.2} />)}
          {water && <path d="M0 330 q100 -20 200 0 t200 0 t240 0 V360 H0Z" fill="#164E63" />}
          {ping.runs > 0 && p < 0.5 &&
            range(4).map((i) => {
              const r = (tx - ax) * out - i * 15;
              return r > 14 ? <path key={i} d={`M${ax + r * Math.cos(0.42)} ${y - r * Math.sin(0.42)} A${r} ${r} 0 0 1 ${ax + r * Math.cos(0.42)} ${y + r * Math.sin(0.42)}`} stroke="#FDE047" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.95 - i * 0.2} /> : null;
            })}
          {ping.runs > 0 && p >= 0.5 && !done &&
            range(3).map((i) => {
              const r = (tx - ax) * back - i * 15;
              return r > 14 ? <path key={i} d={`M${tx - r * Math.cos(0.36)} ${y - r * Math.sin(0.36)} A${r} ${r} 0 0 0 ${tx - r * Math.cos(0.36)} ${y + r * Math.sin(0.36)}`} stroke="#22D3EE" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.9 - i * 0.25} /> : null;
            })}
          <Emoji x={ax - 28} y={y + Math.sin(t * 5) * (water ? 3 : 6)} size={82} flip={water}>{who === 'bat' ? '🦇' : '🐬'}</Emoji>
          <g opacity={0.1 + reveal * 0.9}>
            {done && <circle cx={tx} cy={y} r={34} fill="none" stroke="#FDE047" strokeWidth={4} strokeDasharray="8 7" />}
            <Emoji x={tx} y={y + Math.sin(t * 3) * 3} size={42}>{who === 'bat' ? '🦋' : '🐟'}</Emoji>
          </g>
          <line x1={ax} x2={tx} y1={264} y2={264} stroke="#fff" strokeWidth={3} />
          <path d={`M${ax} 256 V272 M${tx} 256 V272`} stroke="#fff" strokeWidth={3} />
          <Txt x={(ax + tx) / 2} y={290} size={18} fill="#fff">{`${dist} meters`}</Txt>
          <rect x={414} y={12} width={214} height={48} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={521} y={43} size={19}>{done ? `Echo: ${shown} ms` : ping.playing ? 'Listening…' : 'Echo time: ?'}</Txt>
          {lastMs !== null && <Txt x={521} y={80} size={14} fill="#CBD5E1">{`Last time: ${lastMs < 10 ? lastMs.toFixed(1) : Math.round(lastMs)} ms`}</Txt>}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [done && near, done && far, heard.has('dolphin') && done && who === 'dolphin'],
      controls: (
        <>
          <SimChoices
            label="Who is listening?"
            value={who}
            onChange={(w) => { setWho(w); ping.reset(); }}
            options={[
              { id: 'bat', emoji: '🦇', label: 'Bat in the air' },
              { id: 'dolphin', emoji: '🐬', label: 'Dolphin in water' },
            ]}
          />
          <div className="space-y-3">
            <SimSlider label={who === 'bat' ? 'How far is the moth?' : 'How far is the fish?'} value={dist} min={1} max={20} onChange={(d) => { setDist(d); ping.reset(); }} display={`${dist} m`} from="Close" to="Far" color="#FDE047" />
            <SimAction disabled={ping.playing} onClick={() => { playSpark(); if (ping.finished) setLastMs(ms); addHeard(who); ping.play(); }}>{who === 'bat' ? '📣 Squeak!' : '📣 Click!'}</SimAction>
          </div>
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------ super senses -- */

type Goggles = 'human' | 'bee' | 'shark' | 'snake';

export const sensesSim: SimDef = {
  lessonId: 'as-senses',
  title: at('Super Sense Goggles', 'Animal Sense Goggles'),
  intro: at(
    'Put on animal goggles and find what people can’t see!',
    'The same evening scene, sensed four ways. Switch goggles to find three hidden things.'
  ),
  missions: [
    at('Wear bee goggles. Find the flower’s secret pattern!', 'Use a bee’s ultraviolet vision to find the flower’s nectar guide.'),
    at('Wear shark goggles. Find the fish under the sand!', 'Use a shark’s electric sense to find the buried fish.'),
    at('Wear snake goggles. Find the warm mouse!', 'Use a pit viper’s heat sense to find the hidden mouse.'),
  ],
  note: at(
    'We made up these colors. Nobody knows just how it looks to an animal!',
    'We can’t see ultraviolet, electricity, or body heat, so these colors stand in for them. No one knows exactly what the world feels like to these animals.'
  ),
  useSim: ({ active }) => {
    const [goggles, setGoggles] = useState<Goggles>('human');
    const t = useClock(active);
    const pulse = 0.5 + 0.5 * Math.sin(t * 3);
    const look = {
      human: { sky: '#1E3A5F', far: '#14532D', land: '#166534', water: '#0E5A7F', sand: '#A68A5B', bush: '#14532D' },
      bee: { sky: '#4C1D95', far: '#3B0764', land: '#4A3A78', water: '#312E81', sand: '#8B7BB0', bush: '#3B2A6B' },
      shark: { sky: '#0F172A', far: '#111827', land: '#1F2937', water: '#0B2536', sand: '#33475B', bush: '#111827' },
      snake: { sky: '#1E1B4B', far: '#23205A', land: '#312E81', water: '#172554', sand: '#3B3785', bush: '#262262' },
    }[goggles];
    const text: Record<Goggles, ReturnType<typeof at>> = {
      human: at('This is what you see. Three things are hiding! Try some goggles.', 'Human eyes: a plain yellow flower, an empty sandy bottom, a dark bush. Three things are hidden from you.'),
      bee: at('Bee goggles! The flower has a secret bullseye that says "food here!"', 'Ultraviolet vision: a dark bullseye appears on the flower. It works like a landing sign, guiding bees to the nectar.'),
      shark: at('Shark goggles! You can feel a buzz. A fish is hiding under the sand!', 'Electric sense: every living animal’s muscles give off faint electricity. A shark’s snout picks up the buried fish.'),
      snake: at('Snake goggles! Something warm is glowing in the bush. It is a mouse!', 'Heat sense: pits on a pit viper’s face detect warmth, so the mouse’s warm body stands out from the cool bush.'),
    };
    const petals = 14;
    return {
      alt: text[goggles].big,
      stage: (
        <>
          <rect width={640} height={360} fill={look.sky} />
          {goggles === 'human' && <circle cx={560} cy={52} r={22} fill="#FEF9C3" />}
          <path d="M0 150 q90 -50 190 -20 t210 -10 t240 0 V240 H0Z" fill={look.far} />
          <path d="M0 176 H372 Q396 190 398 214 L404 360 H0Z" fill={look.land} />
          <path d="M372 176 H640 V360 H404 L398 214 Q396 190 372 176Z" fill={look.water} />
          <path d="M401 292 q80 -14 130 0 t109 -6 V360 H404Z" fill={look.sand} />
          {goggles === 'human' && <path d="M410 194 q20 -8 40 0 t40 0 M500 214 q20 -8 40 0 t40 0" stroke="#7DD3FC" strokeWidth={3} fill="none" opacity={0.5} />}
          {/* flower */}
          <path d="M120 342 V244 M120 300 q-28 -6 -36 -26 M120 312 q26 -4 34 -26" stroke={goggles === 'human' ? '#4ADE80' : mixHex(look.land, '#ffffff', 0.25)} strokeWidth={7} fill="none" strokeLinecap="round" />
          <g transform="translate(120 206)">
            {range(petals).map((i) => (
              <g key={i} transform={`rotate(${(i / petals) * 360})`}>
                <ellipse cx={0} cy={-40} rx={12} ry={32} fill={{ human: '#FACC15', bee: '#F5D0FE', shark: '#374151', snake: '#4338CA' }[goggles]} stroke={goggles === 'human' ? '#CA8A04' : 'none'} strokeWidth={1.5} />
                {goggles === 'bee' && <ellipse cx={0} cy={-25} rx={9} ry={17} fill="#6B21A8" />}
              </g>
            ))}
            <circle r={17} fill={{ human: '#A16207', bee: '#2E1065', shark: '#1F2937', snake: '#3730A3' }[goggles]} />
            {goggles === 'bee' && <circle r={84 + pulse * 6} fill="none" stroke="#F0ABFC" strokeWidth={4} strokeDasharray="10 9" />}
          </g>
          {goggles === 'bee' && <Emoji x={214 + Math.sin(t * 4) * 7} y={126 + Math.cos(t * 5) * 6} size={40}>🐝</Emoji>}
          {/* bush and mouse */}
          {goggles === 'snake' && (
            <g transform="translate(300 292)">
              {[40, 29, 18].map((r, i) => <ellipse key={r} rx={r * 1.35} ry={r} fill={['#DC2626', '#F97316', '#FDE047'][i]} opacity={i === 0 ? 0.6 + pulse * 0.25 : 0.95} />)}
              <circle cx={36} cy={-14} r={13} fill="#F97316" />
              <circle cx={46} cy={-28} r={8} fill="#DC2626" />
              <path d="M-48 8 q-22 4 -30 -10" stroke="#7C3AED" strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          )}
          {range(24).map((i) => {
            const a = scatter(i, 1) * Math.PI * 2;
            return <circle key={i} cx={300 + Math.cos(a) * scatter(i, 2) * 66} cy={288 + Math.sin(a) * scatter(i, 3) * 44} r={13 + scatter(i, 4) * 13} fill={i % 2 ? look.bush : mixHex(look.bush, '#ffffff', 0.09)} opacity={goggles === 'snake' ? 0.07 : 1} />;
          })}
          {/* buried fish */}
          {goggles === 'shark' && (
            <g transform="translate(524 324)">
              {[70, 50, 30].map((r, i) => <ellipse key={r} rx={r + pulse * 8} ry={(r + pulse * 8) * 0.5} fill="none" stroke="#22D3EE" strokeWidth={4} opacity={0.35 + i * 0.25} />)}
              <path d="M-26 0 q22 -18 44 0 l14 -10 v20 l-14 -10 q-22 18 -44 0z" fill="#67E8F9" />
            </g>
          )}
          {goggles === 'shark' && <Emoji x={562 - Math.sin(t) * 12} y={232} size={66}>🦈</Emoji>}
          {goggles === 'snake' && <Emoji x={410} y={334} size={54} flip>🐍</Emoji>}
          <rect x={210} y={12} width={220} height={38} rx={19} fill="#fff" opacity={0.95} />
          <Txt x={320} y={38} size={18}>{{ human: 'Your eyes', bee: 'Bee goggles', shark: 'Shark goggles', snake: 'Snake goggles' }[goggles]}</Txt>
        </>
      ),
      caption: { id: goggles, text: text[goggles] },
      checks: [goggles === 'bee', goggles === 'shark', goggles === 'snake'],
      controls: (
        <div className="md:col-span-2">
          <SimChoices
            label="Pick your goggles"
            value={goggles}
            onChange={setGoggles}
            options={[
              { id: 'human', emoji: '👀', label: 'My eyes' },
              { id: 'bee', emoji: '🐝', label: 'Bee' },
              { id: 'shark', emoji: '🦈', label: 'Shark' },
              { id: 'snake', emoji: '🐍', label: 'Pit viper' },
            ]}
          />
        </div>
      ),
    };
  },
};

/* --------------------------------------------------------------- migration -- */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

type Traveler = 'tern' | 'monarch' | 'humpback';

/** Typical latitude at the middle of each month, January first. */
const ROUTES: Record<Traveler, { emoji: string; label: string; lat: number[]; x: (lat: number, southbound: boolean) => number }> = {
  tern: { emoji: '🕊️', label: 'Arctic tern', lat: [-68, -68, -55, -10, 45, 70, 72, 55, 10, -30, -58, -66], x: (lat, south) => 330 + (south ? 34 : -34) * Math.cos((lat * Math.PI) / 160) },
  monarch: { emoji: '🦋', label: 'Monarch butterfly', lat: [19.5, 19.5, 24, 31, 38, 43, 45, 45, 39, 29, 20, 19.5], x: (lat, south) => 188 + (lat - 19) * 1.6 + (south ? 8 : -8) },
  humpback: { emoji: '🐋', label: 'Humpback whale', lat: [21, 21, 23, 34, 48, 57, 58, 58, 57, 52, 40, 27], x: (lat, south) => 84 + (lat - 20) * 0.5 + (south ? 8 : -8) },
};

export const migrateSim: SimDef = {
  lessonId: 'as-migrate',
  title: at('Follow the Travelers!', 'Year-Long Migration Tracker'),
  intro: at(
    'Pick an animal, slide through the months, and watch it travel!',
    'Pick a traveler and move through the year. Watch where it goes, and how much daylight it gets.'
  ),
  missions: [
    at('Fly the tern all the way down to Antarctica.', 'Follow the Arctic tern to Antarctica.'),
    at('Bring the tern back up north for summer.', 'Bring the tern back to the Arctic by June or July.'),
    at('Take the butterfly to Mexico for the winter.', 'Follow the monarchs to Mexico for the winter.'),
  ],
  note: at(
    'The map is a simple drawing.',
    'A simplified map with rounded positions. Real terns wander in big loops over the Atlantic, and it takes several generations of monarchs to make the whole round trip.'
  ),
  useSim: ({ active }) => {
    const [who, setWho] = useState<Traveler>('tern');
    const [month, setMonth] = useState(6);
    const [visited, addVisit] = useTried<string>();
    const t = useClock(active);
    const route = ROUTES[who];
    const lat = route.lat[month];
    const next = route.lat[(month + 1) % 12];
    const prev = route.lat[(month + 11) % 12];
    const southbound = next < prev;
    const yLat = (l: number) => 180 - (l / 90) * 172;
    const x = route.x(lat, southbound);
    const y = yLat(lat);
    const day = Math.round(daylightHours(lat, 15 + month * 30.4));
    const inSouth = who === 'tern' && lat < -60;
    const inNorth = who === 'tern' && lat > 65;
    const inMexico = who === 'monarch' && lat < 21;
    React.useEffect(() => {
      if (inSouth) {
        const timer = window.setTimeout(() => addVisit('south'), 300);
        return () => window.clearTimeout(timer);
      }
    }, [inSouth, addVisit]);

    const id = `${who}-${who === 'tern' ? (inSouth ? 'south' : inNorth ? 'north' : southbound ? 'down' : 'up') : who === 'monarch' ? (inMexico ? 'mexico' : lat >= 43 ? 'summer' : southbound ? 'down' : 'up') : lat < 25 ? 'warm' : lat > 50 ? 'cold' : southbound ? 'down' : 'up'}`;
    const text: Record<string, ReturnType<typeof at>> = {
      'tern-south': at('The tern is by Antarctica! It is summer there now.', 'Near Antarctica for the southern summer, where the Sun hardly sets and the sea is full of food.'),
      'tern-north': at('The tern is up north, raising its babies.', 'In the Arctic for the northern summer, nesting and feeding chicks in nearly nonstop daylight.'),
      'tern-down': at('Flying south, all the way down the Earth!', 'Heading south over the Atlantic as the northern summer ends.'),
      'tern-up': at('Flying north again. What a long trip!', 'Racing back north. A whole year’s trip can be about 70,000 kilometers.'),
      'monarch-mexico': at('Cozy in Mexico! The butterflies snuggle together on the trees.', 'Wintering in Mexico’s mountain forests, clustered on fir trees by the million.'),
      'monarch-summer': at('Summer up north! The butterflies drink from flowers and lay eggs.', 'Summer in the northern United States and southern Canada, laying eggs on milkweed.'),
      'monarch-down': at('Brr, fall is coming. Fly to Mexico!', 'One special long-lived generation flies the whole way south, up to about 4,800 kilometers.'),
      'monarch-up': at('Going north! It takes a few butterfly families to get there.', 'Heading north takes several generations: each lays eggs, and its young carry on.'),
      'humpback-warm': at('Warm water is a good place to have a baby whale!', 'Winter in warm water, such as around Hawaii, where mothers give birth. Adults eat almost nothing here.'),
      'humpback-cold': at('Cold water has lots of food. Yum!', 'Summer in cold water near Alaska, feasting on krill and small fish to build up fat.'),
      'humpback-down': at('Swimming to warm water.', 'Swimming toward warm water, living off stored fat.'),
      'humpback-up': at('Swimming back to the cold water to eat.', 'Heading back to the cold feeding grounds with new calves.'),
    };
    const flip = southbound;

    return {
      alt: `${route.label} in ${MONTHS[month]}, at about ${Math.abs(Math.round(lat))} degrees ${lat >= 0 ? 'north' : 'south'}, with about ${day} hours of daylight.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#38BDF8" />
          <g fill="#86C06C" stroke="#4D7C0F" strokeWidth={2} strokeLinejoin="round">
            {/* North and Central America */}
            <path d={`M70 ${yLat(68)} L150 ${yLat(72)} L240 ${yLat(72)} L262 ${yLat(60)} L236 ${yLat(58)} L250 ${yLat(50)} L280 ${yLat(47)} L250 ${yLat(42)} L232 ${yLat(33)} L228 ${yLat(26)} L216 ${yLat(30)} L190 ${yLat(28)} L186 ${yLat(20)} L206 ${yLat(20)} L212 ${yLat(14)} L236 ${yLat(8)} L222 ${yLat(8)} L178 ${yLat(17)} L156 ${yLat(24)} L134 ${yLat(35)} L128 ${yLat(48)} L100 ${yLat(58)} L62 ${yLat(60)}Z`} />
            {/* South America */}
            <path d={`M232 ${yLat(8)} L270 ${yLat(8)} L316 ${yLat(-7)} L290 ${yLat(-24)} L262 ${yLat(-38)} L248 ${yLat(-54)} L238 ${yLat(-50)} L236 ${yLat(-20)} L216 ${yLat(-5)}Z`} />
            {/* Greenland */}
            <path d={`M282 ${yLat(80)} L346 ${yLat(82)} L336 ${yLat(68)} L304 ${yLat(60)} L292 ${yLat(68)}Z`} fill="#F1F5F9" stroke="#94A3B8" />
            {/* Europe */}
            <path d={`M396 ${yLat(70)} L470 ${yLat(68)} L486 ${yLat(46)} L452 ${yLat(40)} L432 ${yLat(44)} L392 ${yLat(37)} L390 ${yLat(44)} L408 ${yLat(50)} L420 ${yLat(56)} L396 ${yLat(62)}Z`} />
            {/* Africa */}
            <path d={`M386 ${yLat(34)} L430 ${yLat(36)} L476 ${yLat(30)} L506 ${yLat(11)} L486 ${yLat(-4)} L470 ${yLat(-26)} L444 ${yLat(-34)} L432 ${yLat(-18)} L424 ${yLat(3)} L388 ${yLat(6)} L370 ${yLat(16)}Z`} />
          </g>
          <path d={`M0 ${yLat(-70)} q80 -14 160 0 t160 -4 t160 6 t160 -4 V360 H0Z`} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={2} />
          <path d={`M0 0 H640 V${yLat(80)} q-160 14 -320 0 t-320 0Z`} fill="#F8FAFC" opacity={0.85} />
          <line x1={0} x2={500} y1={180} y2={180} stroke="#fff" strokeWidth={2} strokeDasharray="8 8" />
          <Txt x={8} y={175} size={13} fill="#fff" anchor="start" outline="#0369A1">Equator</Txt>
          <Txt x={8} y={20} size={13} anchor="start">Arctic</Txt>
          <Txt x={8} y={350} size={13} anchor="start">Antarctica</Txt>
          <path
            d={range(13)
              .map((i) => {
                const m = i % 12;
                const l = route.lat[m];
                const s = route.lat[(m + 1) % 12] < route.lat[(m + 11) % 12];
                return `${i ? 'L' : 'M'}${route.x(l, s)} ${yLat(l)}`;
              })
              .join(' ')}
            fill="none"
            stroke="#FDE047"
            strokeWidth={5}
            strokeDasharray="2 10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={x} cy={y} r={23} fill="#fff" stroke="#F59E0B" strokeWidth={4} />
          <Emoji x={x} y={y + Math.sin(t * 3) * 2} size={30} flip={flip}>{route.emoji}</Emoji>

          <rect x={512} width={128} height={360} fill="#0F172A" />
          <rect x={512} width={3} height={360} fill="#fff" />
          <Txt x={577} y={44} size={19} fill="#fff">{MONTHS[month]}</Txt>
          <Txt x={577} y={92} size={14} fill="#93C5FD">Daylight here</Txt>
          <g transform="translate(577 164)">
            <circle r={48} fill="#1E293B" stroke="#475569" strokeWidth={3} />
            {day >= 24 ? (
              <circle r={48} fill="#FBBF24" />
            ) : day > 0 ? (
              <path d={`M0 0 L${48 * Math.sin((-day / 24) * Math.PI)} ${-48 * Math.cos((-day / 24) * Math.PI)} A48 48 0 ${day > 12 ? 1 : 0} 1 ${48 * Math.sin((day / 24) * Math.PI)} ${-48 * Math.cos((day / 24) * Math.PI)}Z`} fill="#FBBF24" />
            ) : null}
          </g>
          <Txt x={577} y={244} size={21} fill="#FDE047">{`${day} hours`}</Txt>
          <Emoji x={577} y={300} size={50}>{day >= 18 ? '☀️' : day >= 10 ? '⛅' : '🌙'}</Emoji>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [inSouth, inNorth && visited.has('south'), inMexico],
      controls: (
        <>
          <SimChoices label="Who is traveling?" value={who} onChange={(w) => { playWhoosh(); setWho(w); }} options={(Object.keys(ROUTES) as Traveler[]).map((k) => ({ id: k, emoji: ROUTES[k].emoji, label: ROUTES[k].label }))} />
          <SimSlider label="Month" value={month} min={0} max={11} onChange={setMonth} display={MONTHS[month]} from="January" to="December" color="#F59E0B" />
        </>
      ),
    };
  },
};

export const POWER_SIMS: SimDef[] = [echoSim, sensesSim, migrateSim];


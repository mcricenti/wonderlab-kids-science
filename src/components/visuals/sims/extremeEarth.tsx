import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playTap, playWhoosh } from '../../../engine/audio';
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
  useReducedMotion,
  type SimDef,
} from './kit';
import { DESERT_LIMIT_MM, RAIN_MM, airFraction, rainSoFar, type RainPlace } from './science';

/* ----------------------------------------------------- thermometer, huddle -- */

const HUDDLE_SPOTS = [
  [0, 0],
  ...range(6).map((i) => [Math.cos((i / 6) * Math.PI * 2) * 52, Math.sin((i / 6) * Math.PI * 2) * 40]),
  ...range(11).map((i) => [Math.cos((i / 11) * Math.PI * 2 + 0.3) * 104, Math.sin((i / 11) * Math.PI * 2 + 0.3) * 80]),
];
/** 0 center, 1 middle ring, 2 windy edge */
const ringOf = (spot: number) => (spot === 0 ? 0 : spot <= 6 ? 1 : 2);

const Penguin: React.FC<{ x: number; y: number; warmth: number; star?: boolean; s?: number }> = ({ x, y, warmth, star, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={27} rx={19} ry={6} fill="#000" opacity={0.15} />
    <ellipse cx={0} cy={0} rx={20} ry={29} fill={star ? '#7C3AED' : '#1E293B'} />
    <ellipse cx={0} cy={6} rx={13} ry={20} fill={mixHex('#BFDBFE', '#FDBA74', warmth)} />
    <circle cx={0} cy={-22} r={12} fill={star ? '#7C3AED' : '#1E293B'} />
    <path d="M-10 -18 q-4 8 2 12 M10 -18 q4 8 -2 12" stroke="#FBBF24" strokeWidth={5} strokeLinecap="round" fill="none" />
    <circle cx={-4} cy={-24} r={2} fill="#fff" />
    <circle cx={4} cy={-24} r={2} fill="#fff" />
    <path d="M-3.5 -20 h7 l-3.5 6z" fill="#F97316" />
  </g>
);

const TEMP_STOPS = [
  { c: -89, id: 'vostok' },
  { c: -60, id: 'polar' },
  { c: -30, id: 'arctic' },
  { c: -10, id: 'freeze' },
  { c: 10, id: 'cool' },
  { c: 20, id: 'room' },
  { c: 40, id: 'hot' },
  { c: 57, id: 'desert' },
  { c: 75, id: 'toohot' },
  { c: 93, id: 'spring' },
] as const;

export const hotColdSim: SimDef = {
  lessonId: 'ex-hotcold',
  title: at('Hot, Cold & Penguin Huddle', 'World Thermometer & Penguin Huddle'),
  intro: at(
    'Slide from freezing to boiling hot, then help the penguins keep warm!',
    'Travel from the coldest air ever measured to a near-boiling spring. Then run a penguin huddle.'
  ),
  missions: [
    at('Go to the coldest place.', 'Find the coldest air ever measured at a weather station.'),
    at('Go to a hot spring where tiny microbes live.', 'Find the temperature where thermophiles thrive.'),
    at('Get the purple penguin into the warm middle.', 'Shuffle the huddle until the purple penguin reaches the center.'),
  ],
  note: at(
    'Water freezes at 0 degrees.',
    'All temperatures are Celsius. 0°C is where water freezes, and 100°C is where it boils at sea level. A real huddle can hold thousands of penguins.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'thermo' | 'huddle'>('thermo');
    const [stop, setStop] = useState(5);
    const [shuffles, setShuffles] = useState(0);
    const t = useClock(active);
    const reduced = useReducedMotion();
    const { c, id: place } = TEMP_STOPS[stop];
    const sky = c < 0 ? mixHex('#E0F2FE', '#1E3A8A', -c / 100) : c <= 20 ? mixHex('#E0F2FE', '#BAE6FD', c / 20) : mixHex('#FDE68A', '#F97316', (c - 20) / 90);
    const frozen = c <= 0;
    const f = Math.round((c * 9) / 5 + 32);
    const thermoText: Record<string, ReturnType<typeof at>> = {
      vostok: at('Brrr! The coldest place ever measured: Vostok, in Antarctica!', '−89°C at Vostok Station, Antarctica, in 1983: the coldest air ever measured at a weather station.'),
      polar: at('So cold! Emperor penguins can face cold like this.', '−60°C: Antarctic winter nights. Emperor penguins survive by huddling.'),
      arctic: at('Very cold! Polar bears live where it can be this chilly.', '−30°C: a cold Arctic winter day. Thick fur and fat keep polar bears warm.'),
      freeze: at('It is freezing! The water turned to ice.', '−10°C: below freezing, so the water in the glass is solid ice.'),
      cool: at('A chilly day. You need a jacket!', '10°C: a cool day. The water is liquid again.'),
      room: at('Just right! This is like your room.', '20°C: a comfortable room.'),
      hot: at('Hot! Find some shade and drink water.', '40°C: a dangerously hot day. Drink water and find shade.'),
      desert: at('The hottest air ever! Death Valley got this hot.', '57°C: the hottest air temperature on the official record, in Death Valley, California, in 1913.'),
      toohot: at('Too hot for people, plants, and animals.', '75°C: too hot for any plant or animal to live in, but not for some microbes.'),
      spring: at('A steaming hot spring! Colorful tiny microbes love it here.', '93°C: a Yellowstone hot spring, almost boiling. Heat-loving microbes called thermophiles paint its edges orange and yellow.'),
    };

    // Each shuffle moves every penguin one step along the huddle, so the edge birds work inward.
    const n = HUDDLE_SPOTS.length;
    const spotOf = (p: number) => (((p - shuffles * 4) % n) + n) % n;
    const star = 12; // reaches the center on the third shuffle
    const starRing = ringOf(spotOf(star));

    return {
      alt: mode === 'thermo' ? `A thermometer at ${c} degrees Celsius. ${thermoText[place].big}` : `A huddle of penguins in the snow. The purple penguin is ${['in the warm center', 'in the middle ring', 'on the windy edge'][starRing]}.`,
      stage:
        mode === 'thermo' ? (
          <>
            <rect width={640} height={360} fill={sky} />
            <path d="M150 270 q120 -30 250 -6 t250 -4 V360 H150Z" fill={c < 0 ? '#F8FAFC' : c <= 20 ? '#86EFAC' : c < 75 ? '#E3B778' : '#D6A36A'} />
            {c < -5 && range(26).map((i) => <circle key={i} cx={160 + scatter(i, 1) * 480} cy={reduced ? scatter(i, 2) * 260 : (scatter(i, 2) * 270 + t * (24 + scatter(i, 3) * 30)) % 275} r={2 + scatter(i, 4) * 3} fill="#fff" />)}
            {place === 'spring' && (
              <g>
                <ellipse cx={380} cy={306} rx={180} ry={42} fill="#F97316" />
                <ellipse cx={380} cy={306} rx={158} ry={35} fill="#FBBF24" />
                <ellipse cx={380} cy={306} rx={134} ry={28} fill="#84CC16" />
                <ellipse cx={380} cy={306} rx={112} ry={22} fill="#0EA5E9" />
                {range(5).map((i) => <path key={i} d={`M${310 + i * 36} ${274 + Math.sin(t * 2 + i) * 5} q-14 -26 0 -46 q14 -20 0 -44`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.65} />)}
                <Emoji x={250} y={322} size={28}>🦠</Emoji>
                <Emoji x={516} y={318} size={28}>🦠</Emoji>
              </g>
            )}
            {place === 'vostok' && (
              <g>
                <rect x={280} y={204} width={170} height={66} rx={8} fill="#DC2626" stroke="#7F1D1D" strokeWidth={3} />
                <path d="M272 206 L365 164 L458 206Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={3} />
                <rect x={350} y={228} width={30} height={42} fill="#7F1D1D" />
                <path d="M480 270 V130 M480 134 l44 14 l-44 14Z" stroke="#334155" strokeWidth={5} fill="#38BDF8" />
              </g>
            )}
            {place === 'polar' && [300, 372, 444].map((x, i) => <Penguin key={x} x={x} y={258 + (i % 2) * 12} warmth={0.2} s={1.7} />)}
            {place === 'arctic' && <Emoji x={380} y={236} size={130}>🐻‍❄️</Emoji>}
            {place === 'freeze' && <Emoji x={360} y={222} size={120}>⛄</Emoji>}
            {place === 'cool' && <Person x={360} y={290} h={136} shirt="#7C3AED" />}
            {place === 'room' && <><Emoji x={320} y={200} size={140}>🏡</Emoji><Person x={440} y={294} h={92} /></>}
            {place === 'hot' && <><Emoji x={540} y={70} size={90}>☀️</Emoji><Emoji x={340} y={214} size={120}>⛱️</Emoji></>}
            {place === 'desert' && <><Emoji x={540} y={70} size={100}>☀️</Emoji><path d="M190 276 L280 176 L340 236 L420 150 L520 270Z" fill="#B45309" opacity={0.75} /><Emoji x={270} y={286} size={76}>🌵</Emoji></>}
            {place === 'toohot' && <><Emoji x={540} y={70} size={110}>☀️</Emoji><Emoji x={360} y={236} size={90}>🥵</Emoji></>}
            {/* glass of water */}
            <g transform="translate(588 252)">
              <path d="M-28 -44 H28 L22 40 H-22Z" fill="#fff" opacity={0.5} stroke="#64748B" strokeWidth={3} />
              <path d="M-26 -20 H26 L21 38 H-21Z" fill={frozen ? '#DBEAFE' : '#38BDF8'} />
              {frozen && <path d="M-14 -10 l10 16 l-8 12 M8 -14 l-4 20 l12 12" stroke="#93C5FD" strokeWidth={3} fill="none" />}
              {c >= 75 && range(5).map((i) => <circle key={i} cx={-12 + i * 6} cy={30 - ((t * 24 + i * 13) % 44)} r={3} fill="#fff" />)}
              <Txt x={0} y={64} size={14}>{frozen ? 'Ice' : 'Water'}</Txt>
            </g>
            {/* thermometer */}
            <rect width={150} height={360} fill="#0F172A" />
            <rect x={58} y={24} width={30} height={250} rx={15} fill="#F8FAFC" />
            <rect x={64} y={lerp(268, 34, (c + 95) / 195)} width={18} height={282 - lerp(268, 34, (c + 95) / 195)} fill={c <= 0 ? '#3B82F6' : c < 35 ? '#F59E0B' : '#DC2626'} />
            <circle cx={73} cy={290} r={26} fill={c <= 0 ? '#3B82F6' : c < 35 ? '#F59E0B' : '#DC2626'} stroke="#F8FAFC" strokeWidth={6} />
            {([[100, '100'], [57, '57'], [0, '0'], [-50, '−50'], [-89, '−89']] as const).map(([v, l]) => (
              <g key={l}>
                <line x1={90} x2={102} y1={lerp(268, 34, (v + 95) / 195)} y2={lerp(268, 34, (v + 95) / 195)} stroke="#94A3B8" strokeWidth={3} />
                <Txt x={107} y={lerp(268, 34, (v + 95) / 195) + 5} size={14} anchor="start" fill="#CBD5E1">{`${l}°`}</Txt>
              </g>
            ))}
            <Txt x={73} y={344} size={16} fill="#fff">{`${f}°F`}</Txt>
            <rect x={310} y={14} width={160} height={42} rx={21} fill="#fff" opacity={0.95} />
            <Txt x={390} y={43} size={24}>{`${c < 0 ? '−' : ''}${Math.abs(c)}°C`}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#1E3A8A" />
            <path d="M0 80 q160 -30 320 -10 t320 -10 V360 H0Z" fill="#E0F2FE" />
            <ellipse cx={320} cy={214} rx={96} ry={74} fill="#FB923C" opacity={0.28} />
            <ellipse cx={320} cy={214} rx={52} ry={40} fill="#F97316" opacity={0.35} />
            {range(9).map((i) => <path key={i} d={`M${reduced ? 20 + (i % 3) * 30 : ((scatter(i, 1) * 640 + t * 150) % 760) - 80} ${110 + i * 26} q40 -12 80 0`} stroke="#93C5FD" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />)}
            {range(n)
              .map((p) => ({ p, spot: spotOf(p) }))
              .sort((a, b) => HUDDLE_SPOTS[a.spot][1] - HUDDLE_SPOTS[b.spot][1])
              .map(({ p, spot }) => {
                const [dx, dy] = HUDDLE_SPOTS[spot];
                const ring = ringOf(spot);
                const shiver = ring === 2 && !reduced ? Math.sin(t * 30 + p) * 1.3 : 0;
                return <Penguin key={p} x={320 + dx + shiver} y={210 + dy} warmth={[1, 0.65, 0.05][ring]} star={p === star} />;
              })}
            <Txt x={110} y={46} size={17} fill="#fff">Windy and freezing</Txt>
            <Txt x={320} y={346} size={16} fill="#9A3412">Orange tummies are warm. Blue ones are cold.</Txt>
          </>
        ),
      caption:
        mode === 'thermo'
          ? { id: place, text: thermoText[place] }
          : {
              id: `huddle-${starRing}`,
              text: [
                at('Ahh, so cozy! The purple penguin is in the warm middle. Now it can take turns.', 'Made it to the center, the warmest spot. Next shuffle, it gives another bird a turn.'),
                at('Getting warmer! Keep shuffling.', 'Second ring: neighbors block the wind on every side.'),
                at('The purple penguin is on the cold, windy edge. Press Shuffle!', 'On the edge, the wind steals heat. Shuffle so the birds share the cold spots.'),
              ][starRing],
            },
      checks: [mode === 'thermo' && place === 'vostok', mode === 'thermo' && place === 'spring', mode === 'huddle' && shuffles > 0 && starRing === 0],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'thermo', emoji: '🌡️', label: 'Thermometer' },
              { id: 'huddle', emoji: '🐧', label: 'Penguin huddle' },
            ]}
          />
          {mode === 'thermo' ? (
            <SimSlider label="Temperature" value={stop} min={0} max={TEMP_STOPS.length - 1} onChange={setStop} display={`${c < 0 ? '−' : ''}${Math.abs(c)}°C`} from="🥶 Coldest" to="Hottest 🥵" color={c <= 0 ? '#3B82F6' : '#EF4444'} />
          ) : (
            <SimAction onClick={() => { playTap(); setShuffles((s) => s + 1); }}>🐧 Shuffle the huddle!</SimAction>
          )}
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------------- altitude -- */

const CLIMB_STOPS = [0, 500, 1000, 2000, 3000, 4200, 5500, 7000, 8000, 8849, 10000, 11000];

export const altitudeSim: SimDef = {
  lessonId: 'ex-tallest',
  title: at('Climb Up High!', 'Altitude Climber'),
  intro: at(
    'Fly the balloon up past the mountains. Watch the air get thin!',
    'Rise from the beach to jet height and watch the oxygen in one breath. Then drain the ocean.'
  ),
  missions: [
    at('Go as high as the top of Mount Everest.', 'Reach the height of Everest’s summit and check the oxygen.'),
    at('Go even higher, up where jets fly!', 'Rise to where passenger jets cruise (10,000 meters or more).'),
    at('Drain the ocean to see the hidden mountain!', 'Drain the ocean to see all of Mauna Kea.'),
  ],
  note: at(
    'The mountains are drawn skinny so they all fit.',
    'Heights are to scale, but widths are squeezed. Mauna Kea’s total is measured from its base on the deep, pushed-down seafloor.'
  ),
  useSim: ({ active }) => {
    const [stop, setStop] = useState(0);
    const [ocean, setOcean] = useState<'full' | 'drained'>('full');
    const t = useClock(active);
    const reduced = useReducedMotion();
    const alt = CLIMB_STOPS[stop];
    const air = airFraction(alt);
    const drained = ocean === 'drained';
    // 12,000 m up and 6,000 m down fit in the picture.
    const px = 336 / 18000;
    const sea = 12 + 12000 * px;
    const y = (m: number) => sea - m * px;
    const atEverest = alt === 8849;
    const jet = alt >= 10000;
    const id = drained ? 'drained' : atEverest ? 'everest' : jet ? 'jet' : alt === 0 ? 'beach' : alt === 4200 ? 'maunakea' : alt < 4200 ? 'low' : 'high';
    const text: Record<string, ReturnType<typeof at>> = {
      drained: at('Surprise! Mauna Kea goes way down under the sea. It is taller than Everest!', 'With the ocean gone, Mauna Kea stands over 10,000 meters from base to top. Everest is still higher above sea level.'),
      beach: at('At the beach, every breath is full of oxygen.', 'Sea level: a breath here has 100% of its normal oxygen.'),
      low: at('Going up! The air is getting a little thinner.', 'Fewer air molecules press down from above, so the air spreads out.'),
      maunakea: at('This is as high as the top of Mauna Kea in Hawaii.', 'About 4,200 meters: the top of Mauna Kea. Each breath has roughly 60% as much oxygen as at the beach.'),
      high: at('It is hard to breathe up here! The air is thin.', 'Climbers up here breathe fast and move slowly.'),
      everest: at('The top of Everest! Each breath has only a little oxygen.', 'Everest’s summit, 8,849 meters: each breath holds only about a third as much oxygen as at the beach.'),
      jet: at('Way up with the jets! They carry air inside for people to breathe.', 'Jets cruise here. There is so little oxygen that cabins are pumped full of thicker air.'),
    };
    const dots = Math.round(48 * air);

    return {
      alt: drained ? text.drained.big : `A balloon at ${alt.toLocaleString('en-US')} meters. Each breath has about ${Math.round(air * 100)} percent of the oxygen at the beach.`,
      stage: (
        <>
          <defs>
            <linearGradient id="sim-alt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1E3A8A" />
              <stop offset="1" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <rect width={640} height={360} fill="url(#sim-alt)" />
          <rect y={sea} width={470} height={360 - sea} fill={drained ? '#E7D3AE' : '#0369A1'} />
          {/* land for Everest */}
          <path d={`M230 ${y(0)} L262 ${y(2800)} L286 ${y(5200)} L318 ${y(8849)} L346 ${y(6400)} L372 ${y(4800)} L470 ${y(4300)} V360 H220Z`} fill="#64748B" stroke="#CBD5E1" strokeWidth={2} />
          <path d={`M303 ${y(7150)} L318 ${y(8849)} L336 ${y(7300)} L326 ${y(7700)} L317 ${y(7000)}Z`} fill="#fff" />
          {/* Mauna Kea, base about 6,000 m down */}
          <path d={`M22 ${y(-6000)} Q78 ${y(-1400)} 106 ${y(4200)} Q134 ${y(-1400)} 196 ${y(-6000)}Z`} fill="#78350F" stroke="#FDBA74" strokeWidth={2} />
          {!drained && <rect y={sea} width={228} height={360 - sea} fill="#0369A1" opacity={0.72} />}
          <line x1={0} x2={drained ? 228 : 226} y1={sea} y2={sea} stroke="#fff" strokeWidth={2.5} strokeDasharray="7 7" />
          <Txt x={8} y={sea - 6} size={13} anchor="start" outline="#fff">Sea level</Txt>
          <Txt x={106} y={y(4200) - 9} size={14} outline="#fff">Mauna Kea</Txt>
          <Txt x={318} y={y(8849) - 9} size={14} outline="#fff">Everest</Txt>
          {drained && (
            <g>
              <line x1={206} x2={206} y1={y(4200)} y2={y(-6000)} stroke="#DC2626" strokeWidth={4} />
              <path d={`M198 ${y(4200)} h16 M198 ${y(-6000)} h16`} stroke="#DC2626" strokeWidth={4} />
              <Txt x={112} y={340} size={16} fill="#fff" outline="#78350F">Over 10,000 m tall!</Txt>
            </g>
          )}
          <Emoji x={reduced ? 420 : 380 + ((t * 14) % 60)} y={y(11000)} size={34} rotate={45}>✈️</Emoji>
          <g transform={`translate(214 ${Math.max(32, y(alt) - 22) + Math.sin(t * 1.4) * 2})`}>
            <ellipse cx={0} cy={-6} rx={18} ry={21} fill="#EF4444" stroke="#7F1D1D" strokeWidth={2} />
            <path d="M-6 -26 Q-12 -4 -4 14 M6 -26 Q12 -4 4 14" stroke="#FDE68A" strokeWidth={4} fill="none" />
            <path d="M-8 13 L-6 22 M8 13 L6 22" stroke="#7C2D12" strokeWidth={2} />
            <rect x={-8} y={21} width={16} height={10} rx={2} fill="#A16207" />
          </g>

          <rect x={470} width={170} height={360} fill="#0F172A" />
          <rect x={470} width={3} height={360} fill="#fff" />
          <Txt x={556} y={34} size={16} fill="#93C5FD">How high</Txt>
          <Txt x={556} y={60} size={22} fill="#fff">{`${alt.toLocaleString('en-US')} m`}</Txt>
          <Txt x={556} y={100} size={16} fill="#93C5FD">One big breath</Txt>
          <rect x={496} y={112} width={120} height={150} rx={18} fill="#1E293B" stroke="#64748B" strokeWidth={3} />
          {range(dots).map((i) => (
            <circle key={i} cx={508 + ((scatter(i, 1) * 96 + (reduced ? 0 : Math.sin(t * (1 + scatter(i, 5)) + i) * 7) + 96) % 96)} cy={124 + ((scatter(i, 2) * 126 + (reduced ? 0 : Math.cos(t * (1 + scatter(i, 6)) + i) * 7) + 126) % 126)} r={5} fill="#38BDF8" />
          ))}
          <Txt x={556} y={296} size={16} fill="#93C5FD">Oxygen</Txt>
          <Txt x={556} y={328} size={28} fill={air > 0.6 ? '#4ADE80' : air > 0.4 ? '#FBBF24' : '#F87171'}>{`${Math.round(air * 100)}%`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [atEverest, jet, drained],
      controls: (
        <>
          <SimSlider label="Fly up" value={stop} min={0} max={CLIMB_STOPS.length - 1} onChange={(v) => { setStop(v); setOcean('full'); }} display={`${alt.toLocaleString('en-US')} m`} from="🏖️ Beach" to="Jets ✈️" color="#38BDF8" />
          <SimChoices
            label="The ocean"
            value={ocean}
            onChange={(o) => { playWhoosh(false); setOcean(o); }}
            options={[
              { id: 'full', emoji: '🌊', label: 'Full' },
              { id: 'drained', emoji: '🛁', label: 'Drain it!' },
            ]}
          />
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------- rain gauge -- */

const RAIN_PLACES: { id: RainPlace; emoji: string; label: string }[] = [
  { id: 'atacama', emoji: '🏜️', label: 'Atacama Desert' },
  { id: 'antarctica', emoji: '🧊', label: 'Middle of Antarctica' },
  { id: 'newyork', emoji: '🏙️', label: 'New York City' },
  { id: 'mawsynram', emoji: '☔', label: 'Mawsynram, India' },
];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const rainSim: SimDef = {
  lessonId: 'ex-weather',
  title: at('Fill the Rain Tube!', 'Giant Rain Gauge'),
  intro: at(
    'Catch a whole year of rain in a giant tube. Who gets the most?',
    'Collect a year of rain and snow in a giant gauge, and find out which places count as deserts.'
  ),
  missions: [
    at('Fill the tube for a year in rainy Mawsynram!', 'Collect a full year in Mawsynram.'),
    at('Try a whole year in the Atacama Desert.', 'Collect a full year in the Atacama.'),
    at('Find the desert that is made of ice!', 'Show that icy Antarctica counts as a desert.'),
  ],
  note: at(
    'Snow is melted into water before we measure it.',
    'Typical yearly totals, with rounded monthly shares. Snow is counted as melted water. Less than about 250 mm a year makes a desert.'
  ),
  useSim: ({ active }) => {
    const [place, setPlace] = useState<RainPlace>('newyork');
    const [months, setMonths] = useState(0);
    const t = useClock(active);
    const reduced = useReducedMotion();
    const mm = rainSoFar(place, months);
    const total = rainSoFar(place, 12);
    const full = months === 12;
    const desert = total < DESERT_LIMIT_MM;
    const thisMonth = months ? RAIN_MM[place][months - 1] : 0;
    const drops = thisMonth === 0 ? 0 : clamp(Math.round(thisMonth / 28), 1, 70);
    // The tube stands 13 m tall in a 290-unit picture.
    const mpx = 290 / 13;
    const h = (mm / 1000) * mpx;
    const groundY = 326;
    const amount = mm >= 1000 ? `${(mm / 1000).toFixed(1)} meters` : mm >= 100 ? `${Math.round(mm / 10)} cm` : `${mm} mm`;
    const icy = place === 'antarctica';
    const id = months === 0 ? 'ready' : full ? place : `${place}-part`;
    const text: Record<string, ReturnType<typeof at>> = {
      ready: at('Pick a place and slide through the year!', 'Pick a place, then move through the months.'),
      atacama: at('Almost nothing! It is so dry, scientists test Mars robots here.', `A whole year and barely ${mm} millimeters. This desert is so dry that NASA tests Mars rover gear here.`),
      antarctica: at('Hardly any snow falls here. It is a desert made of ice!', `Only about ${mm} millimeters a year. Deserts are about dryness, not heat, so Antarctica is the biggest desert on Earth.`),
      newyork: at('That is about as tall as a kid!', 'About 1.3 meters a year: roughly the height of an eight-year-old. Not a desert!'),
      mawsynram: at('Wow! The rain is taller than a house!', 'Nearly 12 meters in a year, taller than a three-story house. Most of it falls in the summer monsoon.'),
      'atacama-part': at('Still waiting for rain…', 'Month after month with almost no rain at all.'),
      'antarctica-part': at('Just a few tiny snowflakes.', 'A light dusting of snow each month, and it never melts.'),
      'newyork-part': at('Some rain and snow every month.', 'New York gets a fairly even share of rain or snow every month.'),
      'mawsynram-part': thisMonth > 1000 ? at('It is pouring! This is the rainy season.', 'Monsoon! Warm, wet sea air rises over the hills and drops huge amounts of rain.') : at('Get your umbrella ready!', 'It is fairly calm for now. The monsoon brings most of the rain between May and September.'),
    };
    return {
      alt: `${RAIN_PLACES.find((r) => r.id === place)!.label} after ${months} months: ${amount} of water in the tube, next to a house and a kid.`,
      stage: (
        <>
          <rect width={640} height={360} fill={drops > 20 ? '#94A3B8' : icy ? '#DBEAFE' : place === 'atacama' ? '#FED7AA' : '#BAE6FD'} />
          {drops === 0 && place === 'atacama' && <Emoji x={90} y={64} size={76}>☀️</Emoji>}
          {drops > 0 && range(clamp(Math.ceil(drops / 9), 1, 6)).map((i) => <Emoji key={i} x={70 + i * 104} y={34 + (i % 2) * 16} size={70}>☁️</Emoji>)}
          {range(drops).map((i) => {
            const y = 60 + (reduced ? scatter(i, 2) * 250 : (scatter(i, 2) * 260 + t * (icy ? 40 : 260)) % 262);
            const x = scatter(i, 1) * 470;
            return icy ? <circle key={i} cx={x} cy={y} r={4} fill="#fff" stroke="#93C5FD" /> : <path key={i} d={`M${x} ${y} l-3 15`} stroke="#0369A1" strokeWidth={3} strokeLinecap="round" />;
          })}
          <rect y={groundY} width={640} height={34} fill={{ atacama: '#C2703D', antarctica: '#F8FAFC', newyork: '#4ADE80', mawsynram: '#15803D' }[place]} />
          {/* a two-story house is about 8 m tall */}
          <g>
            <rect x={66} y={groundY - 5.6 * mpx} width={118} height={5.6 * mpx} fill="#FDE68A" stroke="#92400E" strokeWidth={3} />
            <path d={`M54 ${groundY - 5.6 * mpx} L125 ${groundY - 8 * mpx} L196 ${groundY - 5.6 * mpx}Z`} fill="#B91C1C" stroke="#7F1D1D" strokeWidth={3} strokeLinejoin="round" />
            {[82, 140].map((x) => <rect key={x} x={x} y={groundY - 5 * mpx} width={28} height={28} fill="#7DD3FC" stroke="#92400E" strokeWidth={2.5} />)}
            <rect x={110} y={groundY - 2.1 * mpx} width={26} height={2.1 * mpx} fill="#92400E" />
            <rect x={148} y={groundY - 2.2 * mpx} width={24} height={24} fill="#7DD3FC" stroke="#92400E" strokeWidth={2.5} />
          </g>
          <Person x={236} y={groundY + 1} h={1.3 * mpx} />
          {/* tube */}
          <rect x={300} y={groundY - 13 * mpx} width={86} height={13 * mpx} rx={8} fill="#fff" opacity={0.4} />
          {h > 0 && <rect x={302} y={groundY - Math.max(1.5, h)} width={82} height={Math.max(1.5, h)} fill="#0284C7" />}
          <rect x={300} y={groundY - 13 * mpx} width={86} height={13 * mpx} rx={8} fill="none" stroke="#334155" strokeWidth={4} />
          {[2, 4, 6, 8, 10, 12].map((m) => (
            <g key={m}>
              <line x1={386} x2={396} y1={groundY - m * mpx} y2={groundY - m * mpx} stroke="#334155" strokeWidth={3} />
              <Txt x={401} y={groundY - m * mpx + 5} size={14} anchor="start">{`${m} m`}</Txt>
            </g>
          ))}
          <rect x={474} width={166} height={360} fill="#0F172A" />
          <rect x={474} width={3} height={360} fill="#fff" />
          <Txt x={558} y={40} size={22} fill="#fff">{months ? SHORT_MONTHS[months - 1] : 'Start'}</Txt>
          <Txt x={558} y={80} size={15} fill="#93C5FD">In the tube</Txt>
          <Txt x={558} y={108} size={21} fill="#38BDF8">{amount}</Txt>
          <Txt x={558} y={146} size={15} fill="#93C5FD">Each month</Txt>
          {RAIN_MM[place].map((v, i) => {
            const bar = v === 0 ? 1 : Math.max(2, (v / 3270) * 96);
            return <rect key={i} x={490 + i * 11.6} y={256 - bar} width={8.6} height={bar} rx={2} fill={i < months ? '#38BDF8' : '#334155'} />;
          })}
          {full && (
            <g>
              <rect x={492} y={282} width={132} height={44} rx={16} fill={desert ? '#F59E0B' : '#22C55E'} />
              <Txt x={558} y={311} size={18} fill="#0F172A">{desert ? 'Desert!' : 'Not a desert'}</Txt>
            </g>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [full && place === 'mawsynram', full && place === 'atacama', full && place === 'antarctica'],
      controls: (
        <>
          <SimChoices label="Where are we?" value={place} onChange={(p) => { setPlace(p); setMonths(0); }} options={RAIN_PLACES} />
          <SimSlider label="Months" value={months} min={0} max={12} onChange={setMonths} display={months ? `${months} ${months === 1 ? 'month' : 'months'}` : 'Start'} from="Start" to="A whole year" color="#0284C7" />
        </>
      ),
    };
  },
};

export const EXTREME_SIMS: SimDef[] = [hotColdSim, altitudeSim, rainSim];

import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playPowerUp, playWhoosh } from '../../../engine/audio';
import {
  Emoji,
  Person,
  SimAction,
  SimChoices,
  SimSlider,
  Stars,
  Sun,
  Txt,
  clamp,
  mixHex,
  range,
  usePlayback,
  useReducedMotion,
  useTried,
  type SimDef,
} from './kit';
import {
  LUNAR_MONTH_DAYS,
  PLANETS,
  jumpHeightCm,
  launchOutcome,
  launchRadius,
  moonLitPath,
  moonPhase,
  type GravityWorld,
  type MoonPhase,
} from './science';

/* ----------------------------------------------------- day, night and year -- */

const clockLabel = (h: number) => {
  const hour = Math.floor(h) % 24;
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve}${h % 1 >= 0.5 ? ':30' : ''} ${hour < 12 ? 'AM' : 'PM'}`;
};

export const sunSim: SimDef = {
  lessonId: 'sp-sun',
  title: at('Spin the Earth!', 'Day, Night & Year Machine'),
  intro: at(
    'You are the little kid standing on Earth. Spin Earth to make day and night!',
    'Spin Earth to change the time where the kid is standing, or send Earth around the Sun for a year.'
  ),
  missions: [
    at('Make it lunchtime, with the Sun up high.', 'Turn the kid to face the Sun at noon.'),
    at('Make it the middle of the night.', 'Turn the kid all the way away from the Sun to midnight.'),
    at('Go all the way around the Sun for a birthday!', 'Switch to the year trip and finish one full orbit.'),
  ],
  note: at(
    'The Sun is really much bigger and much farther away.',
    'Not to scale: the Sun is really about 109 times wider than Earth and very far away. We are looking down on the North Pole.'
  ),
  useSim: () => {
    const [mode, setMode] = useState<'day' | 'year'>('day');
    const [hour, setHour] = useState(8);
    const [day, setDay] = useState(0);
    const onSunSide = hour >= 6 && hour < 18;

    // Seen from above the North Pole, Earth turns counterclockwise. The Sun is on the left.
    const cx = 250;
    const cy = 180;
    const r = 92;
    // Kid's direction from Earth's center: noon points at the Sun (left), 6 PM points down.
    const kidAngle = Math.PI - ((hour - 12) / 24) * 2 * Math.PI;
    const kx = Math.cos(kidAngle);
    const ky = Math.sin(kidAngle);
    const sunHeight = Math.cos(((hour - 12) / 24) * 2 * Math.PI); // 1 at noon, -1 at midnight
    const skyTop = sunHeight > 0 ? mixHex('#FB923C', '#38BDF8', sunHeight * 2) : mixHex('#7C3AED', '#0F172A', -sunHeight * 3);
    const skyLow = sunHeight > 0 ? mixHex('#FDBA74', '#BAE6FD', sunHeight * 2) : mixHex('#FB923C', '#1E293B', -sunHeight * 3);
    // In the sky the Sun rises in the east (left) and sets in the west (right) when we look south.
    const skyX = 532 + ((hour - 12) / 6) * 68;
    const skyY = 250 - sunHeight * 135;

    const dayPart =
      hour >= 11 && hour <= 13
        ? 'noon'
        : hour < 1.5 || hour >= 22.5
          ? 'midnight'
          : hour >= 5 && hour < 7
            ? 'sunrise'
            : hour >= 17 && hour < 19
              ? 'sunset'
              : onSunSide
                ? 'day'
                : 'night';

    const captions = {
      noon: at('Lunchtime! The kid is on the sunny side.', 'Noon: this side of Earth faces the Sun, so the Sun is at its highest in the sky.'),
      midnight: at('Shh, it is the middle of the night. The Sun is on the other side of Earth.', 'Midnight: this side points away from the Sun. The Sun did not turn off. It is shining on the other half of Earth.'),
      sunrise: at('Good morning! Earth is turning the kid toward the Sun.', 'Sunrise: Earth is turning this spot from the dark half into the lit half. The Sun is not moving. We are.'),
      sunset: at('Sunset! Earth is turning the kid away from the Sun.', 'Sunset: Earth is turning this spot out of the lit half and into the shadow.'),
      day: at('It is daytime. Half of Earth is always sunny.', 'Daytime: the half of Earth facing the Sun is always lit, and the kid is in that half.'),
      night: at('It is dark. Now the other side of Earth has day.', 'Night: the kid is in Earth’s shadowed half, while people on the other side have daytime.'),
    };

    const yearDone = day >= 365;
    const orbit = -(day / 365) * 2 * Math.PI;
    const ex = 320 + 220 * Math.cos(orbit);
    const ey = 180 + 128 * Math.sin(orbit);

    return {
      alt:
        mode === 'day'
          ? `The Sun lights the left half of Earth. A kid stands on Earth where it is ${clockLabel(hour)}.`
          : `Earth on its path around the Sun, ${day} days into the year.`,
      stage:
        mode === 'day' ? (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars w={420} />
            <Sun x={0} y={180} r={62} />
            {range(5).map((i) => (
              <line key={i} x1={78} x2={146} y1={100 + i * 40} y2={100 + i * 40} stroke="#FDE68A" strokeWidth={4} strokeLinecap="round" strokeDasharray="10 10" opacity={0.7} />
            ))}
            <g transform={`rotate(${-((hour - 12) / 24) * 360} ${cx} ${cy})`}>
              <circle cx={cx} cy={cy} r={r} fill="#2563EB" />
              <path d={`M${cx - 70} ${cy - 20} q20 -42 62 -36 q30 12 14 38 q-22 14 -38 8 q-26 20 -38 -10z`} fill="#22C55E" />
              <path d={`M${cx + 8} ${cy + 24} q34 -18 54 6 q-4 34 -40 38 q-24 -16 -14 -44z`} fill="#22C55E" />
              <path d={`M${cx + 30} ${cy - 62} q22 8 30 28 q-16 8 -26 -4z`} fill="#22C55E" />
              <circle cx={cx} cy={cy} r={16} fill="#F8FAFC" />
            </g>
            {/* The dark half never moves: it always points away from the Sun. */}
            <path d={`M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z`} fill="#020617" opacity={0.68} />
            <Txt x={cx} y={cy + 6} size={13}>N</Txt>
            <Person x={cx + kx * (r - 2)} y={cy + ky * (r - 2)} h={50} rotate={(kidAngle * 180) / Math.PI + 90} />
            <path d={`M${cx - 34} ${cy + r + 58} q34 16 68 0`} stroke="#93C5FD" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d={`M${cx + 24} ${cy + r + 54} l12 3 l-7 10`} stroke="#93C5FD" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />

            <defs>
              <linearGradient id="sim-kid-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={skyTop} />
                <stop offset="0.75" stopColor={skyLow} />
              </linearGradient>
            </defs>
            <rect x={424} y={0} width={216} height={360} fill="url(#sim-kid-sky)" />
            {sunHeight < 0 && <Stars count={26} x0={430} w={204} />}
            <Sun x={skyX} y={skyY} r={20} />
            <path d="M424 262 q60 -34 120 -10 q50 18 96 -8 V360 H424z" fill={mixHex('#14532D', '#4ADE80', clamp(sunHeight + 0.3, 0, 1))} />
            <Person x={532} y={346} h={92} face={sunHeight < -0.35 ? '😴' : '🧒'} />
            <rect x={424} y={0} width={4} height={360} fill="#fff" />
            <rect x={436} y={12} width={192} height={36} rx={18} fill="#fff" opacity={0.92} />
            <Txt x={532} y={36} size={18}>{`Kid’s sky: ${clockLabel(hour)}`}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars />
            <ellipse cx={320} cy={180} rx={220} ry={128} fill="none" stroke="#64748B" strokeWidth={3} strokeDasharray="6 8" />
            <path
              d={range(Math.max(2, Math.round(day / 5) + 1))
                .map((i) => {
                  const a = orbit * (i / Math.max(1, Math.round(day / 5)));
                  return `${i ? 'L' : 'M'}${320 + 220 * Math.cos(a)} ${180 + 128 * Math.sin(a)}`;
                })
                .join(' ')}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={6}
              strokeLinecap="round"
            />
            <Sun x={320} y={180} r={44} />
            <Emoji x={ex} y={ey} size={52}>🌍</Emoji>
            <Txt x={320} y={352} size={20} fill="#fff">{`Day ${day} of 365`}</Txt>
            {yearDone && <Emoji x={ex - 62} y={ey - 34} size={50}>🎂</Emoji>}
          </>
        ),
      onStagePoint: (x, y) => {
        if (mode === 'day') {
          if (x > 424) return;
          const a = Math.atan2(y - cy, x - cx);
          const h = (((Math.PI - a) / (2 * Math.PI)) * 24 + 12 + 48) % 24;
          setHour(Math.min(23.5, Math.round(h * 2) / 2));
        } else {
          const a = Math.atan2((y - 180) / 128, (x - 320) / 220);
          setDay(Math.round((((-a + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * 365));
        }
      },
      caption:
        mode === 'day'
          ? { id: dayPart, text: captions[dayPart] }
          : {
              id: yearDone ? 'year-done' : day > 170 && day < 195 ? 'half-year' : 'year',
              text: yearDone
                ? at('Happy birthday! One trip around the Sun is one year.', 'One full orbit: about 365 days, or one year. Your age counts how many times you have done this!')
                : day > 170 && day < 195
                  ? at('Halfway around the Sun. That is half a year!', 'Halfway: about 183 days, or six months. While it travels, Earth also spins once every day.')
                  : at('Earth is traveling around the Sun.', 'Earth orbits the Sun while it spins. One orbit takes about 365 spins.'),
            },
      checks: [mode === 'day' && dayPart === 'noon', mode === 'day' && dayPart === 'midnight', mode === 'year' && yearDone],
      controls: (
        <>
          <SimChoices
            label="What should Earth do?"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'day', emoji: '🔄', label: 'Spin (a day)' },
              { id: 'year', emoji: '☀️', label: 'Go around the Sun (a year)' },
            ]}
          />
          {mode === 'day' ? (
            <SimSlider label="Spin Earth" value={hour} min={0} max={23.5} step={0.5} onChange={setHour} display={clockLabel(hour)} from="🌙 Midnight" to="Late night 🌙" color="#F59E0B" />
          ) : (
            <SimSlider label="Travel around the Sun" value={day} min={0} max={365} onChange={setDay} display={`Day ${day}`} from="Start" to="🎂 One year" color="#38BDF8" />
          )}
        </>
      ),
    };
  },
};

/* --------------------------------------------------------- planets to scale -- */

const ORBIT_RX = [46, 70, 96, 124, 172, 218, 260, 300];

export const planetsSim: SimDef = {
  lessonId: 'sp-planets',
  title: at('Planet Race & Planet Sizes', 'Orbit Race & Size Scale'),
  intro: at(
    'Start the planet race, then see how big each planet is next to Earth!',
    'Race the planets around the Sun, then put any planet beside Earth at its true size.'
  ),
  missions: [
    at('Race for 1 year. Who goes around the most?', 'Run the race for 1 Earth year and find the planet with the most laps.'),
    at('Keep racing until Jupiter goes around once.', 'Run the race until Jupiter finishes one lap (about 12 Earth years).'),
    at('Put the biggest planet next to Earth.', 'Compare Earth with the largest planet.'),
  ],
  note: at(
    'In the race, the planets are drawn closer together so they all fit.',
    'In the race, distances and sizes are squished to fit, but the speeds are right. In the size view, widths are to scale.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'race' | 'size'>('race');
    const [years, setYears] = useState(0);
    const [running, setRunning] = useState(false);
    const [planetId, setPlanetId] = useState('mars');
    const reduced = useReducedMotion();
    const planet = PLANETS.find((p) => p.id === planetId)!;

    React.useEffect(() => {
      if (!running || !active || mode !== 'race') return;
      let raf = 0;
      let last = performance.now();
      const tick = (now: number) => {
        // The first frame's timestamp can be earlier than the start time, so never step backwards.
        const dt = clamp((now - last) / 1000, 0, 0.1);
        last = now;
        setYears((y) => Math.min(12, y + dt * 0.5));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [running, active, mode]);
    React.useEffect(() => {
      if (years >= 12) setRunning(false);
    }, [years]);

    const laps = (p: (typeof PLANETS)[number]) => Math.floor(years / p.years + 1e-6);
    // Both planets always share one scale; small neighbors get a closer look.
    const earthPx = planet.width < 2 ? 120 : 24;
    const pw = planet.width * earthPx;
    const raceBucket = years >= 11.86 ? 'jupiter' : years >= 1 ? 'one' : years > 0 ? 'go' : 'start';

    const sizeText: Record<string, ReturnType<typeof at>> = {
      mercury: at('Mercury is the smallest planet, smaller than Earth.', 'Mercury is the smallest planet: about 2.6 Mercurys fit across Earth.'),
      venus: at('Venus is almost the same size as Earth!', 'Venus is almost Earth’s twin in size, but its thick clouds make it far hotter.'),
      earth: at('That is Earth next to Earth. Twins!', 'Earth beside Earth: about 12,750 kilometers across.'),
      mars: at('Mars is about half as wide as Earth.', 'Mars is about half as wide as Earth.'),
      jupiter: at('Wow! Jupiter is a giant. Earth looks like a little marble.', 'Jupiter is about 11 times wider than Earth. More than 1,300 Earths could fit inside.'),
      saturn: at('Saturn is a giant too, and it has rings!', 'Saturn is about 9 times wider than Earth, even without its rings.'),
      uranus: at('Uranus is four Earths wide.', 'Uranus is about 4 times wider than Earth, and it is tipped on its side.'),
      neptune: at('Neptune is almost four Earths wide.', 'Neptune is almost 4 times wider than Earth.'),
    };

    return {
      alt:
        mode === 'race'
          ? `Eight planets circling the Sun after ${years.toFixed(1)} Earth years. Mercury has finished ${laps(PLANETS[0])} laps.`
          : `${planet.name} beside Earth, drawn to scale.`,
      stage:
        mode === 'race' ? (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars />
            {ORBIT_RX.map((rx) => (
              <ellipse key={rx} cx={320} cy={172} rx={rx} ry={rx * 0.53} fill="none" stroke="#334155" strokeWidth={2} />
            ))}
            <Sun x={320} y={172} r={18} />
            {PLANETS.map((p, i) => {
              const a = -(years / p.years) * 2 * Math.PI;
              const x = 320 + ORBIT_RX[i] * Math.cos(a);
              const y = 172 + ORBIT_RX[i] * 0.53 * Math.sin(a);
              const pr = 6 + Math.sqrt(p.width) * 3;
              return (
                <g key={p.id}>
                  {p.id === 'saturn' && <ellipse cx={x} cy={y} rx={pr * 1.8} ry={pr * 0.5} fill="none" stroke="#FDE68A" strokeWidth={3} />}
                  <circle cx={x} cy={y} r={pr} fill={p.color} stroke="#fff" strokeWidth={1.5} />
                </g>
              );
            })}
            <rect x={12} y={12} width={150} height={32} rx={16} fill="#fff" opacity={0.92} />
            <Txt x={87} y={34} size={17}>{`${years.toFixed(1)} Earth years`}</Txt>
            <Txt x={320} y={350} size={14} fill="#CBD5E1">
              {`Laps: Mercury ${laps(PLANETS[0])} · Venus ${laps(PLANETS[1])} · Earth ${laps(PLANETS[2])} · Mars ${laps(PLANETS[3])} · Jupiter ${laps(PLANETS[4])}`}
            </Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars />
            <circle cx={110} cy={180} r={earthPx / 2} fill="#3B82F6" stroke="#fff" strokeWidth={1.5} />
            <Txt x={110} y={180 + earthPx / 2 + 28} size={18} fill="#fff">Earth</Txt>
            {planet.id === 'saturn' && (
              <ellipse cx={400} cy={172} rx={(pw / 2) * 2.0} ry={(pw / 2) * 0.42} fill="none" stroke="#FDE68A" strokeWidth={20} opacity={0.75} />
            )}
            <circle cx={400} cy={172} r={pw / 2} fill={planet.color} stroke="#fff" strokeWidth={1.5} />
            {planet.id === 'saturn' && (
              <path d={`M${400 - pw} 172 A${pw} ${pw * 0.21} 0 0 0 ${400 + pw} 172`} fill="none" stroke="#FDE68A" strokeWidth={20} opacity={0.9} />
            )}
            {planet.id === 'jupiter' && (
              <g>
                <path d="M288 118 H512" stroke="#FCD9A8" strokeWidth={16} opacity={0.6} />
                <path d="M271 156 H529" stroke="#92400E" strokeWidth={14} opacity={0.45} />
                <path d="M273 202 H527" stroke="#FCD9A8" strokeWidth={18} opacity={0.6} />
                <path d="M298 246 H502" stroke="#92400E" strokeWidth={12} opacity={0.45} />
                <ellipse cx={456} cy={212} rx={24} ry={13} fill="#B91C1C" opacity={0.85} />
              </g>
            )}
            <Txt x={400} y={346} size={20} fill="#fff">
              {planet.width >= 1.5 ? `${planet.name}: ${Math.round(planet.width)} Earths wide` : planet.name}
            </Txt>
          </>
        ),
      caption:
        mode === 'size'
          ? { id: `size-${planet.id}`, text: sizeText[planet.id] }
          : {
              id: `race-${raceBucket}`,
              text: {
                start: at('Ready, set, go! Press Start the race.', 'Every planet starts lined up. Which will finish a lap first?'),
                go: at('Look at tiny Mercury zoom!', 'Planets near the Sun move faster and have a shorter path.'),
                one: at('One year! Earth went around once. Mercury went around 4 times!', 'After 1 Earth year, Mercury has already finished 4 laps, and Jupiter is barely started.'),
                jupiter: at('Jupiter finally went around once. That took 12 Earth years!', 'Jupiter finishes one lap in about 12 Earth years. Neptune would need about 165!'),
              }[raceBucket],
            },
      checks: [mode === 'race' && years >= 1, mode === 'race' && years >= 11.86, mode === 'size' && planet.id === 'jupiter'],
      controls: (
        <>
          <SimChoices
            label="Pick a view"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'race', emoji: '🏁', label: 'Orbit race' },
              { id: 'size', emoji: '📏', label: 'Planet sizes' },
            ]}
          />
          {mode === 'race' ? (
            <div className="space-y-3">
              <SimAction
                onClick={() => {
                  playWhoosh();
                  if (years >= 12) setYears(0);
                  if (reduced) setYears((y) => Math.min(12, Math.floor(y >= 12 ? 0 : y) + 1));
                  else setRunning((r) => !r);
                }}
              >
                {reduced ? '⏩ Go 1 year' : running ? '⏸️ Pause' : years >= 12 ? '🔁 Race again' : '🚀 Start the race!'}
              </SimAction>
              <SimSlider label="Time" value={Math.round(years * 10) / 10} min={0} max={12} step={0.1} onChange={(v) => { setRunning(false); setYears(v); }} display={`${years.toFixed(1)} years`} from="Start" to="12 years" color="#818CF8" />
            </div>
          ) : (
            <SimChoices
              label="Put a planet next to Earth"
              value={planetId}
              onChange={setPlanetId}
              options={PLANETS.filter((p) => p.id !== 'earth').map((p) => ({
                id: p.id,
                emoji: { mercury: '🪨', venus: '🔥', mars: '🔴', jupiter: '🟠', saturn: '🪐', uranus: '🩵', neptune: '🔵' }[p.id] ?? '🌍',
                label: p.name,
              }))}
            />
          )}
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------- moon phases -- */

const PHASE_NAMES: Record<MoonPhase, string> = {
  new: 'New Moon',
  'waxing-crescent': 'Crescent',
  'first-quarter': 'First Quarter',
  'waxing-gibbous': 'Gibbous',
  full: 'Full Moon',
  'waning-gibbous': 'Gibbous',
  'last-quarter': 'Last Quarter',
  'waning-crescent': 'Crescent',
};

export const moonSim: SimDef = {
  lessonId: 'sp-moon',
  title: at('Moon Shape Maker', 'Moon Phase Maker'),
  intro: at(
    'Slide the Moon around Earth and watch its shape change in the sky!',
    'Move the Moon along its orbit. The left side is a view from space, and the right side is what you see from Earth.'
  ),
  missions: [
    at('Make a big, round full Moon.', 'Find the spot in the orbit that makes a full Moon.'),
    at('Make a half Moon.', 'Make a quarter Moon, when exactly half the face looks lit.'),
    at('Turn on "Line them up", then hide the Sun!', 'Turn on "Line them up", then make a solar eclipse.'),
  ],
  note: at(
    'The Moon is really much farther from Earth.',
    'Not to scale. The Moon’s orbit is tilted, so it usually passes a little above or below the line. That is why we don’t get eclipses every month.'
  ),
  useSim: () => {
    const [day, setDay] = useState(4);
    const [aligned, setAligned] = useState<'off' | 'on'>('off');
    const phase = moonPhase(day);
    const lined = aligned === 'on';
    const solar = lined && phase === 'new';
    const lunar = lined && phase === 'full';
    const cx = 268;
    const cy = 190;
    const orbitR = 118;
    // New Moon sits between Earth and the Sun (left); the Moon then travels counterclockwise.
    const a = Math.PI - (day / LUNAR_MONTH_DAYS) * 2 * Math.PI;
    const mx = cx + orbitR * Math.cos(a);
    const my = cy + orbitR * Math.sin(a);

    const text = solar
      ? at('A solar eclipse! The Moon is right in front of the Sun.', 'Solar eclipse: the Moon lines up exactly between the Sun and Earth and blocks the sunlight. Never look at one without eclipse glasses.')
      : lunar
        ? at('A lunar eclipse! Earth’s shadow makes the Moon look red.', 'Lunar eclipse: Earth’s shadow covers the full Moon. A little sunlight bends through our air and turns it coppery red.')
        : {
            new: at('New Moon. The bright side points away from us, so the Moon looks dark.', 'New Moon: the sunlit half faces away from Earth, so we can’t see it.'),
            'waxing-crescent': at('A crescent! We see a thin slice of the bright side.', 'Waxing crescent: we see just the edge of the sunlit half. "Waxing" means growing.'),
            'first-quarter': at('A half Moon! We see half of the round face lit.', 'First quarter: the Moon is a quarter of the way around, and half of its face looks lit.'),
            'waxing-gibbous': at('Almost full! The bright part is growing.', 'Waxing gibbous: more than half looks lit, and it is still growing.'),
            full: at('Full Moon! We see the whole bright side.', 'Full Moon: Earth is between the Sun and the Moon, so we see the entire sunlit half.'),
            'waning-gibbous': at('Now the bright part is shrinking.', 'Waning gibbous: past full, and the part we see lit is shrinking.'),
            'last-quarter': at('Another half Moon! This time the other side is lit.', 'Last quarter: half the face is lit again, but on the opposite side from first quarter.'),
            'waning-crescent': at('A thin slice again. A new Moon is coming!', 'Waning crescent: a thin sliver is left before the next new Moon.'),
          }[phase];

    return {
      alt: `Day ${day.toFixed(0)} of the Moon’s trip: ${solar ? 'solar eclipse' : lunar ? 'lunar eclipse' : PHASE_NAMES[phase]}.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#0B1026" />
          <Stars w={430} />
          <Sun x={-14} y={cy} r={66} />
          {range(4).map((i) => (
            <line key={i} x1={72} x2={116} y1={cy - 60 + i * 40} y2={cy - 60 + i * 40} stroke="#FDE68A" strokeWidth={4} strokeLinecap="round" strokeDasharray="9 9" opacity={0.7} />
          ))}
          <circle cx={cx} cy={cy} r={orbitR} fill="none" stroke="#475569" strokeWidth={2.5} strokeDasharray="6 8" />
          {solar && <path d={`M${mx} ${my - 14} L${cx} ${cy - 5} L${cx} ${cy + 5} L${mx} ${my + 14}Z`} fill="#000" opacity={0.6} />}
          {lunar && <path d={`M${cx} ${cy - 34} L${cx + 160} ${cy - 24} V${cy + 24} L${cx} ${cy + 34}Z`} fill="#000" opacity={0.6} />}
          <Emoji x={cx} y={cy} size={70}>🌎</Emoji>
          <path d={`M${cx} ${cy - 35} A35 35 0 0 1 ${cx} ${cy + 35}Z`} fill="#020617" opacity={0.5} />
          <line x1={cx + 35 * Math.cos(a)} y1={cy + 35 * Math.sin(a)} x2={mx - 20 * Math.cos(a)} y2={my - 20 * Math.sin(a)} stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="4 6" />
          <circle cx={mx} cy={my} r={17} fill="#334155" />
          <path d={`M${mx} ${my - 17} A17 17 0 0 0 ${mx} ${my + 17}Z`} fill={lunar ? '#B45309' : '#F8FAFC'} />
          <circle cx={mx} cy={my} r={17} fill="none" stroke="#fff" strokeWidth={1.5} />
          <Txt x={cx} y={28} size={17} fill="#CBD5E1">From space</Txt>

          <rect x={430} width={210} height={360} fill={solar ? '#1E293B' : '#111C44'} />
          <rect x={430} width={4} height={360} fill="#fff" />
          <Stars count={24} x0={440} w={194} />
          <Txt x={536} y={28} size={17} fill="#CBD5E1">From Earth</Txt>
          <g transform="translate(536 176)">
            {solar ? (
              <>
                <circle r={96} fill="#FDE68A" opacity={0.18} />
                <circle r={84} fill="#FEF3C7" opacity={0.5} />
                <circle r={70} fill="#020617" />
              </>
            ) : lunar ? (
              <circle r={72} fill="#B45309" />
            ) : (
              <>
                <circle r={72} fill="#1E293B" stroke="#475569" strokeWidth={2} />
                <path d={moonLitPath(day, 72)} fill="#F8FAFC" />
              </>
            )}
            {!solar && (
              <g fill="#64748B" opacity={0.22}>
                <circle cx={-22} cy={-24} r={14} />
                <circle cx={20} cy={6} r={18} />
                <circle cx={-16} cy={32} r={10} />
                <circle cx={34} cy={-32} r={8} />
              </g>
            )}
          </g>
          <Txt x={536} y={298} size={22} fill="#fff">{solar ? 'Solar eclipse!' : lunar ? 'Lunar eclipse!' : PHASE_NAMES[phase]}</Txt>
          <Txt x={536} y={326} size={16} fill="#CBD5E1">{`Day ${Math.round(day)}`}</Txt>
        </>
      ),
      onStagePoint: (x, y) => {
        if (x > 430) return;
        const angle = Math.atan2(y - cy, x - cx);
        const d = (((Math.PI - angle) / (2 * Math.PI)) * LUNAR_MONTH_DAYS + LUNAR_MONTH_DAYS) % LUNAR_MONTH_DAYS;
        setDay(Math.min(29.5, Math.round(d * 2) / 2));
      },
      caption: { id: solar ? 'solar' : lunar ? 'lunar' : phase, text },
      checks: [phase === 'full', phase === 'first-quarter' || phase === 'last-quarter', solar],
      controls: (
        <>
          <SimSlider label="Move the Moon" value={day} min={0} max={29.5} step={0.5} onChange={setDay} display={`Day ${Math.round(day)}`} from="🌑 New" to="New again 🌑" color="#94A3B8" />
          <SimChoices
            label="Line them up for an eclipse?"
            value={aligned}
            onChange={setAligned}
            options={[
              { id: 'off', emoji: '🌙', label: 'Most months' },
              { id: 'on', emoji: '🎯', label: 'Line them up' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------ gravity -- */

const WORLDS: { id: GravityWorld; emoji: string; label: string; ground: string; sky: string }[] = [
  { id: 'moon', emoji: '🌕', label: 'Moon', ground: '#A8A29E', sky: '#020617' },
  { id: 'mars', emoji: '🔴', label: 'Mars', ground: '#B45309', sky: '#FBBF8A' },
  { id: 'earth', emoji: '🌍', label: 'Earth', ground: '#22C55E', sky: '#7DD3FC' },
  { id: 'jupiter', emoji: '🟠', label: 'Jupiter', ground: '#D6A36A', sky: '#FDE4C0' },
];

const SPEEDS = [
  { id: '3', emoji: '🐢', label: 'Slow' },
  { id: '6', emoji: '🏎️', label: 'Fast' },
  { id: '8', emoji: '🚀', label: 'Faster' },
  { id: '12', emoji: '☄️', label: 'Super fast' },
] as const;
type SpeedId = (typeof SPEEDS)[number]['id'];

export const gravitySim: SimDef = {
  lessonId: 'sp-gravity',
  title: at('Jump and Launch!', 'Gravity Jump & Orbit Launcher'),
  intro: at(
    'Jump on different worlds, then shoot a spaceship around Earth!',
    'Test the same jump on four worlds. Then launch a ship sideways and find the speed that makes it fall around Earth.'
  ),
  missions: [
    at('Jump on Earth, then jump on the Moon.', 'Compare the same jump on Earth and on the Moon.'),
    at('Find the world where you can hardly jump.', 'Find the world with the strongest pull.'),
    at('Launch the ship so it keeps going around Earth.', 'Find the launch speed that puts the ship in orbit.'),
  ],
  note: at(
    'Jupiter has no ground to stand on, so we pretend there is a floating floor.',
    'Jupiter has no solid ground, so its jump uses a pretend platform at the cloud tops. The launch hill is drawn far taller than any real mountain, and there is no air in this picture.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'jump' | 'launch'>('jump');
    const [world, setWorld] = useState<GravityWorld>('earth');
    const [speed, setSpeed] = useState<SpeedId>('3');
    const [jumped, addJump] = useTried<GravityWorld>();
    const reduced = useReducedMotion();
    const height = jumpHeightCm(world);
    // A jump's hang time grows as gravity shrinks, so the Moon jump is also slower.
    const jump = usePlayback(clamp((0.5 * height) / 30, 0.45, 3), active);
    const launch = usePlayback(4, active);
    const outcome = launchOutcome(Number(speed));

    const w = WORLDS.find((x) => x.id === world)!;
    const pxPerCm = 1.05;
    const jumpNow = reduced && jump.finished ? 1 : 4 * jump.progress * (1 - jump.progress);
    const feetY = 304 - height * pxPerCm * jumpNow;
    const peakY = 304 - height * pxPerCm;

    const R = 92;
    const R0 = 1.18;
    const cy = 186;
    const cx = 320;
    const point = (theta: number) => {
      const rr = launchRadius(Number(speed), theta) * R0 * R;
      return { rr, x: cx + rr * Math.sin(theta), y: cy - rr * Math.cos(theta) };
    };
    const path: { x: number; y: number }[] = [];
    const maxTheta = outcome === 'orbits' ? 2 * Math.PI : Math.PI;
    for (let i = 0; i <= 160; i++) {
      const p = point((i / 160) * maxTheta);
      if (!Number.isFinite(p.rr) || p.rr > 900) break;
      path.push(p);
      if (p.rr < R - 1) break;
    }
    const shown = path.slice(0, Math.max(1, Math.ceil(path.length * launch.progress)));
    const ship = shown[shown.length - 1];
    const prev = shown[shown.length - 2] ?? { x: ship.x - 1, y: ship.y };
    const heading = (Math.atan2(ship.y - prev.y, ship.x - prev.x) * 180) / Math.PI;

    const jumpText: Record<GravityWorld, ReturnType<typeof at>> = {
      earth: at('On Earth you jump about as high as a ruler is long.', 'Earth: this jump lifts you 30 centimeters before gravity pulls you back.'),
      moon: at('Whee! The Moon’s pull is weak, so you jump super high and float down slowly.', 'Moon: with one sixth of Earth’s gravity, the same push lifts you about 180 centimeters, as high as a tall grown-up.'),
      mars: at('On Mars you jump higher than on Earth!', 'Mars: gravity is a bit more than a third of Earth’s, so you rise almost 80 centimeters.'),
      jupiter: at('Oof! Jupiter pulls so hard you can hardly jump.', 'Jupiter: about 2.5 times Earth’s gravity, so the same push lifts you only about 12 centimeters.'),
    };
    const launchText = {
      falls: at('Splash! Too slow. Gravity pulled the ship back down.', 'Too slow: the ship curves back and hits Earth before it can get around.'),
      orbits: at('It keeps going around! It is falling, but it always misses Earth.', 'Orbit! At about 8 kilometers per second, the ship falls toward Earth, but Earth’s surface curves away just as fast. Astronauts inside fall with it, so they float.'),
      escapes: at('Zoom! Too fast. The ship flew away into space.', 'Faster than about 11 kilometers per second, the ship escapes Earth and never falls back.'),
    };

    return {
      alt:
        mode === 'jump'
          ? `An astronaut on ${w.label}. The best jump here is ${height} centimeters.`
          : `A ship launched sideways at ${speed} kilometers per second${launch.finished ? `: it ${outcome}` : ''}.`,
      stage:
        mode === 'jump' ? (
          <>
            <rect width={640} height={360} fill={w.sky} />
            {world === 'moon' && <Stars />}
            {world === 'moon' && <Emoji x={540} y={70} size={56}>🌎</Emoji>}
            <path d="M0 304 H640 V360 H0Z" fill={w.ground} />
            {world === 'moon' && [90, 230, 470, 590].map((x) => <ellipse key={x} cx={x} cy={330} rx={26} ry={7} fill="#78716C" />)}
            {[50, 100, 150, 200].map((cm) => (
              <g key={cm}>
                <line x1={90} x2={108} y1={304 - cm * pxPerCm} y2={304 - cm * pxPerCm} stroke={world === 'moon' ? '#fff' : '#334155'} strokeWidth={3} />
                <Txt x={80} y={310 - cm * pxPerCm} size={14} anchor="end" fill={world === 'moon' ? '#fff' : '#334155'}>{`${cm} cm`}</Txt>
              </g>
            ))}
            <line x1={108} x2={108} y1={304} y2={84} stroke={world === 'moon' ? '#fff' : '#334155'} strokeWidth={3} />
            {jump.runs > 0 && (jump.finished || jump.progress > 0.5) && (
              <g>
                <line x1={240} x2={400} y1={peakY} y2={peakY} stroke="#F43F5E" strokeWidth={4} strokeDasharray="8 8" />
                <Txt x={408} y={peakY + 6} size={20} anchor="start" fill="#F43F5E" outline="#fff">{`${height} cm`}</Txt>
              </g>
            )}
            <ellipse cx={320} cy={308} rx={34} ry={6} fill="#000" opacity={0.25} />
            <Person x={320} y={feetY + 3} h={96} suit="space" />
            <Txt x={540} y={344} size={22} fill={world === 'mars' ? '#fff' : '#0F172A'}>{w.label}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#0B1026" />
            <Stars />
            <path d={`M${cx - 26} ${cy - R + 6} L${cx} ${cy - R * R0} L${cx + 26} ${cy - R + 6}Z`} fill="#A8A29E" />
            <circle cx={cx} cy={cy} r={R} fill="#2563EB" />
            <path d={`M${cx - 60} ${cy - 30} q30 -40 70 -22 q16 26 -10 40 q-40 16 -60 -18z`} fill="#22C55E" />
            <path d={`M${cx + 6} ${cy + 30} q34 -12 50 8 q-8 30 -36 30 q-20 -14 -14 -38z`} fill="#22C55E" />
            {launch.runs > 0 && (
              <polyline points={shown.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#FDE047" strokeWidth={4} strokeDasharray="4 8" strokeLinecap="round" />
            )}
            {!(launch.finished && outcome === 'escapes') && (
              <g transform={`translate(${launch.runs ? ship.x : cx} ${launch.runs ? ship.y : cy - R * R0}) rotate(${launch.runs ? heading : 0})`}>
                <path d="M-14 -7 L6 -7 L18 0 L6 7 L-14 7Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth={2} />
                <path d="M-14 -7 L-20 -13 V13 L-14 7Z" fill="#EF4444" />
              </g>
            )}
            {launch.finished && outcome === 'falls' && <Emoji x={ship.x} y={ship.y} size={38}>💦</Emoji>}
            {launch.finished && outcome === 'escapes' && <Txt x={560} y={330} size={20} fill="#FDE047">Bye-bye!</Txt>}
            <Txt x={100} y={34} size={18} fill="#fff">{`${speed} km every second`}</Txt>
          </>
        ),
      caption:
        mode === 'jump'
          ? {
              id: jump.finished ? `jump-${world}` : 'jump-ready',
              text: jump.finished ? jumpText[world] : at('Pick a world, then press Jump!', 'Pick a world and press Jump. The astronaut pushes off just as hard every time.'),
            }
          : {
              id: launch.finished ? `launch-${outcome}` : 'launch-ready',
              text: launch.finished
                ? launchText[outcome]
                : at('Pick a speed, then press Launch!', 'Pick a sideways speed and launch. Gravity pulls on the ship the whole way.'),
            },
      checks: [jumped.has('earth') && jumped.has('moon'), jumped.has('jupiter'), mode === 'launch' && launch.finished && outcome === 'orbits'],
      controls: (
        <>
          <SimChoices
            label="Pick a test"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'jump', emoji: '🦘', label: 'Jump test' },
              { id: 'launch', emoji: '🚀', label: 'Launch a ship' },
            ]}
          />
          {mode === 'jump' ? (
            <div className="space-y-3">
              <SimChoices label="Pick a world" value={world} onChange={(id) => { setWorld(id); jump.reset(); }} options={WORLDS} />
              <SimAction disabled={jump.playing} onClick={() => { playWhoosh(); addJump(world); jump.play(); }}>🦘 Jump!</SimAction>
            </div>
          ) : (
            <div className="space-y-3">
              <SimChoices label="How fast?" value={speed} onChange={(id) => { setSpeed(id); launch.reset(); }} options={[...SPEEDS]} />
              <SimAction disabled={launch.playing} onClick={() => { playPowerUp(); launch.play(); }}>🚀 Launch!</SimAction>
            </div>
          )}
        </>
      ),
    };
  },
};

export const SPACE_SIMS: SimDef[] = [sunSim, planetsSim, moonSim, gravitySim];

import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playSpark, playWhoosh } from '../../../engine/audio';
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
import { CHALLENGER_DEEP_M, EVEREST_M, balloonVolume, oceanZone, pressureAtm, sunlightLeft, type OceanZone } from './science';

const Sub: React.FC<{ x: number; y: number; light?: boolean; s?: number }> = ({ x, y, light, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {light && (
      <>
        <defs>
          <linearGradient id="sim-beam">
            <stop offset="0.15" stopColor="#FEF9C3" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FEF9C3" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d="M34 0 L320 -92 V96Z" fill="url(#sim-beam)" />
      </>
    )}
    <rect x={-8} y={-36} width={22} height={16} rx={5} fill="#D97706" />
    <ellipse cx={0} cy={0} rx={46} ry={24} fill="#FBBF24" stroke="#92400E" strokeWidth={2.5} />
    <path d="M-44 0 L-60 -14 V14Z" fill="#D97706" />
    <circle cx={18} cy={-2} r={12} fill="#BAE6FD" stroke="#92400E" strokeWidth={3} />
    <circle cx={-12} cy={-2} r={7} fill="#BAE6FD" stroke="#92400E" strokeWidth={2.5} />
  </g>
);

const Bubbles: React.FC<{ t: number; count?: number; seed?: number }> = ({ t, count = 14, seed = 1 }) => (
  <g fill="#fff" opacity={0.35}>
    {range(count).map((i) => {
      const speed = 14 + scatter(i, seed + 2) * 24;
      const y = 370 - ((scatter(i, seed + 1) * 380 + t * speed) % 380);
      return <circle key={i} cx={scatter(i, seed) * 640 + Math.sin(t + i) * 5} cy={y} r={1.5 + scatter(i, seed + 3) * 3.5} />;
    })}
  </g>
);

/* -------------------------------------------------------------- ocean zones -- */

const ZONE_LABEL: Record<OceanZone, string> = {
  sunlight: 'Sunlight Zone',
  twilight: 'Twilight Zone',
  midnight: 'Midnight Zone',
  abyss: 'The Abyss',
  trench: 'The Trenches',
};

const ZONE_ANIMALS: Record<OceanZone, [string, number, number, number][]> = {
  sunlight: [['🐠', 430, 110, 40], ['🐟', 520, 220, 36], ['🐢', 120, 250, 54], ['🐬', 480, 300, 60]],
  twilight: [['🦑', 460, 120, 50], ['🐋', 130, 280, 76], ['🪼', 540, 250, 44]],
  midnight: [['🪼', 480, 120, 40], ['🦑', 140, 270, 44], ['🐟', 540, 260, 34]],
  abyss: [['🦐', 460, 306, 34], ['🐙', 140, 300, 46], ['🪼', 540, 160, 34]],
  trench: [['🦐', 440, 312, 28], ['🦐', 150, 306, 24], ['🐟', 540, 220, 34]],
};

/** Slider steps spread the shallow zones out so each one is easy to stop in. */
const DIVE_STOPS = [0, 10, 20, 40, 70, 100, 150, 200, 300, 400, 600, 800, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 7000, 8000, 9000, 10000];

export const zonesSim: SimDef = {
  lessonId: 'oc-zones',
  title: at('Dive, Dive, Dive!', 'Deep Dive Submarine'),
  intro: at(
    'Drive the submarine down and watch the light go away!',
    'Take the submarine down through the zones. Watch the sunlight fade and the pressure climb.'
  ),
  missions: [
    at('Find the dim, blue Twilight Zone.', 'Stop in the Twilight Zone (200 to 1,000 meters).'),
    at('Go so deep there is no sunlight at all.', 'Go below 1,000 meters, where no sunlight reaches.'),
    at('Switch on the sub’s light in the dark to see who is there!', 'Below 1,000 meters, turn on the headlight and see what lives there.'),
  ],
  note: at(
    'The animals are not drawn to size.',
    'Animals are not to scale. The dive slider takes bigger steps as you go deeper.'
  ),
  useSim: ({ active }) => {
    const [stop, setStop] = useState(1);
    const [lamp, setLamp] = useState<'off' | 'on'>('off');
    const t = useClock(active);
    const depth = DIVE_STOPS[stop];
    const zone = oceanZone(depth);
    const light = sunlightLeft(depth);
    // Eyes notice dim light well, so the picture fades more slowly than the numbers.
    const glow = clamp(1 + Math.log10(Math.max(light, 1e-6)) / 5, 0, 1);
    const top = mixHex('#020617', '#38BDF8', glow);
    const bottom = mixHex('#010409', '#0369A1', glow);
    const dark = depth >= 1000;
    const lit = lamp === 'on';
    const percent = light >= 0.995 ? '100%' : light >= 0.01 ? `${Math.round(light * 100)}%` : depth < 1000 ? 'a glow' : 'none';

    const text: Record<OceanZone, ReturnType<typeof at>> = {
      sunlight: at('Sunny water! Seaweed grows here and lots of fish live here.', 'Sunlight Zone, 0 to 200 meters: enough light for algae to make food, so most sea life lives here.'),
      twilight: at('It is getting dim and blue. There is not enough light for plants.', 'Twilight Zone, 200 to 1,000 meters: only a faint blue glow is left, too weak for plants to grow.'),
      midnight: lit
        ? at('The light shows who is hiding! Many animals here make their own light.', 'Your headlight is the only light around, except for the animals that make their own.')
        : at('It is totally dark! Try turning on the sub’s light.', 'Midnight Zone, 1,000 to 4,000 meters: no sunlight at all, and the water is close to freezing. Try the headlight.'),
      abyss: at('The deep, cold seafloor. It is always night here.', 'The Abyss, 4,000 to 6,000 meters: cold, dark plains with a crushing weight of water above.'),
      trench: at('A deep, deep crack in the seafloor. Tiny animals still live here!', 'Below 6,000 meters: ocean trenches. Even here, shrimp-like amphipods and snailfish get by.'),
    };

    return {
      alt: `A submarine at ${depth} meters in the ${ZONE_LABEL[zone]}. Sunlight: ${percent}.`,
      stage: (
        <>
          <defs>
            <linearGradient id="sim-ocean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={top} />
              <stop offset="1" stopColor={bottom} />
            </linearGradient>
          </defs>
          <rect width={640} height={360} fill="url(#sim-ocean)" />
          {zone === 'sunlight' && (
            <g fill="#fff" opacity={0.16 * light + 0.05}>
              <path d="M60 0 L150 0 L90 360 L-60 360Z" />
              <path d="M250 0 L320 0 L300 360 L190 360Z" />
              <path d="M430 0 L520 0 L560 360 L440 360Z" />
            </g>
          )}
          {zone === 'sunlight' &&
            [40, 70, 590, 615].map((x, i) => (
              <path key={x} d={`M${x} 360 q-14 -30 0 -56 q14 -28 0 -58`} stroke="#16A34A" strokeWidth={9} fill="none" strokeLinecap="round" transform={`translate(${Math.sin(t + i) * 3} 0)`} />
            ))}
          {(zone === 'abyss' || zone === 'trench') && <path d="M0 330 q80 -18 160 -4 t180 0 t160 -6 t140 6 V360 H0Z" fill="#1E293B" />}
          {zone === 'trench' && <path d="M0 0 L60 130 L40 360 H0Z M640 0 L596 150 L612 360 H640Z" fill="#0F172A" stroke="#334155" strokeWidth={2} />}
          {ZONE_ANIMALS[zone].map(([e, x, y, s], i) => {
            const inBeam = lit && x > 320 && y < 270;
            return (
              <Emoji key={i} x={x + Math.sin(t * 0.7 + i * 2) * 12} y={y + Math.cos(t * 0.5 + i) * 5} size={s} opacity={dark ? (inBeam ? 1 : lit ? 0.4 : 0.09) : 0.45 + glow * 0.55}>
                {e}
              </Emoji>
            );
          })}
          {dark &&
            range(9).map((i) => (
              <circle key={i} cx={40 + scatter(i, 5) * 560} cy={40 + scatter(i, 6) * 290} r={2.6} fill="#22D3EE" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 0.8 + i))} />
            ))}
          <Bubbles t={t} />
          <Sub x={270} y={170 + Math.sin(t) * 4} light={lit} />
          <rect x={12} y={12} width={196} height={62} rx={16} fill="#fff" opacity={0.93} />
          <Txt x={110} y={37} size={18}>{ZONE_LABEL[zone]}</Txt>
          <Txt x={110} y={62} size={18} fill="#0369A1">{`${depth.toLocaleString('en-US')} m deep`}</Txt>
          <rect x={432} y={12} width={196} height={62} rx={16} fill="#fff" opacity={0.93} />
          <Txt x={530} y={37} size={15}>{`☀️ Sunlight: ${percent}`}</Txt>
          <Txt x={530} y={62} size={15}>{`💪 Squeeze: ${Math.round(pressureAtm(depth)).toLocaleString('en-US')}×`}</Txt>
        </>
      ),
      caption: { id: `${zone}${zone === 'midnight' && lit ? '-lit' : ''}`, text: text[zone] },
      checks: [zone === 'twilight', depth > 1000, depth > 1000 && lit],
      controls: (
        <>
          <SimSlider label="Dive down" value={stop} min={0} max={DIVE_STOPS.length - 1} onChange={setStop} display={`${depth.toLocaleString('en-US')} m`} from="🌊 Top" to="Bottom ⚫" color="#0369A1" />
          <SimChoices
            label="Submarine light"
            value={lamp}
            onChange={setLamp}
            options={[
              { id: 'off', emoji: '⚫', label: 'Off' },
              { id: 'on', emoji: '🔦', label: 'On' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------- trench -- */

const DEEP_MARKS: { m: number; emoji: string; label: string }[] = [
  { m: 1000, emoji: '🐋', label: 'Sperm whales hunt' },
  { m: 3800, emoji: '🚢', label: 'Titanic' },
  { m: 8300, emoji: '🐟', label: 'Deepest fish' },
];

export const trenchSim: SimDef = {
  lessonId: 'oc-trench',
  title: at('Ride to the Deepest Spot', 'Challenger Deep Elevator'),
  intro: at(
    'Take the sub to the very bottom. Watch the balloon get squeezed!',
    'Dive the full depth of the trench, watch the pressure shrink a balloon, and see if Mount Everest fits.'
  ),
  missions: [
    at('Go down 10 meters. What happens to the balloon?', 'Stop at 10 meters and see what one extra atmosphere does to the balloon.'),
    at('Touch the very bottom!', 'Reach the bottom of Challenger Deep.'),
    at('Put Mount Everest in the trench.', 'Drop Mount Everest into the trench and see how much water is still above it.'),
  ],
  note: at(
    'The trench is really much, much wider.',
    'Depths are to scale, but the trench is really far wider than it is drawn. The balloon is stretchy and holds the same air all the way down.'
  ),
  useSim: ({ active }) => {
    const stops = [0, 10, 30, 100, 500, 1000, 2000, 3000, 3800, 5000, 6000, 7000, 8300, 9500, CHALLENGER_DEEP_M];
    const [stop, setStop] = useState(0);
    const [everest, setEverest] = useState<'no' | 'yes'>('no');
    const t = useClock(active);
    const depth = stops[stop];
    const top = 34;
    const px = 306 / CHALLENGER_DEEP_M;
    const y = (m: number) => top + m * px;
    const balloonR = 46 * Math.cbrt(balloonVolume(depth));
    const bottom = depth === CHALLENGER_DEEP_M;
    const near = DEEP_MARKS.find((d) => Math.abs(d.m - depth) <= 10);
    const showEverest = everest === 'yes';

    const id = showEverest ? 'everest' : bottom ? 'bottom' : near ? `mark-${near.m}` : depth === 0 ? 'top' : depth === 10 ? 'ten' : depth < 1000 ? 'shallow' : 'deep';
    const text: Record<string, ReturnType<typeof at>> = {
      everest: at('Even Mount Everest fits, and its top is still under the water!', `Everest is about ${EVEREST_M.toLocaleString('en-US')} meters tall. Sitting in the trench, its peak would still have about 2 kilometers of water above it.`),
      bottom: at('You made it! This is the deepest place on Earth.', 'Challenger Deep, about 11,000 meters down. The water pushes over 1,000 times harder than the air does at the beach.'),
      'mark-1000': at('Sperm whales dive this deep to hunt for squid.', 'At 1,000 meters: sperm whales hold their breath and dive this deep, or deeper, to hunt squid.'),
      'mark-3800': at('The sunken ship Titanic rests this deep.', 'The wreck of the Titanic lies about 3,800 meters down in the Atlantic Ocean.'),
      'mark-8300': at('Snailfish swim this deep. No fish has been seen deeper!', 'Snailfish have been filmed more than 8,300 meters down, the deepest fish ever seen.'),
      top: at('You are at the top. The balloon is big and round.', 'At the surface, only air presses on the balloon.'),
      ten: at('Look! The balloon is squeezed to half its size already.', 'Just 10 meters down, the pressure has doubled, so the air in the balloon takes up half the space.'),
      shallow: at('The water squeezes the balloon smaller and smaller.', 'Every 10 meters adds about as much pressure as all the air above us.'),
      deep: at('So much water is pushing! The balloon is tiny now.', `At this depth the squeeze is about ${Math.round(pressureAtm(depth)).toLocaleString('en-US')} times what it is at the surface.`),
    };

    return {
      alt: `A cutaway of the Mariana Trench. The submarine is at ${depth.toLocaleString('en-US')} meters${showEverest ? ', with Mount Everest sitting inside the trench under the water' : ''}.`,
      stage: (
        <>
          <defs>
            <linearGradient id="sim-trench" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#38BDF8" />
              <stop offset="0.12" stopColor="#0369A1" />
              <stop offset="0.4" stopColor="#0B1B3A" />
              <stop offset="1" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width={640} height={360} fill="#BAE6FD" />
          <rect y={top} width={640} height={326} fill="url(#sim-trench)" />
          <path d={`M0 ${y(4800)} L110 ${y(5000)} L170 ${y(7600)} L214 ${y(9900)} L238 ${y(CHALLENGER_DEEP_M)} H312 L336 ${y(9700)} L388 ${y(7300)} L440 ${y(5200)} L470 ${y(5000)} V360 H0Z`} fill="#57534E" stroke="#A8A29E" strokeWidth={2.5} />
          {[0, 2000, 4000, 6000, 8000, 10000].map((m) => (
            <g key={m}>
              <line x1={0} x2={10} y1={y(m)} y2={y(m)} stroke="#fff" strokeWidth={2} />
              <Txt x={14} y={y(m) + (m ? 5 : 14)} size={13} fill="#fff" anchor="start">{m ? `${m.toLocaleString('en-US')} m` : 'Surface'}</Txt>
            </g>
          ))}
          {showEverest && (
            <g>
              <path d={`M182 ${y(CHALLENGER_DEEP_M)} L236 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.6)} L272 ${y(CHALLENGER_DEEP_M - EVEREST_M)} L312 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.55)} L368 ${y(CHALLENGER_DEEP_M)}Z`} fill="#94A3B8" stroke="#E2E8F0" strokeWidth={2} />
              <path d={`M253 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.8)} L272 ${y(CHALLENGER_DEEP_M - EVEREST_M)} L291 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.79)} L280 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.84)} L270 ${y(CHALLENGER_DEEP_M - EVEREST_M * 0.77)}Z`} fill="#fff" />
              <Txt x={276} y={262} size={16} fill="#0F172A">Everest</Txt>
              <line x1={272} x2={272} y1={top + 3} y2={y(CHALLENGER_DEEP_M - EVEREST_M) - 4} stroke="#FDE047" strokeWidth={3} />
              <Txt x={280} y={top + 36} size={14} anchor="start" fill="#FDE047" outline="#0B1B3A">2 km of water</Txt>
            </g>
          )}
          {DEEP_MARKS.map((d) => (
            <g key={d.m}>
              <Emoji x={d.m === 8300 ? 246 : 104} y={y(d.m)} size={26} opacity={showEverest && d.m === 8300 ? 0 : 1}>{d.emoji}</Emoji>
              {d.m !== 8300 && <Txt x={122} y={y(d.m) + 5} size={13} fill="#fff" anchor="start" outline="#0B1B3A">{d.label}</Txt>}
            </g>
          ))}
          <Sub x={depth > 5000 ? 292 : 330} y={y(depth) + (depth === 0 ? 0 : Math.sin(t) * 2) - (bottom ? 9 : 0)} s={0.42} />

          <rect x={470} width={170} height={360} fill="#0F172A" />
          <rect x={470} width={3} height={360} fill="#fff" />
          <Txt x={556} y={30} size={17} fill="#fff">Balloon</Txt>
          <circle cx={556} cy={112} r={46} fill="none" stroke="#64748B" strokeWidth={2} strokeDasharray="5 6" />
          <ellipse cx={556} cy={112} rx={balloonR} ry={balloonR * 1.08} fill="#EF4444" />
          <ellipse cx={556 - balloonR * 0.35} cy={112 - balloonR * 0.4} rx={balloonR * 0.2} ry={balloonR * 0.28} fill="#fff" opacity={0.6} />
          {depth > 0 &&
            range(8).map((i) => {
              const a = (i / 8) * Math.PI * 2;
              const r0 = 70;
              const len = lerp(8, 20, Math.log10(pressureAtm(depth)) / 3);
              return <line key={i} x1={556 + Math.cos(a) * r0} y1={112 + Math.sin(a) * r0} x2={556 + Math.cos(a) * (r0 - len)} y2={112 + Math.sin(a) * (r0 - len)} stroke="#38BDF8" strokeWidth={5} strokeLinecap="round" />;
            })}
          <Txt x={556} y={214} size={16} fill="#93C5FD">Depth</Txt>
          <Txt x={556} y={240} size={22} fill="#fff">{`${depth.toLocaleString('en-US')} m`}</Txt>
          <Txt x={556} y={284} size={16} fill="#93C5FD">Squeeze</Txt>
          <Txt x={556} y={310} size={22} fill="#fff">{`${Math.round(pressureAtm(depth)).toLocaleString('en-US')}× air`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [depth === 10, bottom, showEverest],
      controls: (
        <>
          <SimSlider label="Dive down" value={stop} min={0} max={stops.length - 1} onChange={(v) => { setStop(v); setEverest('no'); }} display={`${depth.toLocaleString('en-US')} m`} from="🌊 Top" to="Bottom 🕳️" color="#0369A1" />
          <SimChoices
            label="Would Mount Everest fit?"
            value={everest}
            onChange={setEverest}
            options={[
              { id: 'no', emoji: '🌊', label: 'Just water' },
              { id: 'yes', emoji: '🏔️', label: 'Drop it in!' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------- bioluminescence -- */

export const glowSim: SimDef = {
  lessonId: 'oc-glow',
  title: at('Glow in the Dark!', 'Living Light Lab'),
  intro: at(
    'Help each animal use its glow to eat, hide, or get away!',
    'Use living light three ways: to lure, to hide, and to escape.'
  ),
  missions: [
    at('Turn on the anglerfish’s light to catch a fish’s eye.', 'Light the anglerfish’s lure and see what swims over.'),
    at('Make the hatchetfish’s tummy glow just right, so the hunter can’t see it.', 'Match the hatchetfish’s belly light to the light from above so its shadow disappears.'),
    at('Help the shrimp get away with a glowing cloud!', 'Help the shrimp escape with a cloud of glowing fluid.'),
  ],
  useSim: ({ active }) => {
    const [who, setWho] = useState<'angler' | 'hatchet' | 'shrimp'>('angler');
    const [lure, setLure] = useState(false);
    const [belly, setBelly] = useState(0);
    const t = useClock(active);
    const swim = usePlayback(2.4, active);
    const squirt = usePlayback(2.2, active);
    const target = 6;
    const hidden = who === 'hatchet' && belly === target;
    const water = '#1E4E79'; // dim blue from above
    const bellyColor = mixHex('#020617', mixHex('#020617', water, 1), belly / target);
    const tooBright = belly > target;
    const lured = lure && swim.finished;
    const away = squirt.finished;

    const text = {
      angler: lured
        ? at('The little fish came to look at the light. Watch out, little fish!', 'It worked. In the dark, the glow looks like something to eat, so curious prey swims right up to the anglerfish’s mouth.')
        : lure
          ? at('Here comes a curious fish!', 'Glowing bacteria living inside the lure make the light.')
          : at('It is dark. Tap the button to light the lure!', 'The lure is dark, so nothing comes near. Switch it on.'),
      hatchet: hidden
        ? at('Hidden! The glow matches the water, so the hunter below can’t see it.', 'Perfect match. The belly light replaces the light the fish blocks, so its shadow disappears. This is called counter-illumination.')
        : tooBright
          ? at('Too bright! Now the hunter can see it shining.', 'Too bright: now the fish glows against the dim water. Turn it down a little.')
          : at('The hunter below sees a dark fish shape. Make the tummy glow more!', 'From below, the fish makes a dark shadow against the light above. Turn up the belly light until it blends in.'),
      shrimp: away
        ? at('Zoom! The shrimp got away while the hunter looked at the glowing cloud.', 'Some deep-sea shrimp squirt glowing fluid. The attacker is startled, and the shrimp darts off into the dark.')
        : at('A hungry fish is coming! Tap to squirt glowing goo.', 'A predator is closing in. Squirt the glowing fluid!'),
    }[who];

    return {
      alt: { angler: `An anglerfish in the dark with its lure ${lure ? 'glowing' : 'off'}.`, hatchet: `A hatchetfish seen from below. ${hidden ? 'It blends in with the water.' : 'Its shape can be seen.'}`, shrimp: `A shrimp and a hungry fish. ${away ? 'The shrimp escaped behind a glowing cloud.' : ''}` }[who],
      stage:
        who === 'angler' ? (
          <>
            <rect width={640} height={360} fill="#020617" />
            {lure && [150, 100, 60].map((r, i) => <circle key={r} cx={352} cy={120} r={r + Math.sin(t * 2) * 4} fill="#67E8F9" opacity={[0.08, 0.12, 0.2][i]} />)}
            <g opacity={lure ? 1 : 0.32}>
              <path d="M70 214 q-34 -46 -40 -16 q-6 34 2 54 q14 16 44 -14z" fill="#44403C" />
              <path d="M60 226 q50 -104 160 -88 q70 12 84 66 l-52 14 l48 26 q-22 66 -108 62 q-92 -4 -132 -80z" fill="#57534E" />
              <path d="M252 218 l12 -13 l5 17 l12 -18 l5 17 l10 -14 M256 224 l10 14 l5 -15 l11 17 l5 -13" fill="none" stroke="#F8FAFC" strokeWidth={3} strokeLinejoin="round" />
              <circle cx={232} cy={176} r={11} fill="#FDE68A" />
              <circle cx={235} cy={177} r={5} fill="#0F172A" />
              <path d="M214 140 q24 -74 96 -58 q34 8 40 30" fill="none" stroke="#78716C" strokeWidth={6} strokeLinecap="round" />
            </g>
            <circle cx={352} cy={120} r={13} fill={lure ? '#A5F3FC' : '#334155'} />
            <Emoji x={lure ? lerp(590, 396, swim.progress) : 590} y={lerp(250, 130, lure ? swim.progress : 0) + Math.sin(t * 3) * 4} size={40} opacity={lure ? 0.35 + swim.progress * 0.65 : 0.12}>🐟</Emoji>
            <Bubbles t={t} count={6} />
          </>
        ) : who === 'hatchet' ? (
          <>
            <rect width={640} height={360} fill={water} />
            <circle cx={320} cy={150} r={300} fill="#2F6EA3" opacity={0.25} />
            <Txt x={320} y={34} size={17} fill="#BAE6FD">Looking up from below</Txt>
            <g transform={`translate(${320 + Math.sin(t * 0.6) * 14} 150)`}>
              <path d="M-110 0 q26 -56 104 -46 q58 8 78 44 l40 -30 q-8 30 0 62 l-40 -30 q-24 40 -84 42 q-74 0 -98 -42z" fill={tooBright ? mixHex(water, '#A5F3FC', (belly - target) / 4) : bellyColor} />
              {belly > 0 && !hidden && range(7).map((i) => <circle key={i} cx={-66 + i * 20} cy={22 - Math.abs(3 - i) * 3} r={4.5} fill={tooBright ? '#ECFEFF' : mixHex('#020617', '#67E8F9', belly / 10)} />)}
            </g>
            <Emoji x={320} y={312} size={66}>🦈</Emoji>
            <Emoji x={392} y={276} size={36}>{hidden ? '❓' : '👀'}</Emoji>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#030A1C" />
            {squirt.runs > 0 &&
              range(26).map((i) => {
                const spread = clamp(squirt.progress * 2, 0, 1);
                return <circle key={i} cx={330 + (scatter(i, 1) - 0.5) * 190 * spread} cy={180 + (scatter(i, 2) - 0.5) * 150 * spread} r={10 + scatter(i, 3) * 26 * spread} fill="#22D3EE" opacity={0.28} />;
              })}
            <Emoji x={away ? 110 : lerp(120, 170, clamp(squirt.progress * 2, 0, 1)) + Math.sin(t) * 5} y={180} size={120} flip>🐟</Emoji>
            {away && <Emoji x={180} y={104} size={44}>❗</Emoji>}
            <Emoji x={lerp(330, 580, clamp(squirt.progress * 1.6 - 0.3, 0, 1))} y={lerp(180, 80, clamp(squirt.progress * 1.6 - 0.3, 0, 1))} size={54}>🦐</Emoji>
            <Bubbles t={t} count={6} />
          </>
        ),
      caption: { id: `${who}-${who === 'angler' ? (lured ? 'done' : lure ? 'on' : 'off') : who === 'hatchet' ? (hidden ? 'hid' : tooBright ? 'bright' : 'dark') : away ? 'away' : 'ready'}`, text },
      checks: [who === 'angler' && lured, hidden, who === 'shrimp' && away],
      controls: (
        <>
          <SimChoices
            label="Pick an animal"
            value={who}
            onChange={setWho}
            options={[
              { id: 'angler', emoji: '🎣', label: 'Anglerfish' },
              { id: 'hatchet', emoji: '🐟', label: 'Hatchetfish' },
              { id: 'shrimp', emoji: '🦐', label: 'Shrimp' },
            ]}
          />
          {who === 'angler' && (
            <SimAction onClick={() => { playSpark(); if (lure) { setLure(false); swim.reset(); } else { setLure(true); swim.play(); } }}>{lure ? '⚫ Lure off' : '💡 Light the lure!'}</SimAction>
          )}
          {who === 'hatchet' && (
            <SimSlider label="Belly light" value={belly} min={0} max={10} onChange={setBelly} display={belly === 0 ? 'Off' : tooBright ? 'Too bright' : hidden ? 'Just right!' : 'Dim'} from="⚫ Off" to="Bright ✨" color="#22D3EE" />
          )}
          {who === 'shrimp' && (
            <SimAction disabled={squirt.playing} onClick={() => { playBubblePop(); squirt.play(); }}>{away ? '🔁 Do it again' : '💦 Squirt glowing goo!'}</SimAction>
          )}
        </>
      ),
    };
  },
};

/* --------------------------------------------------- octopus and blue whale -- */

type Pigments = [number, number, number]; // yellow, red, brown, each 0 (closed) to 4 (wide open)

function skinColor([yellow, red, brown]: Pigments): string {
  let c = '#F3EAD7';
  c = mixHex(c, '#EAB308', yellow * 0.2);
  c = mixHex(c, '#DC2626', red * 0.2);
  return mixHex(c, '#3B2A20', brown * 0.21);
}

const HIDEOUTS: { id: 'sand' | 'coral' | 'rock'; emoji: string; label: string; recipe: Pigments }[] = [
  { id: 'sand', emoji: '🏖️', label: 'Sand', recipe: [2, 0, 1] },
  { id: 'coral', emoji: '🪸', label: 'Red coral', recipe: [1, 4, 0] },
  { id: 'rock', emoji: '🪨', label: 'Dark rock', recipe: [0, 1, 4] },
];

const KID_M = 1.25;
const WHALE_M = 30;

export const giantsSim: SimDef = {
  lessonId: 'oc-giants',
  title: at('Hide the Octopus & Measure a Whale', 'Octopus Camouflage & Whale Ruler'),
  intro: at(
    'Open the octopus’s color dots to hide it, then see how many kids long a blue whale is!',
    'Stretch open the color sacs in the octopus’s skin to match its hideout. Then measure a blue whale in kids.'
  ),
  missions: [
    at('Hide the octopus in the sand.', 'Match the octopus to the sand.'),
    at('Now hide it on the coral or the rock.', 'Match a second hideout: the red coral or the dark rock.'),
    at('Line up enough kids to be as long as a blue whale!', 'Find how many kids, head to toe, match a 30-meter blue whale.'),
  ],
  note: at(
    'A real octopus does this all by itself, in less than a second!',
    'A real octopus controls thousands of sacs with its brain and nerves in a fraction of a second. It also has shiny skin cells that help with greens and blues.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'octopus' | 'whale'>('octopus');
    const [spot, setSpot] = useState<(typeof HIDEOUTS)[number]['id']>('sand');
    const [pig, setPig] = useState<Pigments>([0, 2, 0]);
    const [kids, setKids] = useState(1);
    const [tried, addTried] = useTried<string>();
    const t = useClock(active);
    const reduced = useReducedMotion();
    const hide = HIDEOUTS.find((h) => h.id === spot)!;
    const off = hide.recipe.reduce((sum, r, i) => sum + Math.abs(r - pig[i]), 0);
    const matched = mode === 'octopus' && off <= 1;
    React.useEffect(() => {
      if (!matched) return;
      const timer = window.setTimeout(() => addTried(spot), 300);
      return () => window.clearTimeout(timer);
    }, [matched, spot, addTried]);

    const wall = skinColor(hide.recipe);
    const skin = skinColor(pig);
    const outline = matched ? wall : mixHex(skin, '#000000', 0.35);
    const set = (i: number) => (v: number) => setPig((p) => p.map((q, j) => (j === i ? v : q)) as Pigments);
    const need = hide.recipe.map((r, i) => r - pig[i]);
    const biggest = need.reduce((best, n, i) => (Math.abs(n) > Math.abs(need[best]) ? i : best), 0);
    const names = ['yellow', 'red', 'brown'];
    const hint = `${need[biggest] > 0 ? 'more' : 'less'} ${names[biggest]}`;

    const kidsLong = kids * KID_M;
    const whaleMatch = Math.abs(kidsLong - WHALE_M) < 1.3;
    const mpx = 580 / WHALE_M;

    return {
      alt:
        mode === 'octopus'
          ? `An octopus on ${hide.label.toLowerCase()}. ${matched ? 'It is hidden.' : 'It is easy to see.'}`
          : `${kids} kids lying head to toe under a 30-meter blue whale.`,
      stage:
        mode === 'octopus' ? (
          <>
            <rect width={640} height={360} fill={wall} />
            {range(60).map((i) => (
              <ellipse key={i} cx={scatter(i, 1) * 640} cy={scatter(i, 2) * 360} rx={(spot === 'sand' ? 2 : 16) + scatter(i, 3) * (spot === 'sand' ? 4 : 26)} ry={(spot === 'sand' ? 2 : 10) + scatter(i, 4) * (spot === 'sand' ? 2 : 14)} fill={mixHex(wall, i % 2 ? '#000000' : '#ffffff', 0.09)} />
            ))}
            <g transform={`translate(320 ${170 + Math.sin(t) * 3})`}>
              <g fill="none" stroke={outline} strokeWidth={31} strokeLinecap="round">
                {[-1, 1].map((s) => (
                  <g key={s}>
                    <path d={`M${s * 14} 40 q${s * 20} 60 ${s * 70} 66 q${s * 36} 0 ${s * 38} 26`} />
                    <path d={`M${s * 30} 30 q${s * 60} 40 ${s * 116} 18 q${s * 40} -10 ${s * 50} 20`} />
                    <path d={`M${s * 36} 14 q${s * 60} -4 ${s * 96} -40`} />
                    <path d={`M${s * 6} 44 q${s * 2} 60 ${s * 24} 96`} />
                  </g>
                ))}
              </g>
              <g fill="none" stroke={skin} strokeWidth={26} strokeLinecap="round">
                {[-1, 1].map((s) => (
                  <g key={s}>
                    <path d={`M${s * 14} 40 q${s * 20} 60 ${s * 70} 66 q${s * 36} 0 ${s * 38} 26`} />
                    <path d={`M${s * 30} 30 q${s * 60} 40 ${s * 116} 18 q${s * 40} -10 ${s * 50} 20`} />
                    <path d={`M${s * 36} 14 q${s * 60} -4 ${s * 96} -40`} />
                    <path d={`M${s * 6} 44 q${s * 2} 60 ${s * 24} 96`} />
                  </g>
                ))}
              </g>
              <ellipse cx={0} cy={-36} rx={66} ry={78} fill={skin} stroke={outline} strokeWidth={3} />
              {([['#EAB308', 0], ['#DC2626', 1], ['#3B2A20', 2]] as const).map(([color, k]) =>
                range(12).map((i) => {
                  const a = scatter(i + k * 20, 7) * Math.PI * 2;
                  const d = Math.sqrt(scatter(i + k * 20, 8));
                  return <circle key={`${k}-${i}`} cx={Math.cos(a) * d * 52} cy={-46 + Math.sin(a) * d * 58} r={1.2 + pig[k] * 1.5} fill={color} opacity={0.55} />;
                })
              )}
              {[-1, 1].map((s) => (
                <g key={s}>
                  <circle cx={s * 30} cy={2} r={15} fill="#FEF3C7" />
                  <rect x={s * 30 - 9} y={-2} width={18} height={7} rx={3.5} fill="#0F172A" />
                </g>
              ))}
            </g>
            {matched && <Txt x={320} y={40} size={28} fill="#fff" outline="#0F172A">Hidden!</Txt>}
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#0EA5E9" />
            <rect width={640} height={360} fill="#0369A1" opacity={0.45} />
            <g transform={`translate(0 ${reduced ? 0 : Math.sin(t * 0.8) * 5})`}>
              <path d="M30 176 q4 -66 130 -78 q220 -14 372 44 q28 10 44 -10 l10 14 q-22 34 -60 32 q-166 46 -340 48 q-150 -2 -156 -48z" fill="#5B7FA6" />
              {/* Whale tails lie flat and beat up and down, unlike a fish's upright tail. */}
              <path d="M574 144 q-34 -8 -44 -30 q30 -4 50 14 q12 -20 34 -22 q0 26 -30 38z" fill="#5B7FA6" stroke="#4A6C92" strokeWidth={1.5} />
              <path d="M32 186 q40 28 150 26 q110 -4 210 -26 q-120 46 -220 38 q-130 -4 -140 -38z" fill="#C7D9EA" />
              {range(7).map((i) => <path key={i} d={`M${70 + i * 18} 198 q40 14 ${96 - i * 6} 10`} stroke="#94B4D1" strokeWidth={2} fill="none" />)}
              <circle cx={118} cy={162} r={6} fill="#0F172A" />
              <path d="M210 204 q20 44 62 52 q8 -30 -14 -54z" fill="#4A6C92" />
            </g>
            <line x1={30} x2={610} y1={284} y2={284} stroke="#fff" strokeWidth={3} />
            {[0, 10, 20, 30].map((m) => (
              <g key={m}>
                <line x1={30 + m * mpx} x2={30 + m * mpx} y1={277} y2={291} stroke="#fff" strokeWidth={3} />
                <Txt x={30 + m * mpx} y={272} size={14} fill="#fff">{`${m} m`}</Txt>
              </g>
            ))}
            {range(kids).map((i) => (
              <Person key={i} x={30 + i * KID_M * mpx} y={308} h={KID_M * mpx * 1.02} rotate={90} shirt={['#F97316', '#A855F7', '#22C55E', '#EF4444'][i % 4]} />
            ))}
            <Txt x={320} y={346} size={19} fill="#fff">{`${kids} ${kids === 1 ? 'kid' : 'kids'} = ${kidsLong.toFixed(0)} meters`}</Txt>
          </>
        ),
      caption:
        mode === 'octopus'
          ? {
              id: matched ? `hidden-${spot}` : `seen-${spot}`,
              text: matched
                ? at('You did it! Now the hungry hunters can’t find the octopus.', 'Matched! With the right sacs stretched open, the octopus blends into the background.')
                : at(`I can see you, octopus! Try ${hint}.`, `Still easy to spot. Try ${hint}. Each colored sac stretches open to show its color and shrinks shut to hide it.`),
            }
          : {
              id: whaleMatch ? 'whale-match' : kidsLong > WHALE_M ? 'whale-over' : 'whale-short',
              text: whaleMatch
                ? at('That is how long a blue whale is! It is the biggest animal ever.', 'About 24 kids head to toe: 30 meters. The blue whale is the biggest animal known to have ever lived.')
                : kidsLong > WHALE_M
                  ? at('Oops, too many kids!', 'Too long. Take a few kids away.')
                  : at('Keep adding kids!', 'Not long enough yet. Each kid here is 1.25 meters tall.'),
            },
      checks: [tried.has('sand'), tried.has('coral') || tried.has('rock'), mode === 'whale' && whaleMatch],
      controls: (
        <>
          <SimChoices
            label="Pick a game"
            value={mode}
            onChange={(m) => { playWhoosh(); setMode(m); }}
            options={[
              { id: 'octopus', emoji: '🐙', label: 'Hide the octopus' },
              { id: 'whale', emoji: '🐋', label: 'Measure a whale' },
            ]}
          />
          {mode === 'octopus' ? (
            <>
              <SimChoices label="Where should it hide?" value={spot} onChange={setSpot} options={HIDEOUTS} />
              <SimSlider label="🟡 Yellow dots" value={pig[0]} min={0} max={4} onChange={set(0)} display={['Closed', 'A little', 'Half', 'A lot', 'Wide open'][pig[0]]} color="#EAB308" />
              <SimSlider label="🔴 Red dots" value={pig[1]} min={0} max={4} onChange={set(1)} display={['Closed', 'A little', 'Half', 'A lot', 'Wide open'][pig[1]]} color="#DC2626" />
              <SimSlider label="🟤 Brown dots" value={pig[2]} min={0} max={4} onChange={set(2)} display={['Closed', 'A little', 'Half', 'A lot', 'Wide open'][pig[2]]} color="#5B3A29" />
            </>
          ) : (
            <SimSlider label="How many kids?" value={kids} min={1} max={26} onChange={setKids} display={`${kids}`} from="1" to="26" color="#F97316" />
          )}
        </>
      ),
    };
  },
};

export const OCEAN_SIMS: SimDef[] = [zonesSim, trenchSim, glowSim, giantsSim];

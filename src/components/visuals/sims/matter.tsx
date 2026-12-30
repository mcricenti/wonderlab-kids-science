import { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playTap, playWhoosh } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, SimAction, SimChoices, SimSlider, Stars, Txt, clamp, lerp, mixHex, range, scatter, useClock, usePlayback, type SimDef } from './kit';
import { BOIL_C, fizz, heatWater } from './science';

type Lines = Record<string, AgeText>;

/* ----------------------------------------------------------------- states -- */

type State = 'solid' | 'liquid' | 'gas';
type Jar = 'cup' | 'tray' | 'tank';
const JARS: Record<Jar, { x: number; w: number; top: number }> = {
  cup: { x: 270, w: 100, top: 96 },
  tray: { x: 130, w: 380, top: 220 },
  tank: { x: 170, w: 300, top: 60 },
};
const FLOOR_Y = 312;
const BITS = 48;

export const stateSim: SimDef = {
  lessonId: 'mk-states',
  title: at('Tiny Bits Zoo', 'Particle Zoo'),
  intro: at(
    'See the tiny wiggling bits inside a solid, a liquid, and a gas!',
    'Zoom in on the particles in a solid, a liquid, and a gas. Then change their container and warm them up.'
  ),
  missions: [
    at('Pour the liquid into the wide tray. What shape is it now?', 'Pour the liquid into the wide tray and watch its shape.'),
    at('Let the gas fill up the big tank.', 'Put the gas in the big tank and watch it spread.'),
    at('Warm the solid all the way up. Watch the bits wiggle!', 'Warm the solid all the way and watch its particles.'),
  ],
  note: at(
    'Real bits are way too tiny to see!',
    'Real particles are far too small to see, and a cup holds an enormous number of them. This solid stays solid: it needs more heat than this to melt.'
  ),
  useSim: ({ active }) => {
    const [state, setState] = useState<State>('solid');
    const [jar, setJar] = useState<Jar>('cup');
    const [warm, setWarm] = useState(1);
    const t = useClock(active);
    const j = JARS[jar];
    const r = 8;
    const speed = 2 + warm * 2.4;
    const jig = state === 'solid' ? 0.2 + warm * 0.5 : 0.8 + warm * 0.9;
    const cols = Math.floor((j.w - 12) / (r * 2 + 1));
    const bit = (i: number): [number, number] => {
      const wob: [number, number] = [Math.sin(t * speed * 3 + i * 2.3) * jig, Math.cos(t * speed * 3.4 + i * 1.7) * jig];
      if (state === 'solid') return [320 - 2.5 * 17 + (i % 6) * 17 + wob[0], FLOOR_Y - 12 - Math.floor(i / 6) * 17 + wob[1]];
      if (state === 'liquid') {
        const row = Math.floor(i / cols);
        const drift = Math.sin(t * speed * 0.35 + i * 1.3) * 5;
        return [clamp(j.x + 15 + (i % cols) * (r * 2 + 1) + drift + wob[0], j.x + r + 4, j.x + j.w - r - 4), FLOOR_Y - 12 - row * 16 + wob[1]];
      }
      // Gas bits fly in straight lines and bounce off the walls.
      const bounce = (v: number) => 1 - Math.abs((((v % 2) + 2) % 2) - 1);
      return [
        j.x + 14 + bounce(scatter(i, 1) * 2 + t * speed * 0.07 * (0.6 + scatter(i, 5))) * (j.w - 28),
        j.top + 14 + bounce(scatter(i, 2) * 2 + t * speed * 0.09 * (0.6 + scatter(i, 6))) * (FLOOR_Y - j.top - 28),
      ];
    };
    const id = warm === 5 ? `${state}-hot` : `${state}-${jar}`;
    const text: Lines = {
      'solid-cup': at('A solid! The bits hold on tight, so it keeps its shape.', 'Solid: the particles are locked in place side by side. They can only jiggle.'),
      'solid-tray': at('New container, same block! A solid keeps its own shape.', 'The container changed, but the solid didn’t. Its particles can’t slide around.'),
      'solid-tank': at('A big tank, but the block looks just the same.', 'Even in the big tank, the solid keeps its own shape and size.'),
      'solid-hot': at('Look at them wiggle! Warm bits move faster.', 'Heat makes the particles jiggle faster. With enough heat, they’d break loose and the solid would melt.'),
      'liquid-cup': at('A liquid! The bits slide past each other.', 'Liquid: the particles stay close but slide past each other, so it takes the shape of the cup.'),
      'liquid-tray': at('Splash! Now it is wide and flat, like the tray.', 'Same amount of liquid, new shape! It spreads out to fit the tray’s bottom.'),
      'liquid-tank': at('The liquid lies on the bottom of the big tank.', 'The liquid takes the tank’s shape at the bottom, but it can’t fill the whole tank.'),
      'liquid-hot': at('Warm liquid bits zoom around faster!', 'Warmer means faster. Some particles at the top can even fly off: that’s evaporation.'),
      'gas-cup': at('A gas! The bits zip around everywhere.', 'Gas: the particles fly freely and bounce off the walls.'),
      'gas-tray': at('The gas fills this one, too!', 'The gas spread out to fill this container as well.'),
      'gas-tank': at('The gas filled up the whole big tank!', 'The same amount of gas fills the whole tank. It’s just more spread out.'),
      'gas-hot': at('Zoom! Hot gas bits go super fast.', 'Hot gas particles move faster and hit the walls harder, which raises the pressure.'),
    };
    const color = { solid: '#6366F1', liquid: '#0EA5E9', gas: '#F472B6' }[state];
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={mixHex('#EFF6FF', '#FFEDD5', (warm - 1) / 4)} />
          <rect y={FLOOR_Y + 4} width={640} height={48} fill="#CBD5E1" />
          <rect x={j.x} y={j.top} width={j.w} height={FLOOR_Y - j.top} fill="#fff" opacity={0.75} />
          {range(BITS).map((i) => {
            const [x, y] = bit(i);
            return <circle key={i} cx={x} cy={y} r={r} fill={color} stroke="#1E1B4B" strokeWidth={1.5} />;
          })}
          <path d={`M${j.x} ${j.top} V${FLOOR_Y} H${j.x + j.w} V${j.top}`} fill="none" stroke="#475569" strokeWidth={7} strokeLinejoin="round" />
          {state === 'gas' && <path d={`M${j.x - 8} ${j.top} H${j.x + j.w + 8}`} stroke="#475569" strokeWidth={10} strokeLinecap="round" />}
          <Txt x={320} y={40} size={26}>{{ solid: 'Solid', liquid: 'Liquid', gas: 'Gas' }[state]}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [state === 'liquid' && jar === 'tray', state === 'gas' && jar === 'tank', state === 'solid' && warm === 5],
      controls: (
        <>
          <SimChoices
            label="What is inside?"
            value={state}
            onChange={setState}
            options={[
              { id: 'solid', emoji: '🧊', label: 'Solid' },
              { id: 'liquid', emoji: '💧', label: 'Liquid' },
              { id: 'gas', emoji: '🎈', label: 'Gas' },
            ]}
          />
          <SimChoices
            label="Put it in"
            value={jar}
            onChange={(v) => { playWhoosh(); setJar(v); }}
            options={[
              { id: 'cup', emoji: '🥛', label: 'Tall cup' },
              { id: 'tray', emoji: '🍽️', label: 'Wide tray' },
              { id: 'tank', emoji: '🐠', label: 'Big tank' },
            ]}
          />
          <SimSlider label="Warm it up" value={warm} min={1} max={5} onChange={setWarm} display={['Cool', 'Mild', 'Warm', 'Very warm', 'Hot'][warm - 1]} from="Cool" to="Hot" color="#F97316" />
        </>
      ),
    };
  },
};

/* --------------------------------------------------------- melt and boil -- */

export const meltSim: SimDef = {
  lessonId: 'mk-melt',
  title: at('Ice to Steam', 'Heat It Up'),
  intro: at(
    'Add heat to an icy pot. Watch the ice melt, then boil!',
    'Add heat to a frozen pot of water and watch the thermometer. Then boil water on top of Mount Everest.'
  ),
  missions: [
    at('Melt all the ice.', 'Melt all the ice into water.'),
    at('Make the water boil. Look for big bubbles!', 'Bring the water to a boil at the beach.'),
    at('Go to the top of Mount Everest and boil it there.', 'Boil water on Mount Everest. Check the temperature.'),
  ],
  note: at(
    'Pretend stove only! Boiling water is a job for grown-ups.',
    'This uses real numbers for 1 kilogram of water. Did you see the thermometer stop while the ice melted? The heat was busy melting. Real stoves and steam burn, so only grown-ups boil water.'
  ),
  useSim: ({ active }) => {
    const [heat, setHeat] = useState(0);
    const [place, setPlace] = useState<'beach' | 'everest'>('beach');
    const t = useClock(active);
    const { tempC, stage, changed } = heatWater(heat * 50, place);
    const high = place === 'everest';
    const ice = stage === 'ice' ? 1 : stage === 'melting' ? 1 - changed : 0;
    const boiled = stage === 'boiling' ? changed : stage === 'steam' ? 1 : 0;
    const boiling = stage === 'boiling' || stage === 'steam';
    const id = boiling ? `boil-${place}` : stage === 'water' ? (tempC > BOIL_C[place] - 25 ? 'hot' : 'water') : stage;
    const text: Lines = {
      ice: at('Frozen solid! Slide to add heat.', 'Ice at 20 below zero. Slide to add heat, and watch the thermometer.'),
      melting: at('The ice is melting! See how it floats?', 'Melting! The thermometer is stuck at 0°C because the heat is being used to melt the ice. And ice floats, because it’s less dense than water.'),
      water: at('All melted! Now it is water.', 'All liquid now, so the heat makes the temperature climb again.'),
      hot: at('Hot water! Steamy wisps are coming off.', 'Getting close! A little water is evaporating from the top.'),
      'boil-beach': at('It’s boiling! The bubbles are water that turned into gas.', 'Boiling at 100°C. The bubbles are water vapor, and the temperature won’t go any higher in an open pot.'),
      'boil-everest': at('It’s boiling, but it’s not as hot! The air is thin up here.', 'Boiling at only about 70°C! With less air pushing down, bubbles form more easily. Pasta would take ages to cook.'),
    };
    const surface = lerp(150, 262, boiled * 0.9);
    return {
      alt: `A pot at ${Math.round(tempC)} degrees Celsius. ${text[id].big}`,
      stage: (
        <>
          <rect width={640} height={360} fill={high ? '#1E3A8A' : '#BAE6FD'} />
          {high ? (
            <>
              <Stars count={18} />
              <path d="M-10 330 L90 160 L150 232 L210 120 L330 330 Z M400 330 L520 150 L660 330 Z" fill="#CBD5E1" />
              <path d="M186 164 L210 120 L238 170 L214 160 Z M496 188 L520 150 L550 188 L522 180 Z" fill="#fff" />
            </>
          ) : (
            <>
              <rect y={210} width={640} height={80} fill="#38BDF8" />
              <rect y={284} width={640} height={80} fill="#FDE68A" />
              <Emoji x={60} y={236} size={70}>🌴</Emoji>
            </>
          )}
          <rect x={170} y={314} width={270} height={46} rx={8} fill="#334155" />
          {heat > 0 && range(7).map((i) => <path key={i} d={`M${206 + i * 33} 316 q-9 -14 0 ${-22 - Math.sin(t * 9 + i) * 4} q9 12 0 22Z`} fill={i % 2 ? '#F97316' : '#38BDF8'} />)}
          <rect x={196} y={120} width={218} height={174} rx={14} fill="#E2E8F0" stroke="#475569" strokeWidth={6} />
          <rect x={202} y={surface} width={206} height={288 - surface} rx={8} fill={ice === 1 ? '#DBEAFE' : '#38BDF8'} />
          {ice > 0 && (
            <g transform={`translate(0 ${ice === 1 ? 0 : -8 + Math.sin(t * 2) * 2})`}>
              <rect x={305 - 101 * (0.35 + ice * 0.65)} y={surface + (ice === 1 ? 0 : -2)} width={202 * (0.35 + ice * 0.65)} height={(288 - surface) * ice + 6} rx={9} fill="#F0F9FF" stroke="#93C5FD" strokeWidth={4} opacity={0.95} />
            </g>
          )}
          {boiling && range(16).map((i) => {
            const p = (scatter(i, 1) + t * 0.7) % 1;
            return <circle key={i} cx={216 + scatter(i, 2) * 178} cy={lerp(282, surface + 6, p)} r={4 + p * 8} fill="#fff" stroke="#BAE6FD" strokeWidth={2} opacity={0.85} />;
          })}
          {(boiling || id === 'hot') && range(boiling ? 7 : 3).map((i) => {
            const p = (i / 7 + t * 0.3) % 1;
            return <circle key={i} cx={236 + i * (boiling ? 24 : 58) + Math.sin(p * 5 + i) * 8} cy={114 - p * 90} r={12 + p * 16} fill="#fff" opacity={0.6 * (1 - p * 0.8)} />;
          })}
          <path d="M414 170 h34 M196 170 h-34" stroke="#475569" strokeWidth={13} strokeLinecap="round" />
          <rect x={530} y={36} width={30} height={250} rx={15} fill="#fff" stroke="#475569" strokeWidth={4} />
          <rect x={538} y={lerp(256, 46, clamp((tempC + 20) / 120, 0, 1))} width={14} height={266 - lerp(256, 46, clamp((tempC + 20) / 120, 0, 1))} fill="#EF4444" />
          <circle cx={545} cy={290} r={24} fill="#EF4444" stroke="#475569" strokeWidth={4} />
          {[0, 50, 100].map((c) => {
            const y = lerp(256, 46, (c + 20) / 120);
            return <g key={c}><path d={`M560 ${y} h10`} stroke={high ? '#fff' : '#0F172A'} strokeWidth={3} /><Txt x={574} y={y + 6} size={16} anchor="start" fill={high ? '#fff' : '#0F172A'}>{`${c}°`}</Txt></g>;
          })}
          <rect x={14} y={14} width={236} height={50} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={132} y={47} size={22}>{`${Math.round(tempC)}°C (${Math.round(tempC * 1.8 + 32)}°F)`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [stage === 'water', boiling && !high, boiling && high],
      controls: (
        <>
          <SimSlider label="Add heat" value={heat} min={0} max={40} onChange={setHeat} display={heat === 0 ? 'None yet' : `${heat}`} from="None" to="Lots" color="#F97316" />
          <SimChoices
            label="Where is the pot?"
            value={place}
            onChange={setPlace}
            options={[
              { id: 'beach', emoji: '🏖️', label: 'The beach' },
              { id: 'everest', emoji: '🏔️', label: 'Mount Everest' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------------- mixing -- */

type Mix = 'sugar' | 'salt' | 'sand' | 'oil';

export const mixSim: SimDef = {
  lessonId: 'mk-mix',
  title: at('Stir It Up!', 'Mixing Lab'),
  intro: at(
    'Drop something in the water and stir. Does it disappear?',
    'Stir sugar, salt, sand, and oil into water. Which ones dissolve? Then try to get the salt back.'
  ),
  missions: [
    at('Stir in sugar until you can’t see it.', 'Dissolve sugar in the water.'),
    at('Stir sand or oil. Does it disappear?', 'Find something that does not dissolve.'),
    at('Stir in salt, then let the water dry up. Look!', 'Dissolve salt, then let the water evaporate to get it back.'),
  ],
  note: at(
    'Don’t drink mixtures you make. Ask a grown-up first.',
    'The dots stand for huge numbers of tiny particles. Real salt water can take days to dry up.'
  ),
  useSim: ({ active }) => {
    const [stuff, setStuff] = useState<Mix>('sugar');
    const [dry, setDry] = useState(false);
    const stir = usePlayback(2, active);
    const sun = usePlayback(2.6, active);
    const t = useClock(active);
    const dissolves = stuff === 'sugar' || stuff === 'salt';
    const s = stir.progress;
    const e = dry ? sun.progress : 0;
    const stirred = stir.finished;
    const dried = dry && sun.finished;
    const id = dried ? (dissolves ? `back-${stuff}` : 'left') : dry && sun.playing ? 'drying' : stir.playing ? 'stirring' : stirred ? `done-${stuff}` : `start-${stuff}`;
    const text: Lines = {
      'start-sugar': at('Sugar is sitting on the bottom. Stir it!', 'Sugar crystals sink to the bottom. Stir to help the water reach every crystal.'),
      'start-salt': at('Salt is sitting on the bottom. Stir it!', 'Salt crystals sink to the bottom. Stir and see.'),
      'start-sand': at('Sand is sitting on the bottom. Stir it!', 'Sand sinks to the bottom. Will stirring make it disappear?'),
      'start-oil': at('The oil floats on top. Stir it!', 'Oil floats because it’s less dense than water. Will stirring mix them?'),
      stirring: at('Round and round and round!', 'Stirring moves fresh water past every bit.'),
      'done-sugar': at('The sugar disappeared! But it is still there, in tiny bits.', 'Dissolved! The sugar broke into bits too small to see. It’s spread evenly, so the water would taste sweet.'),
      'done-salt': at('The salt disappeared! Now let the water dry up.', 'Dissolved! It’s a solution now, like the sea. Let the water evaporate to see what happens.'),
      'done-sand': at('The sand fell back down. It didn’t dissolve!', 'Sand doesn’t dissolve. It settles again, so you could filter it out with a coffee filter.'),
      'done-oil': at('The oil went back to the top. Oil and water don’t mix!', 'Oil doesn’t dissolve in water. The drops join up and float again. Soap could help them mix.'),
      drying: at('The warm Sun is drying up the water.', 'The water is evaporating into the air as a gas.'),
      'back-salt': at('The salt is back! The water floated away, but the salt stayed.', 'Salt crystals! The water left as a gas, and the salt stayed behind. Sea salt is made this way.'),
      'back-sugar': at('The sugar is back! It was hiding in the water.', 'The water evaporated and the sugar stayed behind as a sticky crust.'),
      left: at('The water is gone, and this stayed behind.', 'Only the water evaporated. The rest stayed in the glass.'),
    };
    const [gx, gw, bottom] = [200, 240, 306];
    const waterTop = lerp(104, bottom - 2, e);
    const n = 70;
    const col = { sugar: '#fff', salt: '#F8FAFC', sand: '#D97706', oil: '#FACC15' }[stuff];
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill="#ECFDF5" />
          <rect y={312} width={640} height={48} fill="#A7F3D0" />
          {dry && <Emoji x={540} y={78} size={92}>☀️</Emoji>}
          {waterTop < bottom - 4 && <rect x={gx} y={waterTop} width={gw} height={bottom - waterTop} fill="#38BDF8" opacity={0.6} />}
          {dry && sun.playing && range(9).map((i) => {
            const p = (i / 9 + t * 0.4) % 1;
            return <circle key={i} cx={gx + 20 + i * 25} cy={waterTop - p * 90} r={6 + p * 8} fill="#BAE6FD" opacity={0.8 * (1 - p)} />;
          })}
          {stuff === 'oil' ? (
            <>
              {(!stir.playing || s > 0.85) && waterTop < bottom - 30 && <rect x={gx} y={waterTop - 22} width={gw} height={24} fill="#FACC15" opacity={0.9} />}
              {waterTop >= bottom - 30 && <rect x={gx} y={bottom - 24} width={gw} height={24} fill="#FACC15" opacity={0.9} />}
              {stir.playing && s <= 0.85 && range(34).map((i) => <circle key={i} cx={gx + 16 + scatter(i, 1) * (gw - 32) + Math.sin(t * 9 + i) * 8} cy={lerp(120, 290, scatter(i, 2))} r={5 + scatter(i, 3) * 7} fill="#FACC15" stroke="#CA8A04" strokeWidth={1.5} />)}
            </>
          ) : (
            range(n).map((i) => {
              const pile: [number, number] = [320 + (scatter(i, 1) - 0.5) * (gw - 40) * (1 - scatter(i, 2) * 0.4), bottom - 6 - scatter(i, 2) * 26];
              const spread: [number, number] = [gx + 12 + scatter(i, 3) * (gw - 24), lerp(116, bottom - 8, scatter(i, 4))];
              // Sand swirls up while it is stirred, then falls back; sugar and salt stay spread out.
              const mixIn = dissolves ? clamp(s * 1.4, 0, 1) : stir.playing ? Math.sin(s * Math.PI) : 0;
              const k = dried ? 0 : mixIn;
              const swirl = stir.playing ? Math.sin(t * 9 + i) * 12 : 0;
              const x = clamp(lerp(pile[0], spread[0], k) + swirl, gx + 8, gx + gw - 8);
              const y = Math.max(lerp(pile[1], spread[1], k), e > 0 && !dried ? Math.min(waterTop + 8, bottom - 6) : 0);
              const r = dissolves ? lerp(6, 1.7, k) : 5;
              return dissolves
                ? <rect key={i} x={x - r} y={y - r} width={r * 2} height={r * 2} fill={col} stroke="#94A3B8" strokeWidth={k > 0.8 ? 0 : 1.2} opacity={lerp(1, 0.75, k)} />
                : <circle key={i} cx={x} cy={y} r={r} fill={col} stroke="#92400E" strokeWidth={1.2} />;
            })
          )}
          <path d={`M${gx} 70 V${bottom} H${gx + gw} V70`} fill="none" stroke="#64748B" strokeWidth={7} strokeLinejoin="round" />
          {!dry && <g transform={`translate(${stir.playing ? Math.sin(t * 9) * 62 : 60} 0) rotate(12 340 160)`}><path d="M340 26 V214" stroke="#94A3B8" strokeWidth={8} strokeLinecap="round" /><ellipse cx={340} cy={232} rx={15} ry={24} fill="#CBD5E1" stroke="#94A3B8" strokeWidth={4} /></g>}
          {stirred && dissolves && !dry && (
            <g>
              <circle cx={92} cy={170} r={68} fill="#E0F2FE" stroke="#0EA5E9" strokeWidth={5} />
              {range(16).map((i) => <circle key={i} cx={92 + Math.cos(i * 2.4) * Math.sqrt((i + 0.5) / 16) * 54} cy={170 + Math.sin(i * 2.4) * Math.sqrt((i + 0.5) / 16) * 54} r={i % 3 ? 7 : 6} fill={i % 3 ? '#38BDF8' : '#fff'} stroke="#0369A1" strokeWidth={1.5} />)}
              <Txt x={92} y={268} size={15}>Zoomed way in</Txt>
            </g>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [stirred && !dry && stuff === 'sugar', stirred && !dry && !dissolves, dried && stuff === 'salt'],
      controls: (
        <>
          <SimChoices
            label="Drop it in the water"
            value={stuff}
            onChange={(v) => { setStuff(v); setDry(false); stir.reset(); sun.reset(); }}
            options={[
              { id: 'sugar', emoji: '🍬', label: 'Sugar' },
              { id: 'salt', emoji: '🧂', label: 'Salt' },
              { id: 'sand', emoji: '🏖️', label: 'Sand' },
              { id: 'oil', emoji: '🫒', label: 'Oil' },
            ]}
          />
          <div className="space-y-3">
            <SimAction disabled={stir.playing || sun.playing} onClick={() => { playWhoosh(); setDry(false); sun.reset(); stir.play(); }}>🥄 Stir!</SimAction>
            <SimAction disabled={!stirred || sun.playing} onClick={() => { playTap(); setDry(true); sun.play(); }}>☀️ Let the water dry up</SimAction>
          </div>
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------------- fizzing -- */

type Juice = 'plain' | 'lemon' | 'soda';

export const fizzSim: SimDef = {
  lessonId: 'mk-fizz',
  title: at('Fizzy Volcano', 'Fizz Volcano & Color Test'),
  intro: at(
    'Mix baking soda and vinegar to make a volcano fizz!',
    'Choose how much baking soda and vinegar to mix. Then use cabbage juice to test acids and bases.'
  ),
  missions: [
    at('Make the biggest fizz you can!', 'Make the biggest eruption.'),
    at('Use lots of vinegar and just a little soda. What happens?', 'Find out what happens when the baking soda runs out first.'),
    at('Turn the purple cabbage juice blue.', 'Turn the cabbage juice blue with a base.'),
  ],
  note: at(
    'With a grown-up, you can do this in the sink! Never mix cleaning stuff.',
    'Baking soda and vinegar are safe to mix in an open cup or the sink, with a grown-up. Never seal it in a bottle, and never mix cleaning products. In this model, one spoon of soda uses up one cup of vinegar; real recipes differ.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'volcano' | 'cabbage'>('volcano');
    const [soda, setSoda] = useState(1);
    const [vinegar, setVinegar] = useState(1);
    const [juice, setJuice] = useState<Juice>('plain');
    const run = usePlayback(2.6, active);
    const t = useClock(active);
    const { reacted, sodaLeft, vinegarLeft } = fizz(soda, vinegar);
    const p = run.progress;
    const foam = reacted * Math.min(1, p * 2);
    const id = mode === 'cabbage' ? `juice-${juice}` : run.playing ? 'going' : !run.finished ? 'ready' : reacted === 5 ? 'biggest' : vinegarLeft > 0 ? 'soda-out' : sodaLeft > 0 ? 'vinegar-out' : 'even';
    const text: Lines = {
      ready: at('Pick how much of each, then pour!', 'Baking soda is a base and vinegar is an acid. Choose the amounts, then pour.'),
      going: at('Fizz, fizz, fizz!', 'They are making something new: carbon dioxide gas. The gas makes the foam.'),
      biggest: at('WOW! Lots of soda and lots of vinegar make the biggest fizz!', 'The biggest eruption! Plenty of both means the most carbon dioxide.'),
      even: at('Fizz! They made a new gas, and then it stopped.', 'They used each other up evenly, so the fizzing stopped. For more gas, add more of both.'),
      'soda-out': at('It stopped! The baking soda ran out, so more vinegar can’t help.', 'The soda ran out first, so the leftover vinegar just sits there. The one that runs out sets the limit.'),
      'vinegar-out': at('It stopped! The vinegar ran out. Some soda is left over.', 'The vinegar ran out first, so there’s leftover soda. The one that runs out sets the limit.'),
      'juice-plain': at('Purple cabbage juice! What will change its color?', 'Red cabbage juice is an indicator: its color shows whether something is an acid or a base.'),
      'juice-lemon': at('Pink! Lemon juice is an acid.', 'Pink means acid. Lemon juice and vinegar are acids, and that’s why they taste sour.'),
      'juice-soda': at('Blue! Baking soda is a base.', 'Blue means base. Baking soda is a base, the opposite of an acid.'),
    };
    const liquid = { plain: '#7E22CE', lemon: '#EC4899', soda: '#2563EB' }[juice];
    return {
      alt: text[id].big,
      stage:
        mode === 'volcano' ? (
          <>
            <rect width={640} height={360} fill="#FEF3C7" />
            <rect y={304} width={640} height={56} fill="#86EFAC" />
            <path d="M286 130 H354 L470 308 H170 Z" fill="#A16207" stroke="#713F12" strokeWidth={5} strokeLinejoin="round" />
            <path d="M302 178 l-28 54 M340 170 l22 70 M250 240 l-16 38" stroke="#713F12" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
            {foam > 0 && (
              <g fill="#fff" stroke="#FCA5A5" strokeWidth={3}>
                {range(Math.round(foam * 13)).map((i) => {
                  // Foam piles on top first, then runs down both sides.
                  const f = i / 65;
                  const side = i % 2 ? 1 : -1;
                  const x = 320 + side * (scatter(i, 1) * 42 - 12 + f * 132);
                  const y = 128 - scatter(i, 2) * (12 + reacted * 5) + f * 168;
                  return <circle key={i} cx={x} cy={y} r={8 + scatter(i, 3) * 9} />;
                })}
              </g>
            )}
            {run.playing && p < 0.8 && range(reacted * 7).map((i) => {
              const q = (scatter(i, 4) + t * 0.9) % 1;
              return <circle key={i} cx={320 + (scatter(i, 5) - 0.5) * 110 * q} cy={126 - Math.sin(q * Math.PI) * (30 + reacted * 17)} r={5 + scatter(i, 6) * 5} fill="#FECACA" stroke="#F87171" strokeWidth={2} />;
            })}
            <Txt x={82} y={150} size={18}>Baking soda</Txt>
            {range(soda).map((i) => <Emoji key={i} x={40 + i * 21} y={178} size={27} opacity={run.finished && i >= soda - reacted ? 0.2 : 1}>🥄</Emoji>)}
            <Txt x={558} y={150} size={18}>Vinegar</Txt>
            {range(vinegar).map((i) => <Emoji key={i} x={516 + i * 21} y={178} size={27} opacity={run.finished && i >= vinegar - reacted ? 0.2 : 1}>🥛</Emoji>)}
            {run.finished && sodaLeft > 0 && <Txt x={82} y={214} size={15} fill="#9A3412">{`${sodaLeft} left over`}</Txt>}
            {run.finished && vinegarLeft > 0 && <Txt x={558} y={214} size={15} fill="#9A3412">{`${vinegarLeft} left over`}</Txt>}
            <Txt x={320} y={344} size={19}>{run.finished ? `Gas made: ${reacted} out of 5` : 'Ready to pour'}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#F5F3FF" />
            <rect y={312} width={640} height={48} fill="#DDD6FE" />
            <path d="M268 78 V160 L196 292 Q190 312 214 312 H426 Q450 312 444 292 L372 160 V78 Z" fill="#fff" stroke="#64748B" strokeWidth={6} strokeLinejoin="round" />
            <path d="M246 200 L200 290 Q196 306 214 306 H426 Q444 306 440 290 L394 200 Z" fill={liquid} />
            {range(9).map((i) => <circle key={i} cx={232 + i * 22} cy={290 - ((scatter(i, 1) * 80 + t * 14) % 80)} r={4} fill="#fff" opacity={0.5} />)}
            <Emoji x={102} y={210} size={104}>🥬</Emoji>
            <Emoji x={536} y={210} size={94}>{juice === 'lemon' ? '🍋' : juice === 'soda' ? '🥄' : '❓'}</Emoji>
            <Txt x={320} y={48} size={24}>{juice === 'lemon' ? 'Acid: pink' : juice === 'soda' ? 'Base: blue' : 'Neutral: purple'}</Txt>
          </>
        ),
      caption: { id, text: text[id] },
      checks: [mode === 'volcano' && id === 'biggest', mode === 'volcano' && run.finished && vinegarLeft >= 2, mode === 'cabbage' && juice === 'soda'],
      controls: (
        <>
          <SimChoices
            label="Pick a test"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'volcano', emoji: '🌋', label: 'Fizzy volcano' },
              { id: 'cabbage', emoji: '🥬', label: 'Color test' },
            ]}
          />
          {mode === 'volcano' ? (
            <div className="space-y-3">
              <SimSlider label="Baking soda" value={soda} min={1} max={5} onChange={(v) => { setSoda(v); run.reset(); }} display={`${soda}`} from="A little" to="Lots" color="#F97316" />
              <SimSlider label="Vinegar" value={vinegar} min={1} max={5} onChange={(v) => { setVinegar(v); run.reset(); }} display={`${vinegar}`} from="A little" to="Lots" color="#0EA5E9" />
              <SimAction disabled={run.playing} onClick={() => { playBubblePop(); run.play(); }}>🌋 Pour it in!</SimAction>
            </div>
          ) : (
            <SimChoices
              label="Add to the cabbage juice"
              value={juice}
              onChange={(v) => { if (v !== 'plain') playBubblePop(); setJuice(v); }}
              options={[
                { id: 'plain', emoji: '🟣', label: 'Nothing' },
                { id: 'lemon', emoji: '🍋', label: 'Lemon juice' },
                { id: 'soda', emoji: '🥄', label: 'Baking soda' },
              ]}
            />
          )}
        </>
      ),
    };
  },
};

export const MATTER_SIMS: SimDef[] = [stateSim, meltSim, mixSim, fizzSim];

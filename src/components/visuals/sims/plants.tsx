import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playPowerUp, playTap, playWhoosh } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, SimAction, SimChoices, SimSlider, Sun, Txt, clamp, lerp, mixHex, range, scatter, useClock, usePlayback, type SimDef } from './kit';
import { beanGrowth, photosynthesisRate } from './science';

type Lines = Record<string, AgeText>;

const Leaf: React.FC<{ x: number; y: number; s?: number; turn?: number; color?: string }> = ({ x, y, s = 1, turn = 0, color = '#22C55E' }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`}>
    <path d="M0 0 C18 -30 56 -30 78 0 C56 26 18 26 0 0Z" fill={color} stroke="#14532D" strokeWidth={2.5} />
    <path d="M4 0 H68" stroke="#14532D" strokeWidth={2} opacity={0.55} />
  </g>
);

/* ------------------------------------------------------------------ seeds -- */

export const seedSim: SimDef = {
  lessonId: 'pl-seed',
  title: at('Wake Up the Seed!', 'Sprout Lab'),
  intro: at(
    'Give the bean what it needs, then let the days go by!',
    'Give a bean water and warmth, or hold them back. Then run two weeks and see what grows.'
  ),
  missions: [
    at('Grow the bean until its leaves open!', 'Grow the bean until its first leaves open.'),
    at('Try it with no water. What happens?', 'Run two weeks with no water.'),
    at('Plant the bean upside down. Which way does the root go?', 'Plant the bean upside down and grow it. Watch the root.'),
  ],
  note: at(
    'You can do this at home with a bean, a wet paper towel, and a grown-up.',
    'Real beans take one to two weeks, depending on the kind and the warmth. The bean here is drawn cut open so you can see inside. Try it with a grown-up: a bean on a damp paper towel in a clear cup.'
  ),
  useSim: ({ age, active }) => {
    const [water, setWater] = useState<'yes' | 'no'>('yes');
    const [spot, setSpot] = useState<'warm' | 'cold'>('warm');
    const [flip, setFlip] = useState<'up' | 'down'>('up');
    const [day, setDay] = useState(0);
    const t = useClock(active);
    const wet = water === 'yes';
    const warm = spot === 'warm';
    const g = beanGrowth(day, { water: wet, warm });
    const root = clamp((g - 0.12) / 0.4, 0, 1);
    const shoot = clamp((g - 0.4) / 0.45, 0, 1);
    const leaves = clamp((g - 0.8) / 0.19, 0, 1);
    const upside = flip === 'down';
    const id = !wet ? (day >= 7 ? 'dry-long' : 'dry') : !warm && day >= 7 ? 'cold' : g === 0 ? 'seed' : leaves === 1 ? (upside ? 'leaves-flip' : 'leaves') : shoot > 0 ? 'shoot' : root > 0 ? (upside ? 'root-flip' : 'root') : 'swell';
    const text: Lines = {
      seed: at('Look inside! There’s a tiny baby plant and its lunch.', 'Inside the coat: a tiny plant, called the embryo, and stored food. Let the days go by.'),
      swell: at('The bean drinks water and gets fat!', 'The seed soaks up water and swells until its coat splits.'),
      root: at('Out comes the root! It goes down.', 'The root comes out first. It grows down and starts to drink.'),
      'root-flip': at('The bean is upside down, but the root turns and goes down!', 'Upside down, but the root bends around and grows down anyway. Plants can sense gravity!'),
      shoot: at('Now the green shoot pushes up!', 'The shoot grows up toward the light, using the food packed in the seed.'),
      leaves: at('Leaves! Now it can make its own food from sunshine.', 'The first leaves are open. Now the plant can make its own food from sunlight.'),
      'leaves-flip': at('Even upside down, the root went down and the leaves went up!', 'It started upside down, but the root still found down and the shoot still found up. They follow gravity.'),
      dry: at('No water yet. The bean is still asleep.', 'With no water, the seed stays dormant. It’s alive but waiting.'),
      'dry-long': at('Still asleep! A seed needs water to wake up.', 'Two weeks and nothing! Without water a seed won’t sprout. Some can wait for years.'),
      cold: at('Too cold! The bean grows super slowly in the fridge.', 'Too cold for a bean. Most seeds need the right temperature to sprout.'),
    };
    const [cx, cy] = [320, 218];
    // Where the root leaves the seed: the bottom, or the top when it is planted upside down.
    const rootD = upside
      ? `M${cx} ${cy - 24} C${cx + 8} ${cy - 52} ${cx + 52} ${cy - 44} ${cx + 48} ${cy + 4} S${cx + 34} ${cy + 60} ${cx + 40} ${cy + 126}`
      : `M${cx} ${cy + 22} C${cx + 5} ${cy + 50} ${cx - 8} ${cy + 80} ${cx + 2} ${cy + 126}`;
    const shootTop = lerp(cy - 20, 66, shoot);
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={warm ? '#BAE6FD' : '#E0E7FF'} />
          {warm ? <Sun x={566} y={54} r={26} /> : <Emoji x={566} y={58} size={60}>🧊</Emoji>}
          <rect y={150} width={640} height={210} fill={wet ? '#78350F' : '#C08457'} />
          <rect y={150} width={640} height={12} fill={wet ? '#451A03' : '#D6A878'} />
          {range(40).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={174 + scatter(i, 2) * 180} r={2 + scatter(i, 3) * 4} fill={wet ? '#92400E' : '#A16207'} />)}
          {wet && range(12).map((i) => <circle key={i} cx={210 + scatter(i, 4) * 220} cy={176 + scatter(i, 5) * 160} r={4} fill="#38BDF8" opacity={0.7} />)}
          {!wet && <path d="M90 162 l20 34 l-14 26 M520 162 l-18 40 l22 30 M210 162 l8 26" stroke="#92400E" strokeWidth={4} fill="none" />}
          {root > 0 && (
            <g fill="none" stroke="#FEF3C7" strokeLinecap="round">
              <path d={rootD} strokeWidth={9} pathLength={1} strokeDasharray={`${root} 2`} />
              {root > 0.7 && [0, 1, 2, 3].map((i) => {
                const bx = cx + (upside ? 40 : 0);
                return <path key={i} d={`M${bx} ${cy + 66 + i * 14} q${i % 2 ? 22 : -22} 5 ${(i % 2 ? 38 : -38) * ((root - 0.7) / 0.3)} 20`} strokeWidth={4} />;
              })}
            </g>
          )}
          {shoot > 0 && (
            <path d={`M${cx} ${cy + (upside ? 18 : -14)} ${upside ? `C${cx - 60} ${cy + 40} ${cx - 56} ${cy - 40} ${cx} ${Math.max(shootTop, cy - 60)}` : ''} L${cx} ${shootTop}`} stroke="#65A30D" strokeWidth={10} strokeLinecap="round" fill="none" />
          )}
          {leaves > 0 && <><Leaf x={cx} y={shootTop + 4} s={leaves} turn={-24} /><g transform={`translate(${cx} ${shootTop + 4}) scale(-1 1)`}><Leaf x={0} y={0} s={leaves} turn={-24} /></g></>}
          <g transform={`translate(${cx} ${cy}) rotate(${upside ? 180 : 0}) scale(${1 + clamp(g * 2, 0, 0.18) - shoot * 0.3})`}>
            <path d="M-46 -4 C-46 -36 46 -36 46 -4 C46 28 14 32 0 20 C-14 32 -46 28 -46 -4Z" fill="#FDE68A" stroke="#92400E" strokeWidth={5} />
            <path d="M0 18 C-3 5 7 -2 14 -9 M14 -9 q11 -4 14 5 q-9 6 -14 -5" fill="none" stroke="#16A34A" strokeWidth={5} strokeLinecap="round" />
          </g>
          {day === 0 && <><Txt x={206} y={206} size={16} fill="#fff" anchor="end">Stored food</Txt><path d="M212 202 L288 212" stroke="#fff" strokeWidth={2.5} /><Txt x={436} y={206} size={16} fill="#fff" anchor="start">Baby plant</Txt><path d={`M430 202 L${upside ? 312 : 344} ${upside ? 226 : 210}`} stroke="#fff" strokeWidth={2.5} /></>}
          {wet && warm && shoot > 0 && leaves < 1 && <Emoji x={cx} y={shootTop - 26} size={26 + Math.sin(t * 4) * 2}>✨</Emoji>}
          <rect x={14} y={14} width={124} height={44} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={76} y={43} size={21}>{`Day ${day}`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [leaves === 1, !wet && day >= (age === 'little' ? 7 : 14), upside && root === 1],
      controls: (
        <>
          <SimSlider label="Days" value={day} min={0} max={14} onChange={setDay} display={`Day ${day}`} from="Today" to="Two weeks" color="#22C55E" />
          <SimChoices label="Water?" value={water} onChange={(v) => { playBubblePop(); setWater(v); }} options={[{ id: 'yes', emoji: '💧', label: 'Damp soil' }, { id: 'no', emoji: '🏜️', label: 'Dry soil' }]} />
          <SimChoices label="Where?" value={spot} onChange={setSpot} options={[{ id: 'warm', emoji: '🌤️', label: 'Warm garden' }, { id: 'cold', emoji: '🧊', label: 'In the fridge' }]} />
          <SimChoices label="Which way up?" value={flip} onChange={(v) => { playWhoosh(); setFlip(v); }} options={[{ id: 'up', emoji: '⬆️', label: 'Right way up' }, { id: 'down', emoji: '🙃', label: 'Upside down' }]} />
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------ stems -- */

export const stemSim: SimDef = {
  lessonId: 'pl-roots',
  title: at('Rainbow Celery', 'Water Climb Lab'),
  intro: at(
    'Put celery in red water and watch the red climb!',
    'Colored water shows how water climbs a stem. Change the weather and the leaf pores to speed it up or stop it.'
  ),
  missions: [
    at('Turn the leaves red!', 'Let the dye climb to the top leaves.'),
    at('Make it hot and windy. Is it faster?', 'On a hot, windy day, get the dye to the top in 10 hours or less.'),
    at('Close the tiny holes in the leaves. What happens?', 'Close the leaf pores and see what happens to the climb.'),
  ],
  note: at(
    'You can try this at home with celery, food coloring, and a grown-up.',
    'Real celery takes several hours to a day. Closing every pore is a model: real leaves open and close them as they need to. Try it with a grown-up and food coloring.'
  ),
  useSim: ({ age, active }) => {
    const [hour, setHour] = useState(0);
    const [air, setAir] = useState<'calm' | 'windy'>('calm');
    const [pores, setPores] = useState<'open' | 'shut'>('open');
    const t = useClock(active);
    const speed = pores === 'shut' ? 0.004 : air === 'windy' ? 0.1 : 0.048;
    const up = clamp(hour * speed, 0, 1);
    const topped = up >= 0.95;
    const id = pores === 'shut' ? (hour > 0 ? 'shut' : 'shut-start') : hour === 0 ? 'start' : topped ? (air === 'windy' ? 'top-fast' : 'top') : air === 'windy' ? 'climb-fast' : 'climb';
    const text: Lines = {
      start: at('White celery, red water. Slide to let time go by!', 'The stem is full of tiny tubes called xylem. Slide time forward and watch the dye.'),
      climb: at('The red water is climbing up the tiny tubes!', 'Water is moving up the xylem, pulled from above as the leaves lose water.'),
      'climb-fast': at('Whoosh! It climbs faster when it is hot and windy.', 'Heat and wind dry the leaves faster, so they pull harder on the water below.'),
      top: at('The leaves turned red! The water went all the way up.', 'The dye reached the leaves. No pump, no heart: water leaving the leaves pulled it all the way up.'),
      'top-fast': at('Red leaves already! Hot wind makes plants thirsty.', `Only ${hour} hours! On hot, windy days plants lose water faster, so they need more to drink.`),
      'shut-start': at('The tiny holes are closed. Slide time and see.', 'The stomata are shut, so water can’t leave the leaves. Predict what the dye will do.'),
      shut: at('It almost stopped! No water goes out, so no water comes up.', 'It barely climbs. With the stomata shut, water isn’t leaving the leaves, so nothing pulls more up.'),
    };
    const topY = 84;
    const lowY = 268;
    const y = lerp(lowY, topY, clamp(up / 0.8, 0, 1));
    const leafRed = clamp((up - 0.75) / 0.2, 0, 1);
    const leafColor = mixHex('#A3E635', '#EF4444', leafRed);
    const vapor = pores === 'open' ? (air === 'windy' ? 14 : 6) : 0;
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={air === 'windy' ? '#FEF3C7' : '#E0F2FE'} />
          <rect y={326} width={640} height={34} fill="#D6A26B" />
          {air === 'windy' && <><Sun x={58} y={54} r={28} />{range(4).map((i) => <path key={i} d={`M${30 + ((i * 160 + t * 90) % 560)} ${110 + i * 34} q24 -12 48 0 t48 0`} fill="none" stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}</>}
          <path d="M196 214 V318 Q196 328 208 328 H352 Q364 328 364 318 V214" fill="none" stroke="#64748B" strokeWidth={6} />
          <path d="M200 236 H360 V316 Q360 324 350 324 H210 Q200 324 200 316 Z" fill="#EF4444" opacity={0.75} />
          <g transform={`rotate(${air === 'windy' ? Math.sin(t * 5) * 1.6 : 0} 280 300)`}>
            {[[-30, -62], [-8, -80], [18, -72], [36, -52], [-46, -34], [50, -26]].map(([lx, ly], i) => (
              <g key={i}>
                <path d={`M280 96 L${280 + lx} ${104 + ly * 0.7}`} stroke="#84CC16" strokeWidth={6} strokeLinecap="round" />
                <path transform={`translate(${280 + lx} ${98 + ly * 0.7}) rotate(${lx})`} d="M0 16 L-24 0 L-15 -10 L-19 -24 L-5 -20 L0 -34 L5 -20 L19 -24 L15 -10 L24 0 Z" fill={leafColor} stroke="#3F6212" strokeWidth={2.5} strokeLinejoin="round" />
              </g>
            ))}
            <path d="M252 312 L258 92 H302 L308 312 Z" fill="#D9F99D" stroke="#65A30D" strokeWidth={5} strokeLinejoin="round" />
            {range(5).map((i) => <path key={i} d={`M${262 + i * 9} 308 V96`} stroke="#A3E635" strokeWidth={3.5} />)}
            {range(5).map((i) => <path key={i} d={`M${262 + i * 9} 308 V${Math.max(96, y + (i % 2) * 7)}`} stroke="#DC2626" strokeWidth={4.5} strokeLinecap="round" />)}
          </g>
          {range(vapor).map((i) => {
            const p = (scatter(i, 1) + t * (air === 'windy' ? 0.4 : 0.18)) % 1;
            return <circle key={i} cx={236 + scatter(i, 2) * 90 + p * (air === 'windy' ? 120 : 10)} cy={76 - p * 60} r={4 + p * 5} fill="#7DD3FC" opacity={0.85 * (1 - p)} />;
          })}
          <circle cx={516} cy={150} r={82} fill={leafColor} stroke="#3F6212" strokeWidth={6} />
          {[[-34, -30, 20], [28, -34, -30], [-8, 12, 80], [38, 30, 10], [-42, 38, -20]].map(([px, py, rot], i) => (
            <g key={i} transform={`translate(${516 + px} ${150 + py}) rotate(${rot})`}>
              <ellipse rx={20} ry={13} fill="#4D7C0F" />
              {pores === 'open' ? <ellipse rx={12} ry={6} fill="#14240A" /> : <path d="M-13 0 H13" stroke="#14240A" strokeWidth={3} strokeLinecap="round" />}
            </g>
          ))}
          <Txt x={516} y={262} size={16}>Leaf, zoomed in</Txt>
          <rect x={440} y={14} width={184} height={42} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={532} y={42} size={20}>{`${hour} hours`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [topped, topped && air === 'windy' && (age === 'little' || hour <= 10), pores === 'shut' && hour >= 8],
      controls: (
        <>
          <SimSlider label="Time" value={hour} min={0} max={24} onChange={setHour} display={`${hour} hours`} from="Now" to="One day" color="#EF4444" />
          <SimChoices label="What’s the weather?" value={air} onChange={(v) => { playWhoosh(); setAir(v); }} options={[{ id: 'calm', emoji: '🌥️', label: 'Cool and still' }, { id: 'windy', emoji: '🌬️', label: 'Hot and windy' }]} />
          <SimChoices label="Tiny leaf holes" value={pores} onChange={setPores} options={[{ id: 'open', emoji: '👄', label: 'Open holes' }, { id: 'shut', emoji: '🤐', label: 'Closed holes' }]} />
        </>
      ),
    };
  },
};

/* --------------------------------------------------------- photosynthesis -- */

export const sunFoodSim: SimDef = {
  lessonId: 'pl-sun',
  title: at('Leaf Kitchen', 'Photosynthesis Lab'),
  intro: at(
    'Give the leaf sunshine, water, and air. Watch it cook!',
    'Give the leaf light, water, and carbon dioxide, and count the oxygen bubbles. Then bring on fall.'
  ),
  missions: [
    at('Give it everything! Make lots of bubbles.', 'Get the most oxygen bubbles you can.'),
    at('Take one thing away. Does the kitchen still work?', 'With bright light, take away the water or the carbon dioxide.'),
    at('Make it fall. What color was hiding?', 'Let the green fade and find the hidden colors.'),
  ],
  note: at(
    'You can see real bubbles on a water plant in the sun.',
    'Oxygen is invisible in air, so it’s drawn as bubbles. You really can see them on pondweed in bright light. A plant with no water doesn’t stop at once: it closes its pores and slows down.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'make' | 'fall'>('make');
    const [light, setLight] = useState(1);
    const [water, setWater] = useState<'yes' | 'no'>('yes');
    const [co2, setCo2] = useState<'yes' | 'no'>('yes');
    const [fade, setFade] = useState(0);
    const t = useClock(active);
    const rate = photosynthesisRate(light, water === 'yes', co2 === 'yes');
    const missing = water === 'no' && co2 === 'no' ? 'both' : water === 'no' ? 'water' : co2 === 'no' ? 'air' : null;
    const id = mode === 'fall' ? (fade === 0 ? 'summer' : fade < 5 ? 'fading' : 'gold') : missing ? `no-${missing}` : light === 0 ? 'dark' : rate === 5 ? 'max' : 'some';
    const text: Lines = {
      dark: at('It’s dark. No light, so no cooking!', 'No light, no photosynthesis. The plant has to live on sugar it saved.'),
      some: at('The leaf is making sugar. More sunshine makes more!', 'It’s working: light + water + carbon dioxide make sugar + oxygen. Turn up the light.'),
      max: at('Wow, so many bubbles! That is oxygen, the air we breathe.', 'Full speed! Lots of sugar for the plant, and lots of oxygen for us.'),
      'no-water': at('No water! The leaf kitchen stopped.', 'Without water, photosynthesis stops, even in bright light. Every ingredient matters.'),
      'no-air': at('No air to cook with! The leaf kitchen stopped.', 'Without carbon dioxide, there’s nothing to build sugar from. Every ingredient matters.'),
      'no-both': at('No water and no air! Nothing can cook.', 'Two ingredients are missing. Light alone can’t make sugar.'),
      summer: at('A summer leaf, full of green stuff. Slide to fall!', 'In summer the leaf is packed with green chlorophyll, which hides the other colors.'),
      fading: at('The green is going away!', 'In fall the tree stops making chlorophyll, and the green fades.'),
      gold: at('Yellow and orange! They were hiding there all along.', 'The yellow and orange were there all summer, hidden by the green.'),
    };
    const leafColor = mode === 'fall' ? mixHex('#22C55E', '#FBBF24', fade / 5) : '#22C55E';
    const vein = mode === 'fall' ? mixHex('#14532D', '#B45309', fade / 5) : '#14532D';
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={mode === 'fall' ? mixHex('#BAE6FD', '#FFEDD5', fade / 5) : mixHex('#1E1B4B', '#BAE6FD', light / 4)} />
          {mode === 'make' && light > 0 && <Sun x={70} y={62} r={16 + light * 5} />}
          {mode === 'make' && range(light).map((i) => <path key={i} d={`M${112 + i * 6} ${72 + i * 14} L${214 + i * 20} ${116 + i * 12}`} stroke="#FDE047" strokeWidth={7} strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={-t * 40} />)}
          <path d="M150 210 C200 80 430 70 540 200 C440 320 220 320 150 210Z" fill={leafColor} stroke={vein} strokeWidth={6} />
          <path d="M60 330 Q110 250 150 210 Q340 190 528 200" fill="none" stroke={vein} strokeWidth={9} strokeLinecap="round" />
          {[210, 270, 330, 390, 450].map((x) => <path key={x} d={`M${x} 200 q24 -36 50 -54 M${x} 200 q26 30 48 46`} fill="none" stroke={vein} strokeWidth={4} opacity={0.6} />)}
          {mode === 'fall' && range(30).map((i) => <circle key={i} cx={214 + scatter(i, 1) * 270} cy={148 + scatter(i, 2) * 110} r={6} fill="#16A34A" opacity={clamp(1 - fade / 5 - scatter(i, 3) * 0.3, 0, 1)} />)}
          {mode === 'fall' && range(18).map((i) => <circle key={i} cx={214 + scatter(i, 4) * 270} cy={148 + scatter(i, 5) * 110} r={6} fill={i % 2 ? '#F97316' : '#EAB308'} opacity={0.4 + (fade / 5) * 0.6} />)}
          {mode === 'make' && water === 'yes' && range(5).map((i) => {
            const p = (i / 5 + (rate > 0 ? t * 0.25 : 0)) % 1;
            return <circle key={i} cx={lerp(60, 150, p)} cy={lerp(330, 210, p) - Math.sin(p * Math.PI) * -10} r={7} fill="#38BDF8" stroke="#0369A1" strokeWidth={2} />;
          })}
          {mode === 'make' && co2 === 'yes' && range(5).map((i) => {
            const p = (scatter(i, 6) + (rate > 0 ? t * 0.15 : 0)) % 1;
            return <g key={i} opacity={1 - p * 0.6}><circle cx={lerp(600, 470, p)} cy={300 - i * 9 - p * 50} r={14} fill="#CBD5E1" stroke="#475569" strokeWidth={2} /><Txt x={lerp(600, 470, p)} y={304 - i * 9 - p * 50} size={11}>CO₂</Txt></g>;
          })}
          {mode === 'make' && range(rate * 5).map((i) => {
            const p = (scatter(i, 7) + t * 0.3) % 1;
            return <circle key={i} cx={240 + scatter(i, 8) * 250 + Math.sin(p * 9 + i) * 6} cy={lerp(134, 14, p)} r={5 + scatter(i, 9) * 6} fill="#fff" stroke="#38BDF8" strokeWidth={2.5} opacity={0.95 - p * 0.4} />;
          })}
          {mode === 'make' && range(rate).map((i) => <g key={i} transform={`translate(${262 + i * 46} 216) rotate(${i * 17})`}><rect x={-12} y={-12} width={24} height={24} rx={4} fill="#fff" stroke="#F472B6" strokeWidth={4} /></g>)}
          {mode === 'make' && <Txt x={320} y={346} size={19} fill={light > 1 ? '#0F172A' : '#fff'}>{`Sugar made: ${rate} out of 5`}</Txt>}
        </>
      ),
      caption: { id: `${mode}-${id}`, text: text[id] },
      checks: [mode === 'make' && rate === 5, mode === 'make' && missing !== null && light >= 1, mode === 'fall' && fade === 5],
      controls: (
        <>
          <SimChoices label="Pick a season" value={mode} onChange={setMode} options={[{ id: 'make', emoji: '🌞', label: 'Summer kitchen' }, { id: 'fall', emoji: '🍂', label: 'Fall colors' }]} />
          {mode === 'make' ? (
            <>
              <SimSlider label="Sunlight" value={light} min={0} max={5} onChange={setLight} display={['Dark', 'Dim', 'Cloudy', 'Bright', 'Sunny', 'Full sun'][light]} from="Dark" to="Full sun" color="#F59E0B" />
              <SimChoices label="Water?" value={water} onChange={setWater} options={[{ id: 'yes', emoji: '💧', label: 'Water on' }, { id: 'no', emoji: '🚱', label: 'No water' }]} />
              <SimChoices label="Carbon dioxide?" value={co2} onChange={setCo2} options={[{ id: 'yes', emoji: '💨', label: 'Air on' }, { id: 'no', emoji: '🚫', label: 'No carbon dioxide' }]} />
            </>
          ) : (
            <SimSlider label="Let fall come" value={fade} min={0} max={5} onChange={setFade} display={['Summer', 'Early fall', 'Cooler', 'Mid fall', 'Late fall', 'Peak color'][fade]} from="Summer" to="Fall" color="#F97316" />
          )}
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------- pollinate -- */

type Stop = 'hive' | 'appleA' | 'rose' | 'appleB';
const STOPS: Record<Stop, [number, number]> = { hive: [84, 92], appleA: [214, 168], rose: [366, 208], appleB: [532, 162] };

export const beeSim: SimDef = {
  lessonId: 'pl-pollen',
  title: at('Busy Bee!', 'Pollen Delivery'),
  intro: at(
    'Fly the bee from flower to flower and make an apple!',
    'You’re the bee. Carry pollen to a flower that can use it, then wait and see what grows.'
  ),
  missions: [
    at('Get yellow dust on the bee!', 'Pick up pollen from an apple blossom.'),
    at('Fly to the other apple tree. Drop off the dust!', 'Carry apple pollen to a blossom on the other apple tree.'),
    at('Wait for summer. What grows?', 'Let the summer go by and see the fruit.'),
  ],
  note: at(
    'Watch bees, but don’t touch them!',
    'Most apple trees need pollen from a different kind of apple tree, so orchards plant more than one kind. A real blossom needs several bee visits to grow a good apple.'
  ),
  useSim: ({ active }) => {
    const [at_, setAt] = useState<Stop>('hive');
    const [pollen, setPollen] = useState<'none' | 'apple' | 'rose'>('none');
    const [result, setResult] = useState<'none' | 'wrong' | 'yes'>('none');
    const summer = usePlayback(3, active);
    const t = useClock(active);
    const [bx, by] = STOPS[at_];
    const fly = (next: Stop) => {
      playWhoosh();
      setAt(next);
      if (next === 'appleA') setPollen('apple');
      if (next === 'rose') setPollen('rose');
      if (next === 'appleB') {
        if (pollen === 'apple') { setResult('yes'); playPowerUp(); }
        else if (pollen === 'rose' && result !== 'yes') setResult('wrong');
      }
    };
    const grown = result === 'yes' && summer.finished;
    const g = result === 'yes' ? summer.progress : 0;
    const id = grown ? 'apple' : summer.finished ? 'nothing' : summer.playing ? 'growing' : at_ === 'hive' ? 'hive' : at_ === 'appleA' ? 'pickup' : at_ === 'rose' ? 'rose' : result === 'yes' ? 'delivered' : pollen === 'rose' ? 'wrong' : 'empty';
    const text: Lines = {
      hive: at('Buzz! The bee is hungry. Fly to a flower!', 'The bee needs food for the hive. Pick a flower to visit.'),
      pickup: at('Slurp! The bee drinks, and yellow dust sticks to its fuzz.', 'While the bee sips nectar, sticky pollen clings to its fuzzy body.'),
      rose: at('Now the bee has rose dust. An apple flower can’t use it!', 'Rose pollen now. It only works on roses, so it can’t help an apple blossom.'),
      wrong: at('That was rose dust. Apple flowers need apple dust!', 'No match. A flower needs pollen from its own kind. Get some from the first apple tree.'),
      empty: at('No dust yet! Visit the first apple tree.', 'The bee has no pollen to deliver yet. Visit the first apple tree.'),
      delivered: at('Dust delivered! Now the flower can make an apple.', 'Pollinated! Apple pollen from another apple tree reached this flower. Now it can make seeds.'),
      growing: at('The days go by...', 'The petals fall, and the bottom of the flower starts to change.'),
      apple: at('An apple! With seeds inside for new trees.', 'The flower became a fruit with seeds inside. Thanks, bee!'),
      nothing: at('No apple. The flower never got apple dust!', 'No fruit. This flower never got apple pollen, so it couldn’t make seeds.'),
    };
    const blossom = (x: number, y: number, pet: string, s = 1, o = 1) => (
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
        {range(5).map((i) => <ellipse key={i} transform={`rotate(${i * 72})`} cx={0} cy={-27} rx={19} ry={25} fill={pet} stroke="#F9A8D4" strokeWidth={2.5} />)}
        <circle r={13} fill="#A3E635" />
        {range(8).map((i) => <circle key={i} cx={Math.cos(i * 0.785) * 15} cy={Math.sin(i * 0.785) * 15} r={4} fill="#FACC15" stroke="#CA8A04" strokeWidth={1} />)}
      </g>
    );
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill={mixHex('#BAE6FD', '#FEF9C3', summer.progress)} />
          <rect y={312} width={640} height={48} fill="#65A30D" />
          <g fill="#F59E0B" stroke="#92400E" strokeWidth={3}>
            <rect x={56} y={34} width={56} height={24} rx={12} /><rect x={44} y={54} width={80} height={24} rx={12} /><rect x={38} y={74} width={92} height={24} rx={12} /><rect x={46} y={94} width={76} height={22} rx={11} />
            <circle cx={84} cy={92} r={10} fill="#451A03" />
          </g>
          <Txt x={84} y={134} size={15}>The hive</Txt>
          {[214, 532].map((x) => (
            <g key={x}>
              <path d={`M${x} 316 C${x - 4} 280 ${x + 6} 240 ${x} 196`} stroke="#78350F" strokeWidth={14} fill="none" strokeLinecap="round" />
              <circle cx={x - 34} cy={226} r={29} fill="#22C55E" /><circle cx={x + 36} cy={232} r={28} fill="#16A34A" /><circle cx={x} cy={256} r={30} fill="#22C55E" />
              <Txt x={x} y={345} size={15} fill="#fff">{x === 214 ? 'Apple tree 1' : 'Apple tree 2'}</Txt>
            </g>
          ))}
          <path d="M366 316 V226" stroke="#15803D" strokeWidth={8} strokeLinecap="round" />
          <Leaf x={366} y={288} s={0.5} turn={-24} />
          <Emoji x={366} y={214} size={66}>🌹</Emoji>
          <Txt x={366} y={345} size={15} fill="#fff">Rose</Txt>
          {blossom(214, 168, '#FDF2F8')}
          {g < 0.95 && blossom(532, 162, '#FDF2F8', 1, clamp(1 - g * 2.2, 0, 1))}
          {g > 0.25 && <Emoji x={532} y={172} size={lerp(16, 84, (g - 0.25) / 0.75)}>{g > 0.8 ? '🍎' : '🍏'}</Emoji>}
          {summer.playing && range(8).map((i) => <ellipse key={i} cx={500 + scatter(i, 1) * 80} cy={lerp(180, 306, clamp(summer.progress * 2 - scatter(i, 2) * 0.5, 0, 1))} rx={8} ry={5} fill="#FBCFE8" opacity={result === 'yes' ? 1 : 0} />)}
          {!grown && (
            <g transform={`translate(${bx + Math.sin(t * 5) * 4} ${by - 54 + Math.cos(t * 7) * 3})`}>
              <Emoji x={0} y={0} size={58}>🐝</Emoji>
              {pollen !== 'none' && range(9).map((i) => <circle key={i} cx={-20 + scatter(i, 1) * 38} cy={2 + scatter(i, 2) * 20} r={4} fill={pollen === 'apple' ? '#FACC15' : '#FB7185'} stroke="#92400E" strokeWidth={1} />)}
            </g>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [pollen === 'apple', result === 'yes', grown],
      controls: (
        <>
          <SimChoices
            label="Fly to"
            value={at_}
            onChange={(v) => { summer.reset(); fly(v); }}
            options={[
              { id: 'appleA', emoji: '🌸', label: 'Apple tree 1' },
              { id: 'rose', emoji: '🌹', label: 'Rose' },
              { id: 'appleB', emoji: '🌸', label: 'Apple tree 2' },
              { id: 'hive', emoji: '🍯', label: 'The hive' },
            ]}
          />
          <div className="space-y-3">
            <SimAction disabled={summer.playing} onClick={() => { playTap(); summer.play(); }}>☀️ Let summer go by</SimAction>
            <SimAction disabled={summer.playing} onClick={() => { playTap(); summer.reset(); setAt('hive'); setPollen('none'); setResult('none'); }}>🔄 Start spring again</SimAction>
          </div>
        </>
      ),
    };
  },
};

export const PLANT_SIMS: SimDef[] = [seedSim, stemSim, sunFoodSim, beeSim];

import React, { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBubblePop, playHeartbeat, playPowerUp, playTap, playWhoosh } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, SimAction, SimChoices, SimSlider, Stars, Sun, Txt, clamp, lerp, mixHex, range, scatter, useClock, usePlayback, type SimDef } from './kit';
import { MOUSE_C, SLEEPERS, desertAirC, energyAt, kelpWeb, lizardC, monarchStage, type LizardSpot, type Sleeper } from './science';

type Lines = Record<string, AgeText>;

/* ------------------------------------------------------------- camouflage -- */

const barkColor = (v: number) => mixHex('#E7E5E4', '#44403C', v / 6);

const Moth: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -10 C-26 -42 -70 -30 -66 4 C-62 32 -22 34 0 12 C22 34 62 32 66 4 C70 -30 26 -42 0 -10Z" fill={color} stroke="#57534E" strokeWidth={1.6} strokeOpacity={0.55} />
    <path d="M-52 -6 q14 10 34 4 M52 -6 q-14 10 -34 4 M-44 12 q12 6 26 0 M44 12 q-12 6 -26 0" stroke="#57534E" strokeWidth={2.4} fill="none" opacity={0.45} />
    <ellipse cx={0} cy={4} rx={6} ry={19} fill="#57534E" opacity={0.75} />
    <path d="M-2 -14 q-6 -14 -14 -17 M2 -14 q6 -14 14 -17" stroke="#57534E" strokeWidth={2} fill="none" />
  </g>
);

export const camoSim: SimDef = {
  lessonId: 'ah-camo',
  title: at('Hide the Moth!', 'Camouflage Lab'),
  intro: at(
    'Color the moth so the hungry bird can’t find it!',
    'Match a moth to its tree, then send in a hungry bird. Then dress an arctic fox for the season.'
  ),
  missions: [
    at('Hide the moth on the dark tree.', 'Hide a moth on the dark tree from the bird.'),
    at('Hide a moth on the light tree, too.', 'Now hide one on the light tree.'),
    at('Give the fox the right coat for the snow!', 'Give the arctic fox the right coat for winter.'),
  ],
  note: at(
    'Real moths can’t pick their color. They are born with it.',
    'A real moth can’t choose its color. Moths that match get eaten less, so more of them live to have babies that match, too. That’s natural selection.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'moth' | 'fox'>('moth');
    const [bark, setBark] = useState<'dark' | 'light'>('dark');
    const [shade, setShade] = useState(1);
    const [season, setSeason] = useState<'winter' | 'summer'>('winter');
    const [coat, setCoat] = useState<'white' | 'brown'>('brown');
    const bird = usePlayback(1.8, active);
    const t = useClock(active);
    const barkV = bark === 'dark' ? 5 : 1;
    const hidden = Math.abs(shade - barkV) <= 1;
    const id = mode === 'fox' ? `${season}-${coat}` : bird.playing ? 'looking' : bird.finished ? (hidden ? 'safe' : 'caught') : hidden ? 'match' : 'stands-out';
    const text: Lines = {
      match: at('Where did it go? Great hiding! Now send the bird.', 'A close match. Send the bird to test it.'),
      'stands-out': at('I can see that moth! Change its color.', 'Easy to spot. The moth and the bark don’t match yet.'),
      looking: at('The bird is looking...', 'The bird scans the bark for anything that stands out.'),
      safe: at('The bird missed it! The moth is safe.', 'Safe! The bird flew right past. Blending in keeps the moth alive.'),
      caught: at('Uh-oh, the bird saw it! Match the tree better.', 'Spotted! A moth that doesn’t match its background gets found quickly.'),
      'winter-white': at('A white fox in white snow. So hard to see!', 'White on white! The arctic fox can sneak up on lemmings in the snow.'),
      'winter-brown': at('A brown fox in the snow. Everyone can see it!', 'A brown coat on snow is easy to spot, so its prey runs away.'),
      'summer-brown': at('A brown fox on brown ground. Great hiding!', 'In summer the snow is gone, so a brown coat matches the rocks and plants.'),
      'summer-white': at('A white fox with no snow. Oops!', 'Without snow, a white coat stands out. That’s why the fox grows a new coat for summer.'),
    };
    const snow = season === 'winter';
    const fur = coat === 'white' ? '#F8FAFC' : '#8B6B4A';
    const birdX = lerp(-60, 720, bird.progress);
    return {
      alt: text[id].big,
      stage:
        mode === 'moth' ? (
          <>
            <rect width={640} height={360} fill="#BBF7D0" />
            <rect x={150} width={340} height={360} fill={barkColor(barkV)} />
            {range(34).map((i) => <path key={i} d={`M${160 + scatter(i, 1) * 316} ${scatter(i, 2) * 340} q${(scatter(i, 3) - 0.5) * 16} 26 0 ${36 + scatter(i, 4) * 40}`} stroke={barkColor(clamp(barkV + (i % 2 ? 1.2 : -0.9), 0, 6))} strokeWidth={5} strokeLinecap="round" fill="none" />)}
            {!(bird.finished && !hidden) && <Moth x={330} y={196} color={barkColor(shade)} />}
            {(bird.playing || (bird.finished && !hidden)) && <Emoji x={bird.finished ? 420 : birdX} y={bird.finished ? 150 : 90 + Math.sin(bird.progress * 9) * 22} size={86} flip>🐦</Emoji>}
            {bird.finished && !hidden && <Moth x={470} y={158} color={barkColor(shade)} s={0.4} />}
            {bird.finished && hidden && <><circle cx={330} cy={194} r={84} fill="none" stroke="#22C55E" strokeWidth={5} strokeDasharray="11 10" /><Emoji x={560} y={90} size={60}>✅</Emoji></>}
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={snow ? '#DBEAFE' : '#BAE6FD'} />
            <path d="M0 180 Q160 130 330 172 T640 150 V360 H0 Z" fill={snow ? '#F8FAFC' : '#A58A64'} />
            {snow ? range(26).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={(scatter(i, 2) * 360 + t * 20) % 360} r={3} fill="#fff" stroke="#BFDBFE" strokeWidth={1} />) : range(16).map((i) => <ellipse key={i} cx={scatter(i, 1) * 640} cy={210 + scatter(i, 2) * 140} rx={16 + scatter(i, 3) * 18} ry={9} fill={i % 3 ? '#8B6B4A' : '#65A30D'} />)}
            <g transform="translate(320 250)">
              <path d="M96 8 Q184 -6 190 40 Q176 78 100 46 Z" fill={fur} stroke="#64748B" strokeWidth={2.4} />
              <ellipse cx={26} cy={18} rx={92} ry={46} fill={fur} stroke="#64748B" strokeWidth={2.4} />
              {[-34, -8, 58, 84].map((x) => <rect key={x} x={x} y={46} width={19} height={42} rx={9} fill={fur} stroke="#64748B" strokeWidth={2.4} />)}
              <path d="M-106 -56 L-94 -88 L-72 -62 M-52 -62 L-32 -88 L-22 -54" fill={fur} stroke="#64748B" strokeWidth={2.4} strokeLinejoin="round" />
              <path d="M-116 -26 Q-108 -70 -62 -70 Q-14 -70 -10 -24 Q-24 12 -62 26 Q-100 12 -116 -26Z" fill={fur} stroke="#64748B" strokeWidth={2.4} />
              <circle cx={-82} cy={-26} r={5.5} fill="#1C1917" /><circle cx={-42} cy={-26} r={5.5} fill="#1C1917" />
              <ellipse cx={-62} cy={2} rx={8} ry={6} fill="#1C1917" />
            </g>
            <Txt x={320} y={38} size={22}>{snow ? 'Snowy winter' : 'Summer'}</Txt>
          </>
        ),
      caption: { id, text: text[id] },
      checks: [mode === 'moth' && bird.finished && hidden && bark === 'dark', mode === 'moth' && bird.finished && hidden && bark === 'light', mode === 'fox' && snow && coat === 'white'],
      controls: (
        <>
          <SimChoices label="Who is hiding?" value={mode} onChange={setMode} options={[{ id: 'moth', emoji: '🦋', label: 'A moth' }, { id: 'fox', emoji: '🦊', label: 'Arctic fox' }]} />
          {mode === 'moth' ? (
            <>
              <SimChoices label="Which tree?" value={bark} onChange={(v) => { setBark(v); bird.reset(); }} options={[{ id: 'dark', emoji: '🌳', label: 'Dark tree' }, { id: 'light', emoji: '🪵', label: 'Light tree' }]} />
              <SimSlider label="Moth’s color" value={shade} min={0} max={6} onChange={(v) => { setShade(v); bird.reset(); }} display={['Palest', 'Pale', 'Light gray', 'Gray', 'Dark gray', 'Dark', 'Darkest'][shade]} from="Light" to="Dark" color="#78716C" />
              <SimAction disabled={bird.playing} onClick={() => { playWhoosh(); bird.play(); }}>🐦 Send the hungry bird</SimAction>
            </>
          ) : (
            <>
              <SimChoices label="What season is it?" value={season} onChange={setSeason} options={[{ id: 'winter', emoji: '❄️', label: 'Snowy winter' }, { id: 'summer', emoji: '🌼', label: 'Summer' }]} />
              <SimChoices label="Pick a coat" value={coat} onChange={setCoat} options={[{ id: 'white', emoji: '🤍', label: 'White coat' }, { id: 'brown', emoji: '🤎', label: 'Brown coat' }]} />
            </>
          )}
        </>
      ),
    };
  },
};

/* --------------------------------------------------------------- food web -- */

const CHAIN = [
  { emoji: '🌾', name: 'Grass', w: 460 },
  { emoji: '🦗', name: 'Grasshoppers', w: 340 },
  { emoji: '🐭', name: 'Mice', w: 220 },
  { emoji: '🦉', name: 'Owl', w: 120 },
];

export const webSim: SimDef = {
  lessonId: 'ah-foodweb',
  title: at('Save the Kelp Forest!', 'Kelp Forest & Energy Lab'),
  intro: at(
    'Sea urchins are eating all the kelp! Who can help?',
    'Change the number of otters and watch the whole web change. Then follow energy up a food chain.'
  ),
  missions: [
    at('Bring back the otters and grow a big kelp forest!', 'Bring back enough otters to regrow the kelp forest.'),
    at('Take all the otters away. What happens?', 'Take every otter away and watch the web.'),
    at('Send energy all the way up to the owl.', 'Pass energy from the grass up to the owl. How much is left?'),
  ],
  note: at(
    'Real forests have lots more animals!',
    'A simple model of what scientists saw along the Pacific coast. The “about 10%” rule is an average: real food webs range from around 5% to 20%.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'kelp' | 'energy'>('kelp');
    const [otters, setOtters] = useState(1);
    const [step, setStep] = useState(0);
    const t = useClock(active);
    const { urchins, kelp } = kelpWeb(otters);
    const id = mode === 'energy' ? `energy-${step}` : otters === 0 ? 'none' : kelp >= 8 ? 'forest' : 'some';
    const text: Lines = {
      none: at('No otters! Now there are urchins everywhere, and they ate the kelp.', 'No otters, so urchins multiplied and ate the forest. Scientists call this an urchin barren.'),
      some: at('Just a few otters, and lots of urchins. Add more otters!', 'A few otters eat some urchins, but the kelp is still losing. Add more.'),
      forest: at('A big, beautiful kelp forest! The fish came back, too.', 'More otters, fewer urchins, tall kelp, and a home for fish. One animal changed the whole web.'),
      'energy-0': at('Grass gets its energy from the Sun. Pass it on!', 'The grass caught 10,000 units of energy from the Sun. Pass it up the chain.'),
      'energy-1': at('Grasshoppers eat grass. They get just a little of its energy.', 'About 1,000 units reach the grasshoppers. The other 90% was used for living or lost as heat.'),
      'energy-2': at('Mice eat grasshoppers. Now there is even less!', 'About 100 units reach the mice. Another 90% is gone.'),
      'energy-3': at('One owl at the top, with just a tiny bit left. That’s why owls are few!', 'Only about 10 units of the 10,000 reach the owl. That’s why there are so few top hunters.'),
    };
    return {
      alt: text[id].big,
      stage:
        mode === 'kelp' ? (
          <>
            <rect width={640} height={360} fill="#0EA5E9" />
            <rect width={640} height={26} fill="#BAE6FD" />
            <path d="M0 26 q40 -13 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" fill="none" stroke="#fff" strokeWidth={4} />
            <rect y={312} width={640} height={48} fill="#A16207" />
            {range(12).map((i) => {
              const h = Math.max(0, kelp - scatter(i, 1) * 1.6) * 27;
              const x = 36 + i * 52;
              const sway = Math.sin(t * 1.4 + i) * 12;
              return h > 8 && (
                <g key={i}>
                  <path d={`M${x} 316 Q${x + sway} ${316 - h * 0.55} ${x + sway * 0.6} ${316 - h}`} stroke="#4D7C0F" strokeWidth={7} fill="none" strokeLinecap="round" />
                  {range(Math.floor(h / 26)).map((k) => <ellipse key={k} cx={x + sway * (k / 9) + (k % 2 ? 14 : -14)} cy={304 - k * 26} rx={16} ry={6} fill="#84CC16" stroke="#4D7C0F" strokeWidth={1.5} transform={`rotate(${k % 2 ? -22 : 22} ${x + (k % 2 ? 14 : -14)} ${304 - k * 26})`} />)}
                </g>
              );
            })}
            {range(urchins * 3).map((i) => {
              const [x, y] = [22 + ((i * 97) % 600), 314 + (i % 3) * 14];
              return <g key={i} stroke="#4C1D95" strokeWidth={2.6} strokeLinecap="round">{range(9).map((k) => <path key={k} d={`M${x} ${y} l${Math.cos(k * 0.7) * 16} ${Math.sin(k * 0.7) * 16}`} />)}<circle cx={x} cy={y} r={8} fill="#7C3AED" /></g>;
            })}
            {kelp >= 6 && range(kelp - 4).map((i) => <Emoji key={i} x={(90 + i * 104 + t * 16) % 660} y={130 + (i % 3) * 48} size={32} flip>🐠</Emoji>)}
            {range(otters).map((i) => <Emoji key={i} x={90 + i * 112} y={50 + Math.sin(t * 2 + i) * 5} size={58}>🦦</Emoji>)}
            <rect x={400} y={92} width={226} height={96} rx={18} fill="#fff" opacity={0.93} />
            {[['Otters', otters / 5, '#92400E'], ['Urchins', urchins / 10, '#7C3AED'], ['Kelp', kelp / 10, '#65A30D']].map(([name, v, c], i) => (
              <g key={name as string}>
                <Txt x={414} y={118 + i * 27} size={15} anchor="start">{name as string}</Txt>
                <rect x={484} y={106 + i * 27} width={128} height={14} rx={7} fill="#E2E8F0" />
                <rect x={484} y={106 + i * 27} width={128 * (v as number)} height={14} rx={7} fill={c as string} />
              </g>
            ))}
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#FEF9C3" />
            <Sun x={64} y={58} r={28} />
            {CHAIN.map((c, i) => {
              const y = 268 - i * 74;
              const on = i <= step;
              return (
                <g key={c.name} opacity={on ? 1 : 0.28}>
                  <rect x={350 - c.w / 2} y={y} width={c.w} height={68} rx={12} fill={['#84CC16', '#FACC15', '#FB923C', '#F87171'][i]} stroke="#451A03" strokeWidth={3} />
                  <Emoji x={350} y={y + 25} size={36}>{c.emoji}</Emoji>
                  <Txt x={350} y={y + 60} size={14}>{on ? energyAt(i).toLocaleString('en-US') : '?'}</Txt>
                  <Txt x={i === 3 ? 440 : 352 + c.w / 2 + 6} y={y + 40} size={15} anchor="start">{i === 0 ? '' : c.name}</Txt>
                </g>
              );
            })}
            <Txt x={64} y={308} size={15}>Grass</Txt>
            <Txt x={64} y={128} size={15}>Sunlight</Txt>
          </>
        ),
      caption: { id, text: text[id] },
      checks: [mode === 'kelp' && kelp >= 8, mode === 'kelp' && otters === 0, mode === 'energy' && step === 3],
      controls: (
        <>
          <SimChoices label="Pick a lab" value={mode} onChange={setMode} options={[{ id: 'kelp', emoji: '🦦', label: 'Kelp forest' }, { id: 'energy', emoji: '⚡', label: 'Pass the energy' }]} />
          {mode === 'kelp' ? (
            <SimSlider label="How many otters?" value={otters} min={0} max={5} onChange={(v) => { playBubblePop(); setOtters(v); }} display={`${otters}`} from="None" to="Lots" color="#92400E" />
          ) : (
            <SimAction onClick={() => { playPowerUp(); setStep((s) => (s + 1) % 4); }}>{step === 3 ? '🔄 Start over' : '⚡ Pass it up'}</SimAction>
          )}
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------- hibernation -- */

const COLD_MONTHS = ['August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April'];
// How deep the winter rest is in each month above, 0 (awake) to 1 (deepest).
const REST = [0, 0, 0.1, 0.8, 1, 1, 1, 0.5, 0];
const FAT = [0.45, 0.75, 1, 0.9, 0.75, 0.6, 0.45, 0.32, 0.25];
const SLEEPER: Record<Sleeper, { emoji: string; name: string }> = {
  groundhog: { emoji: '🦫', name: 'Groundhog' },
  bear: { emoji: '🐻', name: 'Black bear' },
  frog: { emoji: '🐸', name: 'Wood frog' },
};

const Groundhog: React.FC<{ asleep: boolean }> = ({ asleep }) => (
  <g stroke="#451A03" strokeWidth={3} strokeLinejoin="round">
    <path d="M62 22 Q112 30 108 4 Q104 -14 70 0 Z" fill="#57341A" />
    <ellipse cx={14} cy={8} rx={72} ry={44} fill="#A47148" />
    <ellipse cx={16} cy={26} rx={50} ry={22} fill="#D6A878" stroke="none" />
    <circle cx={-78} cy={-24} r={9} fill="#8B5E3C" /><circle cx={-44} cy={-30} r={9} fill="#8B5E3C" />
    <ellipse cx={-62} cy={2} rx={36} ry={30} fill="#A47148" />
    <ellipse cx={-76} cy={12} rx={19} ry={14} fill="#E7CBA9" stroke="none" />
    <ellipse cx={-88} cy={4} rx={7} ry={5} fill="#1C1917" stroke="none" />
    {asleep ? <path d="M-74 -8 q7 6 14 0" fill="none" /> : <circle cx={-66} cy={-8} r={5} fill="#1C1917" stroke="none" />}
    <path d="M-80 18 v9 h7 v-8" fill="#fff" strokeWidth={2} />
    <ellipse cx={-26} cy={44} rx={17} ry={9} fill="#8B5E3C" /><ellipse cx={46} cy={48} rx={20} ry={9} fill="#8B5E3C" />
  </g>
);

export const sleepSim: SimDef = {
  lessonId: 'ah-winter',
  title: at('Shh! Winter Sleepers', 'Winter Survival Monitor'),
  intro: at(
    'Peek under the snow! Watch a sleeping animal’s heart slow down.',
    'Pick an animal, move through the winter, and read its heartbeat, temperature, and fat.'
  ),
  missions: [
    at('Find the groundhog in January. Is its heart slow?', 'Check the groundhog’s heart and temperature in January.'),
    at('Now check the bear. Is it warm or cold?', 'Check the bear in January. How is it different?'),
    at('Freeze the frog, then thaw it out in spring!', 'Freeze the wood frog in winter, then bring it to April.'),
  ],
  note: at(
    'Never wake a sleeping wild animal!',
    'Typical numbers from studies: they vary from animal to animal. Real groundhogs also warm up and wake for a little while every week or two, all winter long.'
  ),
  useSim: ({ active }) => {
    const [who, setWho] = useState<Sleeper>('groundhog');
    const [m, setM] = useState(0);
    const [froze, setFroze] = useState(false);
    const t = useClock(active);
    const rest = REST[m];
    const data = SLEEPERS[who];
    const beats = Math.round(lerp(data.awake[0], data.asleep[0], rest));
    const temp = Math.round(lerp(data.awake[1], data.asleep[1], rest));
    const deep = rest === 1;
    const snow = m >= 4 && m <= 7;
    const id = who === 'frog' ? (deep ? 'frog-ice' : m === 8 ? (froze ? 'frog-thaw' : 'frog-awake') : rest > 0 ? 'frog-half' : 'frog-awake') : deep ? `${who}-deep` : rest === 0 ? (m === 8 ? `${who}-spring` : 'fall') : 'half';
    const text: Lines = {
      fall: at('Munch, munch! It’s getting ready for winter.', 'Late summer and fall: eat, eat, eat. That fat is winter fuel.'),
      half: at('Shh, it’s slowing down...', `Its heart is at about ${beats} beats a minute, and changing.`),
      'groundhog-deep': at('Its heart is so slow! And its body is very cold.', `True hibernation: about ${beats} beats a minute, and a body at only ${temp}°C. It’s barely using any energy.`),
      'bear-deep': at('The bear’s heart is slow, but its body is still warm!', `About ${beats} beats a minute, but its body stays at about ${temp}°C. So some scientists say it’s not a true hibernator.`),
      'groundhog-spring': at('Good morning, groundhog! It’s hungry and thin.', 'Awake again! It burned most of its fat over the winter.'),
      'bear-spring': at('Good morning, bear! It didn’t eat all winter.', 'Awake after months with no food or water. It lived on its fat.'),
      'frog-awake': at('Ribbit! A wood frog in the forest.', 'A wood frog, awake on the forest floor. Take it into winter.'),
      'frog-half': at('The frog is getting very cold...', 'The temperature is dropping, and ice is starting to form or melt.'),
      'frog-ice': at('The frog is frozen like an ice pop! Its heart stopped. But it’s okay!', 'Frozen! Its heart has stopped, and up to about two thirds of its body water is ice. Sugar in its cells protects them.'),
      'frog-thaw': at('It thawed out and hopped away! Wow!', 'It thawed, its heart started again, and it hopped off. Scientists are still working out how.'),
    };
    const beat = beats > 0 ? Math.max(0, Math.sin(t * Math.PI * 2 * (beats / 60))) ** 6 : 0;
    const pulse = range(121).map((i) => {
      // A strip of 12 seconds: each heartbeat is one spike.
      const sec = i / 10;
      const phase = (sec * beats) / 60 % 1;
      const y = beats > 0 && (phase * 60) / beats < 0.2 ? -26 : 0;
      return `${24 + i * 2} ${108 + y}`;
    }).join(' L');
    const size = who === 'bear' ? 128 : 74;
    const fat = who === 'frog' ? 1 : 0.86 + FAT[m] * 0.3;
    return {
      alt: `${SLEEPER[who].name} in ${COLD_MONTHS[m]}: ${who === 'frog' ? (beats ? 'heart beating' : 'heart stopped') : `${beats} heartbeats a minute`}, body at ${temp} degrees Celsius.`,
      stage: (
        <>
          <rect width={640} height={170} fill={snow ? '#CBD5E1' : m === 8 ? '#BBF7D0' : '#FED7AA'} />
          {snow ? range(24).map((i) => <circle key={i} cx={scatter(i, 1) * 640} cy={(scatter(i, 2) * 170 + t * 18) % 166} r={3} fill="#fff" />) : <Sun x={594} y={44} r={22} />}
          <rect y={160} width={640} height={200} fill="#78350F" />
          <rect y={152} width={640} height={16} fill={snow ? '#F8FAFC' : '#65A30D'} />
          {range(26).map((i) => <circle key={i} cx={scatter(i, 3) * 640} cy={184 + scatter(i, 4) * 170} r={3 + scatter(i, 5) * 5} fill="#92400E" />)}
          {who === 'frog' ? (
            <>
              <ellipse cx={400} cy={214} rx={112} ry={50} fill="#451A03" />
              {range(9).map((i) => <Emoji key={i} x={306 + i * 23} y={(i % 2 ? 168 : 160) + (i % 3) * 4} size={34} rotate={i * 47}>🍂</Emoji>)}
            </>
          ) : (
            <>
              <path d="M560 160 Q560 214 480 226" stroke="#451A03" strokeWidth={42} fill="none" strokeLinecap="round" />
              <ellipse cx={400} cy={262} rx={154} ry={80} fill="#451A03" />
              <path d="M282 312 Q400 350 520 312 Q500 332 400 338 Q304 334 282 312Z" fill="#D97706" />
            </>
          )}
          <g transform={`translate(400 ${who === 'frog' ? 224 : 270}) scale(${fat} ${fat * (1 + (deep && who !== 'frog' ? Math.sin(t * 0.8) * 0.02 : 0))})`}>
            {who === 'groundhog' ? <Groundhog asleep={rest > 0.4} /> : <Emoji x={0} y={0} size={size}>{SLEEPER[who].emoji}</Emoji>}
            {who === 'frog' && rest > 0 && <><circle r={48} fill="#BAE6FD" opacity={0.6 * rest} stroke="#fff" strokeWidth={3} />{deep && [[-30, -34], [32, -26], [-26, 30], [30, 32]].map(([x, y]) => <Emoji key={`${x}`} x={x} y={y} size={20}>❄️</Emoji>)}</>}
          </g>
          {rest > 0.4 && who !== 'frog' && range(3).map((i) => <Txt key={i} x={478 + i * 18} y={228 - i * 20} size={16 + i * 6} fill="#FDE68A">z</Txt>)}
          <rect x={12} y={12} width={264} height={136} rx={18} fill="#0F172A" />
          <Emoji x={38} y={38} size={26 + beat * 10}>{beats === 0 ? '🩵' : '❤️'}</Emoji>
          <Txt x={62} y={45} size={19} anchor="start" fill="#fff">{beats === 0 ? 'Heart stopped' : who === 'frog' ? 'Heart beating' : `${beats} beats a minute`}</Txt>
          <path d={`M${pulse}`} fill="none" stroke="#4ADE80" strokeWidth={3} strokeLinejoin="round" />
          <Txt x={24} y={138} size={16} anchor="start" fill="#7DD3FC">{`Body: ${temp}°C (${Math.round(temp * 1.8 + 32)}°F)`}</Txt>
          <Txt x={440} y={38} size={24}>{COLD_MONTHS[m]}</Txt>
          {who !== 'frog' && (
            <g>
              <Txt x={26} y={214} size={16} anchor="start" fill="#fff">Stored fat</Txt>
              <rect x={26} y={224} width={170} height={20} rx={10} fill="#451A03" />
              <rect x={26} y={224} width={170 * FAT[m]} height={20} rx={10} fill="#FACC15" />
            </g>
          )}
        </>
      ),
      caption: { id: `${who}-${id}`, text: text[id] },
      checks: [who === 'groundhog' && m === 5, who === 'bear' && m === 5, id === 'frog-thaw'],
      controls: (
        <>
          <SimChoices
            label="Who is sleeping?"
            value={who}
            onChange={(v) => { playHeartbeat(); setWho(v); setFroze(v === 'frog' && REST[m] === 1); }}
            options={[
              { id: 'groundhog', emoji: '🦫', label: 'Groundhog' },
              { id: 'bear', emoji: '🐻', label: 'Black bear' },
              { id: 'frog', emoji: '🐸', label: 'Wood frog' },
            ]}
          />
          <SimSlider label="Month" value={m} min={0} max={8} onChange={(v) => { setM(v); if (who === 'frog' && REST[v] === 1) setFroze(true); }} display={COLD_MONTHS[m]} from="August" to="April" color="#38BDF8" />
        </>
      ),
    };
  },
};

/* ------------------------------------------------------- warm and cold blood -- */

const heatColor = (c: number) => (c < 25 ? mixHex('#2563EB', '#FACC15', clamp((c - 8) / 17, 0, 1)) : mixHex('#FACC15', '#DC2626', clamp((c - 25) / 15, 0, 1)));

export const bloodSim: SimDef = {
  lessonId: 'ah-warm',
  title: at('Lizard or Mouse?', 'Body Heat Lab'),
  intro: at(
    'Help the lizard get warm in the desert. Watch the mouse, too!',
    'Track a lizard and a mouse through a desert day. Only one of them controls its heat from inside.'
  ),
  missions: [
    at('Warm up the lizard in the morning Sun!', 'Get the lizard to 35°C or warmer in the Sun.'),
    at('It is a hot afternoon! Cool the lizard down.', 'In the hot afternoon, find the lizard a place to cool off.'),
    at('Go to the middle of the night. Who is still warm?', 'Go to nighttime and compare the two animals.'),
  ],
  note: at(
    'Red means warm. Blue means cool.',
    'A simple model of a desert day. Real lizards move back and forth all day to stay close to their favorite temperature. A real mouse would rest in its burrow in the heat, too.'
  ),
  useSim: ({ active }) => {
    const [hour, setHour] = useState(6);
    const [spot, setSpot] = useState<LizardSpot>('shade');
    const t = useClock(active);
    const air = desertAirC(hour);
    const liz = lizardC(hour, spot);
    const night = hour < 6 || hour >= 20;
    const clock = `${((hour + 11) % 12) + 1} ${hour % 24 < 12 ? 'AM' : 'PM'}`;
    const id = night ? (spot === 'burrow' ? 'night-burrow' : 'night') : liz >= 45 ? 'too-hot' : liz >= 35 ? 'warm' : spot === 'burrow' ? 'burrow' : liz < 25 ? 'cold' : 'okay';
    const text: Lines = {
      cold: at('The lizard is cold and slow. Put it in the Sun!', `The lizard is only ${Math.round(liz)}°C and sluggish. The mouse makes its own heat and stays at 37°C.`),
      okay: at('The lizard is getting warmer.', `The lizard is ${Math.round(liz)}°C. It takes its heat from the air, the ground, and the Sun.`),
      warm: at('The lizard is toasty and fast! It’s as warm as the mouse.', `${Math.round(liz)}°C! “Cold-blooded” doesn’t mean cold. The Sun warmed it up to about the same as the mouse.`),
      'too-hot': at('Ouch, too hot! Move the lizard to the shade or the burrow.', `${Math.round(liz)}°C is dangerous! A lizard can’t sweat, so it has to move to shade or a burrow.`),
      burrow: at('Ahh, nice and cool under the ground.', 'Underground it stays about 25°C all day, so the burrow is a good place to escape the heat.'),
      night: at('Brr! The lizard is cold, but the mouse is still warm.', `The desert cooled off, and so did the lizard: ${Math.round(liz)}°C. The mouse is still 37°C, but it has to eat much more to do that.`),
      'night-burrow': at('The burrow is warmer than the cold night air.', 'At night the burrow stays warmer than the air outside. The mouse is still 37°C, wherever it is.'),
    };
    const [lx, ly] = { sun: [220, 214], shade: [416, 236], burrow: [330, 316] }[spot];
    const sunA = ((hour - 6) / 12) * Math.PI;
    const thermo = (x: number, c: number, name: string, emoji: string) => (
      <g>
        <rect x={x} y={14} width={128} height={72} rx={16} fill="#fff" stroke={heatColor(c)} strokeWidth={5} />
        <Emoji x={x + 32} y={48} size={38}>{emoji}</Emoji>
        <Txt x={x + 84} y={46} size={21}>{`${Math.round(c)}°C`}</Txt>
        <Txt x={x + 84} y={70} size={14} fill="#475569">{name}</Txt>
      </g>
    );
    return {
      alt: `${clock}. The lizard is ${Math.round(liz)} degrees and the mouse is ${MOUSE_C} degrees Celsius.`,
      stage: (
        <>
          <rect width={640} height={360} fill={night ? '#1E1B4B' : mixHex('#FDBA74', '#7DD3FC', clamp(Math.sin(sunA) * 1.6, 0, 1))} />
          {night ? <><Stars count={34} /><Emoji x={320} y={52} size={48}>🌙</Emoji></> : hour <= 18 && <Sun x={320 - Math.cos(sunA) * 280} y={246 - Math.sin(sunA) * 208} r={24} />}
          <path d="M0 250 Q160 232 320 246 T640 240 V360 H0 Z" fill={night ? '#78716C' : '#FBBF24'} />
          <path d="M112 252 Q120 206 186 214 Q270 206 302 252 Z" fill={night ? '#57534E' : '#D97706'} stroke="#78350F" strokeWidth={4} />
          <path d="M452 250 V136 M452 190 H486 V158 M452 210 H418 V176" stroke="#15803D" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <ellipse cx={424} cy={254} rx={62} ry={11} fill="#78350F" opacity={night ? 0.2 : 0.45} />
          <path d="M262 280 Q270 268 290 280 Q300 300 330 296 Q386 292 392 318 Q386 346 330 346 Q264 346 256 316 Q252 296 262 280Z" fill="#451A03" />
          <circle cx={lx} cy={ly} r={41} fill={heatColor(liz)} opacity={0.55} />
          <Emoji x={lx + (liz >= 30 && !night ? Math.sin(t * 5) * 4 : 0)} y={ly} size={58}>🦎</Emoji>
          <circle cx={566} cy={262} r={35} fill={heatColor(MOUSE_C)} opacity={0.55} />
          <Emoji x={566} y={262} size={46}>🐭</Emoji>
          {thermo(14, liz, 'Lizard', '🦎')}
          {thermo(498, MOUSE_C, 'Mouse', '🐭')}
          <Txt x={320} y={102} size={18} fill={night ? '#fff' : '#0F172A'}>{`${clock}, air ${Math.round(air)}°C`}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [!night && spot === 'sun' && liz >= 35, hour >= 13 && hour <= 18 && spot === 'burrow', night],
      controls: (
        <>
          <SimSlider label="Time of day" value={hour} min={6} max={26} onChange={setHour} display={clock} from="Morning" to="Night" color="#F97316" />
          <SimChoices
            label="Where is the lizard?"
            value={spot}
            onChange={(v) => { playTap(); setSpot(v); }}
            options={[
              { id: 'sun', emoji: '☀️', label: 'Sunny rock' },
              { id: 'shade', emoji: '🌵', label: 'Cactus shade' },
              { id: 'burrow', emoji: '🕳️', label: 'Burrow' },
            ]}
          />
        </>
      ),
    };
  },
};

/* ---------------------------------------------------------- metamorphosis -- */

const Caterpillar: React.FC<{ s: number; t: number }> = ({ s, t }) => (
  <g transform={`scale(${s})`}>
    {range(9).map((i) => {
      const y = Math.sin(t * 4 + i * 0.8) * 3;
      return (
        <g key={i} transform={`translate(${-104 + i * 25} ${y})`}>
          <ellipse rx={16} ry={21} fill="#FACC15" stroke="#1C1917" strokeWidth={1.5} />
          <path d="M-8 -17 V17" stroke="#1C1917" strokeWidth={6} /><path d="M3 -19 V19" stroke="#fff" strokeWidth={4} />
          <path d="M-3 20 v8" stroke="#1C1917" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    })}
    <circle cx={122} cy={-2} r={19} fill="#FACC15" stroke="#1C1917" strokeWidth={3} />
    <circle cx={128} cy={-6} r={3.6} fill="#1C1917" />
    <path d="M124 -20 q4 -20 16 -25 M112 -20 q-2 -18 4 -27" stroke="#1C1917" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

export const morphSim: SimDef = {
  lessonId: 'ah-morph',
  title: at('Grow a Butterfly!', 'Metamorphosis Lab'),
  intro: at(
    'Let the days go by and watch a tiny egg become a butterfly!',
    'Run a monarch’s life day by day. Then compare it with a grasshopper’s.'
  ),
  missions: [
    at('Grow the caterpillar as big as it gets!', 'Grow the caterpillar to its full size.'),
    at('Keep going until a butterfly comes out!', 'Go all the way to an adult butterfly.'),
    at('Now grow a grasshopper. Does it make a chrysalis?', 'Grow a grasshopper to an adult. Which stage did it skip?'),
  ],
  note: at(
    'If you find a chrysalis, look but don’t touch.',
    'Typical days for a monarch in warm weather: about 4 as an egg, 10 to 14 as a caterpillar, and 8 to 12 as a chrysalis. Cooler weather slows it down. A grasshopper takes longer than shown here.'
  ),
  useSim: ({ active }) => {
    const [bug, setBug] = useState<'monarch' | 'hopper'>('monarch');
    const [day, setDay] = useState(0);
    const t = useClock(active);
    const m = bug === 'monarch';
    const stage = m ? monarchStage(day) : day < 6 ? 'egg' : day < 26 ? 'nymph' : 'adult';
    const grow = clamp((day - 4) / 11, 0, 1);
    const big = m && day === 15;
    const ng = clamp((day - 6) / 20, 0, 1);
    const id = m ? (big ? 'larva-big' : stage === 'pupa' && day >= 25 ? 'pupa-clear' : `m-${stage}`) : `h-${stage}`;
    const text: Lines = {
      'm-egg': at('A teeny tiny egg on a milkweed leaf.', 'Stage 1, egg: a monarch lays each egg on milkweed, the only plant its caterpillars eat.'),
      'm-larva': at('A hungry caterpillar! Munch, munch, munch.', 'Stage 2, larva: it eats, grows, and sheds its skin when it gets too tight.'),
      'larva-big': at('What a big caterpillar! It’s ready to change.', 'Full size! It’s nearly 2,000 times heavier than when it hatched. Next, it hangs upside down.'),
      'm-pupa': at('A green chrysalis! Big changes are happening inside.', 'Stage 3, pupa: inside the chrysalis, much of its body breaks down and is rebuilt.'),
      'pupa-clear': at('Look! You can see orange wings inside!', 'Almost ready: the chrysalis turns clear, and you can see folded orange wings.'),
      'm-adult': at('A butterfly! It dries its wings and flies away.', 'Stage 4, adult! It pumps up its wings, lets them dry, and flies off.'),
      'h-egg': at('Grasshopper eggs in the ground.', 'Stage 1, egg: grasshoppers lay their eggs in the soil.'),
      'h-nymph': at('A baby grasshopper! It already looks like a grown-up, but tiny.', 'Stage 2, nymph: it looks like a small adult without full wings, and it sheds its skin as it grows.'),
      'h-adult': at('All grown up, with wings! It never made a chrysalis.', 'Stage 3, adult, with full wings. Only three stages: it skipped the pupa.'),
    };
    const wing = 0.62 + Math.abs(Math.sin(t * 3)) * 0.38;
    const stages = m ? [['🥚', 'egg'], ['🐛', 'larva'], ['🫛', 'pupa'], ['🦋', 'adult']] : [['🥚', 'egg'], ['🦗', 'nymph'], ['🦗', 'adult']];
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill="#DCFCE7" />
          {m ? (
            <>
              <path d="M-10 90 Q240 40 650 74" stroke="#4D7C0F" strokeWidth={15} fill="none" strokeLinecap="round" />
              {stage !== 'pupa' && <><path d="M96 262 C200 170 440 170 560 256 C440 322 206 326 96 262Z" fill="#65A30D" stroke="#3F6212" strokeWidth={5} /><path d="M96 262 Q330 246 548 256" stroke="#3F6212" strokeWidth={4} fill="none" /></>}
              {stage === 'larva' && range(Math.round(grow * 7)).map((i) => <circle key={i} cx={160 + i * 56} cy={i % 2 ? 196 : 306} r={19 + (i % 3) * 4} fill="#DCFCE7" />)}
              {stage === 'egg' && <g transform="translate(320 236)"><ellipse rx={15} ry={20} fill="#FEFCE8" stroke="#A16207" strokeWidth={3} />{[-7, 0, 7].map((x) => <path key={x} d={`M${x} -15 V15`} stroke="#CA8A04" strokeWidth={1.6} />)}</g>}
              {stage === 'larva' && <g transform="translate(320 226)"><Caterpillar s={lerp(0.16, 1.15, grow)} t={t} /></g>}
              {stage === 'pupa' && (
                <g transform={`translate(320 66) rotate(${Math.sin(t * 1.5) * 2})`}>
                  <path d="M0 0 V24" stroke="#1C1917" strokeWidth={6} />
                  <path d="M0 22 C40 30 60 66 58 98 C54 146 22 188 0 206 C-22 188 -54 146 -58 98 C-60 66 -40 30 0 22Z" fill={day >= 25 ? '#D6D3D1' : '#4ADE80'} stroke={day >= 25 ? '#57534E' : '#15803D'} strokeWidth={4} opacity={day >= 25 ? 0.85 : 1} />
                  {day >= 25 && <path d="M-36 84 Q-34 150 -4 186 Q-6 120 -36 84Z M36 84 Q34 150 4 186 Q6 120 36 84Z" fill="#F97316" stroke="#1C1917" strokeWidth={5} />}
                  <path d="M-50 74 Q0 88 50 74" stroke="#FACC15" strokeWidth={5} strokeDasharray="4 6" fill="none" />
                </g>
              )}
              {stage === 'adult' && (
                <g transform={`translate(320 ${170 + Math.sin(t * 2) * 8})`}>
                  {[-1, 1].map((s) => (
                    <g key={s} transform={`scale(${s * wing} 1)`}>
                      <path d="M6 -6 C40 -112 142 -112 146 -52 C146 -12 66 10 6 6Z" fill="#F97316" stroke="#1C1917" strokeWidth={8} strokeLinejoin="round" />
                      <path d="M6 6 C56 10 108 36 96 78 C78 112 24 74 6 26Z" fill="#FB923C" stroke="#1C1917" strokeWidth={8} strokeLinejoin="round" />
                      <path d="M10 -4 Q70 -40 134 -66 M10 0 Q70 -14 138 -34 M10 12 Q50 36 86 82" stroke="#1C1917" strokeWidth={4} fill="none" />
                      {[[132, -84], [140, -62], [116, -96], [88, 88], [98, 62]].map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r={4} fill="#fff" />)}
                    </g>
                  ))}
                  <ellipse rx={8} ry={44} fill="#1C1917" /><circle cy={-48} r={10} fill="#1C1917" />
                  <path d="M-3 -56 q-10 -26 -24 -30 M3 -56 q10 -26 24 -30" stroke="#1C1917" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              )}
            </>
          ) : (
            <>
              <rect y={250} width={640} height={110} fill="#A16207" />
              {range(44).map((i) => <path key={i} d={`M${i * 15} 254 q${(scatter(i, 1) - 0.5) * 22} -30 ${(scatter(i, 2) - 0.5) * 26} ${-36 - scatter(i, 3) * 50}`} stroke={i % 2 ? '#4D7C0F' : '#65A30D'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
              {stage === 'egg' ? range(9).map((i) => <ellipse key={i} cx={488 + (i % 3) * 32} cy={284 + Math.floor(i / 3) * 21} rx={13} ry={7} fill="#FEF3C7" stroke="#78350F" strokeWidth={2} transform={`rotate(-20 ${488 + (i % 3) * 32} ${284 + Math.floor(i / 3) * 21})`} />) : (
                <g transform={`translate(320 ${238 - lerp(20, 58, ng) - (stage === 'adult' ? Math.abs(Math.sin(t * 2.4)) * 34 : 0)}) scale(${lerp(0.34, 1, ng)})`}>
                  <path d="M56 6 L104 -58 L142 58" stroke="#3F6212" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M-34 20 L-52 56 M4 22 L-6 58" stroke="#3F6212" strokeWidth={8} strokeLinecap="round" />
                  <path d="M-84 -6 Q-64 -34 0 -30 Q92 -24 136 8 Q60 34 -30 28 Q-80 26 -84 -6Z" fill="#84CC16" stroke="#3F6212" strokeWidth={5} />
                  {stage === 'adult' ? <path d="M-34 -28 Q70 -46 164 0 Q80 14 -20 0Z" fill="#A3E635" stroke="#3F6212" strokeWidth={4} opacity={0.95} /> : <path d="M-30 -26 Q0 -34 20 -18 Q-6 -8 -26 -10Z" fill="#A3E635" stroke="#3F6212" strokeWidth={4} />}
                  <circle cx={-88} cy={-14} r={26} fill="#84CC16" stroke="#3F6212" strokeWidth={5} /><circle cx={-98} cy={-20} r={7} fill="#1C1917" />
                  <path d="M-98 -36 q-14 -34 -40 -40 M-88 -38 q-4 -34 -22 -50" stroke="#3F6212" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              )}
            </>
          )}
          <g transform={`translate(${320 - stages.length * 46} 312)`}>
            {stages.map(([e, k], i) => (
              <g key={k} transform={`translate(${46 + i * 92} 16)`}>
                <circle r={24} fill={stage === k ? '#FDE047' : '#fff'} stroke="#3F6212" strokeWidth={stage === k ? 5 : 2} opacity={stage === k ? 1 : 0.75} />
                <Emoji x={0} y={0} size={!m && k === 'nymph' ? 18 : 27}>{e}</Emoji>
                {i < stages.length - 1 && <Txt x={46} y={7} size={20}>→</Txt>}
              </g>
            ))}
          </g>
          <rect x={14} y={14} width={150} height={42} rx={18} fill="#fff" opacity={0.95} />
          <Txt x={89} y={42} size={20}>{m ? `Day ${day}` : { egg: 'Egg', nymph: 'Nymph', adult: 'Adult' }[stage as 'egg' | 'nymph' | 'adult']}</Txt>
        </>
      ),
      caption: { id, text: text[id] },
      checks: [big, m && stage === 'adult', !m && stage === 'adult'],
      controls: (
        <>
          <SimChoices label="Pick a baby bug" value={bug} onChange={(v) => { playTap(); setBug(v); setDay(0); }} options={[{ id: 'monarch', emoji: '🦋', label: 'Butterfly' }, { id: 'hopper', emoji: '🦗', label: 'Grasshopper' }]} />
          <SimSlider label="Let it grow" value={day} min={0} max={30} onChange={setDay} display={m ? `Day ${day}` : day < 6 ? 'Egg' : day < 26 ? 'Growing' : 'Grown up'} from="Egg" to="Grown up" color="#F97316" />
        </>
      ),
    };
  },
};

export const ANIMAL_SIMS: SimDef[] = [camoSim, webSim, sleepSim, bloodSim, morphSim];

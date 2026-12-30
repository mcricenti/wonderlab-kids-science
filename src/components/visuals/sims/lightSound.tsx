import { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playNote, playSpark, playTap } from '../../../engine/audio';
import type { AgeText } from '../../../types/science';
import { Emoji, Person, SimAction, SimChoices, SimSlider, Stars, Sun, Txt, clamp, lerp, mixHex, range, useClock, usePlayback, type SimDef } from './kit';
import { shadowScale, stringHz, sunShadow } from './science';

type Lines = Record<string, AgeText>;
const RAINBOW = ['#EF4444', '#F97316', '#FACC15', '#22C55E', '#3B82F6', '#8B5CF6'];

/* ---------------------------------------------------------------- shadows -- */

/** A dinosaur puppet about 68 units tall, centered on 0, 0. Its shadow uses the same shape. */
const DINO = 'M-30 -30 Q-30 -36 -22 -36 L-4 -36 Q6 -34 6 -22 Q8 -8 16 -4 Q28 2 42 20 Q26 16 18 16 L18 30 L24 34 L10 34 L6 18 L-2 20 L-2 30 L4 34 L-10 34 L-10 12 Q-16 2 -12 -8 L-20 -4 L-22 -8 L-12 -14 L-12 -18 L-28 -18 L-28 -22 L-14 -24 L-30 -25 Z';

const WALL_X = 560;
const LAMP_X = 70;
type Stuff = 'puppet' | 'paper' | 'glass';

export const shadowSim: SimDef = {
  lessonId: 'ls-shadows',
  title: at('Shadow Show', 'Shadow Lab'),
  intro: at(
    'Move the dinosaur puppet and make a giant shadow!',
    'Slide the puppet between the flashlight and the wall. Then go outside and move the Sun.'
  ),
  missions: [
    at('Make a giant dinosaur shadow!', 'Make the shadow at least 3 times as tall as the puppet.'),
    at('Try the clear glass. Where did the shadow go?', 'Try the clear glass dinosaur and see what happens to the shadow.'),
    at('Go outside and find the shortest shadow of the day.', 'Outside, find the time with the shortest shadow.'),
  ],
  note: at(
    'Never look right at the Sun!',
    'The Sun part uses a day when the Sun climbs to 70° at midday. How high it gets depends on where you live and the season. Never look right at the Sun.'
  ),
  useSim: () => {
    const [mode, setMode] = useState<'lamp' | 'sun'>('lamp');
    const [spot, setSpot] = useState(7);
    const [stuff, setStuff] = useState<Stuff>('puppet');
    const [hour, setHour] = useState(8);
    const dist = spot / 10; // share of the way from the lamp to the wall
    const scale = shadowScale(dist, 1);
    const px = lerp(LAMP_X, WALL_X, dist);
    const half = 34;
    const dark = { puppet: 0.82, paper: 0.36, glass: 0.06 }[stuff];

    const sunDeg = 70 * Math.sin(((hour - 6) / 12) * Math.PI);
    const len = Math.min(3.4, sunShadow(Math.max(sunDeg, 8)));
    const morning = hour < 12;
    const kidH = 96;
    const sa = ((hour - 6) / 12) * Math.PI;
    const [sx, sy] = [320 - Math.cos(sa) * 270, 292 - Math.sin(sa) * 236];

    const lampId = stuff === 'glass' ? 'glass' : stuff === 'paper' ? 'paper' : scale >= 3 ? 'giant' : scale > 1.6 ? 'medium' : 'small';
    const sunId = hour === 12 ? 'noon' : morning ? 'morning' : 'evening';
    const clock = `${((hour + 11) % 12) + 1} ${hour < 12 ? 'AM' : 'PM'}`;
    const text: Lines = {
      giant: at('ROAR! A giant shadow! The puppet is close to the light.', `The shadow is ${scale.toFixed(1)} times as tall as the puppet. Close to the light, it blocks a wide slice of it.`),
      medium: at('The shadow is getting bigger! Slide closer to the light.', `The shadow is ${scale.toFixed(1)} times as tall. Slide the puppet closer to the light.`),
      small: at('A little shadow. Slide the puppet closer to the light!', `Near the wall, the shadow is about the puppet’s own size: ${scale.toFixed(1)} times.`),
      paper: at('A fuzzy, pale shadow. Some light gets through!', 'Thin tissue paper is translucent: some light gets through, so the shadow is pale.'),
      glass: at('Hardly any shadow! Light goes right through the glass.', 'Clear glass is transparent, so nearly all the light passes through and there is hardly any shadow.'),
      noon: at('Lunchtime! The Sun is high, and the shadow is short.', 'Midday: the Sun is highest, so the shadow is the shortest of the day.'),
      morning: at('Morning! The Sun is low, so the shadow is long.', 'The low morning Sun makes a long shadow, pointing away from the Sun.'),
      evening: at('The Sun is going down, and the shadow grows long again.', 'As the Sun sinks, the shadow stretches out on the other side.'),
    };
    const id = mode === 'lamp' ? lampId : sunId;
    return {
      alt: mode === 'lamp' ? `A dinosaur puppet with a shadow ${scale.toFixed(1)} times its size.` : `${clock}. The kid’s shadow is ${len.toFixed(1)} times the kid’s height.`,
      stage:
        mode === 'lamp' ? (
          <>
            <rect width={640} height={360} fill="#312E81" />
            <path d={`M${LAMP_X} 180 L${WALL_X} -30 V390 Z`} fill="#FDE68A" opacity={0.55} />
            <rect x={WALL_X} width={80} height={360} fill="#FEF3C7" />
            <path d={`M${px} ${180 - half} L${WALL_X} ${180 - half * scale} V${180 + half * scale} L${px} ${180 + half} Z`} fill="#1E1B4B" opacity={dark * 0.6} />
            <g opacity={dark}>
              <clipPath id="shadow-wall"><rect x={WALL_X} width={80} height={360} /></clipPath>
              <g clipPath="url(#shadow-wall)">
                <path d={DINO} transform={`translate(${WALL_X + 38} 180) scale(${Math.min(1, 0.45 * scale)} ${scale})`} fill="#1E1B4B" />
              </g>
            </g>
            <g transform={`translate(${LAMP_X} 180)`}>
              <path d="M-58 -13 H-14 L4 -27 V27 L-14 13 H-58 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth={4} strokeLinejoin="round" />
              <ellipse cx={5} cy={0} rx={7} ry={26} fill="#FEF9C3" />
            </g>
            <path d={`M${px} ${180 + half - 4} V338`} stroke="#92400E" strokeWidth={7} strokeLinecap="round" />
            <g opacity={stuff === 'glass' ? 0.35 : stuff === 'paper' ? 0.7 : 1}>
              <path d={DINO} transform={`translate(${px} 180)`} fill={stuff === 'puppet' ? '#65A30D' : '#E0F2FE'} stroke="#1A2E05" strokeWidth={2.5} strokeLinejoin="round" />
              <circle cx={px - 12} cy={150} r={2.6} fill="#1A2E05" />
            </g>
            {stuff !== 'puppet' && <rect x={px - 40} y={142} width={80} height={76} rx={14} fill={stuff === 'glass' ? '#E0F2FE' : '#fff'} opacity={stuff === 'glass' ? 0.22 : 0.4} stroke="#fff" strokeWidth={3} />}
            <rect x={210} y={14} width={220} height={40} rx={20} fill="#fff" opacity={0.94} />
            <Txt x={320} y={41} size={18}>{`Shadow: ${scale.toFixed(1)} times`}</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={mixHex('#FDBA74', '#7DD3FC', clamp(sunDeg / 40, 0, 1))} />
            <Sun x={sx} y={sy} r={28} />
            <rect y={292} width={640} height={68} fill="#86EFAC" />
            <ellipse cx={320 + (hour === 12 ? 0 : (morning ? 1 : -1) * (len * kidH) / 2)} cy={304} rx={Math.max(26, (len * kidH) / 2)} ry={11} fill="#14532D" opacity={0.6} />
            <Person x={320} y={304} h={kidH} />
            <Txt x={320} y={344} size={20}>{`${clock}: shadow ${len >= 3.4 ? 'super long' : `${len.toFixed(1)} times as long as the kid is tall`}`}</Txt>
          </>
        ),
      caption: { id: `${mode}-${id}`, text: text[id] },
      checks: [mode === 'lamp' && stuff === 'puppet' && scale >= 3, mode === 'lamp' && stuff === 'glass', mode === 'sun' && hour === 12],
      controls: (
        <>
          <SimChoices
            label="Pick a light"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'lamp', emoji: '🔦', label: 'Flashlight' },
              { id: 'sun', emoji: '☀️', label: 'The Sun' },
            ]}
          />
          {mode === 'lamp' ? (
            <div className="space-y-3">
              <SimSlider label="Move the puppet" value={spot} min={2} max={9} onChange={setSpot} display={`${spot * 20} cm from the light`} from="By the light" to="By the wall" color="#F59E0B" />
              <SimChoices
                label="What is the dinosaur made of?"
                value={stuff}
                onChange={setStuff}
                options={[
                  { id: 'puppet', emoji: '🧸', label: 'Cardboard' },
                  { id: 'paper', emoji: '🧻', label: 'Tissue paper' },
                  { id: 'glass', emoji: '🥛', label: 'Clear glass' },
                ]}
              />
            </div>
          ) : (
            <SimSlider label="Time of day" value={hour} min={7} max={17} onChange={setHour} display={clock} from="Morning" to="Evening" color="#F97316" />
          )}
        </>
      ),
    };
  },
};

/* ----------------------------------------------------------------- colors -- */

const LEVEL = [0, 130, 255];
const hex2 = (v: number) => v.toString(16).padStart(2, '0');

export const colorSim: SimDef = {
  lessonId: 'ls-rainbow',
  title: at('Rainbow Maker', 'Prism & Color Mixer'),
  intro: at(
    'Turn on the light and make a rainbow! Then mix colored lights.',
    'Split white light with a prism, mix red, green, and blue light, and look at an apple under different lights.'
  ),
  missions: [
    at('Shine white light in the prism. Rainbow!', 'Send white light through the prism.'),
    at('Mix all three lights to make white.', 'Turn all three lights up full to make white.'),
    at('Shine green light on the red apple. What color is it?', 'Look at a red apple under pure green light.'),
  ],
  note: at(
    'Mixing lights is different from mixing paint!',
    'Light and paint mix differently: mixing lights adds color, and mixing paints takes light away. A real prism spreads colors less than this drawing shows.'
  ),
  useSim: () => {
    const [mode, setMode] = useState<'prism' | 'mix' | 'apple'>('prism');
    const [beam, setBeam] = useState<'off' | 'white' | 'red'>('off');
    const [rgb, setRgb] = useState({ r: 0, g: 0, b: 0 });
    const [lamp, setLamp] = useState<'white' | 'red' | 'green'>('white');
    const mixed = `#${hex2(LEVEL[rgb.r])}${hex2(LEVEL[rgb.g])}${hex2(LEVEL[rgb.b])}`;
    const { r, g, b } = rgb;
    const mixId = r + g + b === 0 ? 'mix-none' : r === 2 && g === 2 && b === 2 ? 'mix-white' : r && g && !b ? 'mix-yellow' : r && b && !g ? 'mix-magenta' : g && b && !r ? 'mix-cyan' : r && g && b ? 'mix-pale' : 'mix-one';
    const id = mode === 'prism' ? `beam-${beam}` : mode === 'mix' ? mixId : `apple-${lamp}`;
    const text: Lines = {
      'beam-off': at('Here is a glass prism. Turn on a light!', 'A prism is a triangle of glass. Pick a light to send through it.'),
      'beam-white': at('A rainbow! White light has all these colors inside.', 'Glass bends each color by a different amount: red the least, violet the most. So white light fans out.'),
      'beam-red': at('Only red comes out. Red light has just red inside.', 'Red light bends too, but it can’t split. There is only red in it.'),
      'mix-none': at('All the lights are off, so it’s dark. Slide one up!', 'No light at all looks black. Slide up a color.'),
      'mix-one': at('One color. Now add another!', 'Just one light. Add a second color where they overlap.'),
      'mix-yellow': at('Red and green light make yellow. Surprise!', 'Red plus green light makes yellow. That’s how a screen makes yellow, with no yellow light at all.'),
      'mix-magenta': at('Red and blue light make pink-purple!', 'Red plus blue light makes magenta.'),
      'mix-cyan': at('Green and blue light make a bright sky color!', 'Green plus blue light makes cyan.'),
      'mix-pale': at('Almost! Turn all three all the way up.', 'All three are on, but not at full. Turn them all the way up.'),
      'mix-white': at('White! All three lights together make white.', 'Red, green, and blue at full make white. Every tablet screen works this way.'),
      'apple-white': at('In white light, the apple bounces red to your eyes.', 'White light holds every color. The apple reflects the red and absorbs most of the rest.'),
      'apple-red': at('Red light! The apple still looks red.', 'There’s red light to reflect, so the apple looks bright red. The leaf turns dark.'),
      'apple-green': at('The apple looks almost black! There is no red light to bounce.', 'With no red light to reflect, a red apple looks nearly black. The green leaf still looks green.'),
    };
    const apple = { white: '#DC2626', red: '#EF2020', green: '#1C1917' }[lamp];
    const leaf = { white: '#22C55E', red: '#1C1917', green: '#22C55E' }[lamp];
    const glow = { white: '#FFFFFF', red: '#FF4040', green: '#40FF60' }[lamp];
    return {
      alt: text[id].big,
      stage: (
        <>
          <rect width={640} height={360} fill="#0F172A" />
          {mode === 'prism' && (
            <>
              {beam !== 'off' && <path d="M66 236 L262 186" stroke={beam === 'white' ? '#fff' : '#EF4444'} strokeWidth={12} strokeLinecap="round" />}
              {beam === 'white' && RAINBOW.map((c, i) => {
                const y = 128 + i * 38;
                return <path key={c} d={`M262 ${184 + i * 0.6} L364 ${178 + i * 5} L364 ${184 + i * 5} L262 ${186 + i * 0.6} Z M364 ${176 + i * 5} L640 ${y} V${y + 38} L364 ${182 + i * 5} Z`} fill={c} />;
              })}
              {beam === 'red' && <path d="M262 186 L364 180 L640 144" fill="none" stroke="#EF4444" strokeWidth={12} strokeLinejoin="round" />}
              <path d="M312 78 L416 266 H208 Z" fill="#BAE6FD" opacity={0.3} stroke="#E0F2FE" strokeWidth={5} strokeLinejoin="round" />
              <g transform="translate(58 238) rotate(-14)">
                <path d="M-52 -15 H-6 L14 -25 V25 L-6 15 H-52 Z" fill="#94A3B8" stroke="#E2E8F0" strokeWidth={3} strokeLinejoin="round" />
              </g>
              <Txt x={312} y={318} size={20} fill="#fff">Glass prism</Txt>
            </>
          )}
          {mode === 'mix' && (
            <>
              {/* Where lights overlap, their amounts add up. */}
              <defs>
                <clipPath id="mix-green"><circle cx={378} cy={138} r={104} /></clipPath>
                <clipPath id="mix-blue"><circle cx={320} cy={234} r={104} /></clipPath>
              </defs>
              <circle cx={262} cy={138} r={104} fill={`#${hex2(LEVEL[r])}0000`} />
              <circle cx={378} cy={138} r={104} fill={`#00${hex2(LEVEL[g])}00`} />
              <circle cx={320} cy={234} r={104} fill={`#0000${hex2(LEVEL[b])}`} />
              <circle cx={262} cy={138} r={104} fill={`#${hex2(LEVEL[r])}${hex2(LEVEL[g])}00`} clipPath="url(#mix-green)" />
              <g clipPath="url(#mix-blue)">
                <circle cx={262} cy={138} r={104} fill={`#${hex2(LEVEL[r])}00${hex2(LEVEL[b])}`} />
                <circle cx={378} cy={138} r={104} fill={`#00${hex2(LEVEL[g])}${hex2(LEVEL[b])}`} />
                <circle cx={262} cy={138} r={104} fill={mixed} clipPath="url(#mix-green)" />
              </g>
              <rect x={508} y={120} width={104} height={104} rx={20} fill={mixed} stroke="#E2E8F0" strokeWidth={4} />
              <Txt x={560} y={252} size={16} fill="#fff">All mixed</Txt>
              <Txt x={90} y={140} size={18} fill="#FCA5A5">Red</Txt>
              <Txt x={90} y={172} size={18} fill="#86EFAC">Green</Txt>
              <Txt x={90} y={204} size={18} fill="#93C5FD">Blue</Txt>
              {[r, g, b].map((v, i) => range(2).map((k) => <rect key={`${i}-${k}`} x={122 + k * 16} y={128 + i * 32} width={12} height={12} rx={3} fill={k < v ? ['#EF4444', '#22C55E', '#3B82F6'][i] : '#334155'} />))}
            </>
          )}
          {mode === 'apple' && (
            <>
              <path d="M320 -10 L520 330 H120 Z" fill={glow} opacity={0.22} />
              <path d="M286 0 H354 L366 34 H274 Z" fill="#64748B" />
              <ellipse cx={320} cy={36} rx={44} ry={9} fill={glow} />
              <ellipse cx={320} cy={318} rx={210} ry={24} fill={glow} opacity={0.35} />
              <path d="M320 176 Q256 136 226 190 Q206 252 262 306 Q294 326 320 308 Q346 326 378 306 Q434 252 414 190 Q384 136 320 176Z" fill={apple} stroke="#0F172A" strokeWidth={3} />
              <path d="M320 178 Q318 148 332 126" stroke="#57340F" strokeWidth={8} fill="none" strokeLinecap="round" />
              <path d="M330 146 Q356 108 402 124 Q376 164 330 146Z" fill={leaf} stroke="#0F172A" strokeWidth={3} />
              <ellipse cx={262} cy={208} rx={13} ry={24} fill={lamp === 'green' ? '#14532D' : '#fff'} opacity={0.45} transform="rotate(20 262 208)" />
            </>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [mode === 'prism' && beam === 'white', mode === 'mix' && mixId === 'mix-white', mode === 'apple' && lamp === 'green'],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'prism', emoji: '🔺', label: 'Prism' },
              { id: 'mix', emoji: '🔴', label: 'Mix lights' },
              { id: 'apple', emoji: '🍎', label: 'See an apple' },
            ]}
          />
          {mode === 'prism' && (
            <SimChoices
              label="Shine a light"
              value={beam}
              onChange={(v) => { if (v === 'white') playSpark(); setBeam(v); }}
              options={[
                { id: 'off', emoji: '⚫', label: 'Off' },
                { id: 'white', emoji: '⚪', label: 'White beam' },
                { id: 'red', emoji: '🔴', label: 'Red beam' },
              ]}
            />
          )}
          {mode === 'mix' && (
            <div className="space-y-3">
              {(['r', 'g', 'b'] as const).map((k, i) => (
                <SimSlider key={k} label={['Red light', 'Green light', 'Blue light'][i]} value={rgb[k]} min={0} max={2} onChange={(v) => setRgb((o) => ({ ...o, [k]: v }))} display={['Off', 'Half', 'Full'][rgb[k]]} color={['#EF4444', '#22C55E', '#3B82F6'][i]} />
              ))}
            </div>
          )}
          {mode === 'apple' && (
            <SimChoices
              label="Shine on the apple"
              value={lamp}
              onChange={setLamp}
              options={[
                { id: 'white', emoji: '⚪', label: 'White light' },
                { id: 'red', emoji: '🔴', label: 'Red light' },
                { id: 'green', emoji: '🟢', label: 'Green light' },
              ]}
            />
          )}
        </>
      ),
    };
  },
};

/* ------------------------------------------------------ mirrors and lenses -- */

const HIT: [number, number] = [330, 220];
const TARGET_DEG = 110; // direction of the star from the mirror, counterclockwise from right

export const mirrorSim: SimDef = {
  lessonId: 'ls-mirrors',
  title: at('Bounce & Bend', 'Mirror & Lens Lab'),
  intro: at(
    'Turn the mirror to bounce the light onto the star!',
    'Aim a beam with a mirror, bend light with water, and focus it with a lens.'
  ),
  missions: [
    at('Bounce the light onto the star!', 'Turn the mirror until the beam hits the star.'),
    at('Pour water in the glass. Look at the straw!', 'Fill the glass and watch the straw seem to break.'),
    at('Make the light meet right on the eye’s back wall.', 'Change the lens until the light focuses on the back of the eye.'),
  ],
  note: at(
    'Never shine a bright light or a laser at anyone’s eyes.',
    'In a real eye, most of the bending happens at the clear front, called the cornea, and the lens does the fine focusing. Never point a laser or bright light at anyone’s eyes.'
  ),
  useSim: () => {
    const [mode, setMode] = useState<'mirror' | 'straw' | 'eye'>('mirror');
    const [turn, setTurn] = useState(30);
    const [water, setWater] = useState(0);
    const [lens, setLens] = useState(1);
    // The beam comes in from the left. A mirror tilted by an angle sends it off at twice that angle.
    const out = turn * 2;
    const hit = out === TARGET_DEG;
    const rad = (out * Math.PI) / 180;
    const reach = 420;
    const end: [number, number] = [HIT[0] + Math.cos(rad) * reach, HIT[1] - Math.sin(rad) * reach];
    const star: [number, number] = [HIT[0] + Math.cos((TARGET_DEG * Math.PI) / 180) * 176, HIT[1] - Math.sin((TARGET_DEG * Math.PI) / 180) * 176];
    const beamEnd = hit ? star : end;

    const focusX = [560, 520, 480, 440, 400][lens]; // flatter lens, farther focus; the retina sits at 480
    const sharp = focusX === 480;
    const spread = Math.abs(focusX - 480) / 80;
    const id = mode === 'mirror' ? (hit ? 'hit' : Math.abs(out - TARGET_DEG) <= 20 ? 'close' : 'miss') : mode === 'straw' ? (water === 0 ? 'dry' : water < 3 ? 'some' : 'full') : sharp ? 'sharp' : lens < 2 ? 'far' : 'near';
    const text: Lines = {
      miss: at('The light bounces off the mirror. Turn it to hit the star!', `The beam leaves at the same angle it came in. Turn the mirror, and the beam turns twice as much.`),
      close: at('So close! Turn it a little bit more.', 'Very close. A small turn of the mirror makes a bigger turn of the beam.'),
      hit: at('Got it! The light bounced right to the star.', 'Bullseye! The angle in equals the angle out. That is reflection.'),
      dry: at('No water, and the straw looks straight.', 'With only air around it, light from the straw comes straight to you.'),
      some: at('Look where the water starts. The straw looks bent!', 'Light from the underwater part bends as it leaves the water, so that part seems to shift.'),
      full: at('The straw looks broken! But it’s a trick of the light.', 'Refraction! Light changes direction going from water to air, so the straw only looks broken.'),
      far: at('Blurry! The light would meet behind the eye. Make the lens rounder.', 'The lens is too flat, so the light would meet behind the retina. Everything looks blurry. Glasses can fix that.'),
      near: at('Blurry! The light meets too soon. Make the lens flatter.', 'The lens bends too much, so the light meets before the retina and spreads out again. Glasses can fix that.'),
      sharp: at('Clear! The light meets right on the back of the eye.', 'In focus! The rays meet right on the retina, so the picture is sharp.'),
    };
    const waterY = 318 - water * 60;
    const bulge = 10 + lens * 7;
    return {
      alt: text[id].big,
      stage: (
        <>
          {mode === 'mirror' && (
            <>
              <rect width={640} height={360} fill="#1E1B4B" />
              <path d={`M70 ${HIT[1]} H${HIT[0]} L${beamEnd[0]} ${beamEnd[1]}`} fill="none" stroke="#FDE047" strokeWidth={8} strokeLinejoin="round" />
              <g transform="translate(56 220)">
                <path d="M-48 -14 H-2 L16 -24 V24 L-2 14 H-48 Z" fill="#94A3B8" stroke="#E2E8F0" strokeWidth={3} strokeLinejoin="round" />
              </g>
              <g transform={`translate(${HIT[0]} ${HIT[1]}) rotate(${-turn})`}>
                <rect x={-74} y={0} width={148} height={13} rx={4} fill="#64748B" />
                <rect x={-74} y={-5} width={148} height={7} rx={3} fill="#E0F2FE" />
              </g>
              <Emoji x={star[0]} y={star[1]} size={hit ? 76 : 52}>{hit ? '🌟' : '⭐'}</Emoji>
              <rect x={440} y={286} width={184} height={50} rx={18} fill="#fff" opacity={0.94} />
              <Txt x={532} y={318} size={19}>{`Mirror: ${turn}°`}</Txt>
            </>
          )}
          {mode === 'straw' && (
            <>
              <rect width={640} height={360} fill="#FDF2F8" />
              <rect y={320} width={640} height={40} fill="#D6A26B" />
              <path d={`M424 24 L${424 - (waterY - 24) * 0.36} ${waterY}`} stroke="#EF4444" strokeWidth={17} strokeLinecap="butt" />
              {water > 0 && <rect x={226} y={waterY} width={188} height={318 - waterY} fill="#7DD3FC" opacity={0.75} />}
              {/* The underwater part appears shifted and a little fatter. */}
              <path d={`M${424 - (waterY - 24) * 0.36 - (water ? 26 : 0)} ${waterY} L${424 - (308 - 24) * 0.36 - (water ? 38 : 0)} 308`} stroke={water ? '#F87171' : '#EF4444'} strokeWidth={water ? 22 : 17} />
              {water > 0 && <ellipse cx={320} cy={waterY} rx={94} ry={9} fill="#BAE6FD" stroke="#38BDF8" strokeWidth={2} />}
              <path d="M224 98 V318 H416 V98" fill="none" stroke="#64748B" strokeWidth={6} strokeLinejoin="round" />
              <ellipse cx={320} cy={98} rx={96} ry={11} fill="none" stroke="#64748B" strokeWidth={5} />
            </>
          )}
          {mode === 'eye' && (
            <>
              <rect width={640} height={360} fill="#ECFEFF" />
              <circle cx={360} cy={180} r={128} fill="#fff" stroke="#64748B" strokeWidth={6} />
              <path d="M250 114 Q214 180 250 246" fill="#CFFAFE" stroke="#64748B" strokeWidth={5} />
              <path d={`M474 122 Q500 180 474 238`} fill="none" stroke="#EF4444" strokeWidth={11} strokeLinecap="round" />
              {[-42, 0, 42].map((y) => {
                const xEnd = 482;
                const yEnd = 180 + y * (1 - (xEnd - 272) / (focusX - 272));
                return <path key={y} d={`M60 ${180 + y} H272 L${xEnd} ${yEnd}`} fill="none" stroke="#F59E0B" strokeWidth={5} strokeLinejoin="round" />;
              })}
              <path d={`M272 118 Q${272 + bulge * 1.4} 180 272 242 Q${272 - bulge * 1.4} 180 272 118Z`} fill="#38BDF8" opacity={0.65} stroke="#0369A1" strokeWidth={4} />
              <Txt x={272} y={340} size={18} outline="#ECFEFF">Lens</Txt>
              <Txt x={560} y={62} size={17}>What you see</Txt>
              <g opacity={sharp ? 1 : 0.5}>
                {(sharp ? [0] : [-1, 0, 1]).map((k) => <Emoji key={k} x={564 + k * spread * 13} y={112} size={62} opacity={sharp ? 1 : 0.55}>🐶</Emoji>)}
              </g>
            </>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [mode === 'mirror' && hit, mode === 'straw' && water === 3, mode === 'eye' && sharp],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'mirror', emoji: '🪞', label: 'Mirror' },
              { id: 'straw', emoji: '🥤', label: 'Straw trick' },
              { id: 'eye', emoji: '👁️', label: 'Inside an eye' },
            ]}
          />
          {mode === 'mirror' && <SimSlider label="Turn the mirror" value={turn} min={20} max={80} step={5} onChange={setTurn} display={`${turn}°`} from="Flat" to="Steep" color="#6366F1" />}
          {mode === 'straw' && <SimSlider label="Pour water" value={water} min={0} max={3} onChange={setWater} display={['Empty', 'A little', 'Half full', 'Full'][water]} from="Empty" to="Full" color="#38BDF8" />}
          {mode === 'eye' && <SimSlider label="Change the lens" value={lens} min={0} max={4} onChange={setLens} display={['Flattest', 'Flat', 'Medium', 'Round', 'Roundest'][lens]} from="Flat" to="Round" color="#0EA5E9" />}
        </>
      ),
    };
  },
};

/* ------------------------------------------------------------------ sound -- */

export const soundSim: SimDef = {
  lessonId: 'ls-sound',
  title: at('Pluck & Hush', 'String & Space Jar'),
  intro: at(
    'Pluck a string to make high and low sounds. Then take the air away!',
    'Change a string’s length and tightness to change its pitch. Then pump the air out of a jar with a ringing bell.'
  ),
  missions: [
    at('Make a very high sound!', 'Pluck the highest note you can.'),
    at('Make a very low sound!', 'Pluck the lowest note you can.'),
    at('Take all the air away. Can you hear the bell?', 'Pump out all the air while the bell rings.'),
  ],
  note: at(
    'Real strings wiggle too fast to see each wiggle.',
    'The picture slows the wiggles down a lot. 440 wiggles a second is the note musicians use to tune up. No pump takes out every bit of air, so a real bell gets very faint.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'string' | 'jar'>('string');
    const [long, setLong] = useState(3);
    const [tight, setTight] = useState(3);
    const [air, setAir] = useState(4);
    const pluck = usePlayback(2.2, active);
    const t = useClock(active);
    const cm = 30 + long * 10;
    const hz = Math.round(stringHz(cm, tight));
    const [top, low] = [long === 1 && tight === 5, long === 5 && tight === 1];
    const plucked = pluck.playing || pluck.finished;
    const id = mode === 'string' ? (!plucked ? 'string-ready' : top ? 'string-high' : low ? 'string-low' : 'string-mid') : `jar-${air === 4 ? 'full' : air === 0 ? 'none' : 'some'}`;
    const text: Lines = {
      'string-ready': at('Tap Pluck to make the string wiggle!', 'A string makes sound by vibrating. Pluck it, then change its length or tightness.'),
      'string-high': at('Ting! A short, tight string wiggles super fast. High sound!', `${hz} wiggles a second! Short and tight means fast vibrations and a high pitch.`),
      'string-low': at('Bommm! A long, loose string wiggles slowly. Low sound!', `Only ${hz} wiggles a second. Long and loose means slow vibrations and a low pitch.`),
      'string-mid': at('You made a sound! Try a shorter string or a tighter one.', `${hz} wiggles a second. Make the string shorter or tighter for a higher pitch.`),
      'jar-full': at('Ring, ring! The sound rides on the air in the jar.', 'The bell shakes the air, and the shaking travels to your ears.'),
      'jar-some': at('It’s getting quieter. There is less air to carry the sound.', 'Less air means fewer particles to pass the vibration along, so the bell sounds fainter.'),
      'jar-none': at('Silence! The bell still shakes, but there is no air. Space is like this!', 'The bell still rings, but with no air to carry the vibration, you hear nothing. That’s why space is silent.'),
    };
    const L = 160 + long * 70;
    const [x0, x1] = [320 - L / 2, 320 + L / 2];
    const fade = pluck.playing ? 1 - pluck.progress : pluck.finished ? 0.35 : 0;
    const wob = pluck.playing ? Math.cos(t * (6 + hz / 40)) : 1;
    const amp = (46 - tight * 5) * fade * wob;
    const waves = clamp(hz / 60, 2, 14);
    const pts = range(141).map((i) => `${40 + i * 4} ${308 + Math.sin((i / 140) * Math.PI * 2 * waves - t * 6) * 18 * (plucked ? Math.max(fade, 0.45) : 0)}`).join(' L');
    return {
      alt: mode === 'string' ? `A ${cm} centimeter string that vibrates ${hz} times a second.` : text[id].big,
      stage:
        mode === 'string' ? (
          <>
            <rect width={640} height={360} fill="#FFF7ED" />
            <rect x={60} y={96} width={520} height={110} rx={30} fill="#D97706" stroke="#78350F" strokeWidth={5} />
            <circle cx={320} cy={151} r={38} fill="#451A03" />
            <path d={`M${x0} 151 Q320 ${151 + amp * 2} ${x1} 151`} fill="none" stroke="#F8FAFC" strokeWidth={9 - tight} />
            {plucked && <path d={`M${x0} 151 Q320 ${151 - amp * 2} ${x1} 151`} fill="none" stroke="#FEF3C7" strokeWidth={3} opacity={0.6} />}
            {[x0, x1].map((x) => <rect key={x} x={x - 8} y={118} width={16} height={66} rx={6} fill="#1E293B" />)}
            <Txt x={320} y={58} size={28}>{`${hz} wiggles a second`}</Txt>
            <Txt x={320} y={254} size={17} fill="#9A3412">The sound it makes</Txt>
            <path d={`M${pts}`} fill="none" stroke="#EC4899" strokeWidth={5} strokeLinejoin="round" />
          </>
        ) : (
          <>
            <rect width={640} height={360} fill={air === 0 ? '#0B1026' : mixHex('#0B1026', '#BAE6FD', air / 4)} />
            {air === 0 && <Stars count={36} />}
            <rect y={310} width={640} height={50} fill="#64748B" />
            <path d="M210 306 V150 Q210 52 320 52 Q430 52 430 150 V306 Z" fill="#fff" opacity={0.14} />
            {range(air * 22).map((i) => <circle key={i} cx={224 + ((i * 47) % 192)} cy={110 + ((i * 71) % 184)} r={4} fill={air === 4 ? '#0284C7' : '#7DD3FC'} opacity={0.75} transform={`translate(${Math.sin(t * 7 + i) * 4} 0)`} />)}
            <Emoji x={320} y={210} size={96} rotate={Math.sin(t * 16) * 12}>🔔</Emoji>
            <path d="M210 306 V150 Q210 52 320 52 Q430 52 430 150 V306" fill="none" stroke="#E2E8F0" strokeWidth={6} />
            <rect x={196} y={302} width={248} height={14} rx={6} fill="#334155" />
            {range(air).map((i) => <path key={i} d={`M${456 + i * 24} ${190 - i * 13} q${16 + i * 4} ${20 + i * 13} 0 ${40 + i * 26}`} fill="none" stroke="#EC4899" strokeWidth={6} strokeLinecap="round" />)}
            <Emoji x={594} y={212} size={70}>{air === 0 ? '🤷' : '👂'}</Emoji>
            <Txt x={100} y={150} size={20} fill={air >= 3 ? '#0F172A' : '#fff'}>Air in the jar</Txt>
            <Txt x={100} y={188} size={32} fill={air >= 3 ? '#0F172A' : '#fff'}>{`${air * 25}%`}</Txt>
          </>
        ),
      caption: { id, text: text[id] },
      checks: [mode === 'string' && pluck.runs > 0 && plucked && top, mode === 'string' && plucked && low, mode === 'jar' && air === 0],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'string', emoji: '🎸', label: 'Pluck a string' },
              { id: 'jar', emoji: '🔔', label: 'Bell in a jar' },
            ]}
          />
          {mode === 'string' ? (
            <div className="space-y-3">
              <SimSlider label="String length" value={long} min={1} max={5} onChange={(v) => { setLong(v); pluck.reset(); }} display={`${cm} cm`} from="Short" to="Long" color="#D97706" />
              <SimSlider label="How tight?" value={tight} min={1} max={5} onChange={(v) => { setTight(v); pluck.reset(); }} display={['Loose', 'A bit loose', 'Medium', 'Tight', 'Very tight'][tight - 1]} from="Loose" to="Tight" color="#EC4899" />
              <SimAction onClick={() => { playNote(hz); pluck.play(); }}>🎵 Pluck!</SimAction>
            </div>
          ) : (
            <div className="space-y-3">
              <SimSlider label="Air in the jar" value={air} min={0} max={4} onChange={setAir} display={`${air * 25}%`} from="No air" to="Full of air" color="#0EA5E9" />
              <SimAction onClick={() => { if (air === 0) playTap(); else playNote(1200, air / 4); }}>🔔 Ring the bell</SimAction>
            </div>
          )}
        </>
      ),
    };
  },
};

export const LIGHT_SIMS: SimDef[] = [shadowSim, colorSim, mirrorSim, soundSim];

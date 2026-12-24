import React, { useEffect, useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playBubblePop, playPowerUp, playTap, playWhoosh } from '../../../engine/audio';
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
import {
  EARTH_RADIUS_KM,
  earthLayer,
  earthTempC,
  rockFamily,
  rockStep,
  type EarthLayer,
  type RockAction,
  type RockFamily,
  type RockState,
} from './science';

/* ------------------------------------------------------------- earth layers -- */

const LAYER_NAMES: Record<EarthLayer, string> = { crust: 'Crust', mantle: 'Mantle', outer: 'Outer Core', inner: 'Inner Core' };
const DRILL_STOPS = [0, 5, 12, 30, 100, 400, 800, 1200, 1600, 2000, 2400, 2800, 3000, 3400, 3800, 4200, 4600, 5000, 5300, 5700, 6100, EARTH_RADIUS_KM];

export const layersSim: SimDef = {
  lessonId: 'er-layers',
  title: at('Dig to the Middle of Earth!', 'Journey to the Center of Earth'),
  intro: at(
    'Drive a pretend digger all the way to the middle of Earth!',
    'Ride an imaginary heat-proof drill to the center. Watch the layer, the heat, and whether it is solid or liquid.'
  ),
  missions: [
    at('Dig through the thin crust and into the mantle.', 'Break through the crust into the mantle.'),
    at('Find the runny, melted metal.', 'Find the layer that is liquid metal.'),
    at('Go all the way to the very middle!', 'Reach the center of the inner core.'),
  ],
  note: at(
    'Nobody can really dig this deep. We draw the crust extra thick so you can see it.',
    'No real drill could do this. The crust is drawn thicker than it is, and temperatures are rough estimates. Scientists learned about the layers from earthquake waves.'
  ),
  useSim: ({ active }) => {
    const [stop, setStop] = useState(0);
    const t = useClock(active);
    const km = DRILL_STOPS[stop];
    const layer = earthLayer(km);
    const temp = Math.round(earthTempC(km) / (km < 40 ? 10 : 100)) * (km < 40 ? 10 : 100);
    // A slice of Earth: the center sits at the bottom of the picture.
    const cx = 220;
    const cy = 372;
    const R = 330;
    const crustPx = 16;
    const yFor = (k: number) => (k <= 35 ? cy - R + (k / 35) * crustPx : cy - (R - crustPx) * (1 - (k - 35) / (EARTH_RADIUS_KM - 35)));
    const rAt = (k: number) => cy - yFor(k);
    const drillY = yFor(km);
    const center = km === EARTH_RADIUS_KM;
    const id = center ? 'center' : km === 0 ? 'top' : km === 12 ? 'hole' : layer;
    const text: Record<string, ReturnType<typeof at>> = {
      top: at('You are on top of the crust, the thin rocky skin. Start digging!', 'You are standing on the crust. Compared with Earth, it is thinner than a peach’s skin.'),
      crust: at('You are in the crust. It is hard, solid rock.', 'The crust: solid rock, about 5 to 70 kilometers thick. It gets hotter as you go down.'),
      hole: at('This is as deep as people have ever dug!', 'The deepest hole ever drilled stopped here, at about 12 kilometers. The rest of this trip is pretend.'),
      mantle: at('The mantle! It is super hot rock that moves very, very slowly.', 'The mantle: solid rock so hot that it creeps along, a few centimeters a year. It is the thickest layer.'),
      outer: at('Splash! This metal is melted and runny. It makes Earth a magnet!', 'The outer core: liquid iron and nickel. As it swirls, it makes the magnetic field that points compasses north.'),
      inner: at('A solid metal ball, as hot as the outside of the Sun!', 'The inner core: about as hot as the Sun’s surface, yet solid, because of the enormous pressure.'),
      center: at('You made it to the very middle of Earth!', 'The center of Earth, about 6,371 kilometers down. Every direction from here is up!'),
    };
    const state = layer === 'outer' ? 'Liquid metal' : layer === 'inner' ? 'Solid metal' : layer === 'mantle' ? 'Hot, slow rock' : 'Solid rock';

    return {
      alt: `A slice of Earth with a drill ${km.toLocaleString('en-US')} kilometers down in the ${LAYER_NAMES[layer]}, at about ${temp.toLocaleString('en-US')} degrees Celsius.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#0B1026" />
          {layer === 'outer' &&
            [1, 1.25, 1.55].map((k) => (
              <path key={k} d={`M${cx - 40} 40 C${cx - 260 * k} -40 ${cx - 260 * k} 420 ${cx - 40} 380 M${cx + 40} 40 C${cx + 260 * k} -40 ${cx + 260 * k} 420 ${cx + 40} 380`} fill="none" stroke="#A78BFA" strokeWidth={2.5} strokeDasharray="10 10" strokeDashoffset={-t * 20} opacity={0.6} />
            ))}
          <circle cx={cx} cy={cy} r={R + 8} fill="#38BDF8" opacity={0.25} />
          <circle cx={cx} cy={cy} r={R} fill={layer === 'crust' ? '#A16207' : '#854D0E'} />
          <circle cx={cx} cy={cy} r={R - crustPx} fill={layer === 'mantle' ? '#EA580C' : '#C2410C'} />
          {range(5).map((i) => {
            const a = -Math.PI * (0.16 + i * 0.17);
            const r = (rAt(35) + rAt(2890)) / 2;
            return (
              <g key={i} transform={`translate(${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI + 90})`} opacity={0.55}>
                <ellipse rx={38} ry={46} fill="none" stroke="#FDBA74" strokeWidth={4} strokeDasharray="16 12" strokeDashoffset={(i % 2 ? 1 : -1) * t * 6} />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r={rAt(2890)} fill={layer === 'outer' ? '#FBBF24' : '#F59E0B'} />
          {range(6).map((i) => (
            <path key={i} d={`M${cx - 130 + i * 44} ${cy - 118 + Math.abs(i - 2.5) * 22} q12 -14 24 0 t24 0`} stroke="#FEF08A" strokeWidth={4} fill="none" strokeLinecap="round" transform={`translate(${Math.sin(t * 1.2 + i) * 7} 0)`} />
          ))}
          <circle cx={cx} cy={cy} r={rAt(5150)} fill={layer === 'inner' ? '#FEF9C3' : '#FDE68A'} />
          <rect x={cx - 11} y={cy - R - 8} width={22} height={Math.max(4, drillY - (cy - R) + 8)} fill="#1C1917" opacity={0.75} />
          <g transform={`translate(${cx} ${Math.min(drillY, 336)})`}>
            <rect x={-19} y={-38} width={38} height={30} rx={7} fill="#0EA5E9" stroke="#fff" strokeWidth={2.5} />
            <circle cx={0} cy={-24} r={7.5} fill="#E0F2FE" />
            <path d="M-17 -8 H17 L0 16Z" fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
          </g>
          {stop === 0 && <Emoji x={cx + 54} y={cy - R - 18} size={36}>🏡</Emoji>}

          <rect x={446} width={194} height={360} fill="#0F172A" />
          <rect x={446} width={3} height={360} fill="#fff" />
          <Txt x={543} y={44} size={24} fill="#fff">{LAYER_NAMES[layer]}</Txt>
          <Txt x={543} y={72} size={15} fill="#FDBA74">{state}</Txt>
          <Txt x={543} y={122} size={15} fill="#93C5FD">How deep</Txt>
          <Txt x={543} y={148} size={21} fill="#fff">{`${km.toLocaleString('en-US')} km`}</Txt>
          <Txt x={543} y={194} size={15} fill="#93C5FD">How hot</Txt>
          <Txt x={543} y={220} size={21} fill="#fff">{`about ${temp.toLocaleString('en-US')}°C`}</Txt>
          <rect x={478} y={240} width={130} height={16} rx={8} fill="#334155" />
          <rect x={478} y={240} width={clamp((temp / 5500) * 130, 8, 130)} height={16} rx={8} fill={mixHex('#FBBF24', '#DC2626', temp / 5500)} />
          {layer === 'outer' && (
            <g transform="translate(543 306)">
              <circle r={30} fill="#fff" stroke="#A78BFA" strokeWidth={4} />
              <path d={`M0 -22 L7 0 H-7Z`} fill="#DC2626" transform={`rotate(${Math.sin(t * 2) * 10})`} />
              <path d={`M0 22 L7 0 H-7Z`} fill="#94A3B8" transform={`rotate(${Math.sin(t * 2) * 10})`} />
            </g>
          )}
        </>
      ),
      caption: { id, text: text[id] },
      checks: [layer === 'mantle', layer === 'outer', center],
      controls: (
        <SimSlider label="Dig down" value={stop} min={0} max={DRILL_STOPS.length - 1} onChange={setStop} display={`${km.toLocaleString('en-US')} km`} from="🏡 Top" to="Center 🔴" color="#EA580C" />
      ),
    };
  },
};

/* ----------------------------------------------------------------- volcano -- */

export const volcanoSim: SimDef = {
  lessonId: 'er-volcano',
  title: at('Make a Volcano Erupt!', 'Volcano Control Room'),
  intro: at(
    'Pick runny or sticky magma, add gas bubbles, and make it erupt!',
    'Choose the magma, set the gas, and erupt. Repeat to see which kind of mountain it builds.'
  ),
  missions: [
    at('Make a gentle volcano with runny lava.', 'Make a gentle eruption with runny magma.'),
    at('Make a giant BOOM!', 'Make an explosive eruption: sticky magma with lots of gas.'),
    at('Erupt 4 times to build a mountain.', 'Erupt 4 times with the same magma to build a mountain, layer by layer.'),
  ],
  note: at('Real volcanoes take a very long time to grow.', 'Real volcanoes build up over thousands to a million years or more, and many erupt in both ways.'),
  useSim: ({ active }) => {
    const [magma, setMagma] = useState<'runny' | 'sticky'>('runny');
    const [gas, setGas] = useState(2);
    const [built, setBuilt] = useState(0);
    const [last, setLast] = useState<'none' | 'gentle' | 'puff' | 'boom'>('none');
    const [seen, addSeen] = useTried<string>();
    const reduced = useReducedMotion();
    const t = useClock(active);
    const erupt = usePlayback(3, active);
    const kind = magma === 'runny' ? 'gentle' : gas >= 7 ? 'boom' : 'puff';
    const busy = erupt.playing;
    const showing = busy || (erupt.finished && last !== 'none');
    const p = erupt.progress;

    // Runny lava spreads into a wide, low shield; sticky lava piles into a steep cone.
    const layersBuilt = Math.min(6, built);
    const h = magma === 'runny' ? 46 + layersBuilt * 9 : 70 + layersBuilt * 21;
    const w = magma === 'runny' ? 190 + layersBuilt * 16 : 100 + layersBuilt * 11;
    const base = 262;
    const top = base - h;
    const cx = 320;
    const flow = showing ? clamp(p * 1.4, 0, 1) : 0;

    const id = showing && !busy ? last : busy ? 'erupting' : 'ready';
    const text: Record<string, ReturnType<typeof at>> = {
      ready: magma === 'runny'
        ? at('Runny magma, like warm syrup. Press Erupt!', 'Runny magma lets gas bubbles slip out easily. Set the gas and erupt.')
        : at('Sticky magma, like cold peanut butter. It traps the bubbles! Press Erupt!', 'Sticky magma traps gas bubbles, so pressure builds. Set the gas and erupt.'),
      erupting: at('Here it goes!', 'Rising magma foams with gas, like a soda opened too fast.'),
      gentle: at('The runny lava flowed far away. It makes a wide, gentle mountain, like in Hawaii.', 'Gentle: the gas escaped easily, and runny lava flowed far. Over time this builds a wide shield volcano, like Mauna Loa.'),
      puff: at('Just a little puff. Try more gas bubbles!', 'The sticky lava barely oozed out. Turn the gas up to build more pressure.'),
      boom: at('BOOM! The trapped bubbles blasted out ash and rock!', 'Explosive: trapped gas burst out and blasted ash high into the sky. Ash and sticky lava pile into a steep stratovolcano, like Mount Fuji.'),
    };

    return {
      alt: `A ${magma === 'runny' ? 'wide, low' : 'steep, pointed'} volcano after ${built} eruptions. ${text[id].big}`,
      stage: (
        <>
          <rect width={640} height={360} fill={last === 'boom' && showing ? mixHex('#7DD3FC', '#C7CDD4', p) : '#BAE6FD'} />
          {last === 'boom' && showing && (
            <g>
              {range(28).map((i) => {
                const up = clamp(p * 1.6 - scatter(i, 3) * 0.4, 0, 1);
                return <circle key={i} cx={cx + (scatter(i, 1) - 0.5) * lerp(30, 330, up)} cy={lerp(top, 26 + scatter(i, 2) * 74, up)} r={lerp(8, 24 + scatter(i, 4) * 20, up)} fill={i % 3 ? '#57534E' : '#78716C'} opacity={0.85} />;
              })}
              <path d={`M${cx - 14} ${top + 6} L${cx - 34} 80 H${cx + 34} L${cx + 14} ${top + 6}Z`} fill="#57534E" opacity={clamp(p * 3, 0, 1)} />
              {range(9).map((i) => {
                const a = -Math.PI * (0.15 + scatter(i, 6) * 0.7);
                const d = 210 * clamp(p * 1.3, 0, 1) * (0.5 + scatter(i, 7) * 0.5);
                return <circle key={i} cx={cx + Math.cos(a) * d} cy={top + Math.sin(a) * d + 190 * p * p} r={6} fill="#F97316" />;
              })}
            </g>
          )}
          {last === 'gentle' && showing && !reduced &&
            range(10).map((i) => {
              const k = (t * 1.4 + scatter(i, 2)) % 1;
              return busy ? <circle key={i} cx={cx + (scatter(i, 1) - 0.5) * 90 * k} cy={top - 58 * k * (1 - k) * 4} r={5} fill="#F97316" /> : null;
            })}
          {last === 'puff' && showing && <circle cx={cx} cy={top - 26 * p} r={10 + 10 * p} fill="#A8A29E" opacity={0.8} />}
          <rect y={base} width={640} height={98} fill="#A16207" />
          <rect y={base} width={640} height={9} fill="#4ADE80" />
          <path d={`M${cx - w} ${base + 4} Q${cx - (magma === 'runny' ? w * 0.45 : w * 0.3)} ${top + (magma === 'runny' ? 6 : 26)} ${cx - 17} ${top} H${cx + 17} Q${cx + (magma === 'runny' ? w * 0.45 : w * 0.3)} ${top + (magma === 'runny' ? 6 : 26)} ${cx + w} ${base + 4}Z`} fill={magma === 'runny' ? '#57534E' : '#78716C'} />
          {range(layersBuilt).map((i) => {
            const k = 0.28 + (i / 7) * 0.62;
            return <path key={i} d={`M${cx - w * (1 - k) * 0.88} ${base - h * k * 0.72} Q${cx} ${base - h * k * 1.12} ${cx + w * (1 - k) * 0.88} ${base - h * k * 0.72}`} stroke={i % 2 && magma === 'sticky' ? '#D6D3D1' : '#292524'} strokeWidth={3.5} fill="none" opacity={0.55} />;
          })}
          {showing && last !== 'puff' && (
            <g stroke={last === 'gentle' ? '#F97316' : '#DC2626'} strokeWidth={last === 'gentle' ? 13 : 8} strokeLinecap="round" fill="none">
              <path d={`M${cx + 8} ${top + 2} Q${cx + w * 0.34} ${top + h * 0.3} ${cx + lerp(8, w * (last === 'gentle' ? 1.12 : 0.4), flow)} ${lerp(top + 2, last === 'gentle' ? base + 3 : top + h * 0.6, flow)}`} />
              <path d={`M${cx - 8} ${top + 2} Q${cx - w * 0.34} ${top + h * 0.3} ${cx - lerp(8, w * (last === 'gentle' ? 1.12 : 0.36), flow)} ${lerp(top + 2, last === 'gentle' ? base + 3 : top + h * 0.6, flow)}`} />
            </g>
          )}
          {/* magma chamber and pipe */}
          <path d={`M${cx - 9} 306 V${top + 4} H${cx + 9} V306Z`} fill={busy ? '#F97316' : '#9A3412'} />
          <ellipse cx={cx} cy={322} rx={104} ry={32} fill="#EA580C" stroke="#7C2D12" strokeWidth={4} />
          {range(gas * 3).map((i) => (
            <circle key={i} cx={cx - 84 + scatter(i, 1) * 168} cy={306 + scatter(i, 2) * 32 + (reduced ? 0 : Math.sin(t * 2 + i) * 2)} r={2.5 + scatter(i, 3) * 3} fill="#FEF3C7" opacity={0.85} />
          ))}
          <Txt x={cx + 116} y={328} size={15} fill="#fff" anchor="start">Magma chamber</Txt>
          <rect x={12} y={12} width={186} height={36} rx={18} fill="#fff" opacity={0.93} />
          <Txt x={105} y={36} size={16}>{`Eruptions: ${built}`}</Txt>
        </>
      ),
      caption: { id: `${id}-${id === 'ready' ? magma : ''}`, text: text[id] },
      checks: [seen.has('gentle') && !busy, seen.has('boom') && !busy, built >= 4 && !busy],
      controls: (
        <>
          <SimChoices
            label="What is the magma like?"
            value={magma}
            onChange={(m) => { if (m !== magma) { setMagma(m); setBuilt(0); setLast('none'); erupt.reset(); } }}
            options={[
              { id: 'runny', emoji: '🍯', label: 'Runny' },
              { id: 'sticky', emoji: '🥜', label: 'Sticky' },
            ]}
          />
          <SimSlider label="Gas bubbles" value={gas} min={1} max={10} onChange={(g) => { setGas(g); if (!busy) { setLast('none'); erupt.reset(); } }} display={gas < 4 ? 'A few' : gas < 7 ? 'Some' : 'Lots!'} from="A few" to="Lots 🫧" color="#F97316" />
          <SimAction disabled={busy} onClick={() => { if (kind === 'boom') playPowerUp(); else playBubblePop(); setLast(kind); addSeen(kind); setBuilt((b) => b + 1); erupt.play(); }}>🌋 Erupt!</SimAction>
        </>
      ),
    };
  },
};

/* -------------------------------------------------------------- rock cycle -- */

const ROCK_INFO: Record<RockState, { name: string; text: ReturnType<typeof at> }> = {
  magma: { name: 'Magma', text: at('Melted rock! Cool it down slow or fast.', 'Magma: melted rock. Cool it slowly underground, or fast at the surface.') },
  granite: { name: 'Granite', text: at('Granite! It cooled slowly, so it has big sparkly bits.', 'Granite, an igneous rock. Slow cooling gave its crystals time to grow big.') },
  obsidian: { name: 'Obsidian', text: at('Obsidian! It cooled so fast it turned to shiny black glass.', 'Obsidian, an igneous rock. It cooled so fast that crystals had no time to grow, so it is glass.') },
  sand: { name: 'Sand', text: at('The rock broke into tiny bits of sand.', 'Wind, water, and ice wore the rock down into loose grains: sediment.') },
  sandstone: { name: 'Sandstone', text: at('Sandstone! The sand got pressed into layers.', 'Sandstone, a sedimentary rock. Layers of sand were pressed and cemented together.') },
  gneiss: { name: 'Gneiss (say "nice")', text: at('It got squeezed and changed! Now it has stripes.', 'Gneiss, a metamorphic rock. Heat and squeezing lined granite’s crystals up into stripes, without melting it.') },
  quartzite: { name: 'Quartzite', text: at('It got squeezed and changed! Now it is super hard.', 'Quartzite, a metamorphic rock. Heat and squeezing welded sandstone’s grains into one very hard rock.') },
};

const FAMILY_NAMES: Record<RockFamily, string> = { igneous: 'Fire rock (igneous)', sedimentary: 'Layer rock (sedimentary)', metamorphic: 'Changed rock (metamorphic)' };

const RockPicture: React.FC<{ rock: RockState; t: number }> = ({ rock, t }) => {
  const shape = 'M-104 40 Q-128 -20 -84 -62 Q-30 -98 34 -84 Q104 -70 116 -8 Q120 52 70 72 Q-10 92 -76 72 Q-98 62 -104 40Z';
  return (
    <g transform="translate(320 190)">
      <defs>
        <clipPath id="sim-rock">
          <path d={shape} />
        </clipPath>
      </defs>
      {rock === 'magma' && (
        <g>
          <path d="M-190 40 Q-170 -34 -90 -28 Q-30 -70 40 -34 Q130 -48 176 30 Q190 84 90 90 H-110 Q-190 90 -190 40Z" fill="#EA580C" />
          <path d="M-150 40 Q-120 -4 -60 6 Q0 -34 60 4 Q120 -4 136 40 Q110 70 40 66 H-90 Q-150 70 -150 40Z" fill="#FBBF24" />
          {range(6).map((i) => <circle key={i} cx={-110 + i * 42} cy={26 + Math.sin(t * 2 + i * 1.7) * 14} r={7 + (i % 3) * 3} fill="#FEF08A" />)}
        </g>
      )}
      {rock === 'sand' && (
        <g>
          <path d="M-180 84 Q-60 -50 0 -46 Q60 -50 180 84Z" fill="#E3C592" />
          {range(90).map((i) => {
            const x = (scatter(i, 1) - 0.5) * 300;
            const top = -40 + (Math.abs(x) / 150) * 104;
            return <circle key={i} cx={x} cy={lerp(top + 8, 80, scatter(i, 2))} r={2.4 + scatter(i, 3) * 2.6} fill={['#C9A66B', '#fff', '#A98B5D', '#F1DFB8'][i % 4]} />;
          })}
        </g>
      )}
      {rock !== 'magma' && rock !== 'sand' && (
        <g>
          <g clipPath="url(#sim-rock)">
            <rect x={-140} y={-110} width={280} height={220} fill={{ granite: '#D6C6BE', obsidian: '#0F172A', sandstone: '#D9A566', gneiss: '#C9C4C0', quartzite: '#F1E4DC' }[rock]} />
            {rock === 'granite' && range(130).map((i) => <rect key={i} x={-126 + scatter(i, 1) * 250} y={-92 + scatter(i, 2) * 180} width={7 + scatter(i, 3) * 10} height={6 + scatter(i, 4) * 9} rx={2} transform={`rotate(${scatter(i, 5) * 40} 0 0)`} fill={['#F8FAFC', '#E8A598', '#44403C', '#A8A29E'][i % 4]} />)}
            {rock === 'obsidian' && <path d="M-90 -40 Q-30 -90 40 -66 Q-20 -40 -70 10Z M10 60 Q70 30 96 -20 Q100 30 60 62Z" fill="#94A3B8" opacity={0.5} />}
            {rock === 'sandstone' && range(8).map((i) => <path key={i} d={`M-140 ${-80 + i * 23} q70 -8 140 0 t140 0 v11 q-70 8 -140 0 t-140 0Z`} fill={i % 2 ? '#B97A3F' : '#EBC48D'} />)}
            {rock === 'sandstone' && range(60).map((i) => <circle key={i} cx={-120 + scatter(i, 1) * 240} cy={-86 + scatter(i, 2) * 170} r={2} fill="#7C4A1E" opacity={0.4} />)}
            {rock === 'gneiss' && range(11).map((i) => <path key={i} d={`M-140 ${-96 + i * 18} q35 ${-20} 70 0 t70 0 t70 0 t70 0`} stroke={['#44403C', '#F8FAFC', '#E8A598'][i % 3]} strokeWidth={9} fill="none" />)}
            {rock === 'quartzite' && range(40).map((i) => <path key={i} d={`M${-120 + scatter(i, 1) * 240} ${-86 + scatter(i, 2) * 170} l12 -7 l9 9 l-10 9Z`} fill={i % 2 ? '#fff' : '#E2C9BC'} opacity={0.9} />)}
          </g>
          <path d={shape} fill="none" stroke="#292524" strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

const ROCK_ACTIONS: { id: RockAction; emoji: string; label: string }[] = [
  { id: 'melt', emoji: '🔥', label: 'Melt it' },
  { id: 'cool-slow', emoji: '🐢', label: 'Cool slowly' },
  { id: 'cool-fast', emoji: '🧊', label: 'Cool fast' },
  { id: 'weather', emoji: '🌧️', label: 'Wear it down' },
  { id: 'press', emoji: '🥞', label: 'Press into layers' },
  { id: 'squeeze', emoji: '🗜️', label: 'Heat and squeeze' },
];

export const rocksSim: SimDef = {
  lessonId: 'er-rocks',
  title: at('Rock Changing Machine', 'Rock Cycle Machine'),
  intro: at(
    'Melt it, cool it, squash it! Turn one rock into another.',
    'Run a rock through the rock cycle. Each button does what nature does over a very long time.'
  ),
  missions: [
    at('Cool the magma to make a fire rock.', 'Make an igneous rock.'),
    at('Make a rock with layers. Hint: break a rock into sand first!', 'Make a sedimentary rock. Hint: you need sediment first.'),
    at('Heat and squeeze a rock to change it.', 'Make a metamorphic rock.'),
  ],
  note: at('In nature this takes a super long time.', 'In nature, most of these steps take thousands to millions of years.'),
  useSim: ({ active }) => {
    const [rock, setRock] = useState<RockState>('magma');
    const [nope, setNope] = useState<RockAction | null>(null);
    const [made, addMade] = useTried<RockFamily>();
    const t = useClock(active);
    const family = rockFamily(rock);
    const nopeText = nope
      ? {
          melt: at('It is already melted!', 'It is already melted. Try cooling it.'),
          'cool-slow': at('It is not melted. Melt it first!', 'There is nothing to cool. Melt it first.'),
          'cool-fast': at('It is not melted. Melt it first!', 'There is nothing to cool. Melt it first.'),
          weather: rock === 'magma' ? at('Cool it into a rock first!', 'Magma has to harden before weather can wear it down.') : at('It is already sand!', 'It is already loose grains. Try pressing them into layers.'),
          press: at('You need sand for that. Wear a rock down first!', 'Layers form from loose sediment. Wear the rock down into sand first.'),
          squeeze: at('That works on granite or sandstone. Try making one!', 'In this machine, heating and squeezing works on granite or sandstone. Make one of those first.'),
        }[nope]
      : null;
    return {
      alt: `The machine holds ${ROCK_INFO[rock].name}.`,
      stage: (
        <>
          <rect width={640} height={360} fill="#E7E5E4" />
          <rect y={286} width={640} height={74} fill="#A8A29E" />
          <rect x={90} y={40} width={460} height={270} rx={30} fill="#F8FAFC" stroke="#64748B" strokeWidth={8} />
          {range(4).map((i) => <circle key={i} cx={i % 2 ? 530 : 110} cy={i < 2 ? 60 : 290} r={6} fill="#64748B" />)}
          <RockPicture rock={rock} t={t} />
          <rect x={190} y={16} width={260} height={46} rx={23} fill="#1E293B" />
          <Txt x={320} y={46} size={rock === 'gneiss' ? 19 : 23} fill="#fff">{ROCK_INFO[rock].name}</Txt>
          {family && (
            <>
              <rect x={170} y={296} width={300} height={36} rx={18} fill={{ igneous: '#F97316', sedimentary: '#CA8A04', metamorphic: '#7C3AED' }[family]} />
              <Txt x={320} y={320} size={17} fill="#fff">{FAMILY_NAMES[family]}</Txt>
            </>
          )}
        </>
      ),
      caption: nopeText ? { id: `nope-${rock}-${nope}`, text: nopeText } : { id: rock, text: ROCK_INFO[rock].text },
      checks: [made.has('igneous'), made.has('sedimentary'), made.has('metamorphic')],
      controls: (
        <div className="md:col-span-2">
          <SimChoices
            label="What should the machine do?"
            value={null}
            options={ROCK_ACTIONS}
            onChange={(action) => {
              const next = rockStep(rock, action);
              if (!next) {
                playTap();
                setNope(action);
                return;
              }
              playWhoosh(action !== 'cool-slow');
              setNope(null);
              setRock(next);
              const f = rockFamily(next);
              if (f) addMade(f);
            }}
          />
        </div>
      ),
    };
  },
};

/* ------------------------------------------------------ plates and quakes -- */

const SLIP_AT = 6;

export const quakeSim: SimDef = {
  lessonId: 'er-quakes',
  title: at('Push the Plates!', 'Plate Pusher & Seismograph'),
  intro: at(
    'Push two giant pieces of Earth. What happens when they get stuck?',
    'Push two plates past each other until they slip, or push them together and see what rises.'
  ),
  missions: [
    at('Keep pushing until the ground shakes!', 'Build up stress until the plates slip in an earthquake.'),
    at('The ground shook! Now Drop, Cover, and Hold On.', 'After a quake, choose the safe thing to do.'),
    at('Crash two plates together to make tall mountains.', 'Collide two plates and grow a mountain range.'),
  ],
  note: at(
    'Real plates move about as fast as your fingernails grow.',
    'Sped up a lot. Real plates creep a few centimeters a year, and stress can build for decades or centuries before a quake.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'slide' | 'crash'>('slide');
    const [pushes, setPushes] = useState(0);
    const [slips, setSlips] = useState(0);
    const [safe, setSafe] = useState<'none' | 'drop' | 'run'>('none');
    const [years, setYears] = useState(0);
    const quake = usePlayback(2.4, active);
    const reduced = useReducedMotion();
    const t = useClock(active && quake.playing);
    const [quaked, addQuaked] = useTried<string>();
    const shaking = quake.playing;
    const justSlipped = quake.finished && pushes === 0 && slips > 0;
    useEffect(() => {
      if (quake.finished) addQuaked('yes');
    }, [quake.finished, addQuaked]);

    const amp = shaking && !reduced ? 7 * (1 - quake.progress) : 0;
    const sx = Math.sin(t * 60) * amp;
    const sy = Math.cos(t * 47) * amp * 0.6;
    // Each plate far from the fault keeps moving; the stuck edge lags behind until it slips.
    const lag = pushes * 7;
    // After a few quakes the picture starts over so the road stays in view.
    const offset = (slips === 0 ? 0 : ((slips - 1) % 3) + 1) * SLIP_AT * 7;

    const wave = range(121)
      .map((i) => {
        const k = i / 120;
        const drawn = quake.runs > 0 ? quake.progress : 0;
        const envelope = k > 0.12 && k < drawn ? Math.exp(-3.2 * (k - 0.12)) * (k < 0.26 ? 0.35 : 1) : 0;
        return `${i ? 'L' : 'M'}${30 + i * 4.83} ${318 + Math.sin(i * 1.9) * 26 * envelope}`;
      })
      .join(' ');

    const push = () => {
      if (shaking) return;
      if (pushes + 1 >= SLIP_AT) {
        playPowerUp();
        setPushes(0);
        setSlips((s) => s + 1);
        setSafe('none');
        quake.play();
      } else {
        playBoneClack();
        setPushes((p) => p + 1);
        if (quake.finished) quake.reset();
      }
    };

    const mountain = years / 10;
    const stressColor = mixHex('#FBBF24', '#DC2626', pushes / SLIP_AT);
    const id =
      mode === 'crash'
        ? years === 0 ? 'crash-0' : years < 7 ? 'crash-1' : 'crash-2'
        : shaking ? 'quake'
        : safe === 'drop' ? 'safe'
        : safe === 'run' ? 'unsafe'
        : justSlipped ? 'after'
        : pushes === 0 ? 'slide-0'
        : pushes < 4 ? 'slide-1' : 'slide-2';
    const text: Record<string, ReturnType<typeof at>> = {
      'slide-0': at('Two plates are touching. Press Push!', 'These plates are trying to slide past each other, but the rough edges are locked together. Push!'),
      'slide-1': at('Look, the road is bending! The edges are stuck.', 'The plates keep moving, but the edge is stuck, so the rock bends and stores energy. Watch the road.'),
      'slide-2': at('It is bending a lot! It is almost ready to slip.', 'The stress is nearly more than the stuck edge can hold.'),
      quake: at('EARTHQUAKE! The plates slipped!', 'The edge broke free! Stored energy races out as waves, and the seismograph records them.'),
      after: at('The plates jumped, and the road broke. What should you do in a quake?', 'The plates jumped several steps at once, and the road is now offset. What is the safest thing to do in a quake?'),
      safe: at('Yes! Drop down, get under a table, and hold on.', 'Right: Drop to your hands and knees, Cover your head under a sturdy table, and Hold On until the shaking stops.'),
      unsafe: at('Not safest! Things can fall on you when you run. Try the other one.', 'Running is risky, because many people get hurt by falling objects or by tripping. Try the other choice.'),
      'crash-0': at('Push the plates together. Slide time forward!', 'These two plates are heading straight at each other. Move time forward.'),
      'crash-1': at('The ground is crumpling up, like a pushed rug!', 'Neither plate sinks easily, so the crust crumples and thickens, like a rug pushed from both ends.'),
      'crash-2': at('Giant mountains! That is how Mount Everest was made.', 'A mountain range! The Himalayas formed this way when India pushed into Asia, and they are still rising a few millimeters a year.'),
    };

    const plateTop = 92;
    const road = (dir: 1 | -1) => {
      // Curves near the fault (y = 170) while the edge is stuck.
      const far = dir * (lag / 2) + (dir * offset) / 2;
      const near = (dir * offset) / 2;
      return dir === 1
        ? `M${320 + far} ${plateTop} C${320 + far} 130 ${320 + near + (far - near) * 0.35} 150 ${320 + near} 170`
        : `M${320 + near} 170 C${320 + near + (far - near) * 0.35} 190 ${320 + far} 210 ${320 + far} 250`;
    };

    return {
      alt: mode === 'crash' ? `Two plates pushing together. The mountains are ${years === 0 ? 'not there yet' : years < 7 ? 'growing' : 'tall'}.` : `Two plates side by side with a road across the crack. ${text[id].big}`,
      stage:
        mode === 'slide' ? (
          <>
            <rect width={640} height={360} fill="#E0F2FE" />
            <g transform={`translate(${sx} ${sy})`}>
              <rect x={-20} y={plateTop} width={680} height={79} fill="#86EFAC" />
              <rect x={-20} y={170} width={680} height={80} fill="#4ADE80" />
              {[70, 180, 470, 590].map((x, i) => <Emoji key={x} x={x + (lag + offset) / 2} y={118 + (i % 2) * 16} size={36}>{['🌲', '🏠', '🌳', '🏡'][i]}</Emoji>)}
              {[110, 230, 430, 560].map((x, i) => <Emoji key={x} x={x - (lag + offset) / 2} y={214 + (i % 2) * 14} size={36}>{['🏡', '🌳', '🌲', '🏠'][i]}</Emoji>)}
              {([1, -1] as const).map((d) => (
                <g key={d} fill="none" strokeLinecap="butt">
                  <path d={road(d)} stroke="#475569" strokeWidth={30} />
                  <path d={road(d)} stroke="#FDE047" strokeWidth={3.5} strokeDasharray="10 8" />
                </g>
              ))}
              <path d={`M-20 170 ${range(34).map((i) => `L${-10 + i * 20} ${170 + (i % 2 ? 4 : -4)}`).join(' ')}`} stroke={pushes ? stressColor : '#166534'} strokeWidth={pushes ? 7 : 4} fill="none" />
              <path d="M90 78 H190 l-14 -11 M190 78 l-14 11" stroke="#0369A1" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M550 264 H450 l14 -11 M450 264 l14 11" stroke="#0369A1" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <Txt x={236} y={84} size={15} fill="#0369A1">Plate A</Txt>
              <Txt x={404} y={270} size={15} fill="#0369A1">Plate B</Txt>
            </g>
            {shaking && <Txt x={320} y={54} size={34} fill="#DC2626" outline="#fff">EARTHQUAKE!</Txt>}
            {!shaking && (
              <g>
                <Txt x={320} y={32} size={16}>Stress in the rock</Txt>
                <rect x={220} y={42} width={200} height={18} rx={9} fill="#fff" stroke="#94A3B8" strokeWidth={2} />
                <rect x={222} y={44} width={Math.max(0, (196 * pushes) / (SLIP_AT - 1))} height={14} rx={7} fill={stressColor} />
              </g>
            )}
            {safe === 'drop' && (
              <g>
                <rect x={214} y={96} width={212} height={140} rx={20} fill="#fff" stroke="#16A34A" strokeWidth={5} />
                <path d="M242 150 H398 M254 150 V218 M386 150 V218" stroke="#92400E" strokeWidth={13} strokeLinecap="round" />
                <Emoji x={320} y={196} size={52}>🧎</Emoji>
              </g>
            )}
            <rect y={284} width={640} height={76} fill="#1E293B" />
            <path d={wave} fill="none" stroke="#4ADE80" strokeWidth={3} strokeLinejoin="round" />
            <Txt x={14} y={300} size={13} fill="#86EFAC" anchor="start">Seismograph</Txt>
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#BAE6FD" />
            <rect y={300} width={640} height={60} fill="#EA580C" />
            <path d={`M0 240 H${lerp(300, 200, mountain)} L${lerp(312, 236, mountain)} ${lerp(240, 176, mountain)} L${lerp(314, 264, mountain)} ${lerp(240, 196, mountain)} L${lerp(318, 318, mountain)} ${lerp(240, 92, mountain)} L${lerp(319, 334, mountain)} ${lerp(240, 118, mountain)} V${lerp(300, 338, mountain)} Q${lerp(310, 250, mountain)} ${lerp(300, 330, mountain)} ${lerp(300, 190, mountain)} 300 H0Z`} fill="#A16207" />
            <path d={`M640 240 H${lerp(340, 446, mountain)} L${lerp(330, 412, mountain)} ${lerp(240, 188, mountain)} L${lerp(328, 384, mountain)} ${lerp(240, 200, mountain)} L${lerp(326, 352, mountain)} ${lerp(240, 104, mountain)} L${lerp(321, 334, mountain)} ${lerp(240, 118, mountain)} V${lerp(300, 338, mountain)} Q${lerp(330, 410, mountain)} ${lerp(300, 330, mountain)} ${lerp(340, 460, mountain)} 300 H640Z`} fill="#854D0E" />
            {range(3).map((i) => (
              <g key={i} fill="none" strokeWidth={4} opacity={0.5}>
                <path d={`M0 ${254 + i * 14} H${lerp(290, 200, mountain)} Q${lerp(300, 262, mountain)} ${lerp(254 + i * 14, 226 + i * 22, mountain)} ${lerp(312, 326, mountain)} ${lerp(254 + i * 14, 150 + i * 46, mountain)}`} stroke="#FDE68A" />
                <path d={`M640 ${254 + i * 14} H${lerp(350, 446, mountain)} Q${lerp(340, 392, mountain)} ${lerp(254 + i * 14, 226 + i * 22, mountain)} ${lerp(330, 340, mountain)} ${lerp(254 + i * 14, 150 + i * 46, mountain)}`} stroke="#FDE68A" />
              </g>
            ))}
            {years >= 5 && <path d={`M${lerp(318, 303, mountain)} ${lerp(240, 122, mountain)} L318 ${lerp(240, 92, mountain)} L334 ${lerp(240, 118, mountain)} L352 ${lerp(240, 104, mountain)} L${lerp(352, 362, mountain)} ${lerp(240, 134, mountain)} L340 ${lerp(240, 126, mountain)} L326 ${lerp(240, 140, mountain)}Z`} fill="#fff" />}
            <path d="M40 210 H150 l-15 -12 M150 210 l-15 12" stroke="#0369A1" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M600 210 H490 l15 -12 M490 210 l15 12" stroke="#0369A1" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={90} y={186} size={18} fill="#0369A1">Plate A</Txt>
            <Txt x={550} y={186} size={18} fill="#0369A1">Plate B</Txt>
            <Txt x={320} y={350} size={16} fill="#fff">Hot, slow-moving mantle</Txt>
            {years >= 9 && <Person x={226} y={186} h={34} />}
          </>
        ),
      caption: { id, text: text[id] },
      checks: [quaked.has('yes'), quaked.has('yes') && safe === 'drop', mode === 'crash' && years >= 7],
      controls: (
        <>
          <SimChoices
            label="How do the plates move?"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'slide', emoji: '↔️', label: 'Slide past' },
              { id: 'crash', emoji: '🏔️', label: 'Push together' },
            ]}
          />
          {mode === 'slide' ? (
            <div className="space-y-3">
              <SimAction disabled={shaking} onClick={push}>💪 Push!</SimAction>
              {quaked.has('yes') && !shaking && (
                <SimChoices
                  label="The ground is shaking! What do you do?"
                  value={safe === 'none' ? null : safe}
                  onChange={setSafe}
                  options={[
                    { id: 'run', emoji: '🏃', label: 'Run around' },
                    { id: 'drop', emoji: '🛡️', label: 'Drop, Cover, Hold On' },
                  ]}
                />
              )}
            </div>
          ) : (
            <SimSlider label="Time" value={years} min={0} max={10} onChange={setYears} display={years === 0 ? 'Start' : `${years * 5} million years`} from="Start" to="50 million years" color="#A16207" />
          )}
        </>
      ),
    };
  },
};

export const EARTH_SIMS: SimDef[] = [layersSim, volcanoSim, rocksSim, quakeSim];

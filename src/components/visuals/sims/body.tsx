import { useState } from 'react';
import { at } from '../../../data/segments/build';
import { playBoneClack, playWhoosh } from '../../../engine/audio';
import { Emoji, SimAction, SimChoices, SimSlider, Txt, clamp, lerp, range, useClock, usePlayback, useReducedMotion, useTried, type SimDef } from './kit';

type Joint = 'hinge' | 'ball' | 'pivot';

export const jointsSim: SimDef = {
  lessonId: 'hb-skeleton',
  title: at('Bones and Bendy Joints', 'Skeleton & Joint Workshop'),
  intro: at(
    'What if you had no bones? Then try out your bendy joints!',
    'Switch the skeleton off to see what bones do, then move three kinds of joints.'
  ),
  missions: [
    at('Take the bones away. Flop!', 'Switch off the skeleton and see what happens.'),
    at('Bend the elbow all the way.', 'Bend the elbow, a hinge joint, all the way.'),
    at('Swing the shoulder all the way around.', 'Swing the shoulder, a ball-and-socket joint, through its whole range.'),
  ],
  note: at(
    'Your bones never really disappear!',
    'Just pretend: nobody’s bones can vanish. Real joints also have smooth cartilage and slippery fluid that keep them gliding.'
  ),
  useSim: ({ active }) => {
    const [mode, setMode] = useState<'body' | 'joints'>('body');
    const [bones, setBones] = useState(true);
    const [joint, setJoint] = useState<Joint>('hinge');
    const [bend, setBend] = useState(20);
    const [reach, addReach] = useTried<string>();
    const flop = usePlayback(0.9, active);
    const t = useClock(active);
    const reduced = useReducedMotion();
    // 0 = standing tall, 1 = puddle on the floor
    const k = bones ? (flop.playing ? 1 - flop.progress : 0) : flop.playing ? flop.progress : 1;
    const stand = 1 - k;
    const wiggle = reduced ? 0 : Math.sin(t * 2) * 3 * stand;

    const move = (v: number) => {
      setBend(v);
      if (joint === 'ball') {
        if (v <= 8) addReach('ball-low');
        if (v >= 92) addReach('ball-high');
      }
    };

    const hinge = lerp(4, 142, bend / 100);
    const swing = lerp(75, -92, bend / 100);
    const turn = lerp(-80, 80, bend / 100);

    const jointText: Record<Joint, ReturnType<typeof at>> = {
      hinge: bend >= 85
        ? at('All the way! The elbow bends like a door hinge, only one way.', 'Fully bent. A hinge joint swings like a door, in one direction only. Your knees and fingers have hinges too.')
        : at('This is your elbow. It works like a door. Bend it!', 'The elbow is a hinge joint. Slide to swing the forearm.'),
      ball: at('This is your shoulder. A ball in a cup can move almost any way!', 'The shoulder is a ball-and-socket joint: a round bone end sits in a cup, so your arm can swing in nearly every direction. Hips have one too.'),
      pivot: at('This is your neck. It turns, so you can shake your head no!', 'At the top of the neck is a pivot joint: one bone turns around a peg on the next, so you can look left and right.'),
    };
    const id = mode === 'body' ? (bones ? 'bones' : 'flop') : `${joint}${joint === 'hinge' && bend >= 85 ? '-full' : ''}`;

    const bone = (x1: number, y1: number, x2: number, y2: number, w = 9) => (
      <g key={`${x1}-${y1}-${x2}-${y2}`}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F8FAFC" strokeWidth={w} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r={w * 0.72} fill="#F8FAFC" />
        <circle cx={x2} cy={y2} r={w * 0.72} fill="#F8FAFC" />
      </g>
    );

    return {
      alt: mode === 'body' ? (bones ? 'A person standing tall with their bones showing.' : 'The person has flopped into a soft puddle without bones.') : `${{ hinge: 'An elbow', ball: 'A shoulder', pivot: 'A neck' }[joint]} joint being moved.`,
      stage:
        mode === 'body' ? (
          <>
            <rect width={640} height={360} fill="#E0F2FE" />
            <rect y={312} width={640} height={48} fill="#FCD9A8" />
            {k < 1 && (
              <g transform={`translate(320 314) scale(${lerp(1, 1.5, k)} ${lerp(1, 0.16, k)})`}>
                <g stroke="#F4C7A1" strokeLinecap="round" fill="none">
                  <path d={`M-22 -116 L-30 -8 M22 -116 L30 -8`} strokeWidth={30} />
                  <path d={`M-34 -196 L-78 ${-134 + wiggle} L${-88} ${-82 + wiggle} M34 -196 L78 ${-134 - wiggle} L88 ${-82 - wiggle}`} strokeWidth={24} strokeLinejoin="round" />
                </g>
                <rect x={-46} y={-212} width={92} height={112} rx={30} fill="#F4C7A1" />
                <rect x={-12} y={-228} width={24} height={26} fill="#F4C7A1" />
                <ellipse cx={0} cy={-254} rx={35} ry={38} fill="#F4C7A1" />
                {bones && stand === 1 && (
                  <g>
                    <ellipse cx={0} cy={-258} rx={25} ry={25} fill="#F8FAFC" />
                    <rect x={-13} y={-242} width={26} height={18} rx={6} fill="#F8FAFC" />
                    <circle cx={-10} cy={-256} r={6} fill="#475569" />
                    <circle cx={10} cy={-256} r={6} fill="#475569" />
                    <path d="M-8 -232 h16" stroke="#475569" strokeWidth={2.5} />
                    {range(11).map((i) => <rect key={i} x={-5} y={-218 + i * 10} width={10} height={7} rx={2.5} fill="#F8FAFC" />)}
                    {range(5).map((i) => <path key={i} d={`M0 ${-198 + i * 13} q-34 ${-4 + i} ${-32 + i * 1.5} 14 M0 ${-198 + i * 13} q34 ${-4 + i} ${32 - i * 1.5} 14`} stroke="#F8FAFC" strokeWidth={5} fill="none" strokeLinecap="round" />)}
                    <path d="M-30 -110 Q0 -92 30 -110 Q26 -88 0 -92 Q-26 -88 -30 -110Z" fill="#F8FAFC" />
                    {bone(-34, -194, -76, -134 + wiggle)}
                    {bone(-78, -130 + wiggle, -88, -84 + wiggle, 7)}
                    {bone(34, -194, 76, -134 - wiggle)}
                    {bone(78, -130 - wiggle, 88, -84 - wiggle, 7)}
                    {bone(-22, -96, -26, -56, 11)}
                    {bone(-27, -50, -30, -8)}
                    {bone(22, -96, 26, -56, 11)}
                    {bone(27, -50, 30, -8)}
                  </g>
                )}
              </g>
            )}
            {k >= 1 && (
              <g>
                <path d="M190 318 Q176 296 226 290 Q250 262 306 272 Q340 250 384 274 Q446 272 452 300 Q484 318 440 326 H220 Q194 328 190 318Z" fill="#F4C7A1" stroke="#C98B62" strokeWidth={3} />
                <circle cx={300} cy={292} r={5} fill="#1C1917" />
                <circle cx={332} cy={292} r={5} fill="#1C1917" />
                <path d="M304 308 q12 -8 24 0" stroke="#1C1917" strokeWidth={3.5} fill="none" strokeLinecap="round" />
                <Txt x={320} y={228} size={34} fill="#C2410C" outline="#fff">Flop!</Txt>
              </g>
            )}
            {k < 1 && stand > 0.95 && <Txt x={510} y={120} size={20} fill="#0369A1">Standing tall!</Txt>}
          </>
        ) : (
          <>
            <rect width={640} height={360} fill="#0F2A43" />
            {joint === 'hinge' && (
              <g>
                <path d="M96 190 H330" stroke="#F4C7A1" strokeWidth={92} strokeLinecap="round" opacity={0.35} />
                <g transform={`rotate(${-hinge} 330 190)`}>
                  <path d="M330 190 H552" stroke="#F4C7A1" strokeWidth={76} strokeLinecap="round" opacity={0.35} />
                  <path d="M352 182 H520 M352 200 H520" stroke="#F8FAFC" strokeWidth={13} strokeLinecap="round" />
                  <path d="M330 168 Q360 162 362 190 Q360 218 330 212 Q346 190 330 168Z" fill="#E2E8F0" />
                  {range(4).map((i) => <path key={i} d={`M528 ${176 + i * 10} h34`} stroke="#F8FAFC" strokeWidth={7} strokeLinecap="round" />)}
                </g>
                <path d="M104 190 H306" stroke="#F8FAFC" strokeWidth={26} strokeLinecap="round" />
                <circle cx={320} cy={190} r={25} fill="#F8FAFC" stroke="#38BDF8" strokeWidth={5} />
                <Txt x={150} y={262} size={18} fill="#fff">Upper arm</Txt>
              </g>
            )}
            {joint === 'ball' && (
              <g>
                <path d="M60 60 Q190 40 250 110 Q270 170 220 250 L60 330Z" fill="#F4C7A1" opacity={0.3} />
                <path d="M70 90 Q170 80 232 128 Q262 150 250 178 Q236 206 214 196 Q150 250 100 300Z" fill="#CBD5E1" />
                <path d="M242 128 A50 50 0 0 0 242 212" stroke="#38BDF8" strokeWidth={11} fill="none" strokeLinecap="round" />
                <g transform={`rotate(${swing} 276 170)`}>
                  <path d="M276 170 H524" stroke="#F4C7A1" strokeWidth={78} strokeLinecap="round" opacity={0.3} />
                  <path d="M290 170 H500" stroke="#F8FAFC" strokeWidth={26} strokeLinecap="round" />
                  <circle cx={276} cy={170} r={37} fill="#F8FAFC" />
                  <circle cx={510} cy={170} r={19} fill="#F8FAFC" />
                </g>
                <Txt x={150} y={348} size={18} fill="#fff">Shoulder blade, with a cup</Txt>
              </g>
            )}
            {joint === 'pivot' && (
              <g>
                <ellipse cx={320} cy={330} rx={150} ry={50} fill="#F4C7A1" opacity={0.35} />
                {range(4).map((i) => <rect key={i} x={286} y={240 + i * 27} width={68} height={21} rx={8} fill="#CBD5E1" />)}
                <rect x={311} y={204} width={18} height={40} rx={8} fill="#38BDF8" />
                <ellipse cx={320} cy={222} rx={46} ry={13} fill="none" stroke="#F8FAFC" strokeWidth={13} />
                <g>
                  <ellipse cx={320} cy={128} rx={74} ry={82} fill="#F4C7A1" />
                  <path d="M246 118 Q244 38 320 38 Q396 38 394 118 Q360 84 320 86 Q280 84 246 118Z" fill="#7C4A2D" />
                  {[-1, 1].map((s) => {
                    const a = ((turn + s * 26) * Math.PI) / 180;
                    const show = clamp(Math.cos(a) * 1.4, 0, 1);
                    return <ellipse key={s} cx={320 + Math.sin(a) * 72} cy={132} rx={7 * show} ry={8} fill="#1C1917" opacity={show} />;
                  })}
                  <ellipse cx={320 + Math.sin((turn * Math.PI) / 180) * 80} cy={152} rx={9} ry={8} fill="#E8A87C" />
                  <path d={`M${320 + Math.sin(((turn - 16) * Math.PI) / 180) * 70} 176 Q${320 + Math.sin((turn * Math.PI) / 180) * 74} 188 ${320 + Math.sin(((turn + 16) * Math.PI) / 180) * 70} 176`} stroke="#7C2D12" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
                <Txt x={476} y={228} size={17} fill="#fff">The ring turns</Txt>
                <Txt x={476} y={250} size={17} fill="#fff">around a peg</Txt>
              </g>
            )}
            <rect x={326} y={306} width={300} height={40} rx={20} fill="#fff" opacity={0.95} />
            <Txt x={476} y={333} size={17}>{{ hinge: 'Elbow: a hinge joint', ball: 'Shoulder: ball and socket', pivot: 'Neck: a pivot joint' }[joint]}</Txt>
            <Emoji x={588} y={44} size={48}>{{ hinge: '🚪', ball: '🕹️', pivot: '🙅' }[joint]}</Emoji>
          </>
        ),
      caption: {
        id,
        text:
          mode === 'body'
            ? bones
              ? at('Bones hold you up nice and tall!', 'Your skeleton is a strong frame. It holds you up, protects your organs, and gives muscles something to pull on.')
              : at('Flop! With no bones, you would be a squishy puddle.', 'Without a frame, nothing can hold you up, and muscles have nothing to pull on.')
            : jointText[joint],
      },
      checks: [mode === 'body' && !bones, mode === 'joints' && joint === 'hinge' && bend >= 95, reach.has('ball-low') && reach.has('ball-high')],
      controls: (
        <>
          <SimChoices
            label="Pick a lab"
            value={mode}
            onChange={setMode}
            options={[
              { id: 'body', emoji: '🦴', label: 'No bones!' },
              { id: 'joints', emoji: '💪', label: 'Joints' },
            ]}
          />
          {mode === 'body' ? (
            <SimAction disabled={flop.playing} onClick={() => { if (bones) playWhoosh(false); else playBoneClack(); setBones((b) => !b); flop.play(); }}>{bones ? '🫠 Take the bones away' : '🦴 Put the bones back'}</SimAction>
          ) : (
            <>
              <SimChoices
                label="Which joint?"
                value={joint}
                onChange={(j) => { setJoint(j); setBend(j === 'hinge' ? 20 : 50); }}
                options={[
                  { id: 'hinge', emoji: '💪', label: 'Elbow' },
                  { id: 'ball', emoji: '🤾', label: 'Shoulder' },
                  { id: 'pivot', emoji: '🙂', label: 'Neck' },
                ]}
              />
              <SimSlider label="Move it" value={bend} min={0} max={100} onChange={move} display={joint === 'pivot' ? (bend < 40 ? 'Left' : bend > 60 ? 'Right' : 'Middle') : bend < 34 ? 'A little' : bend < 80 ? 'More' : 'All the way'} color="#38BDF8" />
            </>
          )}
        </>
      ),
    };
  },
};

export const BODY_SIMS: SimDef[] = [jointsSim];

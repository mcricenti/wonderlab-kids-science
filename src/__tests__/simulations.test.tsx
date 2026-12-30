// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SIMULATIONS, getSimulation } from '../components/visuals/sims';
import { SETTLE_MS, SimPlayer } from '../components/visuals/sims/SimPlayer';
import { LIVE_SEGMENTS } from '../data/segments';
import type { AgeGroup } from '../types/science';
import { drawing, expectCleanDrawing, setReducedMotion } from './simHelpers';

const speak = vi.fn();
vi.mock('../engine/audio', async (orig) => ({
  ...(await orig<typeof import('../engine/audio')>()),
  speak: (...args: unknown[]) => speak(...args),
}));

const settle = (ms = SETTLE_MS + 50) => act(() => void vi.advanceTimersByTime(ms));
const slide = (name: string | RegExp, value: number) => () =>
  fireEvent.change(screen.getByRole('slider', { name }), { target: { value: String(value) } });
const tap = (name: string | RegExp, times = 1) => () => {
  for (let i = 0; i < times; i++) fireEvent.click(screen.getAllByRole('button', { name })[0]);
};

/** The steps a kid would take to finish every mission in each simulation. */
const SOLUTIONS: Record<string, (() => void)[]> = {
  'hb-skeleton': [tap(/Take the bones away/), tap(/Joints/), slide('Move it', 100), tap(/Shoulder/), slide('Move it', 0), slide('Move it', 100)],
  'sp-sun': [slide('Spin Earth', 12), slide('Spin Earth', 0), tap(/Go around the Sun/), slide('Travel around the Sun', 365)],
  'sp-planets': [slide('Time', 1), slide('Time', 12), tap(/Planet sizes/), tap(/Jupiter/)],
  'sp-moon': [slide('Move the Moon', 15), slide('Move the Moon', 7.5), tap(/🎯 ?Line them up|Line them up/), slide('Move the Moon', 0)],
  'sp-gravity': [tap(/Jump!/), tap(/Moon/), tap(/Jump!/), tap(/Jupiter/), tap(/Jump!/), tap(/Launch a ship/), tap(/Faster/), tap(/Launch!/)],
  'oc-zones': [slide('Dive down', 9), slide('Dive down', 14), tap(/On$/)],
  'oc-trench': [slide('Dive down', 1), slide('Dive down', 14), tap(/Drop it in/)],
  'oc-glow': [tap(/Light the lure/), tap(/Hatchetfish/), slide('Belly light', 6), tap(/Shrimp/), tap(/Squirt/)],
  'oc-giants': [slide(/Yellow/, 2), slide(/Red/, 0), slide(/Brown/, 1), tap(/Dark rock/), slide(/Yellow/, 0), slide(/Red/, 1), slide(/Brown/, 4), tap(/Measure/), slide(/How many/, 24)],
  'di-fossils': [slide('Time', 2), slide('Time', 4), tap(/Brush gently/, 5), tap(/left out/), slide('Time', 3)],
  'di-looks': [slide('Speed', 1), slide('Speed', 9), tap(/A group/)],
  'di-birds': [tap(/Long and bony/), tap(/Wings/), tap(/Short with/), tap(/Beak/)],
  'di-asteroid': [tap(/Drop it/), tap(/city/), tap(/Drop it/), slide(/Time after/, 4)],
  'er-layers': [slide('Dig down', 8), slide('Dig down', 15), slide('Dig down', 21)],
  'er-volcano': [tap(/Erupt!/), tap(/Sticky/), slide('Gas bubbles', 9), tap(/Erupt!/, 4)],
  'er-rocks': [tap(/Cool slowly/), tap(/Heat and squeeze/), tap(/Wear it down/), tap(/Press into/)],
  'er-quakes': [tap(/Push!/, 6), tap(/Drop, Cover/), tap(/Push together/), slide('Time', 10)],
  'tl-microbes': [slide('Time', 15), tap(/Fridge/), tap(/Wash hands/), slide(/Scrub with/, 20), tap(/Rinse/)],
  'tl-tardigrades': [tap(/Dry it out/), tap(/Space/), tap(/Moss home/), tap(/Add water/)],
  'tl-skin': [slide('Days', 28), tap(/A small cut/), tap(/pretend cut/), tap(/Wash and cover/)],
  'as-echo': [slide(/How far/, 2), tap(/Squeak!/), slide(/How far/, 17), tap(/Squeak!/), tap(/Dolphin/), tap(/Click!/)],
  'as-senses': [tap(/Bee/), tap(/Shark/), tap(/Pit viper/)],
  'as-migrate': [slide('Month', 11), slide('Month', 6), tap(/Monarch/), slide('Month', 0)],
  'ex-hotcold': [slide('Temperature', 0), slide('Temperature', 9), tap(/Penguin huddle/), tap(/Shuffle/, 3)],
  'ex-tallest': [slide('Fly up', 9), slide('Fly up', 11), tap(/Drain it/)],
  'ex-weather': [tap(/Mawsynram/), slide('Months', 12), tap(/Atacama/), slide('Months', 12), tap(/Antarctica/), slide('Months', 12)],
  'bs-illusions': [slide('Bottom line', 200), tap(/Check!/), tap(/Inside your eye/), slide('Move the candle', 9), tap(/Blind spot/), tap(/dot vanished/)],
  'bs-taste': [tap(/Pinched/), tap(/Eat it/), tap(/Cherry/), tap(/Eat it/), tap(/Strawberry/), tap(/👃 ?Open|Open/), tap(/Eat it/)],
  'bs-dreams': [slide('Time of night', 5), slide('Time of night', 6), slide('Time of night', 40)],
  'fm-push': [tap(/Ice/), slide(/How big/, 4), tap(/Push!/), tap(/Carpet/), tap(/Push!/), tap(/Ice/), slide(/How big/, 2), tap(/Push!/)],
  'fm-ramps': [tap(/Let go/), slide('Ramp height', 10), tap(/Let go/), tap(/Drop test/), tap(/Drop them/), tap(/Moon/), tap(/Drop them/)],
  'fm-levers': [slide(/Small kid/, 4), slide(/Big kid/, 2), tap(/Lift a rock/), tap(/Push down/), slide('Fulcrum to rock', 2), tap(/Push down/)],
  'fm-wheels': [slide(/How hard/, 8), tap(/Pull!/), tap(/2 ropes/), slide(/How hard/, 4), tap(/Pull!/), tap(/4 ropes/), slide(/How hard/, 2), tap(/Pull!/)],
  'me-poles': [slide(/Slide them/, 9), tap(/Flip one/), slide(/Slide them/, 9), tap(/What sticks/), tap(/paper clip/), tap(/Wood/), tap(/Iron bolt/)],
  'me-earth': [slide('Fly the compass', 2), slide('Fly the compass', 4), slide('Fly the compass', 6), slide(/Wind from/, 3), tap(/Long ago/)],
  'me-static': [slide(/Rub, rub/, 10), tap(/On the wall/), tap(/Doorknob/), slide(/Shuffle/, 10), tap(/Touch the doorknob/)],
  'me-circuits': [tap(/Wood stick/), tap(/Switch on/), tap(/Rubber/), tap(/Paper clip/), slide('Batteries', 3)],
  'ls-shadows': [slide('Move the puppet', 3), tap(/Clear glass/), tap(/The Sun/), slide('Time of day', 12)],
  'ls-rainbow': [tap(/White beam/), tap(/Mix lights/), slide('Red light', 2), slide('Green light', 2), slide('Blue light', 2), tap(/See an apple/), tap(/Green light/)],
  'ls-mirrors': [slide('Turn the mirror', 55), tap(/Straw trick/), slide('Pour water', 3), tap(/Inside an eye/), slide('Change the lens', 2)],
  'ls-sound': [slide('String length', 1), slide('How tight?', 5), tap(/Pluck!/), slide('String length', 5), slide('How tight?', 1), tap(/Pluck!/), tap(/Bell in a jar/), slide('Air in the jar', 0)],
  'mk-states': [tap(/Liquid/), tap(/Wide tray/), tap(/Gas/), tap(/Big tank/), tap(/Solid/), slide('Warm it up', 5)],
  'mk-melt': [slide('Add heat', 10), slide('Add heat', 20), tap(/Mount Everest/)],
  'mk-mix': [tap(/Stir!/), tap(/Sand/), tap(/Stir!/), tap(/Salt/), tap(/Stir!/), tap(/dry up/)],
  'mk-fizz': [slide('Baking soda', 5), slide('Vinegar', 5), tap(/Pour it in/), slide('Baking soda', 1), tap(/Pour it in/), tap(/Color test/), tap(/Baking soda/)],
  'wx-cycle': [slide('Sunshine', 5), slide('Ride the drop', 4), slide('Ride the drop', 7), slide('Ride the drop', 11)],
  'wx-clouds': [slide('Lift the air', 5), tap(/Bump the drops/, 5), tap(/Freezing day/), tap(/Grow the crystals/, 5)],
  'wx-storms': [tap(/Flash!/), slide('How far away?', 3), tap(/Flash!/), tap(/Find the rainbow/), tap(/rainy side/), slide('How high is the Sun?', 20)],
  'wx-seasons': [slide('Month', 6), slide('Month', 0), tap(/Beach wind/), tap(/Sunny day/)],
  'pl-seed': [slide('Days', 5), slide('Days', 14), tap(/Dry soil/), tap(/Damp soil/), tap(/Upside down/), slide('Days', 14)],
  'pl-roots': [slide('Time', 20), tap(/Hot and windy/), slide('Time', 10), tap(/Closed holes/)],
  'pl-sun': [slide('Sunlight', 5), tap(/No water/), tap(/Fall colors/), slide('Let fall come', 5)],
  'pl-pollen': [tap(/Rose/), tap(/Apple tree 1/), tap(/Apple tree 2/), tap(/Let summer/)],
  'ah-camo': [slide(/Moth/, 5), tap(/Send the hungry/), tap(/Light tree/), slide(/Moth/, 1), tap(/Send the hungry/), tap(/Arctic fox/), tap(/White coat/)],
  'ah-foodweb': [slide(/How many otters/, 5), slide(/How many otters/, 0), tap(/Pass the energy/), tap(/Pass it up/, 3)],
  'ah-winter': [slide('Month', 5), tap(/Black bear/), tap(/Wood frog/), slide('Month', 8)],
  'ah-warm': [slide('Time of day', 10), tap(/Sunny rock/), slide('Time of day', 15), tap(/Burrow/), slide('Time of day', 25)],
  'ah-morph': [slide('Let it grow', 10), slide('Let it grow', 15), slide('Let it grow', 20), slide('Let it grow', 28), tap(/Grasshopper/), slide('Let it grow', 14), slide('Let it grow', 28)],
};

beforeEach(() => {
  vi.useFakeTimers();
  setReducedMotion(true);
});
afterEach(() => {
  cleanup();
  speak.mockReset();
  vi.useRealTimers();
});

describe('simulations', () => {
  it('gives every lesson after the Human Body unit a simulation, plus the skeleton lesson', () => {
    const lessons = LIVE_SEGMENTS.flatMap((s) => s.lessons);
    for (const l of lessons.filter((x) => x.labId === 'explore')) expect(getSimulation(l.id), l.id).toBeDefined();
    expect(getSimulation('hb-skeleton')).toBeDefined();
    const ids = SIMULATIONS.map((s) => s.lessonId);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(lessons.some((l) => l.id === id), id).toBe(true);
    expect(Object.keys(SOLUTIONS).sort()).toEqual([...ids].sort());
  });

  describe.each(SIMULATIONS.map((s) => [s.lessonId, s] as const))('%s', (id, def) => {
    it.each(['little', 'big'] as AgeGroup[])('can be finished in %s mode', (age) => {
      const onProgress = vi.fn();
      render(<SimPlayer def={def} ageGroup={age} onProgress={onProgress} />);
      expect(def.missions).toHaveLength(3);
      for (const m of def.missions) expect(screen.getByText(m[age])).toBeTruthy();
      const spokenBefore = speak.mock.calls.length;
      for (const step of SOLUTIONS[id]) {
        step();
        settle();
        expectCleanDrawing(id);
        expect(screen.getAllByRole('status')[0].textContent!.trim().length).toBeGreaterThan(0);
      }
      expect(onProgress).toHaveBeenLastCalledWith(3, 3);
      expect(speak.mock.calls.length).toBeGreaterThan(spokenBefore);
    });
  });

  describe('counts what the mission asks for, in each kid’s words', () => {
    const play = (id: string, age: AgeGroup, steps: (() => void)[]) => {
      render(<SimPlayer def={getSimulation(id)!} ageGroup={age} />);
      for (const step of steps) {
        step();
        settle();
      }
    };
    const isDone = (id: string, age: AgeGroup, mission: number) =>
      screen.queryAllByRole('button', { name: `Done: ${getSimulation(id)!.missions[mission][age]}` }).length === 1;

    it.each([3, 4, 5])('little: a storm %i miles off is far away', (miles) => {
      play('wx-storms', 'little', [slide('How far away?', miles), tap(/Flash!/)]);
      expect(isDone('wx-storms', 'little', 1)).toBe(true);
    });
    it('little: a storm 1 mile off is not far away', () => {
      play('wx-storms', 'little', [tap(/Flash!/)]);
      expect(isDone('wx-storms', 'little', 1)).toBe(false);
    });
    it('big: 15 seconds still means exactly 3 miles', () => {
      play('wx-storms', 'big', [slide('How far away?', 5), tap(/Flash!/)]);
      expect(isDone('wx-storms', 'big', 1)).toBe(false);
    });
    it('little: hot and windy counts wherever the time slider was left', () => {
      play('pl-roots', 'little', [slide('Time', 20), tap(/Hot and windy/)]);
      expect(isDone('pl-roots', 'little', 1)).toBe(true);
    });
    it('big: hot and windy still has to be done in 10 hours', () => {
      play('pl-roots', 'big', [slide('Time', 20), tap(/Hot and windy/)]);
      expect(isDone('pl-roots', 'big', 1)).toBe(false);
    });
    it('little: a dry bean counts as soon as the picture says what happened', () => {
      play('pl-seed', 'little', [tap(/Dry soil/), slide('Days', 7)]);
      expect(isDone('pl-seed', 'little', 1)).toBe(true);
    });
    it('big: a dry bean still needs two weeks', () => {
      play('pl-seed', 'big', [tap(/Dry soil/), slide('Days', 7)]);
      expect(isDone('pl-seed', 'big', 1)).toBe(false);
    });
  });

  it('does not count a mission when a slider only sweeps past the answer', () => {
    const onProgress = vi.fn();
    render(<SimPlayer def={getSimulation('sp-moon')!} ageGroup="big" onProgress={onProgress} />);
    slide('Move the Moon', 14.5)();
    settle(100);
    slide('Move the Moon', 18)();
    settle();
    expect(onProgress).not.toHaveBeenCalled();
    slide('Move the Moon', 14.5)();
    settle();
    expect(onProgress).toHaveBeenLastCalledWith(1, 3);
  });

  it('reads the welcome and first mission to a pre-reader, and new ideas as they happen', () => {
    const def = getSimulation('sp-moon')!;
    render(<SimPlayer def={def} ageGroup="little" autoReadAloud />);
    expect(speak.mock.calls[0][0]).toContain(def.intro.little);
    expect(speak.mock.calls[0][0]).toContain(def.missions[0].little);
    slide('Move the Moon', 14.5)();
    settle();
    expect(speak.mock.calls.at(-1)![0]).toContain('whole bright side');
  });

  it('lets a finger drag the Moon around the picture', () => {
    render(<SimPlayer def={getSimulation('sp-moon')!} ageGroup="big" />);
    const svg = document.querySelector<SVGSVGElement>('svg.sim-stage')!;
    svg.getBoundingClientRect = () => ({ left: 0, top: 0, width: 640, height: 360 }) as DOMRect;
    // Far side of Earth from the Sun: a full Moon.
    fireEvent(svg, new MouseEvent('pointerdown', { bubbles: true, clientX: 386, clientY: 190 }));
    expect(screen.getAllByRole('status')[0].textContent).toContain('Full Moon');
  });

  it('plays animations when motion is allowed, and stops when hidden', () => {
    setReducedMotion(false);
    const onProgress = vi.fn();
    const def = getSimulation('sp-planets')!;
    const { rerender } = render(<SimPlayer def={def} ageGroup="big" onProgress={onProgress} />);
    tap(/Start the race/)();
    settle(1000);
    const early = drawing();
    settle(1000);
    expect(drawing()).not.toBe(early);
    expectCleanDrawing('race');
    settle(2000);
    expect(onProgress).toHaveBeenCalledWith(1, 3);
    rerender(<SimPlayer def={def} ageGroup="big" onProgress={onProgress} active={false} />);
    settle(100);
    const paused = drawing();
    settle(2000);
    expect(drawing()).toBe(paused);
  });

  it('runs one-shot animations to the end', () => {
    setReducedMotion(false);
    render(<SimPlayer def={getSimulation('sp-gravity')!} ageGroup="big" />);
    tap(/Jump!/)();
    settle(100);
    expect((screen.getByRole('button', { name: /Jump!/ }) as HTMLButtonElement).disabled).toBe(true);
    settle(3000);
    expect(screen.getAllByRole('status')[0].textContent).toContain('30 centimeters');
  });

  describe('with motion on and a slow first frame', () => {
    // A busy device hands the first frame a timestamp from before the animation started.
    const LAG_MS = 2000;
    let raf: typeof window.requestAnimationFrame;
    beforeEach(() => {
      setReducedMotion(false);
      raf = window.requestAnimationFrame;
      window.requestAnimationFrame = (cb) => raf((now) => cb(now - LAG_MS));
    });
    afterEach(() => {
      window.requestAnimationFrame = raf;
    });

    it('never slides the box backwards', () => {
      render(<SimPlayer def={getSimulation('fm-push')!} ageGroup="big" />);
      tap(/Push!/)();
      for (let i = 0; i < 40; i++) {
        settle(20);
        expect(document.querySelector('svg.sim-stage')!.getAttribute('aria-label')).not.toContain('-');
      }
    });

    it('never runs the planet race backwards', () => {
      render(<SimPlayer def={getSimulation('sp-planets')!} ageGroup="big" />);
      tap(/Start the race/)();
      settle(20);
      expect(Number((screen.getByRole('slider', { name: 'Time' }) as HTMLInputElement).value)).toBeGreaterThanOrEqual(0);
      expect(screen.getByRole('slider', { name: 'Time' }).getAttribute('aria-valuetext') ?? '').not.toContain('-');
    });

    it.each(SIMULATIONS.map((s) => [s.lessonId, s] as const))('%s plays its animations through', (id, def) => {
      const onProgress = vi.fn();
      render(<SimPlayer def={def} ageGroup="big" onProgress={onProgress} />);
      const playStep = (step: () => void) => {
        step();
        settle(20);
        expectCleanDrawing(id);
        for (let i = 0; i < 18; i++) settle(500);
        expectCleanDrawing(id);
      };
      SOLUTIONS[id].forEach(playStep);
      // Buttons rest while their animation plays, so quick repeat taps (four eruptions) need tapping again.
      const again = id === 'er-volcano' ? 3 : 0;
      for (let i = 0; i < again; i++) playStep(SOLUTIONS[id].at(-1)!);
      expect(onProgress).toHaveBeenLastCalledWith(3, 3);
    });
  });
});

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
  it('gives every lesson in the eight newer units a simulation, plus the skeleton lesson', () => {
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
});

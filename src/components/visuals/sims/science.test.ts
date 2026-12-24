import { describe, expect, it } from 'vitest';
import {
  CHALLENGER_DEEP_M,
  DESERT_LIMIT_MM,
  EVEREST_M,
  LUNAR_MONTH_DAYS,
  PLANETS,
  airFraction,
  balloonVolume,
  bearState,
  daylightHours,
  earthLayer,
  earthTempC,
  echoMs,
  gait,
  germCount,
  jumpHeightCm,
  launchOutcome,
  launchRadius,
  matchDinoBird,
  moonLitFraction,
  moonPhase,
  oceanZone,
  pressureAtm,
  rainSoFar,
  rockStep,
  sleepStage,
  strideLengthM,
  sunlightLeft,
} from './science';

describe('space science', () => {
  it('lights the Moon correctly through the month', () => {
    expect(moonLitFraction(0)).toBeCloseTo(0);
    expect(moonLitFraction(LUNAR_MONTH_DAYS / 4)).toBeCloseTo(0.5);
    expect(moonLitFraction(LUNAR_MONTH_DAYS / 2)).toBeCloseTo(1);
    const order = [0, 4, 7.5, 11, 14.5, 19, 22, 26, 29.5].map(moonPhase);
    expect(order).toEqual(['new', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full', 'waning-gibbous', 'last-quarter', 'waning-crescent', 'new']);
  });

  it('keeps planets farther out on slower orbits', () => {
    for (let i = 1; i < PLANETS.length; i++) expect(PLANETS[i].years).toBeGreaterThan(PLANETS[i - 1].years);
    expect([...PLANETS].sort((a, b) => b.width - a.width)[0].id).toBe('jupiter');
  });

  it('jumps about six times higher on the Moon', () => {
    expect(jumpHeightCm('earth')).toBe(30);
    expect(jumpHeightCm('moon') / jumpHeightCm('earth')).toBeCloseTo(6, 0);
    expect(jumpHeightCm('jupiter')).toBeLessThan(jumpHeightCm('earth'));
  });

  it('falls, orbits or escapes depending on speed', () => {
    expect([3, 6, 8, 12].map(launchOutcome)).toEqual(['falls', 'falls', 'orbits', 'escapes']);
    // The drawn paths agree with the outcomes (the launch hill is at 1.18 Earth radii).
    const lowest = (v: number) => Math.min(...Array.from({ length: 200 }, (_, i) => launchRadius(v, (i / 200) * 2 * Math.PI))) * 1.18;
    expect(lowest(3)).toBeLessThan(1);
    expect(lowest(6)).toBeLessThan(1);
    expect(lowest(8)).toBeGreaterThan(1);
    expect(launchRadius(12, Math.PI)).toBe(Infinity);
  });
});

describe('ocean science', () => {
  it('fades light and raises pressure with depth', () => {
    expect(sunlightLeft(200)).toBeCloseTo(0.01);
    expect(sunlightLeft(1000)).toBeLessThan(1e-9);
    expect(pressureAtm(0)).toBe(1);
    expect(pressureAtm(10)).toBe(2);
    expect(balloonVolume(10)).toBe(0.5);
    expect([0, 200, 1000, 4000, 6000].map(oceanZone)).toEqual(['sunlight', 'twilight', 'midnight', 'abyss', 'trench']);
  });

  it('leaves about 2 km of water above Everest in the trench', () => {
    expect((CHALLENGER_DEEP_M - EVEREST_M) / 1000).toBeCloseTo(2, 0);
  });
});

describe('dinosaur science', () => {
  it('spreads footprints out as speed goes up', () => {
    expect(strideLengthM(9, 2)).toBeGreaterThan(strideLengthM(1, 2));
    expect(gait(1, 2)).toBe('walk');
    expect(gait(9, 2)).toBe('run');
    // Small animals break into a run at lower speeds.
    expect(gait(4, 0.5)).toBe('run');
    expect(gait(4, 2)).not.toBe('run');
  });

  it('matches body parts to the right animal', () => {
    expect(matchDinoBird({ arms: 'claws', tail: 'long', mouth: 'teeth' })).toBe('velociraptor');
    expect(matchDinoBird({ arms: 'wings', tail: 'long', mouth: 'teeth' })).toBe('archaeopteryx');
    expect(matchDinoBird({ arms: 'wings', tail: 'short', mouth: 'beak' })).toBe('chicken');
    expect(matchDinoBird({ arms: 'claws', tail: 'short', mouth: 'beak' })).toBe('mystery');
  });
});

describe('earth science', () => {
  it('orders the layers and only gets hotter going down', () => {
    expect([5, 1000, 4000, 6371].map(earthLayer)).toEqual(['crust', 'mantle', 'outer', 'inner']);
    for (let km = 100; km <= 6371; km += 100) expect(earthTempC(km)).toBeGreaterThanOrEqual(earthTempC(km - 100));
  });

  it('runs the rock cycle', () => {
    expect(rockStep('magma', 'cool-slow')).toBe('granite');
    expect(rockStep('magma', 'cool-fast')).toBe('obsidian');
    expect(rockStep('granite', 'weather')).toBe('sand');
    expect(rockStep('sand', 'press')).toBe('sandstone');
    expect(rockStep('sandstone', 'squeeze')).toBe('quartzite');
    expect(rockStep('granite', 'squeeze')).toBe('gneiss');
    expect(rockStep('gneiss', 'melt')).toBe('magma');
    expect(rockStep('granite', 'press')).toBeNull();
    expect(rockStep('magma', 'weather')).toBeNull();
  });
});

describe('living things', () => {
  it('doubles germs every 20 minutes when warm and barely in the fridge', () => {
    expect(germCount(0, 'warm')).toBe(1);
    expect(germCount(60, 'warm')).toBe(8);
    expect(germCount(200, 'warm')).toBe(1024);
    expect(germCount(300, 'fridge')).toBe(1);
  });

  it('only calls a dried tardigrade safe outside its home', () => {
    expect(bearState(true, 'moss')).toBe('awake');
    expect(bearState(true, 'space')).toBe('danger');
    expect(bearState(false, 'space')).toBe('tun');
  });

  it('times echoes by the speed of sound', () => {
    expect(echoMs(17, 'air')).toBeCloseTo(99, 0);
    expect(echoMs(15, 'water')).toBeCloseTo(20, 0);
  });

  it('gives polar summers all-day sun', () => {
    expect(daylightHours(0, 172)).toBeCloseTo(12);
    expect(daylightHours(72, 172)).toBe(24);
    expect(daylightHours(72, 355)).toBe(0);
    expect(daylightHours(-68, 355)).toBe(24);
  });
});

describe('extreme places and sleep', () => {
  it('leaves about a third of the oxygen on Everest', () => {
    expect(airFraction(0)).toBe(1);
    expect(airFraction(EVEREST_M)).toBeGreaterThan(0.28);
    expect(airFraction(EVEREST_M)).toBeLessThan(0.36);
    expect(airFraction(11001)).toBeCloseTo(airFraction(11000), 2);
  });

  it('adds up a year of rain', () => {
    expect(rainSoFar('mawsynram', 12)).toBeGreaterThan(11500);
    expect(rainSoFar('mawsynram', 12)).toBeLessThan(12000);
    expect(rainSoFar('atacama', 12)).toBeLessThan(DESERT_LIMIT_MM);
    expect(rainSoFar('antarctica', 12)).toBeLessThan(DESERT_LIMIT_MM);
    expect(rainSoFar('newyork', 12)).toBeGreaterThan(DESERT_LIMIT_MM);
  });

  it('puts more deep sleep early in the night and more dreams toward morning', () => {
    const count = (from: number, to: number, stage: string) => {
      let n = 0;
      for (let h = from; h < to; h += 0.05) if (sleepStage(h) === stage) n++;
      return n;
    };
    expect(sleepStage(0)).toBe('awake');
    expect(sleepStage(10)).toBe('awake');
    expect(count(0, 4, 'deep')).toBeGreaterThan(count(6, 10, 'deep'));
    expect(count(6, 10, 'rem')).toBeGreaterThan(count(0, 4, 'rem'));
  });
});

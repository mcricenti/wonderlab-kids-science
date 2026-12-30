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
  leverLiftKg,
  pulleyPullKg,
  rollSeconds,
  dropSeconds,
  slideDistanceM,
  seesawTurn,
  compassAngle,
  shadowScale,
  sunShadow,
  stringHz,
  heatWater,
  fizz,
  thunderSeconds,
  rainbowTopDeg,
  risingAirC,
  seasonOf,
  beanGrowth,
  photosynthesisRate,
  kelpWeb,
  energyAt,
  desertAirC,
  lizardC,
  monarchStage,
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

describe('forces', () => {
  it('slides farther on ice, and four times as far at double the speed', () => {
    expect(slideDistanceM(3, 'ice')).toBeCloseTo(9.17, 1);
    expect(slideDistanceM(3, 'carpet')).toBeCloseTo(0.92, 1);
    expect(slideDistanceM(2, 'wood') / slideDistanceM(1, 'wood')).toBeCloseTo(4);
  });

  it('rolls faster down a steeper ramp', () => {
    expect(rollSeconds(1)).toBeCloseTo(1.07, 1);
    expect(rollSeconds(0.2)).toBeGreaterThan(rollSeconds(1));
  });

  it('drops a hammer and a feather together only where there is no air', () => {
    expect(dropSeconds('hammer', 'moon')).toBe(dropSeconds('feather', 'moon'));
    expect(dropSeconds('hammer', 'earth')).toBeLessThan(dropSeconds('feather', 'earth'));
    expect(dropSeconds('hammer', 'earth')).toBeCloseTo(0.55, 1);
  });

  it('balances levers by weight times distance', () => {
    expect(seesawTurn(20, 2, 40, 1)).toBe(0);
    expect(seesawTurn(20, 1, 40, 1)).toBeGreaterThan(0);
    expect(leverLiftKg(25, 2.4, 0.6)).toBeCloseTo(100);
    expect(pulleyPullKg(200, 4)).toBe(50);
  });
});

describe('magnets', () => {
  it('points a compass north beside the equator, down at the north pole, and the other way before the flip', () => {
    expect(Math.cos((compassAngle(90) * Math.PI) / 180)).toBeCloseTo(1);
    expect(Math.cos((compassAngle(270) * Math.PI) / 180)).toBeCloseTo(1);
    expect(compassAngle(0)).toBeCloseTo(180); // drawn north up, so down is into the ground
    expect(compassAngle(90, true)).toBeCloseTo(180);
  });
});

describe('light and sound', () => {
  it('makes bigger shadows near the lamp and shorter ones under a high Sun', () => {
    expect(shadowScale(0.25, 1)).toBe(4);
    expect(sunShadow(45)).toBeCloseTo(1);
    expect(sunShadow(70)).toBeLessThan(sunShadow(20));
  });

  it('raises the pitch of a short, tight string', () => {
    expect(stringHz(30, 2) / stringHz(60, 2)).toBeCloseTo(2);
    expect(stringHz(60, 4)).toBeGreaterThan(stringHz(60, 2));
  });
});

describe('matter', () => {
  it('holds the temperature while ice melts and while water boils', () => {
    expect(heatWater(0, 'beach')).toMatchObject({ tempC: -20, stage: 'ice' });
    expect(heatWater(200, 'beach')).toMatchObject({ tempC: 0, stage: 'melting' });
    expect(heatWater(500, 'beach').stage).toBe('water');
    expect(heatWater(1000, 'beach')).toMatchObject({ tempC: 100, stage: 'boiling' });
    expect(heatWater(1000, 'everest')).toMatchObject({ tempC: 70, stage: 'boiling' });
    expect(heatWater(9999, 'beach').stage).toBe('steam');
  });

  it('stops fizzing when one ingredient runs out', () => {
    expect(fizz(1, 5)).toEqual({ reacted: 1, sodaLeft: 0, vinegarLeft: 4 });
    expect(fizz(5, 5).reacted).toBe(5);
  });
});

describe('weather', () => {
  it('counts five seconds a mile and hides rainbows under a high Sun', () => {
    expect(thunderSeconds(3)).toBe(15);
    expect(rainbowTopDeg(20)).toBe(22);
    expect(rainbowTopDeg(50)).toBe(0);
  });

  it('cools rising air more slowly inside a cloud', () => {
    expect(risingAirC(24, 1, 1.5)).toBeCloseTo(14);
    expect(risingAirC(24, 2.5, 1.5)).toBeCloseTo(3);
  });

  it('gives the two halves of Earth opposite seasons', () => {
    expect([0, 3, 6, 9].map((m) => seasonOf(m, 'north'))).toEqual(['winter', 'spring', 'summer', 'fall']);
    expect([0, 3, 6, 9].map((m) => seasonOf(m, 'south'))).toEqual(['summer', 'fall', 'winter', 'spring']);
    expect(seasonOf(11, 'north')).toBe('winter');
    expect(seasonOf(11, 'south')).toBe('summer');
  });
});

describe('plants and animals', () => {
  it('needs water to sprout and every ingredient to make sugar', () => {
    expect(beanGrowth(14, { water: true, warm: true })).toBe(1);
    expect(beanGrowth(14, { water: false, warm: true })).toBe(0);
    expect(beanGrowth(14, { water: true, warm: false })).toBeLessThan(0.3);
    expect(photosynthesisRate(5, true, true)).toBe(5);
    expect(photosynthesisRate(5, false, true)).toBe(0);
  });

  it('grows kelp when otters keep urchins down, and passes on a tenth of the energy', () => {
    expect(kelpWeb(0)).toEqual({ urchins: 10, kelp: 0 });
    expect(kelpWeb(5).kelp).toBeGreaterThan(7);
    expect([0, 1, 2, 3].map(energyAt)).toEqual([10000, 1000, 100, 10]);
  });

  it('lets a lizard follow its surroundings through a desert day', () => {
    expect(desertAirC(5)).toBeCloseTo(13);
    expect(desertAirC(17)).toBeCloseTo(37);
    expect(lizardC(10, 'sun')).toBeGreaterThan(lizardC(10, 'shade') + 10);
    expect(lizardC(2, 'shade')).toBeLessThan(20);
    expect(lizardC(15, 'burrow')).toBe(25);
  });

  it('takes a monarch through four stages in order', () => {
    expect([0, 10, 20, 28].map(monarchStage)).toEqual(['egg', 'larva', 'pupa', 'adult']);
  });
});

/**
 * The science behind the simulations, kept apart from the drawing so it can be tested.
 * Numbers are rounded, well-established values; anything simplified says so.
 */

/* ------------------------------------------------------------------ space -- */

export const LUNAR_MONTH_DAYS = 29.5;

/** Fraction of the Moon's face that looks lit from Earth, 0 (new) to 1 (full). */
export function moonLitFraction(day: number): number {
  return (1 - Math.cos((2 * Math.PI * day) / LUNAR_MONTH_DAYS)) / 2;
}

export type MoonPhase =
  | 'new'
  | 'waxing-crescent'
  | 'first-quarter'
  | 'waxing-gibbous'
  | 'full'
  | 'waning-gibbous'
  | 'last-quarter'
  | 'waning-crescent';

export function moonPhase(day: number): MoonPhase {
  const d = ((day % LUNAR_MONTH_DAYS) + LUNAR_MONTH_DAYS) % LUNAR_MONTH_DAYS;
  const eighth = LUNAR_MONTH_DAYS / 8;
  // The four named moments get about a day either side; crescents and gibbous fill the gaps.
  const near = (center: number) => Math.abs(d - center) <= 1;
  if (d <= 1 || d >= LUNAR_MONTH_DAYS - 1) return 'new';
  if (near(2 * eighth)) return 'first-quarter';
  if (near(4 * eighth)) return 'full';
  if (near(6 * eighth)) return 'last-quarter';
  if (d < 2 * eighth) return 'waxing-crescent';
  if (d < 4 * eighth) return 'waxing-gibbous';
  if (d < 6 * eighth) return 'waning-gibbous';
  return 'waning-crescent';
}

/** SVG path for the lit part of the Moon as seen from Earth's northern half. */
export function moonLitPath(day: number, r: number): string {
  const d = ((day % LUNAR_MONTH_DAYS) + LUNAR_MONTH_DAYS) % LUNAR_MONTH_DAYS;
  const waxing = d < LUNAR_MONTH_DAYS / 2;
  const k = 1 - 2 * moonLitFraction(d); // 1 = new, 0 = half, -1 = full
  const rx = Math.abs(k) * r;
  // Outer edge: right side while waxing, left side while waning.
  const outer = `A ${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r}`;
  // Inner edge bulges toward the lit side for a crescent, away from it for a gibbous Moon.
  const crescent = k > 0;
  const innerSweep = waxing === crescent ? 0 : 1;
  return `M 0 ${-r} ${outer} A ${rx} ${r} 0 0 ${innerSweep} 0 ${-r} Z`;
}

export interface PlanetFact {
  id: string;
  name: string;
  /** Orbit in Earth years */
  years: number;
  /** Width compared with Earth */
  width: number;
  color: string;
}

export const PLANETS: PlanetFact[] = [
  { id: 'mercury', name: 'Mercury', years: 0.24, width: 0.38, color: '#A8A29E' },
  { id: 'venus', name: 'Venus', years: 0.62, width: 0.95, color: '#FCD34D' },
  { id: 'earth', name: 'Earth', years: 1, width: 1, color: '#3B82F6' },
  { id: 'mars', name: 'Mars', years: 1.88, width: 0.53, color: '#DC2626' },
  { id: 'jupiter', name: 'Jupiter', years: 11.86, width: 11.2, color: '#D97706' },
  { id: 'saturn', name: 'Saturn', years: 29.46, width: 9.4, color: '#EAB308' },
  { id: 'uranus', name: 'Uranus', years: 84.01, width: 4.0, color: '#67E8F9' },
  { id: 'neptune', name: 'Neptune', years: 164.8, width: 3.9, color: '#2563EB' },
];

export type GravityWorld = 'moon' | 'mars' | 'earth' | 'jupiter';

/** Surface gravity compared with Earth (Jupiter: at its cloud tops). */
export const GRAVITY: Record<GravityWorld, number> = { moon: 0.166, mars: 0.38, earth: 1, jupiter: 2.5 };

/** A jump that lifts you 30 cm on Earth, taken somewhere else. */
export function jumpHeightCm(world: GravityWorld): number {
  return Math.round(30 / GRAVITY[world]);
}

/** Launching sideways from just above the air: circular orbit at 7.9 km/s, escape at 11.2 km/s. */
export function launchOutcome(kmPerSecond: number): 'falls' | 'orbits' | 'escapes' {
  if (kmPerSecond < 7.9) return 'falls';
  if (kmPerSecond < 11.2) return 'orbits';
  return 'escapes';
}

/** Distance from Earth's center (in Earth radii) at an angle after a sideways launch. Infinity past escape. */
export function launchRadius(kmPerSecond: number, angle: number): number {
  const v2 = (kmPerSecond / 7.9) ** 2;
  const e = v2 - 1; // signed: launch point is the high point when below circular speed
  const denom = 1 + e * Math.cos(angle);
  return denom <= 0.02 ? Infinity : v2 / denom;
}

/* ------------------------------------------------------------------ ocean -- */

export type OceanZone = 'sunlight' | 'twilight' | 'midnight' | 'abyss' | 'trench';

export function oceanZone(depthM: number): OceanZone {
  if (depthM < 200) return 'sunlight';
  if (depthM < 1000) return 'twilight';
  if (depthM < 4000) return 'midnight';
  if (depthM < 6000) return 'abyss';
  return 'trench';
}

/** Sunlight left in clear ocean water: about 1% remains at 200 m. */
export function sunlightLeft(depthM: number): number {
  return Math.exp((-depthM * Math.log(100)) / 200);
}

/** Pressure in atmospheres: 1 at the surface, about 1 more every 10 m. */
export function pressureAtm(depthM: number): number {
  return 1 + depthM / 10;
}

/** Size of a soft balloon compared with the surface (same air, squeezed). */
export function balloonVolume(depthM: number): number {
  return 1 / pressureAtm(depthM);
}

export const CHALLENGER_DEEP_M = 10935;
export const EVEREST_M = 8849;

/* -------------------------------------------------------------- dinosaurs -- */

/** Stride (same foot to same foot) from speed and hip height, from R. McNeill Alexander's formula. */
export function strideLengthM(speedMs: number, hipM: number): number {
  return ((speedMs * hipM ** 1.17) / (0.25 * Math.sqrt(9.81))) ** (1 / 1.67);
}

/** Scientists call it running when a stride is more than about 2.9 hip heights long. */
export function gait(speedMs: number, hipM: number): 'walk' | 'trot' | 'run' {
  const relative = strideLengthM(speedMs, hipM) / hipM;
  if (relative < 2) return 'walk';
  return relative < 2.9 ? 'trot' : 'run';
}

export interface DinoBirdParts {
  arms: 'claws' | 'wings';
  tail: 'long' | 'short';
  mouth: 'teeth' | 'beak';
}

export type DinoBird = 'velociraptor' | 'archaeopteryx' | 'chicken' | 'mystery';

export function matchDinoBird({ arms, tail, mouth }: DinoBirdParts): DinoBird {
  if (arms === 'claws' && tail === 'long' && mouth === 'teeth') return 'velociraptor';
  if (arms === 'wings' && tail === 'long' && mouth === 'teeth') return 'archaeopteryx';
  if (arms === 'wings' && tail === 'short' && mouth === 'beak') return 'chicken';
  return 'mystery';
}

/* ------------------------------------------------------------------ earth -- */

export type EarthLayer = 'crust' | 'mantle' | 'outer' | 'inner';

export const EARTH_RADIUS_KM = 6371;

export function earthLayer(depthKm: number): EarthLayer {
  if (depthKm < 35) return 'crust';
  if (depthKm < 2890) return 'mantle';
  if (depthKm < 5150) return 'outer';
  return 'inner';
}

const EARTH_TEMPS: [number, number][] = [
  [0, 15],
  [35, 600],
  [150, 1400],
  [2700, 2800],
  [2890, 3800],
  [5150, 5200],
  [6371, 5400],
];

/** Rough temperature inside Earth in °C. Scientists' estimates vary by hundreds of degrees. */
export function earthTempC(depthKm: number): number {
  for (let i = 1; i < EARTH_TEMPS.length; i++) {
    const [d0, t0] = EARTH_TEMPS[i - 1];
    const [d1, t1] = EARTH_TEMPS[i];
    if (depthKm <= d1) return t0 + ((t1 - t0) * (depthKm - d0)) / (d1 - d0);
  }
  return 5400;
}

export type RockState = 'magma' | 'granite' | 'obsidian' | 'sand' | 'sandstone' | 'gneiss' | 'quartzite';
export type RockAction = 'melt' | 'cool-slow' | 'cool-fast' | 'weather' | 'press' | 'squeeze';
export type RockFamily = 'igneous' | 'sedimentary' | 'metamorphic';

/** The next stop in the rock cycle, or null when that step doesn't work on this material. */
export function rockStep(rock: RockState, action: RockAction): RockState | null {
  if (rock === 'magma') {
    if (action === 'cool-slow') return 'granite';
    if (action === 'cool-fast') return 'obsidian';
    return null;
  }
  switch (action) {
    case 'melt':
      return 'magma';
    case 'weather':
      return rock === 'sand' ? null : 'sand';
    case 'press':
      return rock === 'sand' ? 'sandstone' : null;
    case 'squeeze':
      if (rock === 'granite') return 'gneiss';
      if (rock === 'sandstone') return 'quartzite';
      return null;
    default:
      return null;
  }
}

export function rockFamily(rock: RockState): RockFamily | null {
  if (rock === 'granite' || rock === 'obsidian') return 'igneous';
  if (rock === 'sandstone') return 'sedimentary';
  if (rock === 'gneiss' || rock === 'quartzite') return 'metamorphic';
  return null;
}

/* -------------------------------------------------------------- tiny life -- */

/** One bacterium doubling: every 20 minutes somewhere warm, hardly at all in a fridge. */
export function germCount(minutes: number, place: 'warm' | 'fridge'): number {
  return 2 ** Math.floor(minutes / (place === 'warm' ? 20 : 600));
}

export type BearPlace = 'moss' | 'space' | 'freezer';
export type BearState = 'awake' | 'tun' | 'danger';

/** Tardigrades: the dried-out tun is what copes with extremes. */
export function bearState(wet: boolean, place: BearPlace): BearState {
  if (!wet) return 'tun';
  return place === 'moss' ? 'awake' : 'danger';
}

/* ----------------------------------------------------------------- animals -- */

/** Speed of sound in meters per second. */
export const SOUND_SPEED = { air: 343, water: 1500 } as const;

/** Milliseconds for a call to reach something and echo back. */
export function echoMs(distanceM: number, medium: keyof typeof SOUND_SPEED): number {
  return ((2 * distanceM) / SOUND_SPEED[medium]) * 1000;
}

/** Hours of daylight for a latitude on a day of the year (simple geometry, no twilight). */
export function daylightHours(latitude: number, dayOfYear: number): number {
  const tilt = (23.44 * Math.PI) / 180;
  const declination = tilt * Math.sin((2 * Math.PI * (dayOfYear - 80)) / 365);
  const x = -Math.tan((latitude * Math.PI) / 180) * Math.tan(declination);
  if (x <= -1) return 24;
  if (x >= 1) return 0;
  return (24 * Math.acos(x)) / Math.PI;
}

/* ----------------------------------------------------------- extreme earth -- */

/** Oxygen in each breath compared with the beach (standard atmosphere). */
export function airFraction(altitudeM: number): number {
  if (altitudeM <= 11000) return (1 - 2.25577e-5 * altitudeM) ** 5.25588;
  return 0.2234 * Math.exp(-(altitudeM - 11000) / 6342);
}

export type RainPlace = 'atacama' | 'antarctica' | 'newyork' | 'mawsynram';

/** Typical rain (or melted snow) for each month, in millimeters, January first. */
export const RAIN_MM: Record<RainPlace, number[]> = {
  atacama: [0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
  antarctica: [2, 3, 5, 5, 5, 5, 5, 5, 5, 4, 3, 3],
  newyork: [92, 81, 109, 104, 101, 115, 117, 116, 109, 111, 91, 111],
  mawsynram: [10, 40, 230, 760, 1740, 2920, 3270, 1700, 900, 250, 40, 10],
};

export function rainSoFar(place: RainPlace, months: number): number {
  return RAIN_MM[place].slice(0, months).reduce((a, b) => a + b, 0);
}

/** Less than about 250 mm a year makes a desert, hot or cold. */
export const DESERT_LIMIT_MM = 250;

/* ------------------------------------------------------------------- sleep -- */

export type SleepStage = 'awake' | 'light' | 'deep' | 'rem';

/** A typical night in 90-minute cycles: more deep sleep early, more dreaming toward morning. */
export function sleepStage(hours: number): SleepStage {
  if (hours < 0.25 || hours >= 10) return 'awake';
  const cycle = Math.floor((hours - 0.25) / 1.5);
  const into = ((hours - 0.25) % 1.5) / 1.5;
  const deepEnd = [0.8, 0.65, 0.45, 0.3, 0.3, 0.3, 0.3][cycle];
  const remStart = [0.82, 0.8, 0.7, 0.65, 0.6, 0.55, 0.55][cycle];
  if (into >= remStart) return 'rem';
  if (into >= 0.3 && into < deepEnd) return 'deep';
  return 'light';
}

/* ----------------------------------------------------------------- forces -- */

const G = 9.81;

export type Floor = 'ice' | 'wood' | 'carpet';

/** Typical sliding friction for a box: low on ice, medium on wood, high on carpet. */
export const FLOOR_FRICTION: Record<Floor, number> = { ice: 0.05, wood: 0.25, carpet: 0.5 };

/** How far a box slides after one push before friction stops it. */
export function slideDistanceM(speedMs: number, floor: Floor): number {
  return speedMs ** 2 / (2 * FLOOR_FRICTION[floor] * G);
}

export const RAMP_LENGTH_M = 2;

/** Seconds for a solid ball to roll down the ramp. Its weight and size cancel out. */
export function rollSeconds(heightM: number): number {
  return Math.sqrt((2 * RAMP_LENGTH_M) / ((5 / 7) * G * (heightM / RAMP_LENGTH_M)));
}

/** Seconds to fall 1.5 m. Air holds a feather to roughly 1 m/s; the Moon has no air. */
export function dropSeconds(thing: 'hammer' | 'feather', place: 'earth' | 'moon'): number {
  if (place === 'earth' && thing === 'feather') return 1.5;
  return Math.sqrt((2 * 1.5) / (G * (place === 'earth' ? 1 : GRAVITY.moon)));
}

/** Which way a seesaw tips: below 0 is left side down, above 0 is right side down, 0 is balanced. */
export function seesawTurn(leftKg: number, leftM: number, rightKg: number, rightM: number): number {
  return rightKg * rightM - leftKg * leftM;
}

/** The heaviest rock a lever can lift for a push, from the lengths on each side of the fulcrum. */
export function leverLiftKg(pushKg: number, pushArmM: number, rockArmM: number): number {
  return (pushKg * pushArmM) / rockArmM;
}

/** Pulleys (ideal, without friction): the load is shared by the ropes that hold it. */
export function pulleyPullKg(loadKg: number, ropes: number): number {
  return loadKg / ropes;
}

/* ---------------------------------------------------------------- magnets -- */

/**
 * Direction (in degrees clockwise from up) that a compass needle's north end points beside a
 * planet drawn with north up. The spot is given in degrees clockwise from the north pole.
 * Treats Earth as a simple bar magnet lined up with its poles.
 */
export function compassAngle(spotDeg: number, flipped = false): number {
  const c = (spotDeg * Math.PI) / 180;
  // Field of a magnet whose south-seeking end faces north: x is right, y is up.
  const [rx, ry] = [Math.sin(c), Math.cos(c)];
  const along = -ry; // the magnet's moment points south
  const bx = 3 * along * rx;
  const by = 3 * along * ry + 1;
  const deg = (Math.atan2(bx, by) * 180) / Math.PI;
  return ((flipped ? deg + 180 : deg) + 360) % 360;
}

export type GapFiller = 'nothing' | 'clip' | 'foil' | 'stick' | 'rubber';
export const CONDUCTS: Record<GapFiller, boolean> = { nothing: false, clip: true, foil: true, stick: false, rubber: false };

/* --------------------------------------------------------- light and sound -- */

/** How many times bigger a puppet's shadow is, with a small lamp and a wall. */
export function shadowScale(puppetM: number, wallM: number): number {
  return wallM / puppetM;
}

/** Shadow length for something 1 unit tall, with the Sun this high above the horizon. */
export function sunShadow(sunDeg: number): number {
  return 1 / Math.tan((sunDeg * Math.PI) / 180);
}

/** Notes from a stretched string: shorter and tighter means faster vibrations. */
export function stringHz(lengthCm: number, tightness: number): number {
  return (220 * (60 / lengthCm)) * Math.sqrt(tightness / 2);
}

/* ----------------------------------------------------------------- matter -- */

export type WaterStage = 'ice' | 'melting' | 'water' | 'boiling' | 'steam';

/** Boiling point of water in °C: 100 at the beach, about 70 on top of Everest. */
export const BOIL_C = { beach: 100, everest: 70 } as const;

/**
 * One kilogram of ice at -20 °C with heat added (kJ). While ice melts or water boils, the heat
 * goes into the change and the temperature stays put.
 */
export function heatWater(kj: number, place: keyof typeof BOIL_C): { tempC: number; stage: WaterStage; changed: number } {
  const boil = BOIL_C[place];
  const [warmIce, melt, warmWater, vapor] = [2.1 * 20, 334, 4.19 * boil, 2257];
  let left = kj;
  if (left < warmIce) return { tempC: -20 + left / 2.1, stage: 'ice', changed: 0 };
  left -= warmIce;
  if (left < melt) return { tempC: 0, stage: 'melting', changed: left / melt };
  left -= melt;
  if (left < warmWater) return { tempC: left / 4.19, stage: 'water', changed: 0 };
  left -= warmWater;
  if (left < vapor) return { tempC: boil, stage: 'boiling', changed: left / vapor };
  return { tempC: boil, stage: 'steam', changed: 1 };
}

/** Baking soda and vinegar: whichever runs out first stops the fizz. One spoon uses up one cup in this model. */
export function fizz(sodaSpoons: number, vinegarCups: number) {
  const reacted = Math.min(sodaSpoons, vinegarCups);
  return { reacted, sodaLeft: sodaSpoons - reacted, vinegarLeft: vinegarCups - reacted };
}

/* ---------------------------------------------------------------- weather -- */

/** Seconds between seeing lightning and hearing its thunder: about 5 for every mile. */
export function thunderSeconds(miles: number): number {
  return miles * 5;
}

/** A rainbow is a circle about 42° around the point opposite the Sun, so a high Sun hides it. */
export function rainbowTopDeg(sunDeg: number): number {
  return Math.max(0, 42 - sunDeg);
}

/** Temperature of rising air: cools about 10 °C per km, then about 6 °C per km inside a cloud. */
export function risingAirC(startC: number, km: number, cloudBaseKm: number): number {
  return startC - 10 * Math.min(km, cloudBaseKm) - 6 * Math.max(0, km - cloudBaseKm);
}

export type Season = 'winter' | 'spring' | 'summer' | 'fall';

/** The usual three-month seasons. Month 0 is January. */
export function seasonOf(month: number, half: 'north' | 'south'): Season {
  const m = half === 'north' ? month : month + 6;
  return (['winter', 'spring', 'summer', 'fall'] as const)[Math.floor(((m + 1) % 12) / 3)];
}

/* ----------------------------------------------------------------- plants -- */

export interface SeedCare {
  water: boolean;
  warm: boolean;
}

/** Growth of a bean, 0 (dry seed) to 1 (first leaves open), in about two weeks. */
export function beanGrowth(day: number, { water, warm }: SeedCare): number {
  if (!water) return 0;
  return Math.min(1, day / (warm ? 14 : 90));
}

/** Food-making speed from 0 to 5. The part in shortest supply sets the limit. */
export function photosynthesisRate(light: number, water: boolean, co2: boolean): number {
  return water && co2 ? light : 0;
}

/* ---------------------------------------------------------------- animals -- */

/** Otters keep urchins down, and urchins eat kelp. Simple model, 0 to 10 for each. */
export function kelpWeb(otters: number): { urchins: number; kelp: number } {
  const urchins = Math.max(1, 10 - 2 * otters);
  return { urchins, kelp: Math.max(0, 10 - urchins) };
}

/** Energy passed up a food chain: about a tenth at each step. */
export function energyAt(step: number): number {
  return 10000 / 10 ** step;
}

export type Sleeper = 'groundhog' | 'bear' | 'frog';

/** Heart beats a minute and body temperature (°C) in summer and in deep winter rest. */
export const SLEEPERS: Record<Sleeper, { awake: [number, number]; asleep: [number, number] }> = {
  groundhog: { awake: [80, 37], asleep: [5, 3] },
  bear: { awake: [55, 37], asleep: [9, 33] },
  frog: { awake: [45, 18], asleep: [0, -3] },
};

export type LizardSpot = 'sun' | 'shade' | 'burrow';

/** Desert air temperature through a day: coolest near 5 am, hottest near 5 pm. */
export function desertAirC(hour: number): number {
  return 25 - 12 * Math.cos(((hour - 5) / 24) * 2 * Math.PI);
}

/** A lizard's body follows its surroundings. The Sun adds warmth in the daytime; a burrow stays steady. */
export function lizardC(hour: number, spot: LizardSpot): number {
  if (spot === 'burrow') return 25;
  const sun = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
  return desertAirC(hour) + (spot === 'sun' && hour > 6 && hour < 18 ? 14 * sun : 0);
}

export const MOUSE_C = 37;

export type InsectStage = 'egg' | 'larva' | 'pupa' | 'nymph' | 'adult';

/** A monarch's usual days: about 4 as an egg, 12 as a caterpillar, 10 as a chrysalis. */
export function monarchStage(day: number): InsectStage {
  if (day < 4) return 'egg';
  if (day < 16) return 'larva';
  return day < 26 ? 'pupa' : 'adult';
}

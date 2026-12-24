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

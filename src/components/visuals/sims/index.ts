import { ANIMAL_SIMS } from './animals';
import { POWER_SIMS } from './animalPowers';
import { BODY_SIMS } from './body';
import { BRAIN_SIMS } from './brainSenses';
import { DINO_SIMS } from './dinosaurs';
import { EARTH_SIMS } from './earth';
import { EXTREME_SIMS } from './extremeEarth';
import { FORCE_SIMS } from './forces';
import type { SimDef } from './kit';
import { LIGHT_SIMS } from './lightSound';
import { MAGNET_SIMS } from './magnets';
import { MATTER_SIMS } from './matter';
import { OCEAN_SIMS } from './oceans';
import { PLANT_SIMS } from './plants';
import { SPACE_SIMS } from './space';
import { TINY_SIMS } from './tinyLife';
import { WEATHER_SIMS } from './weather';

/**
 * Playable simulations, matched to lessons by id. The other Human Body lessons already
 * have hands-on labs that move (heart, lungs, muscles, digestion, brain, immune system).
 */
export const SIMULATIONS: SimDef[] = [
  ...BODY_SIMS,
  ...SPACE_SIMS,
  ...OCEAN_SIMS,
  ...DINO_SIMS,
  ...EARTH_SIMS,
  ...TINY_SIMS,
  ...POWER_SIMS,
  ...EXTREME_SIMS,
  ...BRAIN_SIMS,
  ...FORCE_SIMS,
  ...MAGNET_SIMS,
  ...LIGHT_SIMS,
  ...MATTER_SIMS,
  ...WEATHER_SIMS,
  ...PLANT_SIMS,
  ...ANIMAL_SIMS,
];

export function getSimulation(lessonId: string): SimDef | undefined {
  return SIMULATIONS.find((s) => s.lessonId === lessonId);
}

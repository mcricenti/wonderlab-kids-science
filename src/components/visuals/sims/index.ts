import { POWER_SIMS } from './animalPowers';
import { BODY_SIMS } from './body';
import { BRAIN_SIMS } from './brainSenses';
import { DINO_SIMS } from './dinosaurs';
import { EARTH_SIMS } from './earth';
import { EXTREME_SIMS } from './extremeEarth';
import type { SimDef } from './kit';
import { OCEAN_SIMS } from './oceans';
import { SPACE_SIMS } from './space';
import { TINY_SIMS } from './tinyLife';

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
];

export function getSimulation(lessonId: string): SimDef | undefined {
  return SIMULATIONS.find((s) => s.lessonId === lessonId);
}

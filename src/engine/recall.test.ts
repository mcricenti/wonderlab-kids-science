import { describe, expect, it } from 'vitest';
import { isClearlyRight } from './recall';
import { SCIENCE_LIBRARY } from '../data/segments';

const vessels = ['Arteries', 'Tendons', 'Nerves'];

describe('checking a typed answer', () => {
  it('accepts the answer in the child’s own spelling and wording', () => {
    expect(isClearlyRight('veins', 'Veins', vessels)).toBe(true);
    expect(isClearlyRight('the vein', 'Veins', vessels)).toBe(true);
    expect(isClearlyRight('jupitor', 'Jupiter', ['Saturn', 'Neptune', 'Earth'])).toBe(true);
    expect(isClearlyRight('I think it is the skul', 'The Skull', ['The Rib Cage', 'The Femur'])).toBe(true);
    expect(isClearlyRight('bioluminesence', 'Bioluminescence', ['Camouflage'])).toBe(true);
    expect(isClearlyRight('trachea', 'Windpipe (Trachea)', ['Esophagus'])).toBe(true);
    expect(isClearlyRight('wind pipe or windpipe', 'Windpipe (Trachea)', ['Esophagus'])).toBe(true);
  });

  it('reads numbers as words or digits, and never bends them', () => {
    expect(isClearlyRight('eight minutes', 'About 8 minutes', ['About 8 seconds', 'About 8 hours'])).toBe(true);
    expect(isClearlyRight('206', '206 bones', ['106 bones', '52 bones'])).toBe(false); // no "bones": show the choices
    expect(isClearlyRight('207 bones', '206 bones', ['106 bones', '52 bones'])).toBe(false);
    expect(isClearlyRight('71%', 'About 71%', ['About 10%'])).toBe(true);
    expect(isClearlyRight('8800 meters', 'About 8,800 meters', ['About 880 meters'])).toBe(true);
    expect(isClearlyRight('880 meters', 'About 8,800 meters', ['About 880 meters'])).toBe(false);
  });

  it('does not accept a wrong, mixed, turned-around or empty answer', () => {
    expect(isClearlyRight('arteries', 'Veins', vessels)).toBe(false);
    expect(isClearlyRight('veins or arteries', 'Veins', vessels)).toBe(false);
    expect(isClearlyRight('not the veins', 'Veins', vessels)).toBe(false);
    expect(isClearlyRight('  ', 'Veins', vessels)).toBe(false);
    expect(isClearlyRight('Sun, Earth, Moon', 'Sun, Moon, Earth', ['Sun, Earth, Moon'])).toBe(false);
  });

  it('never accepts a wrong choice for any question in the app', () => {
    for (const lesson of SCIENCE_LIBRARY.lessons) {
      for (const q of lesson.quiz.flatMap((base) => [base, ...(base.variants ?? [])])) {
        const right = q.options.big[q.correctIndex.big];
        const wrong = q.options.big.filter((_, i) => i !== q.correctIndex.big);
        for (const w of wrong) expect(isClearlyRight(w, right, wrong), `${q.id}: ${w}`).toBe(false);
      }
    }
  });
});

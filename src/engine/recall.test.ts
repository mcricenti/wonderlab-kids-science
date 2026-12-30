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
    expect(isClearlyRight('206', '206 bones', ['106 bones', '52 bones'])).toBe(false); // not told what was asked
    expect(isClearlyRight('207 bones', '206 bones', ['106 bones', '52 bones'])).toBe(false);
    expect(isClearlyRight('71%', 'About 71%', ['About 10%'])).toBe(true);
    expect(isClearlyRight('8800 meters', 'About 8,800 meters', ['About 880 meters'])).toBe(true);
    expect(isClearlyRight('880 meters', 'About 8,800 meters', ['About 880 meters'])).toBe(false);
  });

  it('accepts the number alone when the question says what is being counted', () => {
    const howMany = 'How many bones make up an adult human skeleton?';
    const wrong = ['52 bones', '106 bones', '900 bones'];
    for (const typed of ['206', 'about 206', '206 bones']) {
      expect(isClearlyRight(typed, '206 bones', wrong, howMany), typed).toBe(true);
    }
    for (const typed of ['207', '106', '20', '2060', '206 or 106', '206 teeth', 'not 206', 'bones']) {
      expect(isClearlyRight(typed, '206 bones', wrong, howMany), typed).toBe(false);
    }
    expect(isClearlyRight('twelve', '12 pairs', ['2 pairs'], 'How many pairs of ribs do you have?')).toBe(true);
  });

  it('still needs the unit, or the rest of the answer, when the number is only part of it', () => {
    const sunlight = 'About how long does sunlight take to travel to Earth?';
    expect(isClearlyRight('8', 'About 8 minutes', ['About 8 hours'], sunlight)).toBe(false);
    expect(isClearlyRight('66', 'About 66 million years ago', [], 'When did the dinosaurs die out?')).toBe(false);
    expect(isClearlyRight('66', '66 million years', [], 'How many years ago was that?')).toBe(false);
    expect(isClearlyRight('9', '9 to 12 hours', [], 'How many hours of sleep do kids need?')).toBe(false);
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
        for (const w of wrong) {
          expect(isClearlyRight(w, right, wrong, q.prompt.big), `${q.id}: ${w}`).toBe(false);
          // The number on its own from a wrong choice ("106") is wrong too, unless both share it.
          const n = /\d[\d,]*/.exec(w)?.[0];
          if (n && !right.includes(n)) {
            expect(isClearlyRight(n, right, wrong, q.prompt.big), `${q.id}: ${n}`).toBe(false);
          }
        }
      }
    }
  });
});

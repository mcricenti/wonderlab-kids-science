// @vitest-environment jsdom
import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, it } from 'vitest';
import { SIMULATIONS } from '../components/visuals/sims';
import { SimPlayer } from '../components/visuals/sims/SimPlayer';
import { expectCleanDrawing, setReducedMotion } from './simHelpers';

const sliders = () => [...document.querySelectorAll<HTMLInputElement>('input[type="range"]')];
const choices = () => [...document.querySelectorAll<HTMLButtonElement>('[role="group"] button')];

function sweepSliders(where: string) {
  for (const name of sliders().map((s) => s.getAttribute('aria-label'))) {
    const find = () => sliders().find((s) => s.getAttribute('aria-label') === name);
    const el = find();
    if (!el) continue;
    const [min, max, step] = [el.min, el.max, el.step].map(Number);
    const steps = Math.round((max - min) / step);
    const stops = Math.min(8, steps);
    for (let i = 0; i <= stops; i++) {
      // Land on real steps, as a browser's slider does.
      const value = min + Math.round((steps * i) / stops) * step;
      fireEvent.change(find()!, { target: { value: String(value) } });
      expectCleanDrawing(`${where}, ${name} at ${value}`);
    }
  }
}

beforeEach(() => setReducedMotion(true));
afterEach(() => cleanup());

describe('simulation drawings', () => {
  it.each(SIMULATIONS.map((s) => [s.lessonId, s] as const))('%s draws cleanly at every setting', (_id, def) => {
    render(<SimPlayer def={def} ageGroup="big" />);
    sweepSliders('start');
    // A choice can reveal new choices, so keep going until nothing new shows up.
    const seen = new Set<string>();
    for (let next = choices()[0]; next; next = choices().find((b) => !seen.has(b.textContent!))!) {
      const label = next.textContent!;
      seen.add(label);
      fireEvent.click(next);
      expectCleanDrawing(label);
      sweepSliders(label);
    }
  });
});

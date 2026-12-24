import { expect } from 'vitest';

export function setReducedMotion(on: boolean) {
  window.matchMedia = ((media: string) => ({
    matches: on,
    media,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia;
}

export const drawing = () => document.querySelector('svg.sim-stage')!.outerHTML;

/** Fails on broken numbers in the picture, which browsers silently skip drawing. */
export function expectCleanDrawing(where: string) {
  const html = drawing();
  const bad = html.match(/NaN|Infinity|undefined|null|\[object/);
  expect(bad, `${where}: ${bad?.[0]}`).toBeNull();
  const negative = html.match(/ (?:width|height|r|rx|ry)="-[^"]*"/);
  expect(negative, `${where}: ${negative?.[0]}`).toBeNull();
}

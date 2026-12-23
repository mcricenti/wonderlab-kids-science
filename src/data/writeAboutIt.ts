import type { Lesson } from '../types/science';

const ROOTSPROUT_URL = 'https://kids-ela.mcricenti.workers.dev/';

/**
 * Opens this lesson's topic in RootSprout, the kids' writing and spelling app. RootSprout keeps
 * the facts and words for each lesson under "wl-" + the lesson id; the title is sent too, so a
 * lesson newer than its list still opens. Nothing about the child is in the link.
 */
export function writeAboutItUrl(lesson: Pick<Lesson, 'id' | 'title'>): string {
  const params = new URLSearchParams({ write: `wl-${lesson.id}`, topic: lesson.title });
  return `${ROOTSPROUT_URL}?${params}`;
}

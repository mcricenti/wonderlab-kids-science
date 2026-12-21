import type {
  AgeText,
  BonusVideo,
  ExploreLab,
  Lesson,
  ScienceWord,
  StickerDef,
} from '../../types/science';

/** Shorthand for a little (age ~5) / big (age ~8) text pair. */
export const at = (little: string, big: string): AgeText => ({ little, big });

export const PALETTES = {
  indigo: {
    bg: 'bg-indigo-50',
    border: 'border-indigo-300',
    accent: 'bg-indigo-500',
    badgeBg: 'bg-indigo-100',
    text: 'text-indigo-900',
    hex: '#6366F1',
  },
  violet: {
    bg: 'bg-violet-50',
    border: 'border-violet-300',
    accent: 'bg-violet-500',
    badgeBg: 'bg-violet-100',
    text: 'text-violet-900',
    hex: '#8B5CF6',
  },
  slate: {
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    accent: 'bg-slate-500',
    badgeBg: 'bg-slate-100',
    text: 'text-slate-900',
    hex: '#64748B',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-300',
    accent: 'bg-amber-500',
    badgeBg: 'bg-amber-100',
    text: 'text-amber-900',
    hex: '#F59E0B',
  },
  sky: {
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    accent: 'bg-sky-500',
    badgeBg: 'bg-sky-100',
    text: 'text-sky-900',
    hex: '#0EA5E9',
  },
  cyan: {
    bg: 'bg-cyan-50',
    border: 'border-cyan-300',
    accent: 'bg-cyan-500',
    badgeBg: 'bg-cyan-100',
    text: 'text-cyan-900',
    hex: '#06B6D4',
  },
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    accent: 'bg-blue-500',
    badgeBg: 'bg-blue-100',
    text: 'text-blue-900',
    hex: '#3B82F6',
  },
  teal: {
    bg: 'bg-teal-50',
    border: 'border-teal-300',
    accent: 'bg-teal-500',
    badgeBg: 'bg-teal-100',
    text: 'text-teal-900',
    hex: '#14B8A6',
  },
  lime: {
    bg: 'bg-lime-50',
    border: 'border-lime-300',
    accent: 'bg-lime-500',
    badgeBg: 'bg-lime-100',
    text: 'text-lime-900',
    hex: '#84CC16',
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    accent: 'bg-emerald-500',
    badgeBg: 'bg-emerald-100',
    text: 'text-emerald-900',
    hex: '#10B981',
  },
  green: {
    bg: 'bg-green-50',
    border: 'border-green-300',
    accent: 'bg-green-500',
    badgeBg: 'bg-green-100',
    text: 'text-green-900',
    hex: '#22C55E',
  },
  stone: {
    bg: 'bg-stone-50',
    border: 'border-stone-300',
    accent: 'bg-stone-500',
    badgeBg: 'bg-stone-100',
    text: 'text-stone-900',
    hex: '#78716C',
  },
  red: {
    bg: 'bg-red-50',
    border: 'border-red-300',
    accent: 'bg-red-500',
    badgeBg: 'bg-red-100',
    text: 'text-red-900',
    hex: '#EF4444',
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-300',
    accent: 'bg-orange-500',
    badgeBg: 'bg-orange-100',
    text: 'text-orange-900',
    hex: '#F97316',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-300',
    accent: 'bg-rose-500',
    badgeBg: 'bg-rose-100',
    text: 'text-rose-900',
    hex: '#F43F5E',
  },
  pink: {
    bg: 'bg-pink-50',
    border: 'border-pink-300',
    accent: 'bg-pink-500',
    badgeBg: 'bg-pink-100',
    text: 'text-pink-900',
    hex: '#EC4899',
  },
  fuchsia: {
    bg: 'bg-fuchsia-50',
    border: 'border-fuchsia-300',
    accent: 'bg-fuchsia-500',
    badgeBg: 'bg-fuchsia-100',
    text: 'text-fuchsia-900',
    hex: '#D946EF',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-300',
    accent: 'bg-purple-500',
    badgeBg: 'bg-purple-100',
    text: 'text-purple-900',
    hex: '#A855F7',
  },
  yellow: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-300',
    accent: 'bg-yellow-500',
    badgeBg: 'bg-yellow-100',
    text: 'text-yellow-900',
    hex: '#EAB308',
  },
} as const;

export type PaletteName = keyof typeof PALETTES;

export interface SlideSpec {
  title: AgeText;
  narration: AgeText;
  scienceWord?: ScienceWord;
  tryItNow?: AgeText;
  whoaFact?: AgeText;
}

/**
 * One idea the child should remember. It becomes one memory card and one quiz
 * question. The correct answer is always written first here; QuizCard shuffles
 * the choices every time they are shown.
 */
export interface FactSpec {
  key: string;
  emoji: string;
  title: string;
  summary: AgeText;
  prompt: AgeText;
  /** [correct, wrong, wrong] */
  little: [string, string, string];
  /** [correct, wrong, wrong, wrong] */
  big: [string, string, string, string];
  hint: AgeText;
  explanation: AgeText;
}

export interface LessonSpec {
  id: string;
  title: string;
  subtitle: AgeText;
  emoji: string;
  palette: PaletteName;
  minutes?: { little: number; big: number };
  slides: SlideSpec[];
  labPrompt: AgeText;
  lab: ExploreLab;
  facts: FactSpec[];
  videos?: BonusVideo[];
  sticker: { title: string; description: string };
}

export function buildLesson(segmentId: string, order: number, spec: LessonSpec): Lesson {
  return {
    id: spec.id,
    order,
    title: spec.title,
    subtitle: spec.subtitle,
    emoji: spec.emoji,
    labId: 'explore',
    explore: spec.lab,
    theme: { ...PALETTES[spec.palette] },
    estimatedMinutes: spec.minutes ?? { little: 8, big: 10 },
    slides: spec.slides.map((s, i) => ({ id: `${spec.id}-s${i + 1}`, sceneStep: i, ...s })),
    labPrompt: spec.labPrompt,
    gallery: [],
    videos: spec.videos ?? [],
    memoryCards: spec.facts.map((f) => ({
      id: `${spec.id}-c-${f.key}`,
      lessonId: spec.id,
      segmentId,
      title: f.title,
      emoji: f.emoji,
      factSummary: f.summary,
    })),
    quiz: spec.facts.map((f) => ({
      id: `${spec.id}-q-${f.key}`,
      cardId: `${spec.id}-c-${f.key}`,
      prompt: f.prompt,
      options: { little: [...f.little], big: [...f.big] },
      correctIndex: { little: 0, big: 0 },
      hint: f.hint,
      explanation: f.explanation,
    })),
  };
}


/** Literal class strings so Tailwind keeps them in the build. */
const STICKER_CLASSES: Record<PaletteName, string> = {
  indigo: 'from-indigo-100 to-indigo-200 border-indigo-300',
  violet: 'from-violet-100 to-violet-200 border-violet-300',
  slate: 'from-slate-100 to-slate-200 border-slate-300',
  amber: 'from-amber-100 to-amber-200 border-amber-300',
  sky: 'from-sky-100 to-sky-200 border-sky-300',
  cyan: 'from-cyan-100 to-cyan-200 border-cyan-300',
  blue: 'from-blue-100 to-blue-200 border-blue-300',
  teal: 'from-teal-100 to-teal-200 border-teal-300',
  lime: 'from-lime-100 to-lime-200 border-lime-300',
  emerald: 'from-emerald-100 to-emerald-200 border-emerald-300',
  green: 'from-green-100 to-green-200 border-green-300',
  stone: 'from-stone-100 to-stone-200 border-stone-300',
  red: 'from-red-100 to-red-200 border-red-300',
  orange: 'from-orange-100 to-orange-200 border-orange-300',
  rose: 'from-rose-100 to-rose-200 border-rose-300',
  pink: 'from-pink-100 to-pink-200 border-pink-300',
  fuchsia: 'from-fuchsia-100 to-fuchsia-200 border-fuchsia-300',
  purple: 'from-purple-100 to-purple-200 border-purple-300',
  yellow: 'from-yellow-100 to-yellow-200 border-yellow-300',
};

export function lessonSticker(spec: LessonSpec): StickerDef {
  return {
    id: `stk-${spec.id}`,
    title: spec.sticker.title,
    emoji: spec.emoji,
    description: spec.sticker.description,
    colorClass: STICKER_CLASSES[spec.palette],
    unlockCondition: { type: 'lesson', lessonId: spec.id },
  };
}

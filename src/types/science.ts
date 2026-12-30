export type AgeGroup = 'little' | 'big';

export interface AgeText {
  /** Age ~5 friendly, simple, playful phrasing */
  little: string;
  /** Age ~8 richer vocabulary and curiosity-building phrasing */
  big: string;
}

export type InteractiveLabId =
  | 'skeleton'
  | 'muscles'
  | 'heart'
  | 'lungs'
  | 'digestion'
  | 'brain'
  | 'immune'
  /** Data-driven tap-to-discover lab (with an optional put-them-in-order challenge) */
  | 'explore';

export interface ExploreItem {
  id: string;
  emoji: string;
  name: string;
  fact: AgeText;
}

export interface ExploreLab {
  title: string;
  items: ExploreItem[];
  /** Optional ordering challenge shown once every item has been discovered */
  sort?: {
    prompt: AgeText;
    /** Item ids in the correct order */
    order: string[];
    firstLabel: string;
    lastLabel: string;
  };
}

export interface PhotoGalleryItem {
  src: string;
  title: string;
  badge: string;
  caption: AgeText;
  darkBg?: boolean;
}

export interface ScienceWord {
  term: string;
  pronunciation: string;
  meaning: AgeText;
}

export interface StorySlide {
  id: string;
  title: AgeText;
  narration: AgeText;
  /** Scene step passed into the animated stage when no dedicated photo is set */
  sceneStep: number;
  /** Optional dedicated real medical photo / X-ray / MRI / SEM for this specific slide */
  photo?: PhotoGalleryItem;
  scienceWord?: ScienceWord;
  /** Quick 10-second physical experiment kids can try on their own body right now */
  tryItNow?: AgeText;
  whoaFact?: AgeText;
}

export interface QuizQuestion {
  id: string;
  /** Links to a MemoryCardDef for spaced repetition */
  cardId: string;
  prompt: AgeText;
  options: {
    little: string[];
    big: string[];
  };
  /** Index into the options array for the respective age group */
  correctIndex: {
    little: number;
    big: number;
  };
  hint: AgeText;
  explanation: AgeText;
  /** Other ways to ask about the same fact, so a review isn't the same question every time */
  variants?: QuizQuestion[];
}

export interface MemoryCardDef {
  id: string;
  lessonId: string;
  segmentId: string;
  title: string;
  emoji: string;
  factSummary: AgeText;
}

export interface BonusVideo {
  youtubeId: string;
  title: string;
  channel: string;
  summary: string;
  bestFor: 'all' | 'little' | 'big';
}

export interface Lesson {
  id: string;
  order: number;
  title: string;
  subtitle: AgeText;
  emoji: string;
  labId: InteractiveLabId;
  /** Data for the generic discovery lab when labId is 'explore' */
  explore?: ExploreLab;
  /** Tailwind / hex theme palette */
  theme: {
    bg: string;
    border: string;
    accent: string;
    badgeBg: string;
    text: string;
    hex: string;
  };
  estimatedMinutes: {
    little: number;
    big: number;
  };
  slides: StorySlide[];
  labPrompt: AgeText;
  /** Curated real photographs, X-rays, MRI scans, and 3D cross-sections for this lesson */
  gallery: PhotoGalleryItem[];
  /** Multiple verified kid-safe educational videos for this lesson */
  videos: BonusVideo[];
  /** Legacy single-video accessor kept optional for compatibility */
  bonusVideo?: BonusVideo;
  memoryCards: MemoryCardDef[];
  quiz: QuizQuestion[];
}

export interface Segment {
  id: string;
  order: number;
  title: string;
  tagline: string;
  emoji: string;
  accentHex: string;
  gradientClass: string;
  status: 'live' | 'coming-soon';
  lessons: Lesson[];
  previewTopics?: string[];
}

export interface StickerDef {
  id: string;
  title: string;
  emoji: string;
  description: string;
  colorClass: string;
  unlockCondition:
    | { type: 'lesson'; lessonId: string }
    | { type: 'streak'; days: number }
    | { type: 'masteredCards'; count: number }
    | { type: 'segmentMastery'; segmentId: string }
    | { type: 'askWhy'; count: number };
}

/**
 * Leitner + SM-2 hybrid box levels:
 * 0 = New (not learned yet)
 * 1 = Seed (review in 1 day)
 * 2 = Sprout (review in 2 days)
 * 3 = Bud (review in 4 days)
 * 4 = Flower (review in 8 days)
 * 5 = Super Star / Mastered (review in 16 days)
 */
export type MasteryBox = 0 | 1 | 2 | 3 | 4 | 5;

export interface CardProgress {
  cardId: string;
  box: MasteryBox;
  /** Epoch ms when the card is next due for spaced repetition */
  nextReviewAt: number;
  lastReviewedAt: number;
  correctCount: number;
  attempts: number;
  streak: number;
}

export interface DailyLog {
  /** YYYY-MM-DD in local time */
  date: string;
  minutesSpent: number;
  missionsCompleted: number;
  cardsReviewed: number;
}

export interface KidProfile {
  id: string;
  name: string;
  age: number;
  ageGroup: AgeGroup;
  avatar: string;
  autoReadAloud: boolean;
  stars: number;
  streakDays: number;
  lastActiveDate: string | null;
  completedLessonIds: string[];
  unlockedStickerIds: string[];
  cardProgress: Record<string, CardProgress>;
  dailyLogs: Record<string, DailyLog>;
  /** Science unit picked on the home screen (defaults to the first live unit) */
  activeSegmentId?: string;
  /** Ask Why questions this kid has opened */
  askWhySeenIds?: string[];
  /** Catch-up missions finished since the last lesson, so new lessons never wait too long */
  catchUpsInARow?: number;
}

export interface AppSettings {
  enableBonusVideos: boolean;
  soundEffects: boolean;
}

export interface AppState {
  version: number;
  activeProfileId: string;
  profiles: KidProfile[];
  settings: AppSettings;
}

/** Two lessons from different units that build on each other */
export interface UnitLink {
  a: string;
  b: string;
  /** The memory card in each lesson that ties in best, for the other lesson's warm-up */
  aCard: string;
  bCard: string;
  /** One sentence that makes sense read from either lesson */
  bridge: AgeText;
}

export type AskWhyTopic = 'space' | 'earth' | 'ocean' | 'animals' | 'body' | 'tiny' | 'how';

export interface AskWhyQuestion {
  id: string;
  emoji: string;
  topic: AskWhyTopic;
  question: AgeText;
  /** Short parts the kid reveals one at a time */
  answer: AgeText[];
  tryThis?: AgeText;
  relatedLessonId?: string;
}

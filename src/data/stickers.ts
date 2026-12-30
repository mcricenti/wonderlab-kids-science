import type { StickerDef } from '../types/science';
import { BUILT_LESSON_SPECS, LIVE_SEGMENTS } from './segments';
import { lessonSticker } from './segments/build';

const CORE_STICKERS: StickerDef[] = [
  {
    id: 'stk-skeleton',
    title: 'Bone Buddy',
    emoji: '🦴',
    description: 'Mastered The Super Skeleton mission!',
    colorClass: 'from-sky-100 to-sky-200 border-sky-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-skeleton' },
  },
  {
    id: 'stk-muscles',
    title: 'Mighty Flex',
    emoji: '💪',
    description: 'Completed the Mighty Muscles lab & quiz!',
    colorClass: 'from-orange-100 to-amber-200 border-orange-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-muscles' },
  },
  {
    id: 'stk-heart',
    title: 'Pulse Captain',
    emoji: '❤️',
    description: 'Explored The Pumping Heart highway!',
    colorClass: 'from-rose-100 to-pink-200 border-rose-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-heart' },
  },
  {
    id: 'stk-lungs',
    title: 'Breeze Hero',
    emoji: '🫁',
    description: 'Finished Breathe In, Breathe Out!',
    colorClass: 'from-teal-100 to-cyan-200 border-teal-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-lungs' },
  },
  {
    id: 'stk-digestion',
    title: 'Fuel Explorer',
    emoji: '🍎',
    description: 'Followed The Food Adventure from start to finish!',
    colorClass: 'from-amber-100 to-yellow-200 border-amber-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-digestion' },
  },
  {
    id: 'stk-brain',
    title: 'Spark Genius',
    emoji: '🧠',
    description: 'Zapped signals in The Brain Command Center!',
    colorClass: 'from-purple-100 to-violet-200 border-purple-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-brain' },
  },
  {
    id: 'stk-immune',
    title: 'Germ Buster',
    emoji: '🛡️',
    description: 'Defended the body in The Germ-Fighting Team!',
    colorClass: 'from-emerald-100 to-green-200 border-emerald-300',
    unlockCondition: { type: 'lesson', lessonId: 'hb-immune' },
  },
  {
    id: 'stk-streak-3',
    title: '3-Day Spark',
    emoji: '🔥',
    description: 'Learned science 3 days in a row!',
    colorClass: 'from-orange-100 to-red-200 border-orange-300',
    unlockCondition: { type: 'streak', days: 3 },
  },
  {
    id: 'stk-streak-7',
    title: '7-Day Scientist',
    emoji: '🚀',
    description: 'A whole week of daily science missions!',
    colorClass: 'from-indigo-100 to-blue-200 border-indigo-300',
    unlockCondition: { type: 'streak', days: 7 },
  },
  {
    id: 'stk-memory-10',
    title: 'Memory Gardener',
    emoji: '🌻',
    description: 'Grew 10 science cards to Flower or Super Star!',
    colorClass: 'from-yellow-100 to-lime-200 border-yellow-300',
    unlockCondition: { type: 'masteredCards', count: 10 },
  },
  {
    id: 'stk-memory-20',
    title: 'Brain Champion',
    emoji: '🏆',
    description: 'Grew 20 science cards to Flower or Super Star!',
    colorClass: 'from-amber-100 to-orange-200 border-amber-400',
    unlockCondition: { type: 'masteredCards', count: 20 },
  },
  {
    id: 'stk-body-master',
    title: 'Body Master!',
    emoji: '👑',
    description: 'Reached 85%+ mastery on The Human Body!',
    colorClass: 'from-pink-100 to-purple-200 border-pink-400',
    unlockCondition: { type: 'segmentMastery', segmentId: 'human-body' },
  },
];

const UNIT_MASTER_COLORS: Record<string, string> = {
  'space-solar-system': 'from-indigo-100 to-violet-200 border-indigo-400',
  'oceans-marine-life': 'from-cyan-100 to-sky-200 border-sky-400',
  'dinosaurs-fossils': 'from-lime-100 to-emerald-200 border-lime-400',
  'rocks-volcanoes-earth': 'from-red-100 to-orange-200 border-red-400',
  'tiny-life': 'from-green-100 to-emerald-200 border-green-400',
  'animal-superpowers': 'from-purple-100 to-fuchsia-200 border-purple-400',
  'extreme-earth': 'from-rose-100 to-sky-200 border-rose-400',
  'brain-senses': 'from-violet-100 to-fuchsia-200 border-violet-400',
  'forces-motion-machines': 'from-orange-100 to-yellow-200 border-orange-400',
  'magnets-electricity': 'from-blue-100 to-cyan-200 border-blue-400',
  'light-sound-colors': 'from-pink-100 to-indigo-200 border-pink-400',
  'matter-kitchen-chemistry': 'from-teal-100 to-cyan-200 border-teal-400',
  'weather-water-sky': 'from-sky-100 to-blue-200 border-blue-400',
  'plants-pollinators': 'from-emerald-100 to-lime-200 border-emerald-400',
  'animals-habitats': 'from-amber-100 to-orange-200 border-amber-400',
};

/** One "master" sticker for every newer unit, earned at 85%+ unit mastery. */
const UNIT_MASTER_STICKERS: StickerDef[] = LIVE_SEGMENTS.filter((s) => s.id !== 'human-body').map((s) => ({
  id: `stk-master-${s.id}`,
  title: `${s.title} Master!`,
  emoji: '👑',
  description: `Reached 85%+ mastery on ${s.title}!`,
  colorClass: UNIT_MASTER_COLORS[s.id] ?? 'from-amber-100 to-orange-200 border-amber-400',
  unlockCondition: { type: 'segmentMastery', segmentId: s.id },
}));

const ASK_WHY_STICKERS: StickerDef[] = [
  {
    id: 'stk-askwhy-5',
    title: 'Curious Mind',
    emoji: '❓',
    description: 'Explored 5 Ask Why questions!',
    colorClass: 'from-sky-100 to-cyan-200 border-sky-300',
    unlockCondition: { type: 'askWhy', count: 5 },
  },
  {
    id: 'stk-askwhy-15',
    title: 'Question Champion',
    emoji: '💡',
    description: 'Explored 15 Ask Why questions!',
    colorClass: 'from-yellow-100 to-amber-200 border-yellow-400',
    unlockCondition: { type: 'askWhy', count: 15 },
  },
];

export const STICKERS: StickerDef[] = [
  ...CORE_STICKERS,
  ...BUILT_LESSON_SPECS.map((spec) => lessonSticker(spec)),
  ...UNIT_MASTER_STICKERS,
  ...ASK_WHY_STICKERS,
];

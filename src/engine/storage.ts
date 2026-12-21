import type { AppState, KidProfile, Segment, StickerDef } from '../types/science';
import { getLocalDateKey, getMasteredCardCount, calculateSegmentMastery } from './spacedRepetition';

export const STORAGE_KEY = 'wonderlab_science_state_v1';

export const AVATAR_CHOICES = ['🦁', '🚀', '🦕', '🦄', '🦊', '🐼', '🐙', '🦉'];

export function createStarterProfiles(): KidProfile[] {
  return [
    {
      id: 'kid-little',
      name: 'Little Explorer',
      age: 5,
      ageGroup: 'little',
      avatar: '🦕',
      autoReadAloud: true,
      stars: 0,
      streakDays: 0,
      lastActiveDate: null,
      completedLessonIds: [],
      unlockedStickerIds: [],
      cardProgress: {},
      dailyLogs: {},
    },
    {
      id: 'kid-big',
      name: 'Junior Scientist',
      age: 8,
      ageGroup: 'big',
      avatar: '🚀',
      autoReadAloud: false,
      stars: 0,
      streakDays: 0,
      lastActiveDate: null,
      completedLessonIds: [],
      unlockedStickerIds: [],
      cardProgress: {},
      dailyLogs: {},
    },
  ];
}

export function createDefaultState(): AppState {
  const profiles = createStarterProfiles();
  return {
    version: 1,
    activeProfileId: profiles[1].id,
    profiles,
    settings: {
      enableBonusVideos: true,
      soundEffects: true,
    },
  };
}

export function parseImportedState(raw: string): AppState | null {
  try {
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return null;
    }
    const validProfiles = parsed.profiles.every(
      (p) =>
        p &&
        typeof p.id === 'string' &&
        typeof p.name === 'string' &&
        (p.ageGroup === 'little' || p.ageGroup === 'big') &&
        Array.isArray(p.completedLessonIds) &&
        Array.isArray(p.unlockedStickerIds) &&
        typeof p.cardProgress === 'object' &&
        p.cardProgress !== null &&
        typeof p.dailyLogs === 'object' &&
        p.dailyLogs !== null
    );
    if (!validProfiles) return null;

    const activeExists = parsed.profiles.some((p) => p.id === parsed.activeProfileId);
    return {
      version: 1,
      activeProfileId: activeExists ? (parsed.activeProfileId as string) : parsed.profiles[0].id,
      profiles: parsed.profiles,
      settings: {
        enableBonusVideos: parsed.settings?.enableBonusVideos ?? true,
        soundEffects: parsed.settings?.soundEffects ?? true,
      },
    };
  } catch {
    return null;
  }
}

export function loadAppState(): AppState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return createDefaultState();
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return parseImportedState(raw) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore quota / private mode storage errors safely
  }
}

export function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt.getTime());
}

export function recordActivityForToday(
  profile: KidProfile,
  opts: {
    minutesDelta: number;
    missionCompleted?: boolean;
    cardsReviewedDelta?: number;
    starsDelta?: number;
    completedLessonId?: string;
    now?: number;
  }
): KidProfile {
  const now = opts.now ?? Date.now();
  const today = getLocalDateKey(now);
  const yesterday = getPreviousDateKey(today);

  let nextStreak = profile.streakDays;
  if (profile.lastActiveDate === today) {
    nextStreak = Math.max(1, profile.streakDays);
  } else if (profile.lastActiveDate === yesterday) {
    nextStreak = profile.streakDays + 1;
  } else {
    nextStreak = 1;
  }

  const existingLog = profile.dailyLogs[today] ?? {
    date: today,
    minutesSpent: 0,
    missionsCompleted: 0,
    cardsReviewed: 0,
  };

  const completedLessonIds =
    opts.completedLessonId && !profile.completedLessonIds.includes(opts.completedLessonId)
      ? [...profile.completedLessonIds, opts.completedLessonId]
      : profile.completedLessonIds;

  return {
    ...profile,
    stars: profile.stars + (opts.starsDelta ?? 0),
    streakDays: nextStreak,
    lastActiveDate: today,
    completedLessonIds,
    dailyLogs: {
      ...profile.dailyLogs,
      [today]: {
        date: today,
        minutesSpent: Math.round((existingLog.minutesSpent + opts.minutesDelta) * 10) / 10,
        missionsCompleted: existingLog.missionsCompleted + (opts.missionCompleted ? 1 : 0),
        cardsReviewed: existingLog.cardsReviewed + (opts.cardsReviewedDelta ?? 0),
      },
    },
  };
}

/**
 * Works out which stickers a kid has earned. Mastered-card counts add up across every
 * unit passed in; a unit's mastery sticker checks that unit alone.
 */
export function evaluateUnlockedStickers(
  profile: KidProfile,
  stickers: StickerDef[],
  segments: Segment | Segment[]
): string[] {
  const units = Array.isArray(segments) ? segments : [segments];
  const current = new Set(profile.unlockedStickerIds);
  const masteredCount = units.reduce((sum, seg) => sum + getMasteredCardCount(profile, seg), 0);
  const askWhyCount = profile.askWhySeenIds?.length ?? 0;

  for (const sticker of stickers) {
    if (current.has(sticker.id)) continue;
    const cond = sticker.unlockCondition;
    if (cond.type === 'lesson' && profile.completedLessonIds.includes(cond.lessonId)) {
      current.add(sticker.id);
    } else if (cond.type === 'streak' && profile.streakDays >= cond.days) {
      current.add(sticker.id);
    } else if (cond.type === 'masteredCards' && masteredCount >= cond.count) {
      current.add(sticker.id);
    } else if (cond.type === 'segmentMastery') {
      const unit = units.find((u) => u.id === cond.segmentId);
      if (unit && unit.lessons.length > 0 && calculateSegmentMastery(profile, unit).percent >= 85) {
        current.add(sticker.id);
      }
    } else if (cond.type === 'askWhy' && askWhyCount >= cond.count) {
      current.add(sticker.id);
    }
  }

  return Array.from(current);
}

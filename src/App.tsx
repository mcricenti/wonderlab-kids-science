import { useEffect, useState } from 'react';
import type { AppState, KidProfile, Lesson, QuizQuestion } from './types/science';
import { HUMAN_BODY_SEGMENT } from './data/segments/humanBody';
import { UPCOMING_SEGMENTS } from './data/segments/upcomingSegments';
import { STICKERS } from './data/stickers';
import { buildDailyMission, getDueCards, reviewCard } from './engine/spacedRepetition';
import {
  createStarterProfiles,
  evaluateUnlockedStickers,
  loadAppState,
  recordActivityForToday,
  saveAppState,
} from './engine/storage';
import { setSoundEffectsEnabled } from './engine/audio';
import { TopBar, type AppScreen } from './components/TopBar';
import { HomeDashboard } from './components/HomeDashboard';
import { LessonFlow } from './components/LessonFlow';
import { ReviewHub } from './components/ReviewHub';
import { StickerBook } from './components/StickerBook';
import { ParentDashboard } from './components/ParentDashboard';
import { ProfilePicker } from './components/ProfilePicker';

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  // Warm-up questions are fixed when a mission starts. Answering a card makes it "not due",
  // so a live list would shrink under the child and end on an empty screen.
  const [lessonWarmUp, setLessonWarmUp] = useState<QuizQuestion[]>([]);
  const [showProfilePicker, setShowProfilePicker] = useState(false);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  useEffect(() => {
    setSoundEffectsEnabled(state.settings.soundEffects);
  }, [state.settings.soundEffects]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [screen, activeLesson?.id]);

  const activeProfile =
    state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];

  const updateProfile = (updater: (p: KidProfile) => KidProfile) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? updater(p) : p)),
    }));
  };

  const handleRecordCardReview = (cardId: string, firstTryCorrect: boolean) => {
    updateProfile((p) => {
      const updatedCard = reviewCard(p.cardProgress[cardId], cardId, firstTryCorrect);
      const nextProfile: KidProfile = {
        ...p,
        cardProgress: {
          ...p.cardProgress,
          [cardId]: updatedCard,
        },
      };
      nextProfile.unlockedStickerIds = evaluateUnlockedStickers(
        nextProfile,
        STICKERS,
        HUMAN_BODY_SEGMENT
      );
      return nextProfile;
    });
  };

  const handleCompleteLesson = (opts: {
    lessonId: string;
    minutesSpent: number;
    starsEarned: number;
    cardsReviewed: number;
  }): string[] => {
    const beforeIds = new Set(activeProfile.unlockedStickerIds);
    const progressed = recordActivityForToday(activeProfile, {
      minutesDelta: opts.minutesSpent,
      missionCompleted: true,
      cardsReviewedDelta: opts.cardsReviewed,
      starsDelta: opts.starsEarned,
      completedLessonId: opts.lessonId,
    });
    const unlocked = evaluateUnlockedStickers(progressed, STICKERS, HUMAN_BODY_SEGMENT);
    const nextProfile: KidProfile = {
      ...progressed,
      unlockedStickerIds: unlocked,
    };

    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? nextProfile : p)),
    }));

    return unlocked.filter((id) => !beforeIds.has(id));
  };

  const handleFinishReviewSession = (cardsReviewed: number, starsEarned: number) => {
    updateProfile((p) => {
      const progressed = recordActivityForToday(p, {
        minutesDelta: Math.max(2, Math.round(cardsReviewed * 0.7)),
        cardsReviewedDelta: cardsReviewed,
        starsDelta: starsEarned,
      });
      return {
        ...progressed,
        unlockedStickerIds: evaluateUnlockedStickers(progressed, STICKERS, HUMAN_BODY_SEGMENT),
      };
    });
  };

  const dueCount = getDueCards(activeProfile, HUMAN_BODY_SEGMENT).length;
  const dailyMission = buildDailyMission(activeProfile, HUMAN_BODY_SEGMENT);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFAF0]">
      <TopBar
        profile={activeProfile}
        dueCount={dueCount}
        screen={screen}
        soundEffects={state.settings.soundEffects}
        onNavigate={(next) => {
          setScreen(next);
          if (next !== 'lesson') setActiveLesson(null);
        }}
        onOpenProfiles={() => setShowProfilePicker(true)}
        onToggleSound={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, soundEffects: !prev.settings.soundEffects },
          }))
        }
      />

      <main className="flex-1 pb-12">
        {screen === 'home' && (
          <HomeDashboard
            profile={activeProfile}
            liveSegment={HUMAN_BODY_SEGMENT}
            upcomingSegments={UPCOMING_SEGMENTS}
            onStartLesson={(lesson, withWarmUp) => {
              setActiveLesson(lesson);
              setLessonWarmUp(withWarmUp ? dailyMission.warmUpQuestions : []);
              setScreen('lesson');
            }}
            onOpenReview={() => setScreen('review')}
          />
        )}

        {screen === 'lesson' && activeLesson && (
          <LessonFlow
            key={activeLesson.id}
            lesson={activeLesson}
            profile={activeProfile}
            warmUpQuestions={lessonWarmUp}
            enableBonusVideos={state.settings.enableBonusVideos}
            stickers={STICKERS}
            onRecordCardReview={handleRecordCardReview}
            onCompleteLesson={handleCompleteLesson}
            onExit={() => {
              setActiveLesson(null);
              setScreen('home');
            }}
          />
        )}

        {screen === 'review' && (
          <ReviewHub
            profile={activeProfile}
            segment={HUMAN_BODY_SEGMENT}
            onRecordCardReview={handleRecordCardReview}
            onFinishReviewSession={handleFinishReviewSession}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'stickers' && (
          <StickerBook
            profile={activeProfile}
            segment={HUMAN_BODY_SEGMENT}
            stickers={STICKERS}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'parent' && (
          <ParentDashboard
            state={state}
            segment={HUMAN_BODY_SEGMENT}
            upcomingSegments={UPCOMING_SEGMENTS}
            onUpdateSettings={(partial) =>
              setState((prev) => ({
                ...prev,
                settings: { ...prev.settings, ...partial },
              }))
            }
            onResetProfile={(profileId) => {
              const defaults = createStarterProfiles();
              const template = defaults.find((d) => d.id === profileId);
              setState((prev) => ({
                ...prev,
                profiles: prev.profiles.map((p) =>
                  p.id === profileId
                    ? {
                        ...(template ?? p),
                        name: p.name,
                        age: p.age,
                        ageGroup: p.ageGroup,
                        avatar: p.avatar,
                        stars: 0,
                        streakDays: 0,
                        lastActiveDate: null,
                        completedLessonIds: [],
                        unlockedStickerIds: [],
                        cardProgress: {},
                        dailyLogs: {},
                      }
                    : p
                ),
              }));
            }}
            onOpenProfiles={() => setShowProfilePicker(true)}
            onImportState={(imported) => setState(imported)}
            onBack={() => setScreen('home')}
          />
        )}
      </main>

      {showProfilePicker && (
        <ProfilePicker
          profiles={state.profiles}
          activeProfileId={state.activeProfileId}
          onSelectProfile={(id) => {
            setState((prev) => ({ ...prev, activeProfileId: id }));
            setShowProfilePicker(false);
            setScreen('home');
            setActiveLesson(null);
          }}
          onSaveProfile={(updated) => {
            setState((prev) => ({
              ...prev,
              profiles: prev.profiles.map((p) => (p.id === updated.id ? updated : p)),
            }));
          }}
          onAddProfile={(created) => {
            setState((prev) => ({
              ...prev,
              activeProfileId: created.id,
              profiles: [...prev.profiles, created],
            }));
            setShowProfilePicker(false);
          }}
          onClose={() => setShowProfilePicker(false)}
        />
      )}
    </div>
  );
}

export default App;

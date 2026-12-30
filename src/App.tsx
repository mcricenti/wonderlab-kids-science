import { useEffect, useState } from 'react';
import type { AppState, KidProfile, Lesson, QuizQuestion } from './types/science';
import { LIVE_SEGMENTS, SCIENCE_LIBRARY, UPCOMING_SEGMENTS, findLesson } from './data/segments';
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
import { AskWhy } from './components/AskWhy';

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [screen, setScreen] = useState<AppScreen>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  // Warm-up questions are fixed when a mission starts. Answering a card makes it "not due",
  // so a live list would shrink under the child and end on an empty screen.
  const [lessonWarmUp, setLessonWarmUp] = useState<QuizQuestion[]>([]);
  const [lessonConnectionCardId, setLessonConnectionCardId] = useState<string | undefined>();
  // Same for a catch-up mission, which opens the review screen straight on its questions.
  const [catchUpQuestions, setCatchUpQuestions] = useState<QuizQuestion[]>([]);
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
  const activeSegment =
    LIVE_SEGMENTS.find((s) => s.id === activeProfile.activeSegmentId) ?? LIVE_SEGMENTS[0];

  const updateProfile = (updater: (p: KidProfile) => KidProfile) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? updater(p) : p)),
    }));
  };

  const handleRecordCardReview = (cardId: string, firstTryCorrect: boolean, starsEarned: number) => {
    updateProfile((p) => {
      const updatedCard = reviewCard(p.cardProgress[cardId], cardId, firstTryCorrect);
      const nextProfile: KidProfile = {
        ...p,
        stars: p.stars + starsEarned,
        cardProgress: {
          ...p.cardProgress,
          [cardId]: updatedCard,
        },
      };
      nextProfile.unlockedStickerIds = evaluateUnlockedStickers(
        nextProfile,
        STICKERS,
        LIVE_SEGMENTS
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
    const unlocked = evaluateUnlockedStickers(progressed, STICKERS, LIVE_SEGMENTS);
    const nextProfile: KidProfile = {
      ...progressed,
      unlockedStickerIds: unlocked,
      // Only a new lesson restarts the count; a replay doesn't.
      catchUpsInARow: activeProfile.completedLessonIds.includes(opts.lessonId) ? activeProfile.catchUpsInARow : 0,
    };

    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? nextProfile : p)),
    }));

    return unlocked.filter((id) => !beforeIds.has(id));
  };

  const handleFinishReviewSession = (cardsReviewed: number, starsEarned: number) => {
    // Only the mission itself counts, not more practice in the garden afterwards.
    const isCatchUp = catchUpQuestions.length > 0;
    setCatchUpQuestions([]);
    updateProfile((p) => {
      const counted = isCatchUp ? { ...p, catchUpsInARow: (p.catchUpsInARow ?? 0) + 1 } : p;
      const progressed = recordActivityForToday(counted, {
        minutesDelta: Math.max(2, Math.round(cardsReviewed * 0.7)),
        cardsReviewedDelta: cardsReviewed,
        starsDelta: starsEarned,
      });
      return {
        ...progressed,
        unlockedStickerIds: evaluateUnlockedStickers(progressed, STICKERS, LIVE_SEGMENTS),
      };
    });
  };

  const handleSeeAskWhy = (questionId: string) => {
    updateProfile((p) => {
      const seen = p.askWhySeenIds ?? [];
      if (seen.includes(questionId)) return p;
      const nextProfile: KidProfile = {
        ...p,
        askWhySeenIds: [...seen, questionId],
        stars: p.stars + 1,
      };
      nextProfile.unlockedStickerIds = evaluateUnlockedStickers(nextProfile, STICKERS, LIVE_SEGMENTS);
      return nextProfile;
    });
  };

  /** Opens any lesson (from a unit link or Ask Why), switching to its unit. */
  const openLessonDirectly = (lesson: Lesson) => {
    const found = findLesson(lesson.id);
    if (found) updateProfile((p) => ({ ...p, activeSegmentId: found.segment.id }));
    setActiveLesson(lesson);
    setLessonWarmUp([]);
    setLessonConnectionCardId(undefined);
    setScreen('lesson');
  };

  const openReview = (questions: QuizQuestion[] = []) => {
    setCatchUpQuestions(questions);
    setScreen('review');
  };

  const dueCount = getDueCards(activeProfile, SCIENCE_LIBRARY).length;
  const dailyMission = buildDailyMission(
    activeProfile,
    activeSegment,
    Date.now(),
    SCIENCE_LIBRARY,
    LIVE_SEGMENTS
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFAF0]">
      <TopBar
        profile={activeProfile}
        dueCount={dueCount}
        screen={screen}
        soundEffects={state.settings.soundEffects}
        onNavigate={(next) => {
          setCatchUpQuestions([]);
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
            mission={dailyMission}
            liveSegment={activeSegment}
            liveSegments={LIVE_SEGMENTS}
            reviewPool={SCIENCE_LIBRARY}
            upcomingSegments={UPCOMING_SEGMENTS}
            onSelectSegment={(segmentId) => updateProfile((p) => ({ ...p, activeSegmentId: segmentId }))}
            onOpenAskWhy={() => setScreen('askwhy')}
            onStartLesson={(lesson, withWarmUp) => {
              setActiveLesson(lesson);
              setLessonWarmUp(withWarmUp ? dailyMission.warmUpQuestions : []);
              setLessonConnectionCardId(withWarmUp ? dailyMission.connectionCardId : undefined);
              setScreen('lesson');
            }}
            onStartCatchUp={() => openReview(dailyMission.warmUpQuestions)}
            onOpenReview={() => openReview()}
          />
        )}

        {screen === 'lesson' && activeLesson && (
          <LessonFlow
            key={activeLesson.id}
            lesson={activeLesson}
            profile={activeProfile}
            warmUpQuestions={lessonWarmUp}
            connectionCardId={lessonConnectionCardId}
            enableBonusVideos={state.settings.enableBonusVideos}
            stickers={STICKERS}
            onRecordCardReview={handleRecordCardReview}
            onCompleteLesson={handleCompleteLesson}
            onOpenLesson={openLessonDirectly}
            onExit={() => {
              setActiveLesson(null);
              setScreen('home');
            }}
          />
        )}

        {screen === 'review' && (
          <ReviewHub
            profile={activeProfile}
            segment={SCIENCE_LIBRARY}
            startQuestions={catchUpQuestions}
            onRecordCardReview={handleRecordCardReview}
            onFinishReviewSession={handleFinishReviewSession}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'stickers' && (
          <StickerBook
            profile={activeProfile}
            segment={SCIENCE_LIBRARY}
            stickers={STICKERS}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'askwhy' && (
          <AskWhy
            profile={activeProfile}
            onSeeQuestion={handleSeeAskWhy}
            onOpenLesson={openLessonDirectly}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'parent' && (
          <ParentDashboard
            state={state}
            segment={SCIENCE_LIBRARY}
            liveSegments={LIVE_SEGMENTS}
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
                        askWhySeenIds: [],
                        catchUpsInARow: 0,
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

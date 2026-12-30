import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Hand,
  Images,
  Pause,
  Play,
  Sparkles,
  Volume2,
  X,
  Youtube,
  ZoomIn,
} from 'lucide-react';
import type { AgeGroup, Lesson, PhotoGalleryItem, QuizQuestion } from '../types/science';
import { LessonVisualStage } from './visuals/BodyVisuals';
import { QuizCard } from './QuizCard';
import { playTap, speak, stopSpeaking, subscribeSpeaking, unlockAudio } from '../engine/audio';

interface MiniShowPlayerProps {
  lesson: Lesson;
  ageGroup: AgeGroup;
  autoReadAloud: boolean;
  enableBonusVideos: boolean;
  /** One quick try per scene, asked before the next idea is taught */
  stepQuestions?: QuizQuestion[];
  /** `sawAll` is true when the child finished every scene, not just jumped to the last one */
  onFinishShow: (sawAll?: boolean) => void;
}

export const MiniShowPlayer: React.FC<MiniShowPlayerProps> = ({
  lesson,
  ageGroup,
  autoReadAloud,
  enableBonusVideos,
  stepQuestions = [],
  onFinishShow,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  // "Your turn": the scene is put away and the child answers one question about it.
  const [yourTurn, setYourTurn] = useState(false);
  const [triedSlides, setTriedSlides] = useState<number[]>([]);
  // Scenes the child moved on from the normal way, after their question. Dots don't count.
  const finishedSlidesRef = useRef(new Set<number>());
  const [autoPlay, setAutoPlay] = useState(false);
  const [tab, setTab] = useState<'show' | 'gallery' | 'video'>('show');
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [zoomPhoto, setZoomPhoto] = useState<PhotoGalleryItem | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => subscribeSpeaking(setIsSpeaking), []);

  const slide = lesson.slides[slideIdx];
  const isLast = slideIdx === lesson.slides.length - 1;
  const stepQuestion = triedSlides.includes(slideIdx) ? undefined : stepQuestions[slideIdx];
  const videos = lesson.videos ?? (lesson.bonusVideo ? [lesson.bonusVideo] : []);
  const activeVideo = videos[selectedVideoIdx] ?? videos[0];
  const gallery = lesson.gallery ?? [];
  const activeGalleryPhoto = gallery[galleryIdx] ?? gallery[0];

  useEffect(() => {
    if (tab !== 'show') {
      stopSpeaking();
      return;
    }
    // The question card does its own reading.
    if (yourTurn) return;
    if (autoReadAloud || autoPlay) {
      const rate = ageGroup === 'little' ? 0.92 : 0.98;
      speak(`${slide.title[ageGroup]}. ${slide.narration[ageGroup]}`, {
        rate,
        onEnd: () => {
          if (autoPlay && stepQuestion) {
            setYourTurn(true);
          } else if (autoPlay && !isLast) {
            finishedSlidesRef.current.add(slideIdx);
            setSlideIdx((prev) => Math.min(lesson.slides.length - 1, prev + 1));
          } else if (autoPlay && isLast) {
            setAutoPlay(false);
          }
        },
      });
    }
    return () => {
      stopSpeaking();
    };
    // stepQuestion only changes with slideIdx or yourTurn, which are already listed here.
  }, [slideIdx, tab, yourTurn, autoPlay, autoReadAloud, ageGroup, slide, isLast, lesson.slides.length]);

  const goOn = () => {
    finishedSlidesRef.current.add(slideIdx);
    if (isLast) {
      stopSpeaking();
      onFinishShow(finishedSlidesRef.current.size === lesson.slides.length);
    } else {
      setSlideIdx((i) => Math.min(lesson.slides.length - 1, i + 1));
    }
  };

  const handleNext = () => {
    playTap();
    setAutoPlay(false);
    if (stepQuestion) {
      setYourTurn(true);
    } else {
      goOn();
    }
  };

  const handleReadSlide = () => {
    unlockAudio();
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    playTap();
    const extra = slide.tryItNow ? ` Try it now: ${slide.tryItNow[ageGroup]}` : '';
    speak(`${slide.title[ageGroup]}. ${slide.narration[ageGroup]}${extra}`, {
      rate: ageGroup === 'little' ? 0.92 : 0.98,
    });
  };

  return (
    <div className="space-y-4">
      {/* 3-Tab Discovery Switcher: Story | Real Photo Gallery | Science Videos */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          type="button"
          onClick={() => {
            playTap();
            setTab('show');
          }}
          className={`btn-chunky px-4 py-2 rounded-2xl font-display font-bold text-sm flex items-center gap-2 border-2 ${
            tab === 'show'
              ? 'bg-sky-500 text-white border-sky-700 shadow-sm'
              : 'bg-white text-slate-700 border-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" /> Illustrated Story ({lesson.slides.length})
        </button>

        {gallery.length > 0 && (
          <button
            type="button"
            onClick={() => {
              playTap();
              setAutoPlay(false);
              stopSpeaking();
              setTab('gallery');
            }}
            className={`btn-chunky px-4 py-2 rounded-2xl font-display font-bold text-sm flex items-center gap-2 border-2 ${
              tab === 'gallery'
                ? 'bg-indigo-500 text-white border-indigo-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Images className="w-4 h-4" /> Real Photos ({gallery.length})
          </button>
        )}

        {enableBonusVideos && videos.length > 0 && (
          <button
            type="button"
            onClick={() => {
              playTap();
              setAutoPlay(false);
              stopSpeaking();
              setTab('video');
            }}
            className={`btn-chunky px-4 py-2 rounded-2xl font-display font-bold text-sm flex items-center gap-2 border-2 ${
              tab === 'video'
                ? 'bg-rose-500 text-white border-rose-700 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Youtube className="w-4 h-4" /> Science Videos ({videos.length})
          </button>
        )}
      </div>

      {/* TAB 3: MULTI-VIDEO LIBRARY */}
      {tab === 'video' && activeVideo ? (
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-rose-200 shadow-lg space-y-4">
          {/* Video Selector Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {videos.map((vid, idx) => {
              const selected = idx === selectedVideoIdx;
              return (
                <button
                  key={vid.youtubeId}
                  type="button"
                  onClick={() => {
                    playTap();
                    setSelectedVideoIdx(idx);
                  }}
                  className={`btn-chunky text-left p-3 rounded-2xl border-2 transition ${
                    selected
                      ? 'bg-rose-50 border-rose-500 shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:border-rose-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500 text-white">
                      Video {idx + 1} • {vid.channel}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {vid.bestFor === 'little'
                        ? 'Ages 5–7'
                        : vid.bestFor === 'big'
                          ? 'Deep Dive 7–9'
                          : 'Ages 5–9'}
                    </span>
                  </div>
                  <div className="font-display font-bold text-slate-900 text-sm sm:text-base">
                    {vid.title}
                  </div>
                  <p className="text-xs text-slate-600 font-semibold mt-0.5 line-clamp-2">
                    {vid.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-800">
            <iframe
              key={activeVideo.youtubeId}
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                playTap();
                setTab('show');
              }}
              className="btn-chunky px-4 py-2.5 rounded-2xl bg-sky-100 text-sky-900 font-display font-bold text-sm"
            >
              ← Back to Story
            </button>
            <button
              type="button"
              onClick={() => {
                playTap();
                onFinishShow();
              }}
              className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg border-b-4 border-emerald-700"
            >
              Go to Interactive Lab! 🧪 →
            </button>
          </div>
        </div>
      ) : tab === 'gallery' && activeGalleryPhoto ? (
        /* TAB 2: REAL MEDICAL PHOTO GALLERY */
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-indigo-200 shadow-lg space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                {activeGalleryPhoto.badge}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {activeGalleryPhoto.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                playTap();
                speak(`${activeGalleryPhoto.title}. ${activeGalleryPhoto.caption[ageGroup]}`);
              }}
              className="btn-chunky px-3.5 py-2 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm flex items-center gap-1.5"
            >
              <Volume2 className="w-4 h-4" /> Read Caption
            </button>
          </div>

          <div
            onClick={() => {
              playTap();
              setZoomPhoto(activeGalleryPhoto);
            }}
            className={`relative cursor-zoom-in rounded-2xl overflow-hidden border-2 border-slate-200 flex items-center justify-center p-2 ${
              activeGalleryPhoto.darkBg ? 'bg-slate-950' : 'bg-white'
            }`}
          >
            <img
              src={activeGalleryPhoto.src}
              alt={activeGalleryPhoto.title}
              className="max-h-[340px] w-auto object-contain rounded-xl"
            />
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-xs font-bold flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5" /> Tap to Zoom
            </span>
          </div>

          <p className="text-slate-700 font-bold text-base sm:text-lg leading-relaxed bg-indigo-50/70 border border-indigo-200 rounded-2xl p-4">
            {activeGalleryPhoto.caption[ageGroup]}
          </p>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {gallery.map((item, idx) => (
              <button
                key={item.src + item.title}
                type="button"
                onClick={() => {
                  playTap();
                  setGalleryIdx(idx);
                }}
                className={`btn-chunky rounded-2xl p-2 border-2 text-left transition flex flex-col gap-1.5 ${
                  idx === galleryIdx
                    ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                    : 'border-slate-200 bg-slate-50 hover:border-indigo-300'
                }`}
              >
                <div
                  className={`h-20 w-full rounded-xl overflow-hidden flex items-center justify-center ${
                    item.darkBg ? 'bg-slate-950' : 'bg-white'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="text-[11px] font-extrabold text-slate-800 leading-tight line-clamp-2">
                  {item.title}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => {
                playTap();
                onFinishShow();
              }}
              className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg border-b-4 border-emerald-700"
            >
              Try the Hands-On Lab! 🧪 →
            </button>
          </div>
        </div>
      ) : yourTurn && stepQuestion ? (
        /* YOUR TURN: one question about this scene, from memory, before the next idea */
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              playTap();
              setAutoPlay(false);
              setYourTurn(false);
            }}
            className="btn-chunky px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 text-slate-700 font-display font-bold flex items-center gap-1"
          >
            <ChevronLeft className="w-5 h-5" /> Look Again 👀
          </button>
          <QuizCard
            key={stepQuestion.id}
            question={stepQuestion}
            ageGroup={ageGroup}
            autoReadAloud={autoReadAloud || autoPlay}
            practice
            badgeLabel={`✋ Your Turn! ${slideIdx + 1} of ${lesson.slides.length}`}
            onAnswered={() => {}}
            isLast={isLast}
            nextLabel={isLast ? 'Try the Hands-On Lab! 🧪' : 'Next Idea'}
            onNext={() => {
              setTriedSlides((prev) => [...prev, slideIdx]);
              setYourTurn(false);
              goOn();
            }}
          />
        </div>
      ) : (
        /* TAB 1: ILLUSTRATED STORY WITH PER-SLIDE REAL PHOTOS + SCIENCE DETAILS */
        <div
          className={`rounded-3xl p-4 sm:p-5 border-4 ${lesson.theme.border} ${lesson.theme.bg} shadow-md space-y-4`}
        >
          {/* Progress Dots + Audio Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {lesson.slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    playTap();
                    setAutoPlay(false);
                    setSlideIdx(idx);
                  }}
                  className={`h-3 rounded-full transition-all ${
                    idx === slideIdx
                      ? 'w-8 bg-slate-800'
                      : idx < slideIdx
                        ? 'w-3 bg-emerald-500'
                        : 'w-3 bg-slate-300'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
              <span className="text-xs font-extrabold text-slate-600 ml-1">
                Part {slideIdx + 1} of {lesson.slides.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReadSlide}
                className={`btn-chunky px-3 py-1.5 rounded-xl border-2 font-bold text-sm flex items-center gap-1.5 ${
                  isSpeaking
                    ? 'bg-sky-500 border-sky-700 text-white'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
              >
                <Volume2
                  className={`w-4 h-4 ${isSpeaking ? 'text-white animate-pulse' : 'text-sky-600'}`}
                />
                {isSpeaking ? 'Stop Voice' : 'Read Aloud'}
              </button>
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playTap();
                  setAutoPlay((prev) => !prev);
                }}
                className={`btn-chunky px-3 py-1.5 rounded-xl font-bold text-sm flex items-center gap-1.5 border-2 ${
                  autoPlay
                    ? 'bg-amber-400 text-amber-950 border-amber-600'
                    : 'bg-white text-slate-800 border-slate-200'
                }`}
              >
                {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {autoPlay ? 'Playing' : 'Auto-Play'}
              </button>
            </div>
          </div>

          {/* Per-Slide Real Medical Photo Card OR Interactive Lab Stage */}
          {slide.photo ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div
                onClick={() => {
                  playTap();
                  setZoomPhoto(slide.photo ?? null);
                }}
                className={`relative cursor-zoom-in rounded-3xl p-3 border-4 border-white shadow-lg flex flex-col items-center justify-center min-h-[260px] ${
                  slide.photo.darkBg ? 'bg-slate-950' : 'bg-white'
                }`}
              >
                <span className="self-start text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/40 mb-2">
                  {slide.photo.badge}
                </span>
                <img
                  src={slide.photo.src}
                  alt={slide.photo.title}
                  className="max-h-[250px] w-full object-contain rounded-xl"
                />
                <div
                  className={`mt-2 text-xs font-bold text-center px-2 ${
                    slide.photo.darkBg ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  {slide.photo.caption[ageGroup]}
                </div>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-[10px] font-bold flex items-center gap-1">
                  <ZoomIn className="w-3 h-3" /> Zoom
                </span>
              </div>

              {/* Story Details Side Column */}
              <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-white shadow-sm space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {slide.title[ageGroup]}
                </h3>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-semibold">
                  {slide.narration[ageGroup]}
                </p>

                {slide.scienceWord && (
                  <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3 space-y-0.5">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                        🔑 Science Word:
                      </span>
                      <span className="font-display font-bold text-indigo-950 text-base">
                        {slide.scienceWord.term}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-indigo-700 border border-indigo-200">
                        ({slide.scienceWord.pronunciation})
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-indigo-950">
                      {slide.scienceWord.meaning[ageGroup]}
                    </p>
                  </div>
                )}

                {slide.tryItNow && (
                  <div className="flex items-start gap-2.5 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3">
                    <Hand className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-emerald-950 font-bold">
                      <span className="uppercase tracking-wide text-emerald-700 mr-1.5">
                        Try It Now!
                      </span>
                      {slide.tryItNow[ageGroup]}
                    </div>
                  </div>
                )}

                {slide.whoaFact && (
                  <div className="flex items-start gap-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
                    <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-950 font-bold">
                      <span className="uppercase tracking-wide text-amber-700 mr-1.5">
                        Whoa Fact!
                      </span>
                      {slide.whoaFact[ageGroup]}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <LessonVisualStage
                labId={lesson.labId}
                explore={lesson.explore}
                accentHex={lesson.theme.hex}
                ageGroup={ageGroup}
                sceneStep={slide.sceneStep}
                interactive={false}
              />

              <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-white shadow-sm space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {slide.title[ageGroup]}
                </h3>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-semibold">
                  {slide.narration[ageGroup]}
                </p>

                {slide.scienceWord && (
                  <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3 space-y-0.5">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
                        🔑 Science Word:
                      </span>
                      <span className="font-display font-bold text-indigo-950 text-base">
                        {slide.scienceWord.term}
                      </span>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-indigo-700 border border-indigo-200">
                        ({slide.scienceWord.pronunciation})
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-indigo-950">
                      {slide.scienceWord.meaning[ageGroup]}
                    </p>
                  </div>
                )}

                {slide.tryItNow && (
                  <div className="flex items-start gap-2.5 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3">
                    <Hand className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base text-emerald-950 font-bold">
                      <span className="uppercase tracking-wide text-emerald-700 mr-1.5">
                        Try It Now!
                      </span>
                      {slide.tryItNow[ageGroup]}
                    </div>
                  </div>
                )}

                {slide.whoaFact && (
                  <div className="flex items-start gap-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
                    <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base text-amber-950 font-bold">
                      <span className="uppercase tracking-wide text-amber-700 mr-1.5">
                        Whoa Fact!
                      </span>
                      {slide.whoaFact[ageGroup]}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}

          {/* Slide Navigation */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={() => {
                playTap();
                setAutoPlay(false);
                setSlideIdx((i) => Math.max(0, i - 1));
              }}
              className="btn-chunky px-4 py-3 rounded-2xl bg-white border-2 border-slate-200 text-slate-700 font-display font-bold disabled:opacity-40 flex items-center gap-1"
            >
              <ChevronLeft className="w-5 h-5" /> Back
            </button>

            {stepQuestion ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-chunky px-6 py-3 rounded-2xl bg-violet-500 hover:bg-violet-400 text-white font-display font-bold text-lg border-b-4 border-violet-700 flex items-center gap-1.5"
              >
                My Turn! ✋ <ChevronRight className="w-5 h-5" />
              </button>
            ) : !isLast ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-chunky px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-lg border-b-4 border-sky-700 flex items-center gap-1.5"
              >
                Next Scene <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-lg border-b-4 border-emerald-700 flex items-center gap-2"
              >
                Try the Hands-On Lab! 🧪 →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Full-Screen Photo Lightbox Zoom Modal */}
      {zoomPhoto && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setZoomPhoto(null)}
        >
          <div
            className="max-w-3xl w-full bg-slate-900 border-2 border-slate-700 rounded-3xl p-4 sm:p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                  {zoomPhoto.badge}
                </span>
                <h4 className="font-display text-xl font-bold text-white">{zoomPhoto.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomPhoto(null)}
                className="p-2 rounded-2xl bg-slate-800 text-white hover:bg-slate-700"
                aria-label="Close zoom"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div
              className={`rounded-2xl overflow-hidden flex items-center justify-center p-2 ${
                zoomPhoto.darkBg ? 'bg-black' : 'bg-white'
              }`}
            >
              <img
                src={zoomPhoto.src}
                alt={zoomPhoto.title}
                className="max-h-[65vh] w-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-slate-200 font-semibold text-sm sm:text-base">
              {zoomPhoto.caption[ageGroup]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

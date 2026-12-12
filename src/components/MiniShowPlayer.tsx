import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, Sparkles, Youtube } from 'lucide-react';
import type { AgeGroup, Lesson } from '../types/science';
import { LessonVisualStage } from './visuals/BodyVisuals';
import { playTap, speak, stopSpeaking, subscribeSpeaking, unlockAudio } from '../engine/audio';

interface MiniShowPlayerProps {
  lesson: Lesson;
  ageGroup: AgeGroup;
  autoReadAloud: boolean;
  enableBonusVideos: boolean;
  onFinishShow: () => void;
}

export const MiniShowPlayer: React.FC<MiniShowPlayerProps> = ({
  lesson,
  ageGroup,
  autoReadAloud,
  enableBonusVideos,
  onFinishShow,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [tab, setTab] = useState<'show' | 'video'>('show');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => subscribeSpeaking(setIsSpeaking), []);

  const slide = lesson.slides[slideIdx];
  const isLast = slideIdx === lesson.slides.length - 1;

  useEffect(() => {
    if (tab !== 'show') {
      stopSpeaking();
      return;
    }
    if (autoReadAloud || autoPlay) {
      const rate = ageGroup === 'little' ? 0.92 : 0.98;
      speak(`${slide.title[ageGroup]}. ${slide.narration[ageGroup]}`, {
        rate,
        onEnd: () => {
          if (autoPlay && !isLast) {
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
  }, [slideIdx, tab, autoPlay, autoReadAloud, ageGroup, slide, isLast, lesson.slides.length]);

  const handleReadSlide = () => {
    unlockAudio();
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    playTap();
    speak(`${slide.title[ageGroup]}. ${slide.narration[ageGroup]}`, {
      rate: ageGroup === 'little' ? 0.92 : 0.98,
    });
  };

  return (
    <div className="space-y-4">
      {/* Mode Switcher if Bonus Video exists */}
      {enableBonusVideos && lesson.bonusVideo && (
        <div className="flex gap-2 justify-center">
          <button
            type="button"
            onClick={() => {
              playTap();
              setTab('show');
            }}
            className={`btn-chunky px-4 py-2 rounded-2xl font-display font-bold text-sm flex items-center gap-2 border-2 ${
              tab === 'show'
                ? 'bg-sky-500 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <span>🎬</span> Animated Mini-Show
          </button>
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
                ? 'bg-rose-500 text-white border-rose-700'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Youtube className="w-4 h-4" /> Bonus Video ({lesson.bonusVideo.channel})
          </button>
        </div>
      )}

      {tab === 'video' && lesson.bonusVideo ? (
        <div className="bg-white rounded-3xl p-4 border-4 border-rose-200 shadow-lg space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                {lesson.bonusVideo.title}
              </h3>
              <p className="text-xs font-bold text-slate-500">
                Channel: {lesson.bonusVideo.channel} (Kid-Safe Embed)
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playTap();
                setTab('show');
              }}
              className="btn-chunky px-4 py-2 rounded-xl bg-sky-100 text-sky-900 font-bold text-sm"
            >
              Back to Mini-Show
            </button>
          </div>
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${lesson.bonusVideo.youtubeId}?rel=0`}
              title={lesson.bonusVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="flex justify-end">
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
      ) : (
        <div className={`rounded-3xl p-5 border-4 ${lesson.theme.border} ${lesson.theme.bg} shadow-md space-y-4`}>
          {/* Progress Dots + Autoplay */}
          <div className="flex items-center justify-between gap-2">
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
                <Volume2 className={`w-4 h-4 ${isSpeaking ? 'text-white animate-pulse' : 'text-sky-600'}`} />
                {isSpeaking ? 'Stop Voice' : 'Read Aloud'}
              </button>
              <button
                type="button"
                onClick={() => {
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

          {/* Animated Visual Stage */}
          <LessonVisualStage
            labId={lesson.labId}
            ageGroup={ageGroup}
            sceneStep={slide.sceneStep}
            interactive={false}
          />

          {/* Story Narration Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-white shadow-sm space-y-3">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {slide.title[ageGroup]}
            </h3>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-semibold">
              {slide.narration[ageGroup]}
            </p>
            {slide.whoaFact && (
              <div className="flex items-start gap-2.5 bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-sm sm:text-base text-amber-950 font-bold">
                  <span className="uppercase tracking-wide text-amber-700 mr-1.5">Whoa Fact!</span>
                  {slide.whoaFact[ageGroup]}
                </div>
              </div>
            )}
          </div>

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

            {!isLast ? (
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setAutoPlay(false);
                  setSlideIdx((i) => Math.min(lesson.slides.length - 1, i + 1));
                }}
                className="btn-chunky px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-lg border-b-4 border-sky-700 flex items-center gap-1.5"
              >
                Next Scene <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playTap();
                  stopSpeaking();
                  onFinishShow();
                }}
                className="btn-chunky px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-display font-bold text-lg border-b-4 border-emerald-700 flex items-center gap-2"
              >
                Try the Hands-On Lab! 🧪 →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

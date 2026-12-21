import React, { useEffect, useState } from 'react';
import { ArrowLeft, ChevronRight, Shuffle, Volume2 } from 'lucide-react';
import type { AskWhyQuestion, AskWhyTopic, KidProfile, Lesson } from '../types/science';
import { ASK_WHY_QUESTIONS, ASK_WHY_TOPICS } from '../data/askWhy';
import { findLesson } from '../data/segments';
import { playSpark, playTap, speak, stopSpeaking, unlockAudio } from '../engine/audio';

interface AskWhyProps {
  profile: KidProfile;
  onSeeQuestion: (questionId: string) => void;
  onOpenLesson: (lesson: Lesson) => void;
  onBack: () => void;
}

/** Kid-led curiosity mode: pick a "why" question and reveal a short answer, part by part. */
export const AskWhy: React.FC<AskWhyProps> = ({ profile, onSeeQuestion, onOpenLesson, onBack }) => {
  const [topic, setTopic] = useState<AskWhyTopic | 'all'>('all');
  const [open, setOpen] = useState<AskWhyQuestion | null>(null);
  const seen = new Set(profile.askWhySeenIds ?? []);
  const list = topic === 'all' ? ASK_WHY_QUESTIONS : ASK_WHY_QUESTIONS.filter((q) => q.topic === topic);

  const openQuestion = (q: AskWhyQuestion) => {
    unlockAudio();
    playSpark();
    setOpen(q);
    onSeeQuestion(q.id);
  };

  if (open) {
    return (
      <AskWhyAnswer
        question={open}
        profile={profile}
        onBack={() => {
          stopSpeaking();
          setOpen(null);
        }}
        onOpenLesson={onOpenLesson}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">❓ Ask Why</h2>
          <p className="text-slate-600 font-semibold">
            Pick any question you wonder about. Explored {seen.size} of {ASK_WHY_QUESTIONS.length}!
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              const pool = list.filter((q) => !seen.has(q.id));
              const pick = (pool.length ? pool : list)[Math.floor(Math.random() * (pool.length || list.length))];
              if (pick) openQuestion(pick);
            }}
            className="btn-chunky px-4 py-2 rounded-2xl bg-amber-300 border-b-4 border-amber-500 font-display font-bold text-amber-950 flex items-center gap-1.5"
          >
            <Shuffle className="w-4 h-4" /> Surprise Me!
          </button>
          <button
            type="button"
            onClick={onBack}
            className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Home
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[{ id: 'all' as const, label: 'All', emoji: '🌟' }, ...ASK_WHY_TOPICS].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playTap();
              setTopic(t.id);
            }}
            className={`btn-chunky px-3 py-1.5 rounded-2xl border-2 font-display font-bold text-sm ${
              topic === t.id ? 'bg-sky-500 text-white border-sky-700' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {list.map((q) => (
          <button
            key={q.id}
            type="button"
            onClick={() => openQuestion(q)}
            className={`btn-chunky text-left rounded-3xl p-4 border-4 flex items-center gap-3 shadow-sm ${
              seen.has(q.id) ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-sky-200'
            }`}
          >
            <span className="text-4xl" aria-hidden="true">
              {q.emoji}
            </span>
            <span className="font-display font-bold text-slate-900 text-lg leading-snug flex-1">
              {q.question[profile.ageGroup]}
            </span>
            {seen.has(q.id) && <span className="text-xs font-extrabold text-emerald-700">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
};

const AskWhyAnswer: React.FC<{
  question: AskWhyQuestion;
  profile: KidProfile;
  onBack: () => void;
  onOpenLesson: (lesson: Lesson) => void;
}> = ({ question, profile, onBack, onOpenLesson }) => {
  const age = profile.ageGroup;
  const [shown, setShown] = useState(1);
  const parts = question.answer.slice(0, shown);
  const allShown = shown >= question.answer.length;
  const related = question.relatedLessonId ? findLesson(question.relatedLessonId) : undefined;
  const rate = age === 'little' ? 0.92 : 0.98;

  useEffect(() => {
    if (!profile.autoReadAloud) return;
    const part = question.answer[shown - 1];
    const intro = shown === 1 ? `${question.question[age]} ` : '';
    speak(`${intro}${part[age]}`, { rate });
    return () => stopSpeaking();
  }, [question, shown, age, profile.autoReadAloud, rate]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playTap();
            onBack();
          }}
          className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> More Questions
        </button>
        <button
          type="button"
          onClick={() => {
            unlockAudio();
            playTap();
            speak(`${question.question[age]} ${parts.map((p) => p[age]).join(' ')}`, { rate });
          }}
          className="btn-chunky px-4 py-2 rounded-2xl bg-sky-500 text-white border-b-4 border-sky-700 font-display font-bold flex items-center gap-1.5"
        >
          <Volume2 className="w-4 h-4" /> Read to Me
        </button>
      </div>

      <div className="bg-white rounded-3xl p-5 sm:p-6 border-4 border-sky-200 shadow-md space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-5xl" aria-hidden="true">
            {question.emoji}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">{question.question[age]}</h2>
        </div>
        {parts.map((p, i) => (
          <p key={i} className="text-slate-800 text-lg sm:text-xl font-semibold leading-relaxed">
            {p[age]}
          </p>
        ))}

        {!allShown ? (
          <button
            type="button"
            onClick={() => {
              playTap();
              setShown((n) => n + 1);
            }}
            className="btn-chunky px-5 py-3 rounded-2xl bg-indigo-500 text-white border-b-4 border-indigo-700 font-display font-bold text-lg flex items-center gap-1.5"
          >
            Tell Me More <ChevronRight className="w-5 h-5" />
          </button>
        ) : (
          <>
            {question.tryThis && (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3 font-bold text-emerald-950">
                <span className="uppercase tracking-wide text-emerald-700 mr-1.5">Try This!</span>
                {question.tryThis[age]}
              </div>
            )}
            {related && (
              <button
                type="button"
                onClick={() => {
                  playTap();
                  stopSpeaking();
                  onOpenLesson(related.lesson);
                }}
                className="btn-chunky w-full text-left px-4 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 font-display font-bold text-amber-950 flex items-center gap-2"
              >
                <span className="text-2xl" aria-hidden="true">
                  {related.lesson.emoji}
                </span>
                Explore more in “{related.lesson.title}” ({related.segment.title}) →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

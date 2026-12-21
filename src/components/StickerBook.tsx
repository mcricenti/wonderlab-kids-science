import React from 'react';
import { ArrowLeft, Lock } from 'lucide-react';
import type { KidProfile, Segment, StickerDef } from '../types/science';
import { calculateSegmentMastery } from '../engine/spacedRepetition';

interface StickerBookProps {
  profile: KidProfile;
  segment: Segment;
  stickers: StickerDef[];
  onBack: () => void;
}

export const StickerBook: React.FC<StickerBookProps> = ({
  profile,
  segment,
  stickers,
  onBack,
}) => {
  const mastery = calculateSegmentMastery(profile, segment);

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            🏆 {profile.name}’s Sticker Book
          </h2>
          <p className="text-slate-600 font-semibold">
            Unlocked {profile.unlockedStickerIds.length} of {stickers.length} science badges • {mastery.percent}% mastery across all units
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Home
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {stickers.map((stk) => {
          const unlocked = profile.unlockedStickerIds.includes(stk.id);
          return (
            <div
              key={stk.id}
              className={`rounded-3xl p-4 border-2 text-center flex flex-col items-center justify-between gap-2 transition ${
                unlocked
                  ? `bg-gradient-to-br ${stk.colorClass} shadow-md`
                  : 'bg-slate-100 border-slate-200 opacity-75'
              }`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/80 flex items-center justify-center text-4xl shadow-inner">
                {unlocked ? stk.emoji : <Lock className="w-7 h-7 text-slate-400" />}
              </div>
              <div>
                <div className="font-display font-bold text-slate-900 text-base">
                  {stk.title}
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">{stk.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

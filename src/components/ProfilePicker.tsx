import React, { useState } from 'react';
import { Plus, Pencil, Check, X } from 'lucide-react';
import type { AgeGroup, KidProfile } from '../types/science';
import { AVATAR_CHOICES } from '../engine/storage';
import { playTap, unlockAudio } from '../engine/audio';

interface ProfilePickerProps {
  profiles: KidProfile[];
  activeProfileId: string;
  onSelectProfile: (id: string) => void;
  onSaveProfile: (profile: KidProfile) => void;
  onAddProfile: (profile: KidProfile) => void;
  onClose?: () => void;
}

export const ProfilePicker: React.FC<ProfilePickerProps> = ({
  profiles,
  activeProfileId,
  onSelectProfile,
  onSaveProfile,
  onAddProfile,
  onClose,
}) => {
  const [editing, setEditing] = useState<KidProfile | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openEdit = (p: KidProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    playTap();
    setEditing({ ...p });
    setIsNew(false);
  };

  const openNew = () => {
    playTap();
    setEditing({
      id: `kid-${Date.now()}`,
      name: 'New Explorer',
      age: 7,
      ageGroup: 'big',
      avatar: '🦊',
      autoReadAloud: true,
      stars: 0,
      streakDays: 0,
      lastActiveDate: null,
      completedLessonIds: [],
      unlockedStickerIds: [],
      cardProgress: {},
      dailyLogs: {},
    });
    setIsNew(true);
  };

  const handleSave = () => {
    if (!editing) return;
    playTap();
    const cleaned: KidProfile = {
      ...editing,
      name: editing.name.trim() || 'Scientist',
    };
    if (isNew) {
      onAddProfile(cleaned);
    } else {
      onSaveProfile(cleaned);
    }
    setEditing(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FFFAF0] border-4 border-sky-300 rounded-3xl max-w-2xl w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-900">
              Who is exploring today? 🔬
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Pick your profile so WonderLab sets the right reading &amp; quiz level!
            </p>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {!editing ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {profiles.map((p) => {
                const isActive = p.id === activeProfileId;
                return (
                  <div
                    key={p.id}
                    onClick={() => {
                      unlockAudio();
                      playTap();
                      onSelectProfile(p.id);
                    }}
                    className={`btn-chunky relative cursor-pointer rounded-3xl p-5 border-4 transition ${
                      isActive
                        ? 'bg-sky-50 border-sky-500 shadow-lg'
                        : 'bg-white border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => openEdit(p, e)}
                      className="absolute top-3 right-3 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-amber-300 flex items-center justify-center text-4xl">
                        {p.avatar}
                      </div>
                      <div>
                        <div className="font-display text-xl font-bold text-slate-900">
                          {p.name}
                        </div>
                        <div className="text-sm font-bold text-sky-700">
                          Age {p.age} • {p.ageGroup === 'little' ? 'Early Explorer' : 'Junior Scientist'}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs font-extrabold text-slate-600">
                          <span>⭐ {p.stars} stars</span>
                          <span>🔥 {p.streakDays}d streak</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={openNew}
              className="btn-chunky w-full py-3 rounded-2xl border-2 border-dashed border-sky-400 bg-sky-50/60 hover:bg-sky-100 text-sky-800 font-display font-bold flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Another Kid Profile
            </button>
          </>
        ) : (
          <div className="space-y-4 bg-white p-5 rounded-2xl border-2 border-slate-200">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Kid’s Name</label>
              <input
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-sky-500 outline-none font-bold text-lg"
                maxLength={24}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Age</label>
                <input
                  type="number"
                  min={3}
                  max={13}
                  value={editing.age}
                  onChange={(e) => {
                    const age = Math.max(3, Math.min(13, Number(e.target.value) || 5));
                    const ageGroup: AgeGroup = age <= 6 ? 'little' : 'big';
                    setEditing({ ...editing, age, ageGroup, autoReadAloud: age <= 6 });
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 font-bold text-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Learning Mode</label>
                <select
                  value={editing.ageGroup}
                  onChange={(e) =>
                    setEditing({ ...editing, ageGroup: e.target.value as AgeGroup })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-300 font-bold text-base bg-white"
                >
                  <option value="little">Age 4–6 (Simple + Auto-Read)</option>
                  <option value="big">Age 7–10 (Deeper + 4 Choices)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Pick Avatar</label>
              <div className="flex flex-wrap gap-2">
                {AVATAR_CHOICES.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setEditing({ ...editing, avatar: av })}
                    className={`w-12 h-12 rounded-2xl text-2xl border-2 flex items-center justify-center ${
                      editing.avatar === av
                        ? 'bg-amber-100 border-amber-500 scale-105'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-3 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={editing.autoReadAloud}
                onChange={(e) => setEditing({ ...editing, autoReadAloud: e.target.checked })}
                className="w-5 h-5 accent-sky-500"
              />
              <span className="font-bold text-slate-700">
                Automatically read slides &amp; questions aloud
              </span>
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={handleSave}
                className="btn-chunky flex-1 py-3 rounded-2xl bg-emerald-500 text-white font-display font-bold text-lg border-b-4 border-emerald-700 flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" /> Save Profile
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn-chunky px-5 py-3 rounded-2xl bg-slate-200 text-slate-800 font-display font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

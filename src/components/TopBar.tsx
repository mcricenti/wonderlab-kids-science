import React from 'react';
import { Volume2, VolumeX, Settings, Award, Brain, CircleHelp } from 'lucide-react';
import type { KidProfile } from '../types/science';
import { playSpark, playTap, setSoundEffectsEnabled, stopSpeaking, unlockAudio } from '../engine/audio';

export type AppScreen = 'home' | 'lesson' | 'review' | 'stickers' | 'askwhy' | 'parent';

interface TopBarProps {
  profile: KidProfile;
  dueCount: number;
  screen: AppScreen;
  soundEffects: boolean;
  onNavigate: (screen: AppScreen) => void;
  onOpenProfiles: () => void;
  onToggleSound: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  profile,
  dueCount,
  screen,
  soundEffects,
  onNavigate,
  onOpenProfiles,
  onToggleSound,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FFFAF0]/95 backdrop-blur-md border-b-2 border-amber-200/80 px-4 py-2.5">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2">
        {/* Brand + Profile Switcher */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              onNavigate('home');
            }}
            className="btn-chunky flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-display font-bold text-lg shadow-sm border-b-4 border-indigo-700"
          >
            <span>🔬</span>
            <span className="hidden sm:inline">WonderLab</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTap();
              onOpenProfiles();
            }}
            className="btn-chunky flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white border-2 border-sky-200 hover:border-sky-400 shadow-sm"
          >
            <span className="text-xl">{profile.avatar}</span>
            <span className="font-display font-bold text-slate-800 text-sm sm:text-base">
              {profile.name}
            </span>
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
              Age {profile.age}
            </span>
          </button>
        </div>

        {/* Stats + Quick Nav */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-orange-100 border border-orange-300 font-display font-bold text-orange-900 text-sm"
            title="Daily Learning Streak"
          >
            <span>🔥</span>
            <span>{profile.streakDays}d</span>
          </div>

          <div
            className="flex items-center gap-1 px-3 py-1.5 rounded-2xl bg-amber-100 border border-amber-300 font-display font-bold text-amber-900 text-sm"
            title="Science Stars"
          >
            <span>⭐</span>
            <span>{profile.stars}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              onNavigate(screen === 'review' ? 'home' : 'review');
            }}
            className={`btn-chunky relative flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 font-display font-bold text-sm ${
              screen === 'review'
                ? 'bg-emerald-500 text-white border-emerald-700'
                : 'bg-white text-emerald-800 border-emerald-200 hover:border-emerald-400'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span className="hidden md:inline">Memory</span>
            {dueCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-xs font-extrabold">
                {dueCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              onNavigate(screen === 'askwhy' ? 'home' : 'askwhy');
            }}
            aria-label="Ask Why"
            className={`btn-chunky flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 font-display font-bold text-sm ${
              screen === 'askwhy'
                ? 'bg-sky-500 text-white border-sky-700'
                : 'bg-white text-sky-800 border-sky-200 hover:border-sky-400'
            }`}
          >
            <CircleHelp className="w-4 h-4" />
            <span className="hidden md:inline">Ask Why</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              onNavigate(screen === 'stickers' ? 'home' : 'stickers');
            }}
            className={`btn-chunky flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border-2 font-display font-bold text-sm ${
              screen === 'stickers'
                ? 'bg-purple-500 text-white border-purple-700'
                : 'bg-white text-purple-800 border-purple-200 hover:border-purple-400'
            }`}
          >
            <Award className="w-4 h-4" />
            <span className="hidden md:inline">Stickers</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const nextEnabled = !soundEffects;
              unlockAudio();
              setSoundEffectsEnabled(nextEnabled);
              if (nextEnabled) {
                playSpark();
              }
              onToggleSound();
            }}
            className={`px-2.5 py-2 rounded-2xl border-2 flex items-center gap-1 text-xs font-bold ${
              soundEffects
                ? 'bg-white border-sky-200 text-sky-800 hover:border-sky-400'
                : 'bg-rose-50 border-rose-300 text-rose-700'
            }`}
            aria-label={soundEffects ? 'Mute sound and voice' : 'Enable sound and voice'}
            title={soundEffects ? 'Sound & Voice On' : 'Sound & Voice Muted'}
          >
            {soundEffects ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden lg:inline">{soundEffects ? 'Sound On' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTap();
              stopSpeaking();
              onNavigate(screen === 'parent' ? 'home' : 'parent');
            }}
            className={`p-2 rounded-2xl border-2 ${
              screen === 'parent'
                ? 'bg-slate-800 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
            }`}
            aria-label="Parent Dashboard"
            title="Parent Dashboard"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

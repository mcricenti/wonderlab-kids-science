import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Download, RefreshCw, RotateCcw, ShieldCheck, Upload, Volume2, Youtube } from 'lucide-react';
import type { AppState, Segment } from '../types/science';
import { calculateSegmentMastery, getDueCards, getLocalDateKey } from '../engine/spacedRepetition';
import { parseImportedState } from '../engine/storage';
import { playFanfare, speak, unlockAudio } from '../engine/audio';
import {
  type FamilyVoiceProfile,
  fetchFamilyVoices,
  getCachedFamilyVoices,
  getFamilyVoiceKey,
  setFamilyVoiceKey,
  getSelectedFamilyVoice,
  setSelectedFamilyVoice,
  syncFamilyVoicesFromGoogle,
} from '../engine/familyVoice';

interface ParentDashboardProps {
  state: AppState;
  segment: Segment;
  /** Each live unit, for a per-unit progress line */
  liveSegments?: Segment[];
  upcomingSegments: Segment[];
  onUpdateSettings: (partial: Partial<AppState['settings']>) => void;
  onResetProfile: (profileId: string) => void;
  onOpenProfiles: () => void;
  onImportState: (imported: AppState) => void;
  onBack: () => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  state,
  segment,
  liveSegments = [],
  upcomingSegments,
  onUpdateSettings,
  onResetProfile,
  onOpenProfiles,
  onImportState,
  onBack,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [familyVoices, setFamilyVoices] = useState<FamilyVoiceProfile[]>(() => getCachedFamilyVoices());
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(
    () => getSelectedFamilyVoice()?.id || 'browser-default',
  );
  const [syncingVoices, setSyncingVoices] = useState(false);
  const [voiceKeyDraft, setVoiceKeyDraft] = useState<string>(() => getFamilyVoiceKey());
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const today = getLocalDateKey();

  useEffect(() => {
    fetchFamilyVoices()
      .then((list) => setFamilyVoices(list))
      .catch(() => {});
  }, []);

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto px-4 py-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (answer.trim() === '13') {
              setUnlocked(true);
            } else {
              setError(true);
            }
          }}
          className="bg-white rounded-3xl p-6 border-4 border-slate-200 shadow-lg space-y-4 text-center"
        >
          <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8 text-slate-700" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Grown-Up Gate</h2>
          <p className="text-slate-600 text-sm font-semibold">
            Quick check so kids stay in play mode: What is <strong>7 + 6</strong>?
          </p>
          <input
            type="number"
            inputMode="numeric"
            value={answer}
            onChange={(e) => {
              setAnswer(e.target.value);
              setError(false);
            }}
            placeholder="Type answer..."
            className="w-full text-center px-4 py-3 rounded-2xl border-2 border-slate-300 font-bold text-xl"
            autoFocus
          />
          {error && <p className="text-rose-600 text-sm font-bold">Not quite—try 7 + 6!</p>}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onBack}
              className="btn-chunky flex-1 py-3 rounded-2xl bg-slate-100 text-slate-700 font-display font-bold"
            >
              Back
            </button>
            <button
              type="submit"
              className="btn-chunky flex-1 py-3 rounded-2xl bg-slate-800 text-white font-display font-bold"
            >
              Enter
            </button>
          </div>
        </form>
      </div>
    );
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wonderlab-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedState(text);
      if (parsed) {
        onImportState(parsed);
        setImportNotice('✅ Progress backup restored!');
      } else {
        setImportNotice('⚠️ Invalid WonderLab backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            👩‍🔬 Parent Dashboard &amp; Settings
          </h2>
          <p className="text-slate-600 font-semibold text-sm">
            Track daily 8–10 minute habits, spaced-repetition mastery, and manage kid profiles.
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="btn-chunky px-4 py-2 rounded-2xl bg-white border-2 border-slate-200 font-display font-bold text-slate-700 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Kids Mode
        </button>
      </div>

      {/* Kids Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.profiles.map((p) => {
          const mastery = calculateSegmentMastery(p, segment);
          const due = getDueCards(p, segment).length;
          const todayLog = p.dailyLogs[today];
          return (
            <div key={p.id} className="bg-white rounded-3xl p-5 border-2 border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{p.avatar}</span>
                  <div>
                    <div className="font-display text-xl font-bold text-slate-900">{p.name}</div>
                    <div className="text-xs font-bold text-slate-500">
                      Age {p.age} • {p.ageGroup === 'little' ? 'Early Explorer (Auto-Read)' : 'Junior Scientist'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Reset progress for ${p.name}?`)) {
                      onResetProfile(p.id);
                    }
                  }}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                  title="Reset kid progress"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-sky-50 rounded-xl p-2">
                  <div className="text-xs font-bold text-sky-700">Today</div>
                  <div className="font-display font-bold text-lg text-sky-950">
                    {todayLog?.minutesSpent ?? 0} min
                  </div>
                </div>
                <div className="bg-emerald-50 rounded-xl p-2">
                  <div className="text-xs font-bold text-emerald-700">Mastery</div>
                  <div className="font-display font-bold text-lg text-emerald-950">
                    {mastery.percent}%
                  </div>
                </div>
                <div className="bg-amber-50 rounded-xl p-2">
                  <div className="text-xs font-bold text-amber-700">Due Cards</div>
                  <div className="font-display font-bold text-lg text-amber-950">{due}</div>
                </div>
              </div>

              <div className="text-xs font-bold text-slate-600">
                Lessons finished: {segment.lessons.filter((l) => p.completedLessonIds.includes(l.id)).length}/{segment.lessons.length} • Streak: {p.streakDays} days • Stickers: {p.unlockedStickerIds.length} • Ask Why: {p.askWhySeenIds?.length ?? 0}
              </div>

              {liveSegments.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {liveSegments.map((seg) => {
                    const done = seg.lessons.filter((l) => p.completedLessonIds.includes(l.id)).length;
                    return (
                      <span
                        key={seg.id}
                        title={seg.title}
                        className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700"
                      >
                        {seg.emoji} {done}/{seg.lessons.length} • {calculateSegmentMastery(p, seg).percent}%
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Settings */}
      <div className="bg-white rounded-3xl p-5 border-2 border-slate-200 space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900">App Controls &amp; Backups</h3>

        <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-bold text-slate-900">🎙️ Family Narrator Voice</div>
            <div className="text-xs font-semibold text-slate-600">
              Sync your Google Parent Voice to narrate all WonderLab science lessons!
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedVoiceId}
              onChange={(e) => {
                const id = e.target.value;
                setSelectedVoiceId(id);
                const match = familyVoices.find((v) => v.id === id) ?? null;
                setSelectedFamilyVoice(match);
              }}
              className="px-3 py-2 rounded-xl border-2 border-slate-200 bg-white font-bold text-sm text-slate-800"
            >
              <option value="browser-default">Device Narrator (Offline)</option>
              {familyVoices
                .filter((v) => v.provider !== 'browser')
                .map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.provider === 'gemini-replicated' ? `❤️ ${v.displayName}` : v.displayName}
                  </option>
                ))}
            </select>
            <button
              type="button"
              disabled={syncingVoices}
              onClick={async () => {
                setSyncingVoices(true);
                try {
                  const res = await syncFamilyVoicesFromGoogle();
                  setFamilyVoices(res.voices);
                  const active = getSelectedFamilyVoice();
                  if (active) setSelectedVoiceId(active.id);
                  setImportNotice(`✅ Synced ${res.totalRemote} parent voice(s) from Google!`);
                } catch (err) {
                  setImportNotice(err instanceof Error ? err.message : '⚠️ Could not sync voices.');
                } finally {
                  setSyncingVoices(false);
                }
              }}
              className="btn-chunky px-3.5 py-2 rounded-xl bg-amber-500 text-white font-display font-bold text-sm flex items-center gap-1.5"
            >
              <RefreshCw className="w-4 h-4" />
              {syncingVoices ? 'Syncing...' : 'Sync Voices from Google'}
            </button>
          </div>
          <div className="basis-full flex flex-wrap items-center gap-2">
            <label htmlFor="family-voice-key" className="text-xs font-bold text-slate-700">
              Voice server key (optional, saved only on this device):
            </label>
            <input
              id="family-voice-key"
              type="password"
              autoComplete="off"
              value={voiceKeyDraft}
              onChange={(e) => setVoiceKeyDraft(e.target.value)}
              className="flex-1 min-w-[10rem] px-3 py-1.5 rounded-xl border-2 border-slate-200 bg-white text-sm"
            />
            <button
              type="button"
              onClick={() => {
                setFamilyVoiceKey(voiceKeyDraft);
                setImportNotice(
                  voiceKeyDraft.trim() ? '✅ Voice server key saved on this device.' : 'Voice server key removed.'
                );
              }}
              className="btn-chunky px-3 py-1.5 rounded-xl bg-white border-2 border-amber-300 text-amber-900 font-bold text-sm"
            >
              Save Key
            </button>
          </div>
        </div>

        <label className="flex items-center justify-between gap-4 cursor-pointer p-3 rounded-2xl bg-slate-50">
          <div className="flex items-center gap-3">
            <Youtube className="w-6 h-6 text-rose-500" />
            <div>
              <div className="font-bold text-slate-900">Enable Optional Bonus Science Videos</div>
              <div className="text-xs font-semibold text-slate-500">
                Embeds curated SciShow Kids &amp; Dr. Binocs clips via youtube-nocookie.com inside lessons. Videos need internet. Everything else works offline once the app has been opened online.
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={state.settings.enableBonusVideos}
            onChange={(e) => onUpdateSettings({ enableBonusVideos: e.target.checked })}
            className="w-6 h-6 accent-sky-500"
          />
        </label>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              unlockAudio();
              playFanfare();
              speak('Sound and voice are working! Ready to explore science!');
            }}
            className="btn-chunky px-4 py-2.5 rounded-2xl bg-emerald-500 text-white font-display font-bold text-sm flex items-center gap-1.5"
          >
            <Volume2 className="w-4 h-4" /> Test Sound &amp; Voice
          </button>
          <button
            type="button"
            onClick={onOpenProfiles}
            className="btn-chunky px-4 py-2.5 rounded-2xl bg-sky-500 text-white font-display font-bold text-sm"
          >
            Manage / Edit Kid Profiles
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="btn-chunky px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-800 font-display font-bold text-sm flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export Backup (JSON)
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-chunky px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-800 font-display font-bold text-sm flex items-center gap-1.5"
          >
            <Upload className="w-4 h-4" /> Restore Backup (JSON)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
        {importNotice && (
          <p className="text-sm font-bold text-slate-700">{importNotice}</p>
        )}
      </div>

      {/* Curriculum Roadmap Preview */}
      {upcomingSegments.length > 0 && (
        <div className="bg-white rounded-3xl p-5 border-2 border-slate-200 space-y-3">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Future Science Segments Roadmap ({upcomingSegments.length} Planned)
          </h3>
          <p className="text-sm text-slate-600 font-semibold">
            WonderLab is built modularly—each upcoming topic below plugs directly into the spaced-repetition engine when added to <code className="bg-slate-100 px-1.5 py-0.5 rounded">src/data/segments/</code>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {upcomingSegments.map((seg) => (
              <div key={seg.id} className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="font-display font-bold text-slate-900">
                  {seg.order}. {seg.emoji} {seg.title}
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-0.5">{seg.tagline}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scientific & Medical Imaging Credits */}
      <div className="bg-slate-100 rounded-2xl p-4 text-xs text-slate-600 space-y-1">
        <div className="font-bold text-slate-800">Medical Photography &amp; Scientific Imaging Sources</div>
        <p>
          Real Scanning Electron Micrographs courtesy of the U.S. National Institute of Allergy and Infectious Diseases (NIAID / NIH) and National Cancer Institute (NCI). Clinical chest radiograph, museum human skeleton photograph, and lateral human brain photograph via Wikimedia Commons (Public Domain / CC BY-SA). 3D anatomical heart, digestive system, and cortical lobe diagrams by Blausen.com staff (2014, <em>Medical gallery of Blausen Medical</em>, WikiJournal of Medicine 1(2), CC BY 3.0). Every unit after The Human Body uses illustrated discovery labs and has no outside photos or videos yet.
        </p>
      </div>
    </div>
  );
};

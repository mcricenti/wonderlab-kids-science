import React, { useEffect, useMemo, useState } from 'react';
import type { AgeGroup, ExploreLab } from '../../types/science';
import { playCorrect, playSpark, playTap, playTryAgain, speak } from '../../engine/audio';
import { shuffleOptions } from '../../engine/spacedRepetition';

interface DiscoveryLabProps {
  lab: ExploreLab;
  ageGroup: AgeGroup;
  accentHex: string;
  sceneStep?: number;
  interactive?: boolean;
  onLabProgress?: (completed: boolean, label: string) => void;
}

/** Shuffles a list once (re-using the quiz shuffle so the order challenge isn't pre-solved). */
function shuffled<T>(list: T[]): T[] {
  const { options } = shuffleOptions(list.map((_, i) => String(i)), 0);
  return options.map((i) => list[Number(i)]);
}

/**
 * Generic hands-on lab for the newer units: tap every specimen to discover its fact,
 * then (when the lesson has one) put them in the right order.
 */
export const DiscoveryLab: React.FC<DiscoveryLabProps> = ({
  lab,
  ageGroup,
  accentHex,
  sceneStep = 0,
  interactive = true,
  onLabProgress,
}) => {
  const [selectedId, setSelectedId] = useState<string>(lab.items[0]?.id ?? '');
  const [discovered, setDiscovered] = useState<string[]>([]);
  const [sortPicked, setSortPicked] = useState<string[]>([]);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const sortDeck = useMemo(() => shuffled(lab.items.filter((it) => lab.sort?.order.includes(it.id))), [lab]);

  const allFound = discovered.length >= lab.items.length;
  const sortDone = Boolean(lab.sort && sortPicked.length === lab.sort.order.length);
  const complete = allFound && (!lab.sort || sortDone);

  useEffect(() => {
    if (!interactive) return;
    if (complete) {
      onLabProgress?.(true, lab.sort ? 'All discovered and in order!' : 'You discovered them all!');
    } else if (allFound && lab.sort) {
      onLabProgress?.(false, 'Now put them in order!');
    } else {
      onLabProgress?.(false, `Discovered ${discovered.length} of ${lab.items.length}`);
    }
    // onLabProgress is a fresh closure each render; progress only changes with these values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [discovered.length, sortPicked.length, allFound, complete, interactive]);

  if (!interactive) {
    const item = lab.items[sceneStep % Math.max(1, lab.items.length)];
    return (
      <div
        className="rounded-3xl p-5 sm:p-6 border-4 border-white shadow-lg text-white min-h-[220px] flex flex-col items-center justify-center gap-3 text-center"
        style={{ background: `linear-gradient(135deg, ${accentHex}, #1e293b)` }}
      >
        <div className="text-7xl sm:text-8xl drop-shadow-lg" aria-hidden="true">
          {item?.emoji}
        </div>
        <div className="font-display text-2xl font-bold">{item?.name}</div>
        <div className="flex gap-2 text-2xl" aria-hidden="true">
          {lab.items.map((it) => (
            <span key={it.id} className={it.id === item?.id ? 'scale-125' : 'opacity-50'}>
              {it.emoji}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const selected = lab.items.find((it) => it.id === selectedId) ?? lab.items[0];

  const handleDiscover = (id: string) => {
    const item = lab.items.find((it) => it.id === id);
    if (!item) return;
    setSelectedId(id);
    if (!discovered.includes(id)) {
      playSpark();
      setDiscovered((d) => [...d, id]);
    } else {
      playTap();
    }
    speak(`${item.name}. ${item.fact[ageGroup]}`, { rate: ageGroup === 'little' ? 0.92 : 0.98 });
  };

  const handleSortTap = (id: string) => {
    if (!lab.sort || sortPicked.includes(id) || sortDone) return;
    const expected = lab.sort.order[sortPicked.length];
    if (id === expected) {
      playCorrect();
      setWrongId(null);
      const next = [...sortPicked, id];
      setSortPicked(next);
      if (next.length === lab.sort.order.length) {
        speak(ageGroup === 'little' ? 'You did it! Perfect order!' : 'Perfect order! Lab complete!');
      }
    } else {
      playTryAgain();
      setWrongId(id);
      const item = lab.items.find((it) => it.id === id);
      speak(ageGroup === 'little' ? 'Not that one yet. Try another!' : `Not yet. ${item?.name} comes later.`);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white border-2 border-white shadow-sm p-4 space-y-3">
        <div className="font-display font-bold text-slate-900 text-lg">🔎 {lab.title}</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {lab.items.map((it) => {
            const found = discovered.includes(it.id);
            const active = it.id === selected?.id;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => handleDiscover(it.id)}
                aria-label={`Discover ${it.name}`}
                className={`btn-chunky rounded-2xl p-3 border-4 flex flex-col items-center gap-1 transition ${
                  active ? 'bg-amber-50 border-amber-400' : found ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span className="text-4xl" aria-hidden="true">
                  {it.emoji}
                </span>
                <span className="font-display font-bold text-slate-800 text-sm text-center leading-tight">
                  {it.name}
                </span>
                {found && <span className="text-[11px] font-extrabold text-emerald-700">✓ Found</span>}
              </button>
            );
          })}
        </div>
        {selected && discovered.includes(selected.id) && (
          <div className="rounded-2xl p-3 border-2 bg-sky-50 border-sky-200 text-sky-950 font-bold text-sm sm:text-base" role="status">
            <span className="mr-1.5" aria-hidden="true">
              {selected.emoji}
            </span>
            {selected.fact[ageGroup]}
          </div>
        )}
      </div>

      {lab.sort && allFound && (
        <div className="rounded-3xl bg-white border-2 border-indigo-200 shadow-sm p-4 space-y-3">
          <div className="font-display font-bold text-indigo-950">🧩 Order Challenge: {lab.sort.prompt[ageGroup]}</div>
          <div className="flex flex-wrap items-center gap-2 min-h-[56px] rounded-2xl bg-indigo-50 border-2 border-dashed border-indigo-200 p-2">
            <span className="text-xs font-extrabold text-indigo-700">{lab.sort.firstLabel} →</span>
            {sortPicked.map((id) => {
              const it = lab.items.find((x) => x.id === id);
              return (
                <span key={id} className="px-2.5 py-1 rounded-xl bg-white border-2 border-indigo-300 font-bold text-sm">
                  {it?.emoji} {it?.name}
                </span>
              );
            })}
            <span className="text-xs font-extrabold text-indigo-700">→ {lab.sort.lastLabel}</span>
          </div>
          {!sortDone ? (
            <div className="flex flex-wrap gap-2">
              {sortDeck
                .filter((it) => !sortPicked.includes(it.id))
                .map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => handleSortTap(it.id)}
                    aria-label={`Place ${it.name}`}
                    className={`btn-chunky px-3 py-2 rounded-2xl border-2 font-display font-bold text-sm flex items-center gap-1.5 ${
                      wrongId === it.id ? 'bg-rose-50 border-rose-300' : 'bg-white border-slate-200'
                    }`}
                  >
                    <span className="text-xl" aria-hidden="true">
                      {it.emoji}
                    </span>
                    {it.name}
                  </button>
                ))}
            </div>
          ) : (
            <div className="font-display font-bold text-emerald-700">🎉 Perfect order!</div>
          )}
        </div>
      )}
    </div>
  );
};

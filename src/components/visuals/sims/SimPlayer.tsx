import React, { useEffect, useId, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { AgeGroup } from '../../../types/science';
import { playCorrect, playFanfare, playTap, speak } from '../../../engine/audio';
import { STAGE_H, STAGE_W, type SimDef } from './kit';

/** A change must hold this long before it counts, so sweeping a slider past the answer doesn't. */
export const SETTLE_MS = 450;

interface SimPlayerProps {
  def: SimDef;
  ageGroup: AgeGroup;
  autoReadAloud?: boolean;
  active?: boolean;
  onProgress?: (done: number, total: number) => void;
}

/** Frame shared by every simulation: picture, live explanation, controls, and missions. */
export const SimPlayer: React.FC<SimPlayerProps> = ({
  def,
  ageGroup,
  autoReadAloud = false,
  active = true,
  onProgress,
}) => {
  const view = def.useSim({ age: ageGroup, active });
  const [done, setDone] = useState<boolean[]>(() => def.missions.map(() => false));
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  // Some React versions put characters in ids that Safari won't match inside url(#...).
  const clipId = `sim-clip-${useId().replace(/\W/g, '')}`;
  const rate = ageGroup === 'little' ? 0.92 : 0.98;
  const doneCount = done.filter(Boolean).length;
  const captionText = view.caption.text[ageGroup];

  // Read the welcome and first mission to pre-readers.
  useEffect(() => {
    if (autoReadAloud) speak(`${def.intro[ageGroup]} ${def.missions[0][ageGroup]}`, { rate });
    // Only when the simulation opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Explain a new idea once the kid's hand has settled on it.
  const spokenId = useRef(view.caption.id);
  const checksKey = view.checks.map((c) => (c ? '1' : '0')).join('');
  useEffect(() => {
    if (!touched) return;
    const timer = window.setTimeout(() => {
      const fresh = def.missions.map((_, i) => checksKey[i] === '1' && !done[i]);
      const hit = fresh.some(Boolean);
      const newIdea = spokenId.current !== view.caption.id;
      if (hit) {
        const next = done.map((d, i) => d || fresh[i]);
        setDone(next);
        const count = next.filter(Boolean).length;
        if (count === next.length) playFanfare();
        else playCorrect();
        onProgress?.(count, next.length);
      }
      if (newIdea) {
        spokenId.current = view.caption.id;
        speak(captionText, { rate });
      } else if (hit) {
        speak(ageGroup === 'little' ? 'You did it!' : 'Mission complete!', { rate });
      }
    }, SETTLE_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view.caption.id, checksKey, touched]);

  const pointTo = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg || !view.onStagePoint) return;
    const box = svg.getBoundingClientRect();
    if (!box.width || !box.height) return;
    view.onStagePoint(
      ((e.clientX - box.left) / box.width) * STAGE_W,
      ((e.clientY - box.top) / box.height) * STAGE_H
    );
  };

  return (
    <section
      aria-label={`${def.title[ageGroup]} simulation`}
      className="rounded-3xl bg-white/70 border-2 border-white shadow-sm p-3 sm:p-4 space-y-3"
      onPointerDownCapture={() => setTouched(true)}
      onKeyDownCapture={() => setTouched(true)}
      onClickCapture={() => setTouched(true)}
      onChangeCapture={() => setTouched(true)}
    >
      <h4 className="font-display font-bold text-slate-900 text-lg sm:text-xl">🎮 {def.title[ageGroup]}</h4>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        role="img"
        aria-label={view.alt}
        className={`sim-stage w-full max-w-[760px] mx-auto block rounded-3xl shadow-lg select-none ${
          view.onStagePoint ? 'touch-none cursor-grab' : ''
        }`}
        onPointerDown={(e) => {
          if (!view.onStagePoint) return;
          setDragging(true);
          e.currentTarget.setPointerCapture?.(e.pointerId);
          pointTo(e);
        }}
        onPointerMove={(e) => dragging && pointTo(e)}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <defs>
          <clipPath id={clipId}>
            <rect width={STAGE_W} height={STAGE_H} rx={22} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>{view.stage}</g>
      </svg>

      <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-3 flex items-start gap-3">
        <button
          type="button"
          aria-label="Read it to me"
          onClick={() => {
            spokenId.current = view.caption.id;
            speak(captionText, { rate });
          }}
          className="btn-chunky shrink-0 w-12 h-12 rounded-2xl bg-sky-500 text-white border-b-4 border-sky-700 flex items-center justify-center"
        >
          <Volume2 className="w-6 h-6" />
        </button>
        <p role="status" className="font-bold text-sky-950 text-base sm:text-lg leading-snug self-center">
          {captionText}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 items-start">{view.controls}</div>

      <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3 space-y-2">
        <div className="font-display font-bold text-amber-950">
          🎯 {ageGroup === 'little' ? 'Can you do these?' : 'Missions'} ({doneCount}/{def.missions.length})
        </div>
        <ul className="space-y-1.5">
          {def.missions.map((m, i) => (
            <li key={m.big}>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  speak(m[ageGroup], { rate });
                }}
                className={`w-full min-h-[44px] text-left rounded-xl px-3 py-2 font-bold text-sm sm:text-base border-2 ${
                  done[i]
                    ? 'bg-emerald-100 border-emerald-300 text-emerald-950'
                    : 'bg-white border-amber-200 text-slate-800'
                }`}
              >
                <span aria-hidden="true">{done[i] ? '✅' : '⭕'}</span>
                <span className="sr-only">{done[i] ? 'Done: ' : 'To do: '}</span> {m[ageGroup]}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {def.note && <p className="text-xs font-bold text-slate-500 px-1">ℹ️ {def.note[ageGroup]}</p>}
    </section>
  );
};

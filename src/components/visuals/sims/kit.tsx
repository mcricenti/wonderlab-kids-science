import React, { useEffect, useRef, useState } from 'react';
import type { AgeGroup, AgeText } from '../../../types/science';
import { playTap } from '../../../engine/audio';

/** Every simulation stage is drawn in this coordinate space. */
export const STAGE_W = 640;
export const STAGE_H = 360;

export interface SimContext {
  age: AgeGroup;
  /** False while the simulation is hidden behind the other lab tab, so clocks can rest. */
  active: boolean;
}

export interface SimView {
  /** SVG content in a 640 x 360 box. */
  stage: React.ReactNode;
  controls: React.ReactNode;
  /** What is happening right now. A new id means a new idea, which gets read aloud. */
  caption: { id: string; text: AgeText };
  /** One entry per mission, true while its condition holds. */
  checks: boolean[];
  /** Short text description of the picture for screen readers. */
  alt: string;
  /** Lets kids drag right on the picture. Coordinates are in stage units. */
  onStagePoint?: (x: number, y: number) => void;
}

export interface SimDef {
  lessonId: string;
  title: AgeText;
  intro: AgeText;
  missions: AgeText[];
  /** Shown under the picture when it simplifies something (sizes, colors, distances). */
  note?: AgeText;
  /** A hook: owns the simulation's state and returns what to draw. */
  useSim: (ctx: SimContext) => SimView;
}

/* ----------------------------------------------------------------- motion -- */

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);
  return reduced;
}

const FRAME_MS = 32;

/** Seconds since the clock started, for gentle background motion. Stays at 0 with reduced motion. */
export function useClock(running: boolean): number {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running || reduced) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (now - last >= FRAME_MS) {
        // Cap the step so a backgrounded tab doesn't jump ahead.
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        setT((v) => v + dt);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, reduced]);
  return reduced ? 0 : t;
}

export interface Playback {
  /** 0 to 1 */
  progress: number;
  playing: boolean;
  /** How many times it has been started */
  runs: number;
  /** True once the latest run reached the end */
  finished: boolean;
  play: () => void;
  reset: () => void;
}

/** A one-shot animation from 0 to 1. With reduced motion it jumps straight to the result. */
export function usePlayback(seconds: number, active = true): Playback {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ progress: 0, playing: false, runs: 0, finished: false });
  useEffect(() => {
    if (!state.playing || !active) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // The first frame's timestamp can be earlier than the start time, so never step backwards.
      const dt = clamp((now - last) / 1000, 0, 0.1);
      last = now;
      setState((s) => {
        if (!s.playing) return s;
        const progress = Math.min(1, s.progress + dt / seconds);
        return { ...s, progress, playing: progress < 1, finished: progress >= 1 };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [state.playing, state.runs, seconds, active]);
  return {
    ...state,
    play: () =>
      setState((s) =>
        reduced
          ? { progress: 1, playing: false, runs: s.runs + 1, finished: true }
          : { progress: 0, playing: true, runs: s.runs + 1, finished: false }
      ),
    reset: () => setState((s) => ({ ...s, progress: 0, playing: false, finished: false })),
  };
}

/* --------------------------------------------------------------- controls -- */

export const SimSlider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  /** Words for the current value, shown on the right and read by screen readers */
  display: string;
  from?: string;
  to?: string;
  color?: string;
}> = ({ label, value, min, max, step = 1, onChange, display, from, to, color = '#0EA5E9' }) => {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block rounded-2xl bg-white border-2 border-slate-200 px-4 pt-2.5 pb-3 space-y-2">
      <span className="flex items-center justify-between gap-2 font-display font-bold text-slate-800 text-sm sm:text-base">
        <span>{label}</span>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-900">{display}</span>
      </span>
      <input
        type="range"
        className="kid-slider w-full block"
        aria-label={label}
        aria-valuetext={display}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ background: `linear-gradient(to right, ${color} ${pct}%, #E2E8F0 ${pct}%)` }}
      />
      {(from || to) && (
        <span className="flex justify-between text-xs font-bold text-slate-500">
          <span>{from}</span>
          <span>{to}</span>
        </span>
      )}
    </label>
  );
};

export interface ChoiceOption<T extends string> {
  id: T;
  emoji: string;
  label: string;
}

export function SimChoices<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ChoiceOption<T>[];
  value: T | null;
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="rounded-2xl bg-white border-2 border-slate-200 px-3 pt-2.5 pb-3 space-y-2">
      <div className="font-display font-bold text-slate-800 text-sm sm:text-base">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => {
              playTap();
              onChange(o.id);
            }}
            className={`btn-chunky min-h-[48px] px-3 py-2 rounded-2xl border-2 border-b-4 font-display font-bold text-sm flex items-center gap-1.5 ${
              value === o.id ? 'bg-sky-500 border-sky-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'
            }`}
          >
            <span className="text-xl" aria-hidden="true">
              {o.emoji}
            </span>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const SimAction: React.FC<{
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}> = ({ onClick, disabled, children }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="btn-chunky min-h-[56px] w-full px-5 py-3 rounded-2xl bg-orange-500 text-white font-display font-bold text-lg border-b-4 border-orange-700 disabled:opacity-50"
  >
    {children}
  </button>
);

/* ------------------------------------------------------------ svg helpers -- */

/** Centered label with an outline so it stays readable on any background. */
export const Txt: React.FC<{
  x: number;
  y: number;
  size?: number;
  fill?: string;
  outline?: string;
  anchor?: 'start' | 'middle' | 'end';
  children: React.ReactNode;
}> = ({ x, y, size = 16, fill = '#0F172A', outline, anchor = 'middle', children }) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={700}
    fontFamily="Fredoka, Nunito, system-ui, sans-serif"
    textAnchor={anchor}
    fill={fill}
    stroke={outline}
    strokeWidth={outline ? 4 : undefined}
    strokeLinejoin="round"
    paintOrder="stroke"
  >
    {children}
  </text>
);

export const Emoji: React.FC<{
  x: number;
  y: number;
  size: number;
  opacity?: number;
  rotate?: number;
  flip?: boolean;
  children: string;
}> = ({ x, y, size, opacity, rotate = 0, flip, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -1 : 1} 1)`} opacity={opacity}>
    <text fontSize={size} textAnchor="middle" y={size * 0.35}>
      {children}
    </text>
  </g>
);

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t, 0, 1);

export function mixHex(a: string, b: string, t: number): string {
  const parse = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [pa, pb] = [parse(a), parse(b)];
  return `#${pa.map((v, i) => Math.round(lerp(v, pb[i], t)).toString(16).padStart(2, '0')).join('')}`;
}

/** Repeatable scatter: the same n always lands in the same place. */
export function scatter(n: number, seed = 1): number {
  const v = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Remembers everything a kid has tried, so "try all three" missions can be checked. */
export function useTried<T extends string>(): [Set<T>, (id: T) => void] {
  const [tried, setTried] = useState<Set<T>>(() => new Set());
  const add = useRef((id: T) => setTried((s) => (s.has(id) ? s : new Set(s).add(id)))).current;
  return [tried, add];
}

/* --------------------------------------------------------- shared scenery -- */

export const Stars: React.FC<{ count?: number; x0?: number; w?: number }> = ({ count = 40, x0 = 0, w = 640 }) => (
  <g fill="#fff">
    {range(count).map((i) => (
      <circle key={i} cx={x0 + scatter(i, 1) * w} cy={scatter(i, 2) * 360} r={0.6 + scatter(i, 3) * 1.4} opacity={0.35 + scatter(i, 4) * 0.5} />
    ))}
  </g>
);

export const Sun: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r * 1.35} fill="#FDE68A" opacity={0.25} />
    <circle cx={x} cy={y} r={r * 1.15} fill="#FCD34D" opacity={0.4} />
    <circle cx={x} cy={y} r={r} fill="#FBBF24" />
  </g>
);

/** A small standing kid (or astronaut). x, y is where the feet touch the ground. */
export const Person: React.FC<{ x: number; y: number; h: number; suit?: 'kid' | 'space'; shirt?: string; face?: string; rotate?: number }> = ({
  x,
  y,
  h,
  suit = 'kid',
  shirt = '#F97316',
  face,
  rotate = 0,
}) => {
  const s = h / 100;
  const space = suit === 'space';
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M-9 -34 V-3 M9 -34 V-3" stroke={space ? '#E2E8F0' : '#1D4ED8'} strokeWidth={13} strokeLinecap="round" />
      <path d="M-14 -56 L-27 -36 M14 -56 L27 -36" stroke={space ? '#E2E8F0' : '#F4B183'} strokeWidth={9} strokeLinecap="round" />
      <rect x={-17} y={-64} width={34} height={36} rx={11} fill={space ? '#F8FAFC' : shirt} />
      {space && <rect x={-8} y={-54} width={16} height={11} rx={3} fill="#38BDF8" />}
      <Emoji x={0} y={-80} size={space ? 44 : 40}>
        {face ?? (space ? '🧑‍🚀' : '🧒')}
      </Emoji>
    </g>
  );
};

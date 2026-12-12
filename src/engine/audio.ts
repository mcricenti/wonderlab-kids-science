let audioCtx: AudioContext | null = null;
let sfxEnabled = true;

export function setSoundEffectsEnabled(enabled: boolean): void {
  sfxEnabled = enabled;
  if (!enabled) {
    stopSpeaking();
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Call on user tap so iOS/iPadOS Safari unlocks Web Audio and Speech Synthesis */
export function unlockAudio(): void {
  getAudioContext();
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.14,
  delaySec = 0
): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // Ignore audio hardware failures
  }
}

export function playTap(): void {
  playTone(540, 0.08, 'sine', 0.09);
}

export function playCorrect(): void {
  playTone(523.25, 0.13, 'triangle', 0.14, 0);
  playTone(659.25, 0.14, 'triangle', 0.14, 0.09);
  playTone(783.99, 0.22, 'triangle', 0.16, 0.18);
}

export function playTryAgain(): void {
  playTone(340, 0.15, 'sine', 0.1, 0);
  playTone(280, 0.2, 'sine', 0.1, 0.12);
}

export function playFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.22, 'triangle', 0.15, idx * 0.1);
  });
}

export function playHeartbeat(): void {
  playTone(115, 0.09, 'sine', 0.2, 0);
  playTone(92, 0.13, 'sine', 0.16, 0.14);
}

export function playBoneClack(): void {
  playTone(880, 0.05, 'triangle', 0.13, 0);
  playTone(660, 0.06, 'triangle', 0.11, 0.05);
}

export function playBubblePop(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, start);
    osc.frequency.exponentialRampToValueAtTime(860, start + 0.11);
    gain.gain.setValueAtTime(0.11, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.13);
  } catch {
    // ignore
  }
}

export function playWhoosh(inhale = true): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(inhale ? 240 : 420, start);
    osc.frequency.exponentialRampToValueAtTime(inhale ? 440 : 210, start + 0.35);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.07, start + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.4);
  } catch {
    // ignore
  }
}

export function playSpark(): void {
  playTone(987.77, 0.07, 'sine', 0.1, 0);
  playTone(1318.5, 0.11, 'triangle', 0.12, 0.06);
}

export function playPowerUp(): void {
  playTone(440, 0.08, 'triangle', 0.11, 0);
  playTone(554.37, 0.08, 'triangle', 0.11, 0.06);
  playTone(659.25, 0.1, 'triangle', 0.12, 0.12);
  playTone(880, 0.18, 'triangle', 0.14, 0.18);
}

export function playZap(): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(760, start);
    osc.frequency.exponentialRampToValueAtTime(220, start + 0.16);
    gain.gain.setValueAtTime(0.08, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.18);
  } catch {
    // ignore
  }
}

export function stopSpeaking(): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // ignore
  }
}

export function speak(text: string, opts?: { rate?: number; onEnd?: () => void }): void {
  if (!sfxEnabled) {
    opts?.onEnd?.();
    return;
  }
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      opts?.onEnd?.();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = opts?.rate ?? 0.96;
    utter.pitch = 1.08;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.startsWith('en') && /samantha|ava|karen|zira|google us/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en'));
    if (preferred) {
      utter.voice = preferred;
    }

    if (opts?.onEnd) {
      utter.onend = () => opts.onEnd?.();
      utter.onerror = () => opts.onEnd?.();
    }
    window.speechSynthesis.speak(utter);
  } catch {
    opts?.onEnd?.();
  }
}

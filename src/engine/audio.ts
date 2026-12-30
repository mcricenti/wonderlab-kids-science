import {
  getSelectedFamilyVoice,
  playWithFamilyVoice,
  stopFamilyVoiceAudio,
} from './familyVoice';

let audioCtx: AudioContext | null = null;
let sfxEnabled = true;
let listenersAttached = false;
let cachedVoices: SpeechSynthesisVoice[] = [];
/** Hold a module-level ref so Chromium/WebKit never GC an active utterance mid-sentence */
let activeUtterance: SpeechSynthesisUtterance | null = null;
let speakTimer: number | null = null;
let speechToken = 0;

type SpeechListener = (speaking: boolean) => void;
const speechListeners = new Set<SpeechListener>();

function notifySpeaking(speaking: boolean): void {
  speechListeners.forEach((fn) => fn(speaking));
}

export function subscribeSpeaking(listener: SpeechListener): () => void {
  speechListeners.add(listener);
  return () => {
    speechListeners.delete(listener);
  };
}

export function isAudioEnabled(): boolean {
  return sfxEnabled;
}

export function isCurrentlySpeaking(): boolean {
  return activeUtterance !== null;
}

export function setSoundEffectsEnabled(enabled: boolean): void {
  sfxEnabled = enabled;
  if (!enabled) {
    stopSpeaking();
  }
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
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
  return audioCtx;
}

/**
 * Unlocks Web Audio (including iOS/iPadOS Safari silent-buffer unlock)
 * and warms up Speech Synthesis voices inside a user gesture.
 */
export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Ignore if context is not yet ready
    }
  }
  refreshVoices();
}

function ensureGlobalUnlockListeners(): void {
  if (listenersAttached || typeof window === 'undefined') return;
  listenersAttached = true;

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      refreshVoices();
    });
  }

  const onFirstGesture = () => {
    unlockAudio();
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('touchstart', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
  };

  window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  window.addEventListener('touchstart', onFirstGesture, { passive: true });
  window.addEventListener('keydown', onFirstGesture, { passive: true });
}

ensureGlobalUnlockListeners();

/**
 * Runs a Web Audio scheduling callback ONLY once the AudioContext is running,
 * preventing dropped sounds when the first tap wakes a suspended context.
 */
function withRunningAudio(fn: (ctx: AudioContext) => void): void {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'running') {
    try {
      fn(ctx);
    } catch {
      // Ignore audio hardware failures
    }
    return;
  }

  ctx
    .resume()
    .then(() => {
      if (!sfxEnabled) return;
      try {
        fn(ctx);
      } catch {
        // Ignore audio hardware failures
      }
    })
    .catch(() => {});
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.24,
  delaySec = 0
): void {
  withRunningAudio((ctx) => {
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
  });
}

export function playTap(): void {
  playTone(580, 0.08, 'sine', 0.18);
}

/** One plucked note at a chosen pitch and loudness (0 to 1), for the sound simulation. */
export function playNote(freq: number, loudness = 1): void {
  if (loudness <= 0) return;
  playTone(freq, 0.7, 'triangle', 0.3 * loudness);
}

export function playCorrect(): void {
  playTone(523.25, 0.14, 'triangle', 0.26, 0);
  playTone(659.25, 0.15, 'triangle', 0.26, 0.09);
  playTone(783.99, 0.24, 'triangle', 0.3, 0.18);
}

export function playTryAgain(): void {
  playTone(340, 0.16, 'sine', 0.22, 0);
  playTone(280, 0.22, 'sine', 0.22, 0.12);
}

export function playFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.24, 'triangle', 0.28, idx * 0.1);
  });
}

export function playHeartbeat(): void {
  playTone(120, 0.1, 'sine', 0.34, 0);
  playTone(95, 0.14, 'sine', 0.28, 0.14);
}

export function playBoneClack(): void {
  playTone(880, 0.06, 'triangle', 0.24, 0);
  playTone(660, 0.07, 'triangle', 0.2, 0.05);
}

export function playBubblePop(): void {
  withRunningAudio((ctx) => {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, start);
    osc.frequency.exponentialRampToValueAtTime(860, start + 0.12);
    gain.gain.setValueAtTime(0.22, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.14);
  });
}

export function playWhoosh(inhale = true): void {
  withRunningAudio((ctx) => {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(inhale ? 240 : 420, start);
    osc.frequency.exponentialRampToValueAtTime(inhale ? 460 : 210, start + 0.36);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.16, start + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.39);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.42);
  });
}

export function playSpark(): void {
  playTone(987.77, 0.08, 'sine', 0.2, 0);
  playTone(1318.5, 0.12, 'triangle', 0.24, 0.06);
}

export function playPowerUp(): void {
  playTone(440, 0.09, 'triangle', 0.22, 0);
  playTone(554.37, 0.09, 'triangle', 0.22, 0.06);
  playTone(659.25, 0.11, 'triangle', 0.24, 0.12);
  playTone(880, 0.2, 'triangle', 0.28, 0.18);
}

export function playZap(): void {
  withRunningAudio((ctx) => {
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(760, start);
    osc.frequency.exponentialRampToValueAtTime(220, start + 0.17);
    gain.gain.setValueAtTime(0.16, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.19);
  });
}

export function stopSpeaking(): void {
  stopFamilyVoiceAudio();
  speechToken += 1;
  if (speakTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }
  activeUtterance = null;
  notifySpeaking(false);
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

  const myToken = ++speechToken;
  const hasSynth = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const familyVoice = getSelectedFamilyVoice();
  if (familyVoice && familyVoice.provider !== 'browser') {
    if (hasSynth) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        try {
          synth.cancel();
        } catch {
          // ignore
        }
      }
    }
    void playWithFamilyVoice(text, {
      rate: opts?.rate ?? 0.96,
      // A newer speak() or stopSpeaking() makes this request stale: don't play it late.
      isCurrent: () => myToken === speechToken,
      onStart: () => {
        if (myToken === speechToken) notifySpeaking(true);
      },
      onEnd: () => {
        if (myToken === speechToken) {
          notifySpeaking(false);
          opts?.onEnd?.();
        }
      },
      onFallback: () => {
        // Family voice server unreachable or failed: use the device's own voice instead
        // of going silent, so pre-readers still hear the lesson.
        if (myToken !== speechToken) return;
        notifySpeaking(false);
        if (hasSynth) {
          speakWithBrowser(text, opts, myToken);
        } else {
          opts?.onEnd?.();
        }
      },
    });
    return;
  }

  if (!hasSynth) {
    opts?.onEnd?.();
    return;
  }
  speakWithBrowser(text, opts, myToken);
}

function speakWithBrowser(
  text: string,
  opts: { rate?: number; onEnd?: () => void } | undefined,
  myToken: number
): void {
  const synth = window.speechSynthesis;

  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }

  const doSpeak = () => {
    if (myToken !== speechToken || !sfxEnabled) return;
    try {
      // Unstick Chrome/Edge speechSynthesis if it silently entered a paused state
      if (synth.paused) {
        synth.resume();
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.volume = 1;
      utter.rate = opts?.rate ?? 0.96;
      utter.pitch = 1.06;

      const voices = refreshVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            /samantha|ava|allison|karen|aria|jenny|zira|google us/i.test(v.name)
        ) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) {
        utter.voice = preferred;
      }

      activeUtterance = utter;
      utter.onstart = () => {
        if (myToken === speechToken) notifySpeaking(true);
      };
      utter.onend = () => {
        if (myToken === speechToken) {
          activeUtterance = null;
          notifySpeaking(false);
          opts?.onEnd?.();
        }
      };
      utter.onerror = () => {
        if (myToken === speechToken) {
          activeUtterance = null;
          notifySpeaking(false);
          opts?.onEnd?.();
        }
      };

      synth.speak(utter);
    } catch {
      activeUtterance = null;
      notifySpeaking(false);
      opts?.onEnd?.();
    }
  };

  // Avoid Chromium/Safari bug where synchronous cancel() immediately before speak()
  // silently drops the new utterance. Only cancel when already speaking/pending,
  // and wait 50ms for the browser queue to flush.
  if (synth.speaking || synth.pending) {
    try {
      synth.cancel();
    } catch {
      // ignore
    }
    speakTimer = window.setTimeout(() => {
      speakTimer = null;
      doSpeak();
    }, 55);
  } else {
    doSpeak();
  }
}

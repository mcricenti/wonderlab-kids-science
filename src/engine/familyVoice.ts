export interface FamilyVoiceProfile {
  id: string;
  displayName: string;
  provider: 'gemini-replicated' | 'gemini-preset' | 'browser';
  voiceId: string;
  styleHint: string;
}

const DEFAULT_VOICE_HUB_URL = 'https://kids-reading.mcricenti.workers.dev';
/** Override at build time with VITE_VOICE_HUB_URL if the voice server moves. */
const VOICE_HUB_URL: string =
  import.meta.env.VITE_VOICE_HUB_URL || DEFAULT_VOICE_HUB_URL;
const STORAGE_KEY_SELECTED = 'family_selected_voice_v1';
const STORAGE_KEY_LIST = 'family_voice_list_v1';
/**
 * Optional family access key, typed in by a parent on this device (never committed to
 * the public repo). When set, every voice request sends it as an X-Family-Voice-Key header
 * so the voice server can refuse callers that don't have it.
 */
const STORAGE_KEY_ACCESS = 'family_voice_key_v1';
/** Give up on a slow voice server quickly so narration falls back to the device voice. */
const NARRATE_TIMEOUT_MS = 8000;

export function getFamilyVoiceKey(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(STORAGE_KEY_ACCESS) ?? '';
  } catch {
    return '';
  }
}

export function setFamilyVoiceKey(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = key.trim();
    if (trimmed) {
      window.localStorage.setItem(STORAGE_KEY_ACCESS, trimmed);
    } else {
      window.localStorage.removeItem(STORAGE_KEY_ACCESS);
    }
  } catch {
    // Ignore storage errors
  }
}

/** Headers for voice server calls; the key header is only sent once a parent sets one. */
export function voiceHubHeaders(base: Record<string, string> = {}): Record<string, string> {
  const key = getFamilyVoiceKey();
  return key ? { ...base, 'X-Family-Voice-Key': key } : base;
}

const audioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;

export function getSelectedFamilyVoice(): FamilyVoiceProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SELECTED);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FamilyVoiceProfile;
    return parsed?.voiceId ? parsed : null;
  } catch {
    return null;
  }
}

export function setSelectedFamilyVoice(voice: FamilyVoiceProfile | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!voice || voice.provider === 'browser') {
      window.localStorage.removeItem(STORAGE_KEY_SELECTED);
    } else {
      window.localStorage.setItem(STORAGE_KEY_SELECTED, JSON.stringify(voice));
    }
  } catch {
    // Ignore storage errors
  }
}

export function getCachedFamilyVoices(): FamilyVoiceProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LIST);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FamilyVoiceProfile[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function fetchFamilyVoices(): Promise<FamilyVoiceProfile[]> {
  const res = await fetch(`${VOICE_HUB_URL}/api/voices`, { headers: voiceHubHeaders() });
  const data = (await res.json()) as { voices?: FamilyVoiceProfile[]; error?: string };
  if (!res.ok) throw new Error(data.error || 'Could not load family voices');
  const list = data.voices ?? [];
  try {
    window.localStorage.setItem(STORAGE_KEY_LIST, JSON.stringify(list));
  } catch {
    // Ignore
  }
  return list;
}

export async function syncFamilyVoicesFromGoogle(): Promise<{
  importedCount: number;
  totalRemote: number;
  voices: FamilyVoiceProfile[];
}> {
  const res = await fetch(`${VOICE_HUB_URL}/api/voices/sync`, {
    method: 'POST',
    headers: voiceHubHeaders(),
  });
  const data = (await res.json()) as {
    importedCount?: number;
    totalRemote?: number;
    voices?: FamilyVoiceProfile[];
    error?: string;
  };
  if (!res.ok) throw new Error(data.error || 'Could not sync voices from Google');
  const voices = data.voices ?? [];
  try {
    window.localStorage.setItem(STORAGE_KEY_LIST, JSON.stringify(voices));
    const firstParent = voices.find((v) => v.provider === 'gemini-replicated');
    if (firstParent && !getSelectedFamilyVoice()) {
      setSelectedFamilyVoice(firstParent);
    }
  } catch {
    // Ignore
  }
  return {
    importedCount: data.importedCount ?? 0,
    totalRemote: data.totalRemote ?? 0,
    voices,
  };
}

export function stopFamilyVoiceAudio(): void {
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore
    }
    activeAudio = null;
  }
}

export async function playWithFamilyVoice(
  text: string,
  options?: {
    rate?: number;
    /** Returns false once a newer narration has replaced this one. */
    isCurrent?: () => boolean;
    onStart?: () => void;
    onEnd?: () => void;
    onFallback?: () => void;
  },
): Promise<boolean> {
  const voice = getSelectedFamilyVoice();
  if (!voice || voice.provider === 'browser') return false;

  const cleanText = text.trim();
  if (!cleanText) return false;

  stopFamilyVoiceAudio();
  const cacheKey = `${voice.voiceId}::${cleanText}`;
  const isCurrent = options?.isCurrent ?? (() => true);

  try {
    let audioSrc = audioCache.get(cacheKey);
    if (!audioSrc) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), NARRATE_TIMEOUT_MS);
      const res = await fetch(`${VOICE_HUB_URL}/api/tts/narrate`, {
        method: 'POST',
        headers: voiceHubHeaders({ 'Content-Type': 'application/json' }),
        signal: controller.signal,
        body: JSON.stringify({
          text: cleanText,
          voiceId: voice.voiceId,
          styleHint: voice.styleHint,
          skipTimestamps: true,
        }),
      });
      let data: { audioBase64?: string; mimeType?: string; fallback?: string };
      try {
        data = (await res.json()) as typeof data;
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok || data.fallback || !data.audioBase64) {
        options?.onFallback?.();
        return false;
      }
      audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      if (audioCache.size > 40) {
        const firstKey = audioCache.keys().next().value;
        if (firstKey) audioCache.delete(firstKey);
      }
      audioCache.set(cacheKey, audioSrc);
    }

    // The child may have moved on while the audio was being made: don't play it late,
    // and never let two narrations overlap.
    if (!isCurrent()) return true;
    stopFamilyVoiceAudio();

    const audio = new Audio(audioSrc);
    audio.playbackRate = options?.rate ? Math.min(1.3, Math.max(0.7, options.rate)) : 1;
    activeAudio = audio;
    audio.onplay = () => options?.onStart?.();
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      options?.onEnd?.();
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      options?.onFallback?.();
    };
    await audio.play();
    return true;
  } catch {
    options?.onFallback?.();
    return false;
  }
}

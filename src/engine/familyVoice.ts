export interface FamilyVoiceProfile {
  id: string;
  displayName: string;
  provider: 'gemini-replicated' | 'gemini-preset' | 'browser';
  voiceId: string;
  styleHint: string;
}

const VOICE_HUB_URL = 'https://kids-reading.mcricenti.workers.dev';
const STORAGE_KEY_SELECTED = 'family_selected_voice_v1';
const STORAGE_KEY_LIST = 'family_voice_list_v1';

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
  const res = await fetch(`${VOICE_HUB_URL}/api/voices`);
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
  const res = await fetch(`${VOICE_HUB_URL}/api/voices/sync`, { method: 'POST' });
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

  try {
    let audioSrc = audioCache.get(cacheKey);
    if (!audioSrc) {
      const res = await fetch(`${VOICE_HUB_URL}/api/tts/narrate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          voiceId: voice.voiceId,
          styleHint: voice.styleHint,
          skipTimestamps: true,
        }),
      });
      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
        fallback?: string;
      };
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

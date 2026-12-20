// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { speak, stopSpeaking } from './audio';
import { setFamilyVoiceKey, setSelectedFamilyVoice, voiceHubHeaders } from './familyVoice';

function installFakeSpeech() {
  const spoken: string[] = [];
  class FakeUtterance {
    text: string;
    lang = '';
    volume = 1;
    rate = 1;
    pitch = 1;
    voice: unknown = null;
    onstart: (() => void) | null = null;
    onend: (() => void) | null = null;
    onerror: (() => void) | null = null;
    constructor(text: string) {
      this.text = text;
    }
  }
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: {
      speaking: false,
      pending: false,
      paused: false,
      getVoices: () => [],
      cancel: vi.fn(),
      resume: vi.fn(),
      speak: (u: FakeUtterance) => spoken.push(u.text),
    },
  });
  return spoken;
}

const parentVoice = {
  id: 'mom',
  displayName: 'Mom',
  provider: 'gemini-replicated' as const,
  voiceId: 'v-mom',
  styleHint: 'warm',
};

describe('narration', () => {
  afterEach(() => {
    stopSpeaking();
    setSelectedFamilyVoice(null);
    setFamilyVoiceKey('');
    vi.unstubAllGlobals();
  });

  it('falls back to the device voice when the family voice server fails', async () => {
    const spoken = installFakeSpeech();
    setSelectedFamilyVoice(parentVoice);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    speak('Your heart is about the size of your fist.');
    await vi.waitFor(() => expect(spoken).toEqual(['Your heart is about the size of your fist.']));
  });

  it('only sends the voice key header once a parent has saved one', () => {
    expect(voiceHubHeaders({ 'Content-Type': 'application/json' })).toEqual({
      'Content-Type': 'application/json',
    });
    setFamilyVoiceKey('  secret-key  ');
    expect(voiceHubHeaders()).toEqual({ 'X-Family-Voice-Key': 'secret-key' });
  });
});

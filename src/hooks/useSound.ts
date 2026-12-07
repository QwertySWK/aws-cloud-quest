import { useCallback, useEffect, useState } from 'react';
import { playWebAudioSfx, type SfxKind } from '../utils/sound';

export type { SfxKind } from '../utils/sound';

const SOUND_STORAGE_KEY = 'aws-quest-sound';

function getInitialSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (stored === 'false' || stored === '0') return false;
    if (stored === 'true' || stored === '1') return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

export function useSound() {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(getInitialSoundEnabled);

  useEffect(() => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, String(soundEnabled));
    } catch {
      // Ignore storage write errors
    }
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const playSfx = useCallback(
    (kind: SfxKind) => {
      if (!soundEnabled) return;
      playWebAudioSfx(kind);
    },
    [soundEnabled],
  );

  return { soundEnabled, toggleSound, playSfx };
}

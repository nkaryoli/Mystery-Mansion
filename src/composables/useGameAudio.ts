import { ref } from 'vue';

const isMuted = ref(false);
let ambientAudio: HTMLAudioElement | null = null;
let currentTrackSrc = '';

const sfx = {
  drop: new Audio('/sounds/drop.mp3'),
  success: new Audio('/sounds/success.mp3'),
  error: new Audio('/sounds/error.wav'),
  door: new Audio('/sounds/door.wav'),
  doorClose: new Audio('/sounds/door-close.wav'),
}

const hasEnteredAtmosphere = ref(false);
const isReloadPaused = ref(false);

if (typeof window !== 'undefined') {
  const navEntries = window.performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  isReloadPaused.value = navEntries[0]?.type === 'reload';
}

export function useGameAudio() {

  function setAmbientTrack(src: string, volume = 0.25) {
    if (currentTrackSrc === src && ambientAudio) {
      if (!isMuted.value && ambientAudio.paused) {
        ambientAudio.play().catch((err) => console.error('Error ambient:', err))
      }
      return
    }

    currentTrackSrc = src

    if (ambientAudio) {
      ambientAudio.pause()
    }

    ambientAudio = new Audio(src)
    ambientAudio.loop = true
    ambientAudio.volume = volume

    if (!isMuted.value) {
      ambientAudio.play().catch((err) => console.error('Error ambient:', err))
    }
  }

  function resumeAfterReload(onResume?: () => void) {
    isReloadPaused.value = false
    onResume?.();
  }

  function clearReloadPause() {
    isReloadPaused.value = false;
  }

  function playSfx(name: keyof typeof sfx, volume = 0.5) {
    if (isMuted.value) return;

    const sound = sfx[name];
    sound.currentTime = 0;
    sound.volume = volume;
    sound.play().catch((err) => console.error('Error sfx:', err));
  }

  function toggleMute() {
    isMuted.value = !isMuted.value;
    if (ambientAudio) {
      if (isMuted.value) {
        ambientAudio.pause();
      } else {
        ambientAudio.play().catch((err) => console.error('Error ambient:', err));
      }
    }
  }

  function markAtmosphereEntered() {
    hasEnteredAtmosphere.value = true;
  }

  return {
    isMuted,
    hasEnteredAtmosphere,
    isReloadPaused,
    markAtmosphereEntered,
    setAmbientTrack,
    playSfx,
    toggleMute,
    resumeAfterReload,
    clearReloadPause,
  }
}

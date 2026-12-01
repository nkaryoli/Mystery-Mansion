import { STORY } from "@/data/story";
import type { DragItemPayload, EndingKey, GapErrors, GapKey, GapSelections, Room2Route, RoomNumber } from "@/types/game";
import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useGameAudio } from "./useGameAudio";
import { navigateWithinApp } from "@/router/navigation";

export type GapStatus = 'idle' | 'correct' | 'partial' | 'error';
type SolutionMap = Record<GapKey, number>;

const STORAGE_KEY = 'blackwood_escape_state';
const ENDING_AMBIENT_TRACKS: Record<EndingKey, string> = {
  clean: '/sounds/tension2.wav',
  narrow: '/sounds/tension3.wav',
  edge: '/sounds/tension5.wav',
};

function loadSavedState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const saved = loadSavedState();

const currentRoom = ref<RoomNumber>(saved?.currentRoom ?? 1);
const room2Route = ref<Room2Route>(saved?.room2Route ?? 'stealth');
const selections = ref <GapSelections>({ g1: null, g2: null, g3: null });
const gapErrors = ref <GapErrors>({ g1: false, g2: false, g3: false });
const gapsConfirmed = ref<boolean>(false);
const isPuzzleSolved = ref<boolean>(false);
const selectedEnding = ref<EndingKey | null>(saved?.selectedEnding ?? null);
const draggedItem = ref<DragItemPayload | null>(null);
const gapStatuses = ref<Record<GapKey, GapStatus>>({
  g1: 'idle',
  g2: 'idle',
  g3: 'idle',
});

export function useEscapeGame() {
  const router: ReturnType<typeof useRouter> = useRouter();
  const { playSfx, setAmbientTrack, clearReloadPause } = useGameAudio();

  const gapKeys: readonly GapKey[] = ['g1', 'g2', 'g3'];

  const activeRoom2 = computed(() => {
    return room2Route.value === 'risk' ? STORY.room2.risk : STORY.room2.stealth
  });

  const currentRoomData = computed(() => {
    if (currentRoom.value == 1) {
      return {
        title: STORY.room1.title,
        image: STORY.room1.image,
        text: STORY.room1.baseText,
        options: STORY.room1.options,
        clue: STORY.room1.clue,
      };
    }
    if (currentRoom.value == 2) {
      return {
        title: activeRoom2.value.title,
        image: activeRoom2.value.image,
        text: activeRoom2.value.text,
        options: activeRoom2.value.options,
        clue: activeRoom2.value.clue,
      }
    }
    return {
      title: STORY.room3.title,
      image: STORY.room3.image,
      text: STORY.room3.baseText,
      options: STORY.room3.options,
      clue: STORY.room3.clue,
    };
  });

  const currentEndingData = computed(() => {
    const key = selectedEnding.value ?? 'clean'
    return STORY.endings[key]
  })

  watch([currentRoom, room2Route, selectedEnding], ([room, route, ending]) => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ currentRoom: room, room2Route: route, selectedEnding: ending }),
    )
  })

  function syncRoomAmbient() {
    if (currentRoom.value === 1) {
      setAmbientTrack('/sounds/lobby.wav', 0.5)
    } else if (currentRoom.value === 2) {
      if (room2Route.value === 'stealth') {
        setAmbientTrack('/sounds/study-stealth.mp3', 0.4)
      } else {
        setAmbientTrack('/sounds/study-risk.wav')
      }
    } else if (currentRoom.value === 3) {
      setAmbientTrack('/sounds/basement.wav', 0.025)
    }
  }

  function syncEndingAmbient() {
    const ending = selectedEnding.value ?? 'clean';
    setAmbientTrack(ENDING_AMBIENT_TRACKS[ending], 0.05);
  }

  function selectOption(targetGap: GapKey, payload: DragItemPayload) {
    selections.value[targetGap] = payload.text;
    gapErrors.value[targetGap] = false;
    gapStatuses.value[targetGap] = 'idle';
    gapsConfirmed.value = false;
  }

  function getExpectedText(key: GapKey, sol: SolutionMap): string {
    return currentRoomData.value.options[key][sol[key]]!;
  }

  function matchesSolution(sol: SolutionMap): boolean {
    return gapKeys.every((key) => selections.value[key] === getExpectedText(key, sol));
  }

  function getRoomSolutions(): SolutionMap[] {
    if (currentRoom.value === 1) {
      return [STORY.room1.solutions.stealth, STORY.room1.solutions.risk];
    }
    if (currentRoom.value === 2) {
      return [activeRoom2.value.solution];
    }
    return [STORY.room3.solutions.clean, STORY.room3.solutions.edge, STORY.room3.solutions.narrow];
  }

  function setAllStatuses(status: GapStatus) {
    for (const key of gapKeys) {
      gapStatuses.value[key] = status;
      gapErrors.value[key] = status === 'error';
    }
  }

  function clearSelections() {
    selections.value = { g1: null, g2: null, g3: null };
    gapErrors.value = { g1: false, g2: false, g3: false };
    gapStatuses.value = { g1: 'idle', g2: 'idle', g3: 'idle' };
    gapsConfirmed.value = false;
    isPuzzleSolved.value = false;
  }

  function confirmSelections() {
    let allValid = false;

    if (currentRoom.value == 1) {
      if (matchesSolution(STORY.room1.solutions.stealth)) {
        room2Route.value = 'stealth';
        setAllStatuses('correct');
        allValid = true;
      } else if (matchesSolution(STORY.room1.solutions.risk)) {
        room2Route.value = 'risk';
        setAllStatuses('correct');
        allValid = true;
      }
    } else if (currentRoom.value == 2) {
      if (matchesSolution(activeRoom2.value.solution)) {
        setAllStatuses('correct');
        allValid = true
      }
    } else if (currentRoom.value == 3){
      if (matchesSolution(STORY.room3.solutions.clean)) {
        selectedEnding.value = 'clean';
        setAllStatuses('correct');
        allValid = true;
      } else if (matchesSolution(STORY.room3.solutions.edge)) {
        selectedEnding.value = 'edge';
        setAllStatuses('correct');
        allValid = true;
      } else if (matchesSolution(STORY.room3.solutions.narrow)) {
        selectedEnding.value = 'narrow';
        setAllStatuses('correct');
        allValid = true;
      }
    }

    if (!allValid) {
      const possibleSolutions = getRoomSolutions();

      for (const key of gapKeys) {
        const chosen = selections.value[key];
        const fitsAnyValidSolution = chosen !== null && possibleSolutions.some((sol) => getExpectedText(key, sol) === chosen );

        if (fitsAnyValidSolution) {
          gapStatuses.value[key] ='partial';
          gapErrors.value[key] = false;
        } else {
          gapStatuses.value[key] = 'error';
          gapErrors.value[key] = true;
        }
      }
    }

    if (allValid) {
      playSfx('success', 0.15);
    } else {
      playSfx('error', 0.25);
    }

    gapsConfirmed.value = true;
    isPuzzleSolved.value = allValid;
  }

  function goToNextRoom() {
    clearSelections();
    clearReloadPause();

    if (currentRoom.value === 1) {
      currentRoom.value = 2;
      if (room2Route.value == 'stealth') {
        setAmbientTrack('/sounds/study-stealth.mp3', 0.6);
      } else if (room2Route.value == 'risk') {
        setAmbientTrack('/sounds/study-risk.wav');
      }
    } else if (currentRoom.value === 2) {
      currentRoom.value = 3;
      setAmbientTrack('/sounds/basement.wav', 0.025);
    } else if (currentRoom.value === 3) {
      syncEndingAmbient();
      void navigateWithinApp(() => router.push('/ending'));
    }
  }

  function resetGame() {
    sessionStorage.removeItem(STORAGE_KEY);
    currentRoom.value = 1;
    room2Route.value = 'stealth';
    selectedEnding.value = null;
    clearSelections();
    setAmbientTrack('/sounds/home.wav');
  }

  function onDragStart(text: string, sourceGap: GapKey) {
    const payload: DragItemPayload = {
      text,
      sourceGap,
    }
    draggedItem.value = payload;
  }

  function onDrop(targetGap: GapKey) {
    if (draggedItem.value != null && targetGap == draggedItem.value.sourceGap) {
      selectOption(targetGap, draggedItem.value);
      playSfx('drop', 0.6);
    } else if (draggedItem.value != null && targetGap != draggedItem.value.sourceGap) {
      playSfx('error', 0.25);
    }
    draggedItem.value = null
  }

  return {
    currentRoom,
    room2Route,
    selections,
    gapErrors,
    gapsConfirmed,
    isPuzzleSolved,
    selectedEnding,
    currentRoomData,
    currentEndingData,
    draggedItem,
    gapStatuses,
    selectOption,
    clearSelections,
    confirmSelections,
    goToNextRoom,
    resetGame,
    onDragStart,
    onDrop,
    syncRoomAmbient,
    syncEndingAmbient,
  }
}

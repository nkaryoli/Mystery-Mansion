import { STORY } from '@/data/story';
import { navigateWithinApp } from '@/router/navigation';
import type {
  DragItemPayload,
  EndingKey,
  GapKey,
  PuzzleSubmission,
  PuzzleSymbol,
  Room2Route,
  RoomNumber,
  RoomPuzzleConfig,
  SolutionMap,
} from '@/types/game';
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useGameAudio } from './useGameAudio';
import { useRoomPuzzle } from './useRoomPuzzle';
import { useStoryGaps } from './useStoryGaps';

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
const isRoomTransitioning = ref(false);
const room2Route = ref<Room2Route>(saved?.room2Route ?? 'stealth');
const selectedEnding = ref<EndingKey | null>(saved?.selectedEnding ?? null);
let pendingModalTimer: ReturnType<typeof setTimeout> | null = null;

function clearPendingModalTimer() {
  if (pendingModalTimer) {
    clearTimeout(pendingModalTimer);
    pendingModalTimer = null;
  }
}

export function useEscapeGame() {
  const router = useRouter();
  const { setAmbientTrack, clearReloadPause } = useGameAudio();
  const storyGaps = useStoryGaps();
  const roomPuzzle = useRoomPuzzle();

  const activeRoom2 = computed(() => {
    return room2Route.value === 'risk' ? STORY.room2.risk : STORY.room2.stealth;
  });

  const currentPuzzleConfig = computed<RoomPuzzleConfig>(() => {
    if (currentRoom.value === 1) {
      return {
        kind: 'code',
        puzzleText: STORY.room1.puzzleText,
        code: STORY.room1.puzzleCode,
        hint: STORY.room1.clue,
      };
    }
    if (currentRoom.value === 2) {
      return {
        kind: 'symbols',
        puzzleText: activeRoom2.value.puzzleText,
        symbols: activeRoom2.value.puzzleSolution as readonly PuzzleSymbol[],
        hint: activeRoom2.value.clue,
      };
    }
    return {
      kind: 'word',
      puzzleText: STORY.room3.puzzleText,
      word: STORY.room3.puzzleCode,
      hint: STORY.room3.clue,
    };
  });

  const currentRoomData = computed(() => {
    if (currentRoom.value === 1) {
      return {
        title: STORY.room1.title,
        image: STORY.room1.image,
        text: STORY.room1.baseText,
        options: STORY.room1.options,
        clue: STORY.room1.clue,
        puzzle: currentPuzzleConfig.value,
      };
    }
    if (currentRoom.value === 2) {
      return {
        title: activeRoom2.value.title,
        image: activeRoom2.value.image,
        text: activeRoom2.value.text,
        options: activeRoom2.value.options,
        clue: activeRoom2.value.clue,
        puzzle: currentPuzzleConfig.value,
      };
    }
    return {
      title: STORY.room3.title,
      image: STORY.room3.image,
      text: STORY.room3.baseText,
      options: STORY.room3.options,
      clue: STORY.room3.clue,
      puzzle: currentPuzzleConfig.value,
    };
  });

  const currentEndingData = computed(() => {
    const key = selectedEnding.value ?? 'clean';
    return STORY.endings[key];
  });

  const canAdvance = computed(() => {
    return storyGaps.areGapsSolved.value && roomPuzzle.isLockSolved.value;
  });

  watch([currentRoom, room2Route, selectedEnding], ([room, route, ending]) => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ currentRoom: room, room2Route: route, selectedEnding: ending }),
    );
  });

  function syncRoomAmbient() {
    if (currentRoom.value === 1) {
      setAmbientTrack('/sounds/lobby.wav', 0.5);
    } else if (currentRoom.value === 2) {
      if (room2Route.value === 'stealth') {
        setAmbientTrack('/sounds/study-stealth.mp3', 0.4);
      } else {
        setAmbientTrack('/sounds/study-risk.wav');
      }
    } else if (currentRoom.value === 3) {
      setAmbientTrack('/sounds/basement.wav', 0.025);
    }
  }

  function syncEndingAmbient() {
    const ending = selectedEnding.value ?? 'clean';
    setAmbientTrack(ENDING_AMBIENT_TRACKS[ending], 0.05);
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

  function applyBranchDecision(matched: SolutionMap) {
    if (currentRoom.value === 1) {
      room2Route.value = matched === STORY.room1.solutions.risk ? 'risk' : 'stealth';
      return;
    }
    if (currentRoom.value === 3) {
      if (matched === STORY.room3.solutions.clean) {
        selectedEnding.value = 'clean';
      } else if (matched === STORY.room3.solutions.edge) {
        selectedEnding.value = 'edge';
      } else if (matched === STORY.room3.solutions.narrow) {
        selectedEnding.value = 'narrow';
      }
    }
  }

  function openPuzzleModal() {
    if (!storyGaps.areGapsSolved.value) return;
    roomPuzzle.openPuzzleModal();
  }

  function submitPuzzleAnswer(submission: PuzzleSubmission): boolean {
    return roomPuzzle.submitPuzzleAnswer(currentPuzzleConfig.value, submission);
  }

  function clearSelections() {
    clearPendingModalTimer();
    storyGaps.clearSelections();
    roomPuzzle.resetLock();
  }

  function selectOption(targetGap: GapKey, payload: DragItemPayload) {
    clearPendingModalTimer();
    storyGaps.selectOption(targetGap, payload, roomPuzzle.resetLock);
  }

  function onDrop(targetGap: GapKey) {
    clearPendingModalTimer();
    storyGaps.onDrop(targetGap, roomPuzzle.resetLock);
  }

  function confirmSelections() {
    clearPendingModalTimer();
    const matched = storyGaps.validateGaps(currentRoomData.value.options, getRoomSolutions());

    if (!matched) {
      roomPuzzle.resetLock();
      return;
    }

    applyBranchDecision(matched);
    pendingModalTimer = setTimeout(() => {
      openPuzzleModal();
    }, 1200);
  }

  function goToNextRoom() {
    if (isRoomTransitioning.value) return;

    isRoomTransitioning.value = true;
    clearSelections();
    clearReloadPause();

    if (currentRoom.value === 1) {
      currentRoom.value = 2;
      if (room2Route.value === 'stealth') {
        setAmbientTrack('/sounds/study-stealth.mp3', 0.6);
      } else {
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
    isRoomTransitioning.value = false;
    room2Route.value = 'stealth';
    selectedEnding.value = null;
    clearSelections();
    clearReloadPause();
    setAmbientTrack('/sounds/home.wav');
  }

  function completeRoomTransition() {
    isRoomTransitioning.value = false;
  }

  return {
    currentRoom,
    isRoomTransitioning,
    room2Route,
    selectedEnding,
    currentRoomData,
    currentEndingData,
    canAdvance,
    selections: storyGaps.selections,
    gapErrors: storyGaps.gapErrors,
    gapsConfirmed: storyGaps.gapsConfirmed,
    areGapsSolved: storyGaps.areGapsSolved,
    draggedItem: storyGaps.draggedItem,
    gapStatuses: storyGaps.gapStatuses,
    isLockSolved: roomPuzzle.isLockSolved,
    isPuzzleModalOpen: roomPuzzle.isPuzzleModalOpen,
    lockError: roomPuzzle.lockError,
    selectOption,
    clearSelections,
    confirmSelections,
    openPuzzleModal,
    closePuzzleModal: roomPuzzle.closePuzzleModal,
    clearLockError: roomPuzzle.clearLockError,
    submitPuzzleAnswer,
    goToNextRoom,
    completeRoomTransition,
    resetGame,
    onDragStart: storyGaps.onDragStart,
    onDrop,
    syncRoomAmbient,
    syncEndingAmbient,
  };
}

import { ref } from 'vue';
import type { PuzzleSubmission, RoomPuzzleConfig } from '@/types/game';
import { useGameAudio } from './useGameAudio';

const isPuzzleModalOpen = ref<boolean>(false);
const isLockSolved = ref<boolean>(false);
const lockError = ref<boolean>(false);

function isAnswerValid(config: RoomPuzzleConfig, submission: PuzzleSubmission): boolean {
  if (config.kind === 'code' && submission.kind === 'code') {
    return submission.value.trim() === config.code;
  }
  if (config.kind === 'word' && submission.kind === 'word') {
    return submission.value.trim().toUpperCase() === config.word.toUpperCase();
  }
  if (config.kind === 'symbols' && submission.kind === 'symbols') {
    return (
      submission.value.length === config.symbols.length &&
      config.symbols.every((symbol, index) => submission.value[index] === symbol)
    );
  }
  return false;
}

export function useRoomPuzzle() {
  const { playSfx } = useGameAudio();

  function openPuzzleModal() {
    lockError.value = false;
    isPuzzleModalOpen.value = true;
  }

  function closePuzzleModal() {
    isPuzzleModalOpen.value = false;
    lockError.value = false;
  }

  function clearLockError() {
    lockError.value = false;
  }

  function resetLock() {
    isLockSolved.value = false;
    isPuzzleModalOpen.value = false;
    lockError.value = false;
  }

  function submitPuzzleAnswer(config: RoomPuzzleConfig, submission: PuzzleSubmission): boolean {
    const valid = isAnswerValid(config, submission);

    if (valid) {
      isLockSolved.value = true;
      lockError.value = false;
      playSfx('success', 0.2);
    } else {
      lockError.value = true;
      playSfx('error', 0.25);
    }

    return valid;
  }

  return {
    isPuzzleModalOpen,
    isLockSolved,
    lockError,
    openPuzzleModal,
    closePuzzleModal,
    clearLockError,
    resetLock,
    submitPuzzleAnswer,
  };
}

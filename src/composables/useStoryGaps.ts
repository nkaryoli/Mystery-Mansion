import { ref } from 'vue';
import type {
  DragItemPayload,
  GapErrors,
  GapKey,
  GapOptions,
  GapSelections,
  GapStatus,
  SolutionMap,
} from '@/types/game';
import { useGameAudio } from './useGameAudio';

const GAP_KEYS: readonly GapKey[] = ['g1', 'g2', 'g3'];

const selections = ref<GapSelections>({ g1: null, g2: null, g3: null });
const gapErrors = ref<GapErrors>({ g1: false, g2: false, g3: false });
const gapStatuses = ref<Record<GapKey, GapStatus>>({ g1: 'idle', g2: 'idle', g3: 'idle' });
const gapsConfirmed = ref<boolean>(false);
const areGapsSolved = ref<boolean>(false);
const draggedItem = ref<DragItemPayload | null>(null);

export function useStoryGaps() {
  const { playSfx } = useGameAudio();

  function selectOption(
    targetGap: GapKey,
    payload: DragItemPayload,
    onSelectionChanged?: () => void,
  ) {
    selections.value[targetGap] = payload.text;
    gapErrors.value[targetGap] = false;
    gapStatuses.value[targetGap] = 'idle';
    gapsConfirmed.value = false;
    areGapsSolved.value = false;
    onSelectionChanged?.();
  }

  function onDragStart(text: string, sourceGap: GapKey) {
    draggedItem.value = { text, sourceGap };
  }

  function onDrop(targetGap: GapKey, onSelectionChanged?: () => void) {
    if (draggedItem.value != null && targetGap === draggedItem.value.sourceGap) {
      selectOption(targetGap, draggedItem.value, onSelectionChanged);
      playSfx('drop', 0.6);
    } else if (draggedItem.value != null && targetGap !== draggedItem.value.sourceGap) {
      playSfx('error', 0.25);
    }
    draggedItem.value = null;
  }

  function clearSelections() {
    selections.value = { g1: null, g2: null, g3: null };
    gapErrors.value = { g1: false, g2: false, g3: false };
    gapStatuses.value = { g1: 'idle', g2: 'idle', g3: 'idle' };
    gapsConfirmed.value = false;
    areGapsSolved.value = false;
    draggedItem.value = null;
  }

  function matchesSolution(options: GapOptions, sol: SolutionMap): boolean {
    return GAP_KEYS.every((key) => selections.value[key] === options[key][sol[key]]);
  }

  function setAllStatuses(status: GapStatus) {
    for (const key of GAP_KEYS) {
      gapStatuses.value[key] = status;
      gapErrors.value[key] = status === 'error';
    }
  }

  function validateGaps(
    options: GapOptions,
    possibleSolutions: readonly SolutionMap[],
  ): SolutionMap | null {
    const matched = possibleSolutions.find((sol) => matchesSolution(options, sol)) ?? null;

    if (matched) {
      setAllStatuses('correct');
      gapsConfirmed.value = true;
      areGapsSolved.value = true;
      playSfx('success', 0.15);
      return matched;
    }

    for (const key of GAP_KEYS) {
      const chosen = selections.value[key];
      const fitsAnyValidSolution =
        chosen !== null && possibleSolutions.some((sol) => options[key][sol[key]] === chosen);

      if (fitsAnyValidSolution) {
        gapStatuses.value[key] = 'partial';
        gapErrors.value[key] = false;
      } else {
        gapStatuses.value[key] = 'error';
        gapErrors.value[key] = true;
      }
    }

    gapsConfirmed.value = true;
    areGapsSolved.value = false;
    playSfx('error', 0.25);
    return null;
  }

  return {
    selections,
    gapErrors,
    gapStatuses,
    gapsConfirmed,
    areGapsSolved,
    draggedItem,
    selectOption,
    onDragStart,
    onDrop,
    clearSelections,
    validateGaps,
  };
}

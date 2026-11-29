import { STORY } from "@/data/story";
import type { DragItemPayload, EndingKey, GapErrors, GapKey, GapSelections, Room2Route, RoomNumber } from "@/types/game";
import { computed, ref } from "vue";

export function useEscapeGame() {
  const currentRoom = ref<RoomNumber>(1);
  const room2Route = ref < Room2Route>('stealth');
  const selections = ref <GapSelections>({ g1: null, g2: null, g3: null });
  const gapErrors = ref <GapErrors>({ g1: false, g2: false, g3: false });
  const gapsConfirmed = ref<boolean>(false);
  const isPuzzleSolved = ref<boolean>(false);
  const selectedEnding = ref <EndingKey | null>(null);
  const draggedItem = ref<DragItemPayload | null>(null);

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
      if (room2Route.value == 'stealth') {
        return {
          title: STORY.room2.title,
          image: STORY.room2.stealthImage,
          text: STORY.room2.stealthText,
          options: STORY.room2.options,
          clue: STORY.room2.clue,
        }
      } else if (room2Route.value == 'risk') {
        return {
          title: STORY.room2.title,
          image: STORY.room2.riskImage,
          text: STORY.room2.riskText,
          options: STORY.room2.options,
          clue: STORY.room2.clue,
        }
      }
    }
    if (currentRoom.value == 3) {
      return {
        title: STORY.room3.title,
        image: STORY.room3.image,
        text: STORY.room3.baseText,
        options: STORY.room3.options,
        clue: STORY.room3.clue,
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

  function selectOption(targetGap: GapKey, payload: DragItemPayload) {
    selections.value[targetGap] = payload.text;
    gapErrors.value[targetGap] = false;
    gapsConfirmed.value = false;
  }

  function clearSelections() {
    selections.value = { g1: null, g2: null, g3: null };
    gapErrors.value = { g1: false, g2: false, g3: false };
    gapsConfirmed.value = false;
    isPuzzleSolved.value = false;
  }

  function confirmSelections() {
    let allValid = true;
    const gapKeys: readonly GapKey[] = ['g1', 'g2', 'g3'];

    for (const key of gapKeys) {
      const chosen = selections.value[key];
      const validOptions: readonly string[] = currentRoomData.value.options[key];

      if (chosen !== null && validOptions.includes(chosen)) {
        gapErrors.value[key] = false;
      } else {
        gapErrors.value[key] = true;
        allValid = false;
      }
    }

    gapsConfirmed.value = true;
    isPuzzleSolved.value = allValid;
  }

  function onDragStart(text: string, sourceGap: GapKey) {
    const payload: DragItemPayload = {
      text,
      sourceGap,
    }
    draggedItem.value = payload;
  }

  function onDrop(targetGap: GapKey) {
    if (draggedItem.value != null) {
      selectOption(targetGap, draggedItem.value)
    }
    draggedItem.value = null;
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
    draggedItem,
    selectOption,
    clearSelections,
    confirmSelections,
    onDragStart,
    onDrop
  }
}

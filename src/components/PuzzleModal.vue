<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import BaseModal from '@/components/BaseModal.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import CodeLockInput from '@/components/puzzle/CodeLockInput.vue';
import PuzzleHint from '@/components/puzzle/PuzzleHint.vue';
import SymbolsSequenceInput from '@/components/puzzle/SymbolsSequenceInput.vue';
import WordCodeInput from '@/components/puzzle/WordCodeInput.vue';
import type { PuzzleSubmission, PuzzleSymbol, RoomPuzzleConfig } from '@/types/game';
import { useEscapeGame } from '@/composables/useEscapeGame';

const PUZZLE_TITLES: Record<RoomPuzzleConfig['kind'], string> = {
  code: 'Cerradura numérica',
  symbols: 'Altar de símbolos',
  word: 'Panel de acceso',
};

const props = withDefaults(
  defineProps<{
    open: boolean;
    puzzle: RoomPuzzleConfig;
    solved: boolean;
    error?: boolean;
  }>(),
  {
    error: false,
  },
);

const emit = defineEmits<{
  close: [];
  submit: [submission: PuzzleSubmission];
  clearError: [];
}>();

const digits = ref<number[]>([0, 0, 0]);
const selectedSymbols = ref<PuzzleSymbol[]>([]);
const wordInput = ref('');
const { goToNextRoom } = useEscapeGame();
let isResettingSymbolsAfterError = false;

const modalTitle = computed(() => PUZZLE_TITLES[props.puzzle.kind]);

function resetLocalInputs() {
  digits.value = [0, 0, 0];
  selectedSymbols.value = [];
  wordInput.value = '';
}

watch(
  () => [props.open, props.puzzle],
  ([isOpen]) => {
    if (isOpen) {
      resetLocalInputs();
      emit('clearError');
    }
  },
);

watch(
  () => props.error,
  (hasError) => {
    if (hasError && props.puzzle.kind === 'symbols') {
      isResettingSymbolsAfterError = true;
      selectedSymbols.value = [];
    }
  },
);

watch([digits, selectedSymbols, wordInput], () => {
  if (props.error && !isResettingSymbolsAfterError) {
    emit('clearError');
  }
  isResettingSymbolsAfterError = false;
});

function buildSubmission(): PuzzleSubmission {
  if (props.puzzle.kind === 'code') {
    return { kind: 'code', value: digits.value.join('') };
  }
  if (props.puzzle.kind === 'symbols') {
    return { kind: 'symbols', value: selectedSymbols.value };
  }
  return { kind: 'word', value: wordInput.value.trim().toUpperCase() };
}

function handleVerify() {
  emit('submit', buildSubmission());
}
</script>

<template>
  <BaseModal
    :open="open"
    eyebrow="Mecanismo de salida"
    :title="modalTitle"
    @close="emit('close')"
  >
    <p class="text-md leading-relaxed text-text/85">
      {{ puzzle.puzzleText }}
    </p>

    <div class="flex flex-col md:flex-row justify-between gap-3 md:gap-9">
      <CodeLockInput
        v-if="puzzle.kind === 'code'"
        v-model="digits"
        :disabled="solved"
      />

      <SymbolsSequenceInput
        v-else-if="puzzle.kind === 'symbols'"
        v-model="selectedSymbols"
        :max-length="puzzle.symbols.length"
        :disabled="solved"
      />

      <WordCodeInput
        v-else
        v-model="wordInput"
        :disabled="solved"
        @submit="handleVerify"
      />
      <PuzzleHint :hint="puzzle.hint" />
    </div>
    <p v-if="error && !solved" class="text-center text-sm text-red-400">
      El mecanismo no cede. Revisa la pista e inténtalo de nuevo.
    </p>
    <p v-if="solved" class="text-center text-sm font-medium text-emerald-400">
      ¡Mecanismo desbloqueado! Ya puedes continuar.
    </p>

    <template #footer>
      <ButtonComponent v-if="!solved" variant="primary" @click="handleVerify">
        Comprobar
      </ButtonComponent>
      <ButtonComponent
        variant="success"
        :disabled="!solved"
        :class="{ 'animate-unlock-pulse': solved }"
        @click="goToNextRoom"
      >
        Siguiente
      </ButtonComponent>
    </template>
  </BaseModal>
</template>

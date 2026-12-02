<script lang="ts" setup>
import type { PuzzleSymbol } from '@/types/game';
import PuzzleSymbolIcon from './PuzzleSymbolIcon.vue';

interface SymbolOption {
  id: PuzzleSymbol;
  label: string;
}

const AVAILABLE_SYMBOLS: readonly SymbolOption[] = [
  { id: 'moon', label: 'Luna' },
  { id: 'key', label: 'Llave' },
  { id: 'raven', label: 'Cuervo' },
  { id: 'skull', label: 'Calavera' },
];

interface Props {
  disabled?: boolean;
  maxLength?: number;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  maxLength: 4,
});

const selectedSymbols = defineModel<PuzzleSymbol[]>({ default: () => [] });

function getSymbolLabel(id: PuzzleSymbol): string {
  return AVAILABLE_SYMBOLS.find((symbol) => symbol.id === id)?.label ?? id;
}

function addSymbol(symbol: PuzzleSymbol) {
  if (props.disabled || selectedSymbols.value.length >= props.maxLength) return;
  selectedSymbols.value = [...selectedSymbols.value, symbol];
}

function removeSymbolAt(index: number) {
  if (props.disabled || selectedSymbols.value[index] === undefined) return;
  selectedSymbols.value = selectedSymbols.value.filter((_, i) => i !== index);
}

function clearSymbols() {
  if (props.disabled) return;
  selectedSymbols.value = [];
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <span class="text-xs uppercase tracking-wider text-text-muted">
        Secuencia ({{ selectedSymbols.length }}/{{ maxLength }})
      </span>
      <button
        v-if="selectedSymbols.length > 0 && !disabled"
        type="button"
        class="cursor-pointer text-xs text-text-muted transition hover:text-text"
        @click="clearSymbols"
      >
        Borrar secuencia
      </button>
    </div>

    <div class="grid grid-cols-4 gap-2.5">
      <button
        v-for="slotIdx in maxLength"
        :key="slotIdx"
        type="button"
        :disabled="disabled || selectedSymbols[slotIdx - 1] === undefined"
        class="flex h-14 cursor-pointer items-center justify-center rounded-xl border border-dashed border-text-muted/30 bg-black/30 text-sm font-medium text-accent transition hover:border-accent/60 disabled:cursor-default"
        @click="removeSymbolAt(slotIdx - 1)"
      >
        <span v-if="selectedSymbols[slotIdx - 1]" class="capitalize">
          {{ getSymbolLabel(selectedSymbols[slotIdx - 1]!) }}
        </span>
        <span v-else class="text-xs text-text-muted/50">{{ slotIdx }}</span>
      </button>
    </div>

    <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
      <button
        v-for="sym in AVAILABLE_SYMBOLS"
        :key="sym.id"
        type="button"
        :disabled="selectedSymbols.length >= maxLength || disabled"
        class="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-text-muted/20 bg-black/40 p-3 text-sm transition hover:border-accent hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-40"
        @click="addSymbol(sym.id)"
      >
        <PuzzleSymbolIcon :symbol="sym.id" />
        <span>{{ sym.label }}</span>
      </button>
    </div>
  </div>
</template>

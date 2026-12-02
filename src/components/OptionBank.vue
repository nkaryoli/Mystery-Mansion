<script lang="ts" setup>
import type { GapKey, GapOptions } from '@/types/game';

interface Props {
  options: GapOptions;
}

defineProps<Props>();

const gapKeys: readonly GapKey[] = ['g1', 'g2', 'g3'];

const emit = defineEmits<{
  dragStart: [text: string, sourceGap: GapKey];
}>();

</script>

<template>
  <div class="grid grid-cols-1 gap-6 text-text sm:grid-cols-3">
    <div
      v-for="(gapKey, colIndex) in gapKeys"
      :key="gapKey"
      class="rounded-xl"
    >
      <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
        hueco {{ gapKey }}
      </p>
      <div class="flex flex-col gap-3">
        <div
          v-for="(optionText, optIndex) in options[gapKey]"
          :key="optionText"
          class="animate-reveal-up group flex cursor-grab items-center gap-2 rounded-lg border border-text-muted/15 bg-surface-high/70 p-3 text-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-high/95 hover:text-accent hover:shadow-md hover:shadow-accent/10 active:scale-[0.97] active:cursor-grabbing"
          :style="{ '--stagger': colIndex * 2 + optIndex + 1 }"
          draggable="true"
          @dragstart="emit('dragStart', optionText, gapKey)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grip-vertical preview-icon shrink-0 text-text-muted transition-colors duration-200 group-hover:text-accent"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          <span>{{ optionText }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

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
  <div class="grid grid-cols-3 gap-6 text-text">
    <div
      v-for="gapKey in gapKeys"
      :key="gapKey"
      class="rounded-xl "
    >
      <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
        hueco {{ gapKey }}
      </p>
      <div class="flex flex-col gap-3">
        <div
          v-for="optionText in options[gapKey]"
          :key="optionText"
          class="text-sm flex items-center gap-2 bg-surface-high/70 hover:bg-surface-high/90 cursor-pointer hover:text-accent hover:scale-[103%] transition-all ease-in rounded-lg p-3"
          draggable="true"
          @dragstart="emit('dragStart', optionText, gapKey)"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grip-vertical preview-icon"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
          {{ optionText }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

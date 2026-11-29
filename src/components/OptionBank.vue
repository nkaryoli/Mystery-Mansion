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
  <div class="grid grid-cols-3 gap-3 text-text">
    <div
      v-for="gapKey in gapKeys"
      :key="gapKey"
      class="rounded-xl border border-text-muted/20 bg-surface-high/60 p-3"
    >
      <p class="mb-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
        hueco {{ gapKey }}
      </p>
      <div class="flex flex-col gap-2">
        <div
          v-for="optionText in options[gapKey]"
          :key="optionText"
          class="cursor-pointer hover:text-accent hover:scale-[103%] transition-all ease-in"
          draggable="true"
          @dragstart="emit('dragStart', optionText, gapKey)"
        >
          {{ optionText }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>

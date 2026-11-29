<script lang="ts" setup>
import type { GapStatus } from '@/composables/useEscapeGame';
import type { GapErrors, GapKey, GapSelections } from '@/types/game';
import { computed, ref } from 'vue';

interface Props {
  text: string;
  selections: GapSelections;
  gapErrors?: GapErrors;
  gapStatuses?: Record<GapKey, GapStatus>;
}

const props = defineProps<Props>();

const emit = defineEmits<{ dropGap: [targetGap: GapKey]}>();

const hoveredGap = ref<GapKey | null>(null);

const parts = computed(() => {
  return props.text.split(/(\[g1\]|\[g2\]|\[g3\])/);
});

function getGapKey(part: string): GapKey | null {
  if (part === '[g1]') return 'g1';
  if (part === '[g2]') return 'g2';
  if (part === '[g3]') return 'g3';
  return null;
}

function getStatus(key: GapKey): GapStatus {
  return props.gapStatuses?.[key] ?? (props.gapErrors?.[key] ? 'error' : 'idle');
}

function getGapClasses(key: GapKey): string {
  const status = getStatus(key);
  const hasSelection = Boolean(props.selections[key]);
  const isHovered = hoveredGap.value === key;

  const base = 'min-w-44 px-3 py-1 mx-1 my-1 inline-flex items-center justify-center align-middle rounded-lg border-2 text-sm sm:text-base transition-all duration-200 select-none';

  const hoverClass = isHovered
    ? 'scale-[1.03] ring-2 ring-white/40 bg-surface/80'
    : 'hover:border-text-muted/70';

  if (status === 'correct') {
    return `${base} border-solid border-success bg-success/15 text-success font-semibold not-italic shadow-sm shadow-success/20`;
  }
  if (status === 'partial') {
    return `${base} border-solid border-warning bg-warning/15 text-warning font-semibold not-italic shadow-sm shadow-warning/20`;
  }
  if (status === 'error') {
    return `${base} border-solid border-error bg-error/15 text-error font-semibold not-italic shadow-sm shadow-error/20`;
  }

  if (hasSelection) {
    return `${base} ${hoverClass} border-solid border-text-muted/60 bg-surface/65 text-text font-medium not-italic shadow-xs`;
  }

  return `${base} ${hoverClass} border-dashed border-text-muted/45 bg-surface/25 text-text-muted italic font-normal`;
}

function handleDragOver(key: GapKey) {
  hoveredGap.value = key;
}

function handleDragLeave(key: GapKey) {
  if (hoveredGap.value === key) {
    hoveredGap.value = null;
  }
}

function handleDrop(key: GapKey) {
  hoveredGap.value = null;
  emit('dropGap', key);
}

</script>

<template>
  <p class="leading-loose text-base sm:text-lg text-text">
    <template v-for="(part, index) in parts" :key="index">
      <span
        v-if="getGapKey(part)"
        :class="getGapClasses(getGapKey(part)!)"
        @dragover.prevent="handleDragOver(getGapKey(part)!)"
        @dragleave="handleDragLeave(getGapKey(part)!)"
        @drop.prevent="handleDrop(getGapKey(part)!)"
      >
        {{ selections[getGapKey(part)!] ?? 'arrastra aquí' }}
      </span>
      <span v-else>
        {{ part }}
      </span>
    </template>
  </p>
</template>
<style scoped></style>

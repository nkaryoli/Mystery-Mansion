<script lang="ts" setup>
import type { GapStatus } from '@/composables/useEscapeGame';
import type { GapErrors, GapKey, GapSelections } from '@/types/game';
import { computed } from 'vue';


interface Props {
  text: string;
  selections: GapSelections;
  gapErrors?: GapErrors;
  gapStatuses?: Record<GapKey, GapStatus>;
}

const props = defineProps<Props>();

const emit = defineEmits<{ dropGap: [targetGap: GapKey]}>();

const parts = computed(() => {
  return props.text.split(/(\[g1\]|\[g2\]|\[g3\])/);
});

function getGapClasses(key: GapKey): string {
  const status = props.gapStatuses?.[key] ?? (props.gapErrors?.[key] ? 'error' : 'idle');

  if (status === 'correct') {
    return 'border-success bg-success/10 text-success';
  }
  if (status === 'partial') {
    return 'border-warning bg-warning/15 text-warning';
  }
  if (status === 'error') {
    return 'border-error bg-error/15 text-error';
  }
  return 'border-text-muted/40';
}

</script>

<template>
  <span v-for="part in parts" class="">
    <span
      v-if="part === '[g1]'"
      class="border p-2 inline-block mx-1 my-1 rounded-lg"
      :class="getGapClasses('g1')"
      @dragover.prevent=""
      @drop.prevent="emit('dropGap', 'g1')"
    >
      {{ selections.g1 ? selections.g1 : 'suelta aquí' }}
    </span>
    <span
      v-else-if="part === '[g2]'"
      class="border p-2 inline-block mx-1 my-1 rounded-lg"
      :class="getGapClasses('g2')"
      @dragover.prevent=""
      @drop.prevent="emit('dropGap', 'g2')"
    >
      {{ selections.g2 ? selections.g2 : 'suelta aquí' }}
    </span>
    <span
      v-else-if="part === '[g3]'"
      class="border p-2 inline-block mx-1 my-1 rounded-lg"
      :class="getGapClasses('g3')"
      @dragover.prevent=""
      @drop.prevent="emit('dropGap', 'g3')"
    >
      {{ selections.g3 ? selections.g3 : 'suelta aquí' }}
    </span>
    <span v-else>
      {{ part }}
    </span>
  </span>
</template>
<style scoped></style>

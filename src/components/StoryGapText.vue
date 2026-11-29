<script lang="ts" setup>
import type { GapErrors, GapKey, GapSelections } from '@/types/game';
import { computed } from 'vue';


interface Props {
  text: string;
  selections: GapSelections;
  gapErrors?: GapErrors;
}

const props = defineProps<Props>();

const emit = defineEmits<{ dropGap: [targetGap: GapKey]}>();

const parts = computed(() => {
  return props.text.split(/(\[g1\]|\[g2\]|\[g3\])/);
});

</script>

<template>
  <span v-for="part in parts" class="">
    <span
      v-if="part === '[g1]'"
      class="border border-text-muted/40 p-2 inline-block my-1 rounded-lg"
      :class="gapErrors?.g1 ? 'border-error bg-error/15 text-error' : 'border-text-muted/40'"
      @dragover.prevent=""
      @drop.prevent="emit('dropGap', 'g1')"
    >
      {{ selections.g1 ? selections.g1 : 'suelta aquí' }}
    </span>
    <span
      v-else-if="part === '[g2]'"
      class="border border-text-muted/40 p-2 inline-block my-1 rounded-lg"
      :class="gapErrors?.g2 ? 'border-error bg-error/15 text-error' : 'border-text-muted/40'"
      @dragover.prevent=""
      @drop.prevent="emit('dropGap', 'g2')"
    >
      {{ selections.g2 ? selections.g2 : 'suelta aquí' }}
    </span>
    <span
      v-else-if="part === '[g3]'"
      class="border border-text-muted/40 p-2 inline-block my-1 rounded-lg"
      :class="gapErrors?.g3 ? 'border-error bg-error/15 text-error' : 'border-text-muted/40'"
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

<script lang="ts" setup>
import ButtonComponent from '@/components/ButtonComponent.vue';
interface Props {
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
});

const digits = defineModel<number[]>({ default: () => [0, 0, 0] });

function stepDigit(index: number, delta: number) {
  if (props.disabled) return;
  const current = digits.value[index] ?? 0;
  const updated = [...digits.value];
  updated[index] = (current + delta + 10) % 10;
  digits.value = updated;
}
</script>

<template>
  <div class="flex justify-center gap-4 py-2">
    <div
      v-for="(digit, idx) in digits"
      :key="idx"
      class="w-20 overflow-hidden flex flex-col items-center gap-2 rounded-xl border border-text-muted/20 bg-black/35"
    >
      <ButtonComponent
        variant="secondary"
        :disabled="disabled"
        :aria-label="`Subir dígito ${idx + 1}`"
         class="w-full hover:translate-y-0 rounded-b-none rounded-xl"
        @click="stepDigit(idx, 1)"
      >
        ▲
      </ButtonComponent>
      <span class="font-mono text-3xl font-bold text-accent py-2">
        {{ digit }}
      </span>
      <ButtonComponent
        variant="secondary"
        :disabled="disabled"
        :aria-label="`Bajar dígito ${idx + 1}`"
        class="w-full hover:translate-y-0 rounded-t-none rounded-xl"

        @click="stepDigit(idx, -1)"
      >
        ▼
      </ButtonComponent>
    </div>
  </div>
</template>

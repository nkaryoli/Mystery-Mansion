<script lang="ts" setup>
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
      class="flex flex-col items-center gap-2 rounded-xl border border-text-muted/20 bg-black/35 px-4 py-3"
    >
      <button
        type="button"
        :disabled="disabled"
        :aria-label="`Subir dígito ${idx + 1}`"
        class="cursor-pointer rounded px-2 py-0.5 text-sm text-text-muted transition hover:bg-white/10 hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
        @click="stepDigit(idx, 1)"
      >
        ▲
      </button>
      <span class="font-mono text-3xl font-bold text-accent">
        {{ digit }}
      </span>
      <button
        type="button"
        :disabled="disabled"
        :aria-label="`Bajar dígito ${idx + 1}`"
        class="cursor-pointer rounded px-2 py-0.5 text-sm text-text-muted transition hover:bg-white/10 hover:text-text disabled:cursor-not-allowed disabled:opacity-40"
        @click="stepDigit(idx, -1)"
      >
        ▼
      </button>
    </div>
  </div>
</template>

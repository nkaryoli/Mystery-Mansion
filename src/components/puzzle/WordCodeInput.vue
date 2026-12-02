<script lang="ts" setup>
interface Props {
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  maxLength?: number;
}

withDefaults(defineProps<Props>(), {
  disabled: false,
  label: 'Introduce la palabra clave',
  placeholder: 'Escribe aquí...',
  maxLength: 12,
});

const emit = defineEmits<{
  submit: [];
}>();

const word = defineModel<string>({ default: '' });
</script>

<template>
  <div class="space-y-2">
    <label class="block text-xs uppercase tracking-wider text-text-muted">
      {{ label }}
    </label>
    <input
      v-model="word"
      type="text"
      :maxlength="maxLength"
      :disabled="disabled"
      :placeholder="placeholder"
      class="w-full rounded-xl border border-text-muted/25 bg-black/45 px-4 py-3 text-center font-mono text-xl uppercase tracking-[0.25em] text-text placeholder:text-text-muted/40 focus:border-accent focus:outline-none disabled:opacity-60"
      @keydown.enter.prevent="emit('submit')"
    />
  </div>
</template>

<script lang="ts" setup>
import { onUnmounted, watch } from 'vue';

interface Props {
  open: boolean;
  title?: string;
  eyebrow?: string;
  closeOnBackdrop?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  eyebrow: '',
  closeOnBackdrop: false,
});

const emit = defineEmits<{
  close: [];
}>();

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open) {
    emit('close');
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeydown);
    } else {
      window.removeEventListener('keydown', handleKeydown);
    }
  },
  { immediate: true },
);

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <Transition name="overlay-fade">
    <div
      v-if="open"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#090b10]/90 p-4 backdrop-blur-xs"
      @click.self="closeOnBackdrop && emit('close')"
    >
      <div
        class="animate-reveal-up relative w-full max-w-lg space-y-6 rounded-2xl border border-accent/35 bg-surface/95 p-6 text-text shadow-2xl"
      >
        <header class="flex items-start justify-between gap-4">
          <slot name="header">
            <div class="space-y-1">
              <p v-if="eyebrow" class="text-xs uppercase tracking-[0.22em] text-accent/85">
                {{ eyebrow }}
              </p>
              <h2 v-if="title" class="font-display text-2xl font-bold text-text">
                {{ title }}
              </h2>
            </div>
          </slot>

          <button
            type="button"
            aria-label="Cerrar modal"
            class="cursor-pointer rounded-lg border border-text-muted/25 px-2.5 py-1 text-sm text-text-muted transition hover:border-text/50 hover:text-text"
            @click="emit('close')"
          >
            ✕
          </button>
        </header>

        <slot />

        <footer v-if="$slots.footer" class="flex items-center justify-end gap-3 pt-2">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Transition>
</template>

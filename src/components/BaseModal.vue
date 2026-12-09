<script lang="ts" setup>

interface Props {
  open: boolean;
  title?: string;
  eyebrow?: string;
}

withDefaults(defineProps<Props>(), {
  title: '',
  eyebrow: '',
});

</script>

<template>
  <Transition name="overlay-fade">
    <div
      v-if="open"
      role="dialog"
      aria-modal="true"
      class="fixed inset-0 z-50 flex items-center justify-center bg-[#090b10]/90 p-4 backdrop-blur-xs"
    >
      <div
        class="animate-reveal-up relative w-full max-w-3xl space-y-6 rounded-2xl border-16 border-double border-accent/35 bg-surface/95 p-9 text-text shadow-2xl"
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
        </header>

        <slot />

        <footer v-if="$slots.footer" class="flex items-center justify-end gap-3 pt-2">
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Transition>
</template>

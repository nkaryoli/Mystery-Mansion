<script lang="ts" setup>
interface Props {
  hint: string;
  label?: string;
}

withDefaults(defineProps<Props>(), {
  label: 'Pista',
});

const open = defineModel<boolean>('open', { default: false });
</script>

<template>
  <div class="rounded-xl border border-text-muted/15 bg-black/30 p-3.5">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs uppercase tracking-wider text-text-muted">{{ label }}</span>
      <button
        type="button"
        class="cursor-pointer text-xs font-medium text-accent underline-offset-4 hover:underline"
        @click="open = !open"
      >
        {{ open ? 'Ocultar pista' : 'Mostrar pista' }}
      </button>
    </div>
    <Transition name="gap-text">
      <p v-if="open" class="mt-2 text-sm italic text-text/90">
        “{{ hint }}”
      </p>
    </Transition>
  </div>
</template>

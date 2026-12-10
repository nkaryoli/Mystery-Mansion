<script lang="ts" setup>
interface Props {
  hint: string;
  label?: string;
}

withDefaults(defineProps<Props>(), {
  label: 'Pista',
});
</script>

<template>
  <div class="w-full md:max-w-56 rounded-xl border border-accent/15 bg-bg p-3.5">
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs uppercase tracking-wider text-accent/80">{{ label }}</span>
    </div>
    <p class="mt-2 text-sm italic text-text/90">
      “{{ hint }}”
    </p>
  </div>
</template>

<script setup lang="ts">
import ButtonComponent from '@/components/ButtonComponent.vue';

interface Props {
  title?: string;
  subtitle?: string;
  introText?: string;
  rules?: readonly string[];
  ctaLabel?: string;
}

withDefaults(defineProps<Props>(), {
  title: 'Mansión Blackwood',
  subtitle: 'Escape Room Interactivo',
  introText:
    'Has quedado atrapado en el interior de la mansión. Explora cada sala, completa el text arrastrando las opciones correctas a cada hueco y resuelve los enigmas para escapar.',
  rules: () => [
    'Arrastra cada opción desde el banco hacia el hueco correspondiente del text.',
    'Pulsa Confirmar para validar los huecos; los fallos se marcarán en rojo y puedes usar Limpiar para reiniciar la selección.',
    'Resuelve el puzzle de cada habitación para desbloquear el avance hacia la siguiente sala.',
    'Tus decisiones influyen en el desarrollo de la partida y determinan el final que obtendrás.',
  ],
  ctaLabel: 'Comenzar partida',
});

const emit = defineEmits<{
  start: [];
}>();
</script>

<template>
  <section class="mx-auto w-full max-w-4xl rounded-2xl border border-text-muted/10 bg-surface/30 p-6 text-text shadow-2xl backdrop-blur-xs sm:p-10"
  >
    <header class="mb-6 border-b border-text-muted/15 pb-5 text-center">
      <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-acento">
        {{ subtitle }}
      </p>
      <h1 class="font-display text-3xl font-bold tracking-wide text-text sm:text-5xl">
        {{ title }}
      </h1>
    </header>

    <p class="mb-8 text-base leading-relaxed text-text/90 sm:text-lg">
      {{ introText }}
    </p>

    <div class="mb-8 rounded-xl border border-text-muted/10 bg-surface-high/20 p-5 sm:p-6">
      <h2 class="mb-4 font-display text-lg font-semibold uppercase tracking-wider text-acento">
        Reglas del juego
      </h2>

      <ul class="space-y-3 text-sm leading-relaxed text-text-muted sm:text-base">
        <li
          v-for="(rule, index) in rules"
          :key="index"
          class="flex items-start gap-3"
        >
          <span
            class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-acento/50 bg-acento/15 text-xs font-semibold text-acento"
          >
            {{ index + 1 }}
          </span>
          <span class="text-text/90">{{ rule }}</span>
        </li>
      </ul>
    </div>

    <div class="flex justify-center">
      <ButtonComponent variant="primary" size="lg" @click="emit('start')">
        {{ ctaLabel }}
      </ButtonComponent>
    </div>
  </section>
</template>

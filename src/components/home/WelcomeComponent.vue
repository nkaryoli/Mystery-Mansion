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
  <section
    class="animate-reveal-up mx-auto w-full max-w-4xl rounded-2xl border border-text-muted/15 bg-surface/40 p-6 text-text shadow-2xl backdrop-blur-sm transition-shadow duration-500 hover:shadow-accent/10 sm:p-10"
  >
    <header class="animate-reveal-up mb-6 border-b border-text-muted/15 pb-5 text-center" style="--stagger: 1">
      <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        {{ subtitle }}
      </p>
      <h1 class="font-display text-3xl font-bold tracking-wide text-text sm:text-5xl">
        {{ title }}
      </h1>
    </header>

    <p class="animate-reveal-up mb-8 text-base leading-relaxed text-text/90 sm:text-lg" style="--stagger: 2">
      {{ introText }}
    </p>

    <div class="animate-reveal-up mb-8 rounded-xl border border-text-muted/10 bg-surface-high/25 p-5 sm:p-6" style="--stagger: 3">
      <h2 class="mb-4 font-display text-lg font-semibold uppercase tracking-wider text-accent">
        Reglas del juego
      </h2>

      <ul class="space-y-3 text-sm leading-relaxed text-text-muted sm:text-base">
        <li
          v-for="(rule, index) in rules"
          :key="index"
          class="animate-reveal-up group flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
          :style="{ '--stagger': index + 4 }"
        >
          <span
            class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/15 text-xs font-semibold text-accent transition-transform duration-200 group-hover:scale-110"
          >
            {{ index + 1 }}
          </span>
          <span class="text-text/90 transition-colors duration-200 group-hover:text-text">{{ rule }}</span>
        </li>
      </ul>
    </div>

    <div class="animate-reveal-up flex justify-center" style="--stagger: 8">
      <ButtonComponent variant="primary" size="lg" @click="emit('start')">
        {{ ctaLabel }}
      </ButtonComponent>
    </div>
  </section>
</template>

<script setup lang="ts">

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
  rules: () => [
    'Arrastra cada opción desde el banco hacia el hueco correspondiente del texto (si cambias una pieza tras confirmar, tendrás que volver a validar).',
    'Pulsa Confirmar para comprobar tus elecciones; los fallos se marcarán y puedes usar Limpiar para vaciar los huecos cuando quieras.',
    'Al acertar los tres huecos, se desbloquea el mecanismo de la sala: ábrelo y usa su pista para resolver el código, los símbolos o la palabra clave.',
    'Tus decisiones alteran el rumbo —incluida la ruta de la segunda sala— y determinan cuál de los tres finales alcanzas.',
    'Al pulsar Confirmar, los huecos se colorean: verde si toda la combinación es válida, amarillo si esa pieza encaja en alguna ruta posible pero el conjunto no cierra, y rojo si no encaja. Hay distintas combinaciones y rutas que cambian la historia y el final.',
  ],
});

</script>

<template>
  <section class="w-full min-h-[70vh] flex flex-col items-center gap-3">
    <div class="animate-reveal-up mb-8 rounded-xl border-6 border-double border-accent/25 bg-black/25 p-5 backdrop-blur-xs sm:p-10" style="--stagger: 3">
      <h2 class="mb-4 font-display text-lg font-semibold uppercase tracking-wider text-accent">
        Reglas del juego
      </h2>
      <ul class="space-y-3 text-sm leading-relaxed text-text-muted sm:text-base">
        <li v-for="(rule, index) in rules" :key="index"
          class="animate-reveal-up group flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
          :style="{ '--stagger': index + 4 }">
          <span
            class="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-accent/50 bg-accent/15 text-xs font-semibold text-accent transition-transform duration-200 group-hover:scale-110">
            {{ index + 1 }}
          </span>
          <span class="text-text/90 transition-colors duration-200 group-hover:text-text">{{ rule }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
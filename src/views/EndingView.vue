<script lang="ts" setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import AmbientBackdrop from '@/components/AmbientBackdrop.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { useGameAudio } from '@/composables/useGameAudio';
import { navigateWithinApp } from '@/router/navigation';

const router = useRouter();
const { selectedEnding, currentEndingData, resetGame, syncEndingAmbient } = useEscapeGame();
const { isReloadPaused, resumeAfterReload } = useGameAudio();

function handleResume() {
  resumeAfterReload(syncEndingAmbient);
}
onMounted(() => {
  if (!selectedEnding.value) {
    void navigateWithinApp(() => router.replace('/'));
    return;
  }
});

function playAgain() {
  resetGame();
  void navigateWithinApp(() => router.push('/'));
}
</script>

<template>
  <div class="relative min-h-screen w-full overflow-hidden">
    <section class="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#0b0d12] p-4">
      <AmbientBackdrop :image="currentEndingData.image" />

      <div
        class="animate-reveal-up relative z-10 mx-auto w-full max-w-3xl space-y-6 rounded-2xl border border-text-muted/15 bg-surface/45 p-6 text-text shadow-2xl backdrop-blur-sm sm:p-10"
      >
        <p class="animate-reveal-up text-sm uppercase tracking-widest text-accent" style="--stagger: 1">
          Escape completado
        </p>
        <h1 class="animate-reveal-up font-display text-4xl font-bold" style="--stagger: 2">
          {{ currentEndingData.title }}
        </h1>
        <p class="animate-reveal-up text-lg leading-relaxed text-text/90" style="--stagger: 3">
          {{ currentEndingData.text }}
        </p>
        <div class="animate-reveal-up flex justify-end pt-4" style="--stagger: 4">
          <ButtonComponent variant="primary" @click="playAgain">
            Volver a jugar
          </ButtonComponent>
        </div>
      </div>
    </section>

    <Transition name="overlay-fade">
      <div
        v-if="isReloadPaused"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs"
      >
        <p class="animate-reveal-up text-xs uppercase tracking-[0.25em] text-text-muted" style="--stagger: 0">
          Partida en pausa
        </p>
        <h2 class="animate-reveal-up font-display text-3xl font-bold sm:text-4xl" style="--stagger: 1">
          Sesión recargada
        </h2>
        <div class="animate-reveal-up" style="--stagger: 2">
          <ButtonComponent variant="primary" @click="handleResume">
            Reanudar
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play preview-icon"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>
          </ButtonComponent>
        </div>
      </div>
    </Transition>
  </div>
</template>

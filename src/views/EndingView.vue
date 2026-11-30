<script lang="ts" setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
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
  <section
    class="min-h-screen w-full flex flex-col items-center justify-center room-bg bg-[#0b0d12]"
    :style="{ backgroundImage: `url(${currentEndingData.image})` }"
  >
    <div class="mx-auto w-full max-w-3xl sm:p-10 space-y-6 rounded-2xl border border-text-muted/10 bg-surface/40 p-6 text-text shadow-2xl backdrop-blur-xs">
      <p class="text-sm uppercase tracking-widest text-text-muted">
        Escape completado
      </p>
      <h1 class="font-display text-4xl font-bold">
        {{ currentEndingData.title }}
      </h1>
      <p class="text-lg leading-relaxed">
        {{ currentEndingData.text }}
      </p>
      <div class="flex justify-end pt-4">
        <ButtonComponent variant="primary" @click="playAgain">
          Volver a jugar
        </ButtonComponent>
      </div>
    </div>
  </section>
  <div
    v-if="isReloadPaused"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs"
  >
    <p class="text-xs uppercase tracking-[0.25em] text-text-muted">
      Partida en pausa
    </p>
    <h2 class="font-display text-3xl sm:text-4xl font-bold">
      Sesión recargada
    </h2>
    <ButtonComponent variant="primary" @click="handleResume">
      Reanudar
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play preview-icon"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>
    </ButtonComponent>
  </div>
</template>

<style scoped>
.room-bg {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
</style>

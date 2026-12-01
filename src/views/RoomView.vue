<script lang="ts" setup>
import ButtonComponent from '@/components/ButtonComponent.vue';
import OptionBank from '@/components/OptionBank.vue';
import StoryGapText from '@/components/StoryGapText.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { useGameAudio } from '@/composables/useGameAudio';
import router from '@/router';
import { navigateWithinApp } from '@/router/navigation';

const { currentRoomData, gapErrors, gapStatuses, confirmSelections, onDragStart, onDrop, isPuzzleSolved, clearSelections, selections, goToNextRoom, syncRoomAmbient, resetGame } = useEscapeGame();
const { isReloadPaused, resumeAfterReload } = useGameAudio();

function handleResume() {
  resumeAfterReload(syncRoomAmbient);
}

function goToHome() {
  resetGame();
  void navigateWithinApp(() => router.push('/'));
}

</script>
<template>
  <section class="min-h-screen w-full flex flex-col items-center justify-center gap-6 p-6 pt-20 room-bg" :style="{ backgroundImage: `url(${currentRoomData.image})` }">
    <h1 class="font-display text-4xl text-center text-accent font-bold">{{ currentRoomData.title }}</h1>
    <div class="mx-auto w-full max-w-4xl sm:p-6 space-y-6 rounded-xl border border-text-muted/10 bg-surface/40 p-3 text-text shadow-xl shadow-accent/15 backdrop-blur-sm">

      <StoryGapText
        :text="currentRoomData.text"
        :selections="selections"
        :gap-errors="gapErrors"
        :gap-statuses="gapStatuses"
        @drop-gap="onDrop"
      />
    </div>
    <div class="w-full max-w-4xl space-y-3 text-text">
      <p class="text-lg text-center">Opciones disponibles</p>
      <OptionBank :options="currentRoomData.options" @drag-start="onDragStart" />
    </div>
    <div class="absolute bottom-0 right-0 p-3 z-50 w-full max-w-4xl flex gap-6 justify-end">
      <ButtonComponent variant="secondary" @click="clearSelections">
        Limpiar
      </ButtonComponent>
      <ButtonComponent variant="primary" @click="confirmSelections">
        Confirmar
      </ButtonComponent>
    </div>
    <div class="absolute top-0 right-0 w-full flex justify-between p-3">
      <ButtonComponent variant="secondary" @click="goToHome">
        Home
      </ButtonComponent>
      <ButtonComponent variant="success" :disabled="!isPuzzleSolved" @click="goToNextRoom">
        Siguiente
      </ButtonComponent>
    </div>
  </section>
  <div
    v-if="isReloadPaused"
    class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs"
  >
    <p class="text-2xl uppercase tracking-[0.25em] text-text-muted">
      Partida pausada
    </p>
    <ButtonComponent variant="primary" @click="handleResume">
      Reanudar <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play preview-icon"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>
    </ButtonComponent>
  </div>
</template>
<style scoped>
.room-bg {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  background-color: #0b0d12;
}
</style>

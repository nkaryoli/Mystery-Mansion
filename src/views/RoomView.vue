<script lang="ts" setup>
import AmbientBackdrop from '@/components/AmbientBackdrop.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import OptionBank from '@/components/OptionBank.vue';
import StoryGapText from '@/components/StoryGapText.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { useGameAudio } from '@/composables/useGameAudio';
import router from '@/router';
import { navigateWithinApp } from '@/router/navigation';
import PuzzleModal from '@/components/PuzzleModal.vue';

const {
  currentRoom,
  currentRoomData,
  gapErrors,
  gapStatuses,
  confirmSelections,
  onDragStart,
  onDrop,
  areGapsSolved,
  clearSelections,
  selections,
  goToNextRoom,
  syncRoomAmbient,
  resetGame,
  isLockSolved,
  lockError,
  canAdvance,
  isPuzzleModalOpen,
  closePuzzleModal,
  clearLockError,
  submitPuzzleAnswer,
} = useEscapeGame();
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
  <div class="relative min-h-screen w-full overflow-hidden">
    <section class="relative flex min-h-screen w-full flex-col items-center justify-center gap-6 p-6 pb-20 pt-20">
      <AmbientBackdrop :image="currentRoomData.image" />

      <Transition name="room-switch" mode="out-in">
        <div :key="currentRoom" class="relative z-10 flex w-full max-w-4xl flex-col items-center gap-6">
          <h1 class="animate-reveal-up text-center font-display text-4xl font-bold text-accent" style="--stagger: 0">
            {{ currentRoomData.title }}
          </h1>

          <div
            class="animate-reveal-up mx-auto w-full space-y-6 rounded-xl border bg-surface/45 p-3 text-text shadow-xl backdrop-blur-sm transition-all duration-500 sm:p-6"
            :class="
              areGapsSolved
                ? 'border-valid/50 shadow-valid/20'
                : 'border-text-muted/15 shadow-accent/15'
            "
            style="--stagger: 1"
          >
            <StoryGapText
              :text="currentRoomData.text"
              :selections="selections"
              :gap-errors="gapErrors"
              :gap-statuses="gapStatuses"
              @drop-gap="onDrop"
            />
          </div>

          <div class="animate-reveal-up w-full space-y-3 text-text" style="--stagger: 2">
            <p class="text-center text-lg text-text/90">Opciones disponibles</p>
            <OptionBank :options="currentRoomData.options" @drag-start="onDragStart" />
          </div>
        </div>
      </Transition>

      <div class="absolute bottom-0 right-0 z-20 flex w-full max-w-4xl justify-end gap-6 p-3">
        <ButtonComponent variant="secondary" @click="clearSelections">
          Limpiar
        </ButtonComponent>
        <ButtonComponent variant="primary" @click="confirmSelections">
          Confirmar
        </ButtonComponent>
      </div>

      <div class="absolute top-0 right-0 z-20 flex w-full justify-between p-3">
        <ButtonComponent variant="secondary" @click="goToHome">
          Home
        </ButtonComponent>
        <ButtonComponent
          variant="success"
          :disabled="!canAdvance"
          :class="{ 'animate-unlock-pulse': canAdvance }"
          @click="goToNextRoom"
        >
          Siguiente
        </ButtonComponent>
      </div>
    </section>

    <Transition name="overlay-fade">
      <div
        v-if="isReloadPaused"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs"
      >
        <p class="animate-reveal-up text-2xl uppercase tracking-[0.25em] text-text-muted" style="--stagger: 0">
          Partida pausada
        </p>
        <div class="animate-reveal-up" style="--stagger: 1">
          <ButtonComponent variant="primary" @click="handleResume">
            Reanudar
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play preview-icon"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg>
          </ButtonComponent>
        </div>
      </div>
    </Transition>
    <PuzzleModal
      :open="isPuzzleModalOpen"
      :puzzle="currentRoomData.puzzle"
      :solved="isLockSolved"
      :error="lockError"
      @close="closePuzzleModal"
      @clear-error="clearLockError"
      @submit="submitPuzzleAnswer"
    />
  </div>
</template>

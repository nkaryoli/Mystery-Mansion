<script lang="ts" setup>
import ButtonComponent from '@/components/ButtonComponent.vue';
import OptionBank from '@/components/OptionBank.vue';
import StoryGapText from '@/components/StoryGapText.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';

const { currentRoomData, gapErrors, gapStatuses, confirmSelections, onDragStart, onDrop, isPuzzleSolved, clearSelections, selections, goToNextRoom } = useEscapeGame();

</script>
<template>
  <section class="min-h-screen w-full flex flex-col items-center justify-center gap-6 room-bg" :style="{ backgroundImage: `url(${currentRoomData.image})` }">
    <h1 class="font-display text-4xl text-accent font-bold mb-9">{{ currentRoomData.title }}</h1>
    <div class="mx-auto w-full max-w-4xl sm:p-10 space-y-6 rounded-2xl border border-text-muted/0 bg-surface/40 p-6 text-text shadow-xl shadow-accent/15 backdrop-blur-sm">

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
    <div class="w-full max-w-4xl flex gap-6 justify-end">
      <ButtonComponent variant="secondary" @click="clearSelections">
        Limpiar
      </ButtonComponent>
      <ButtonComponent variant="primary" @click="confirmSelections">
        Confirmar
      </ButtonComponent>
    </div>
    <div class="absolute bottom-9 right-9">
    <ButtonComponent variant="success" :disabled="!isPuzzleSolved" @click="goToNextRoom">
      Siguiente
    </ButtonComponent></div>
  </section>
</template>
<style scoped>
.room-bg {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  background-color: #0b0d12;
}
</style>

<script lang="ts" setup>
import { useRouter } from 'vue-router';
import WelcomeComponent from '@/components/home/WelcomeComponent.vue';
import { useGameAudio } from '@/composables/useGameAudio';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { navigateWithinApp } from '@/router/navigation';

const router: ReturnType<typeof useRouter> = useRouter();
const { hasEnteredAtmosphere, markAtmosphereEntered, setAmbientTrack, playSfx } = useGameAudio();
const { resetGame } = useEscapeGame();

const HOME_TRACK = '/sounds/home.wav';

function enterAtmosphere() {
  markAtmosphereEntered();
  setAmbientTrack(HOME_TRACK, 0.25);
}

const handleStart = (): void => {
  resetGame();
  void navigateWithinApp(() => router.push('/room'));
  setAmbientTrack('/sounds/lobby.wav', 0.5);
  setTimeout(() => {
    playSfx('door', 0.88);
  }, 3000);
};
</script>
<template>
  <div v-if="!hasEnteredAtmosphere" class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs">
    <p class="text-xs uppercase tracking-[0.25em] text-text-muted">
      Experiencia con sonido
    </p>
    <h1 class="font-display text-3xl sm:text-5xl font-bold">
      Entra en la partida
    </h1>
    <ButtonComponent variant="primary" @click="enterAtmosphere">
      Entrar y activar sonido
    </ButtonComponent>
  </div>
  <section class="min-h-screen w-full home-bg flex flex-col items-center justify-center">
    <WelcomeComponent @start="handleStart" />
  </section>
</template>
<style scoped>
.home-bg {
  background-image: url('/src/assets/images/home.jpg');
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
</style>

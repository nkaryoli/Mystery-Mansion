<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AmbientBackdrop from '@/components/AmbientBackdrop.vue';
import WelcomeComponent from '@/components/home/WelcomeComponent.vue';
import { useGameAudio } from '@/composables/useGameAudio';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { navigateWithinApp } from '@/router/navigation';
import homeImage from '@/assets/images/home.jpg';

const router: ReturnType<typeof useRouter> = useRouter();
const { hasEnteredAtmosphere, markAtmosphereEntered, setAmbientTrack, playSfx, clearReloadPause } = useGameAudio();
const { resetGame } = useEscapeGame();
const isWelcomeVisible = ref(hasEnteredAtmosphere.value);

const HOME_TRACK = '/sounds/home.wav';
const HOME_IMAGE = homeImage;

function enterAtmosphere() {
  clearReloadPause();
  markAtmosphereEntered();
  setAmbientTrack(HOME_TRACK, 0.25);
}

function showWelcomeAfterOverlay() {
  isWelcomeVisible.value = true;
}

const handleStart = (): void => {
  resetGame();
  void navigateWithinApp(() => router.push('/room'));
  setAmbientTrack('/sounds/lobby.wav', 1);
  setTimeout(() => {
    playSfx('door', 0.88);
  }, 2000);
  setTimeout(() => {
    playSfx('doorClose', 1);
  }, 4500);
};
</script>
<template>
  <div class="relative min-h-screen w-full overflow-hidden">
    <Transition name="overlay-fade" @after-leave="showWelcomeAfterOverlay">
      <div
        v-if="!hasEnteredAtmosphere"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs"
      >
        <p class="animate-reveal-up text-xs uppercase tracking-[0.25em] text-text-muted" style="--stagger: 0">
          Experiencia con sonido
        </p>
        <h1 class="animate-reveal-up font-display text-3xl font-bold sm:text-5xl" style="--stagger: 1">
          Entra en la partida
        </h1>
        <div class="animate-reveal-up" style="--stagger: 2">
          <ButtonComponent variant="primary" @click="enterAtmosphere">
            Entrar
          </ButtonComponent>
        </div>
      </div>
    </Transition>

    <section class="relative flex min-h-screen w-full flex-col items-center justify-center p-4">
      <AmbientBackdrop :image="HOME_IMAGE" />
      <div v-if="isWelcomeVisible" class="relative z-10 w-full">
        <WelcomeComponent @start="handleStart" />
      </div>
    </section>
  </div>
</template>

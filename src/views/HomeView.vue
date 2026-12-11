<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import AmbientBackdrop from '@/components/AmbientBackdrop.vue';
import IntroArrival from '@/components/home/IntroArrival.vue';
import IntroTrap from '@/components/home/IntroTrap.vue';
import IntroRules from '@/components/home/IntroRules.vue';
import { useGameAudio } from '@/composables/useGameAudio';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';
import { navigateWithinApp } from '@/router/navigation';
import homeImage from '@/assets/images/intro-rules.png';
import introArrivalImage from '@/assets/images/intro-arrival.png';
import introTrapImage from '@/assets/images/intro-trap.png';

type IntroStep = 1 | 2 | 3;

const router: ReturnType<typeof useRouter> = useRouter();
const { hasEnteredAtmosphere, markAtmosphereEntered, setAmbientTrack, playSfx, clearReloadPause } = useGameAudio();
const { resetGame } = useEscapeGame();

const isIntroVisible = ref(hasEnteredAtmosphere.value);
const currentStep = ref<IntroStep>(1);

const HOME_TRACK = '/sounds/home.wav';

const STEP_BACKGROUNDS: Record<IntroStep, string> = {
  1: introArrivalImage,
  2: introTrapImage,
  3: homeImage,
};

const currentBackground = computed(() => STEP_BACKGROUNDS[currentStep.value]);

function enterAtmosphere() {
  clearReloadPause();
  markAtmosphereEntered();
  setAmbientTrack(HOME_TRACK, 0.25);
}

function showIntroAfterOverlay() {
  isIntroVisible.value = true;
}

function goToStep(step: IntroStep) {
  currentStep.value = step;
}

function goToNextStep() {
  if (currentStep.value === 1) {
    goToStep(2);
  } else if (currentStep.value === 2) {
    goToStep(3);
  }
}

function goToPreviousStep() {
  if (currentStep.value === 3) {
    goToStep(2);
  } else if (currentStep.value === 2) {
    goToStep(1);
  }
}

function skipIntro() {
  currentStep.value = 3;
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
    <Transition name="overlay-fade" @after-leave="showIntroAfterOverlay">
      <div v-if="!hasEnteredAtmosphere"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-[#0b0d12]/95 px-6 text-center text-text backdrop-blur-xs">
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

    <section class="relative flex min-h-screen w-full flex-col items-center justify-between p-4 pt-16">
      <AmbientBackdrop :image="currentBackground" />
      <header class="animate-reveal-up mb-6 border-b-2 border-text-muted/55 pb-5 text-center" style="--stagger: 1">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          Escape Room Interactivo
        </p>
        <h1 class="font-display text-3xl font-bold tracking-wide text-text sm:text-6xl">
          Mansión Blackwood
        </h1>
      </header>
      <div v-if="isIntroVisible" class="relative z-10 flex w-full max-w-5xl flex-col items-center">
        <div v-if="currentStep < 3" class="mb-3 flex w-full items-center justify-between px-1">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-text">
            Prólogo · {{ currentStep }} / 3
          </span>
          <button type="button"
            class="text-xs font-medium uppercase tracking-wider text-text transition hover:text-accent hover:cursor-pointer"
            @click="skipIntro">
            Saltar intro →
          </button>
        </div>

        <div class="w-full">
          <Transition name="room-switch" mode="out-in">
            <IntroArrival v-if="currentStep === 1" key="step-1" @next="goToStep(2)" />
            <IntroTrap v-else-if="currentStep === 2" key="step-2" @prev="goToStep(1)" @next="goToStep(3)" />
            <IntroRules v-else key="step-3" @prev="goToStep(2)" @start="handleStart" />
          </Transition>
        </div>
      </div>
      <div class="fixed bottom-0 p-3 animate-reveal-up w-full flex flex-wrap items-center justify-between gap-4 z-20" style="--stagger: 8">
        <ButtonComponent v-if="currentStep > 1" variant="secondary" @click="goToPreviousStep">
          Anterior
        </ButtonComponent>
        <div v-else></div>
        <ButtonComponent v-if="currentStep < 3" variant="primary" @click="goToNextStep">
          Continuar
        </ButtonComponent>
        <ButtonComponent v-else variant="primary" @click="handleStart">
          Continuar
        </ButtonComponent>
      </div>
    </section>
  </div>
</template>

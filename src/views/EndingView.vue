<script lang="ts" setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import ButtonComponent from '@/components/ButtonComponent.vue';
import { useEscapeGame } from '@/composables/useEscapeGame';

const router = useRouter();
const { selectedEnding, currentEndingData, resetGame } = useEscapeGame();


onMounted(() => {
  if (!selectedEnding.value) {
    router.replace('/');
  }
});

function playAgain() {
  resetGame();
  router.push('/');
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
</template>

<style scoped>
.room-bg {
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
</style>

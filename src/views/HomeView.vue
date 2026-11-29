<script lang="ts" setup>
import { useRouter } from 'vue-router';
import WelcomeComponent from '@/components/home/WelcomeComponent.vue';

const router: ReturnType<typeof useRouter> = useRouter();

const handleStart = (): void => {
  router.push('/room');
};
</script>
<template>
  <section class="min-h-screen w-full home-bg flex flex-col items-center justify-center" >
    <WelcomeComponent  @start="handleStart"/>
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

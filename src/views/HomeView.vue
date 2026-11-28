<script lang="ts" setup>
import WelcomeComponent from '@/components/home/WelcomeComponent.vue';

</script>
<template>
  <section class="min-h-screen w-full home-bg flex flex-col items-center justify-center" >
    <WelcomeComponent />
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

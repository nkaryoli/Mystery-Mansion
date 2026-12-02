<script setup lang="ts">
interface Props {
  image: string;
}

defineProps<Props>();

const motes = [
  { id: 1, left: '14%', top: '72%', size: '4px', duration: '11s', delay: '0s' },
  { id: 2, left: '28%', top: '80%', size: '3px', duration: '14s', delay: '2.5s' },
  { id: 3, left: '46%', top: '68%', size: '5px', duration: '12s', delay: '1.2s' },
  { id: 4, left: '63%', top: '76%', size: '3px', duration: '15s', delay: '4s' },
  { id: 5, left: '78%', top: '65%', size: '4px', duration: '10.5s', delay: '0.8s' },
  { id: 6, left: '88%', top: '82%', size: '3px', duration: '13s', delay: '3.2s' },
];
</script>

<template>
  <div class="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0b0d12] select-none">
    <Transition name="bg-crossfade" appear>
      <div
        :key="image"
        class="animate-ken-burns absolute inset-0 bg-cover bg-center"
        :style="{ backgroundImage: `url(${image})` }"
      />
    </Transition>

    <div
      class="absolute inset-0 bglinear-to-b from-[#0b0d12]/65 via-[#0b0d12]/35 to-[#0b0d12]/80"
    />

    <div
      class="animate-candle-breathe absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
    />

    <span
      v-for="mote in motes"
      :key="mote.id"
      class="ambient-mote absolute rounded-full bg-accent/40 blur-[0.5px]"
      :style="{
        left: mote.left,
        top: mote.top,
        width: mote.size,
        height: mote.size,
        '--mote-duration': mote.duration,
        '--mote-delay': mote.delay,
      }"
    />
  </div>
</template>

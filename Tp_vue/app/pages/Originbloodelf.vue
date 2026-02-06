<template>
  <div id="origin">
    <div id="title">
      Origine — Blood Elf
    </div>

    <div id="container">
      <div class="card">
        <h2 class="h2">Cinématique d’introduction</h2>
        <p class="p">
          Regarde l’intro Blood Elf (Burning Crusade).
        </p>

        <Video />
      </div>
    </div>
  </div>
</template>

<script setup>
// si Nuxt auto-import -> rien
// sinon : import Video from '~/components/Video.vue'
</script>

<style lang="scss" scoped>
#origin {
  @apply bg-gray-900 min-h-[calc(100vh-0px)];
}

/* même header que depuis le début */
#title {
  @apply text-yellow-400 px-4 sm:px-6 h-14 flex items-center justify-center;
  background: rgba(18, 18, 20, 0.95);
  backdrop-filter: blur(10px);
}

#container {
  @apply mx-auto max-w-5xl px-4 sm:px-6 py-10;
}

.card {
  @apply rounded-xl bg-gray-800 shadow p-6;
  @apply flex flex-col gap-4;
}

.h2 {
  @apply text-yellow-400 text-lg font-semibold;
}

.p {
  @apply text-gray-200 text-sm leading-relaxed;
}
</style>
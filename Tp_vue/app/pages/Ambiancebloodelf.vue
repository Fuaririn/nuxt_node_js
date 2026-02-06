<template>
  <div id="ambiance">
    <div id="title">
      Ambiance — Blood Elf
    </div>

    <div id="container">
      <div class="card">
        <h2 class="h2">Musique d’ambiance</h2>
        <p class="p">
          Lance l’audio pour te mettre dans l’ambiance des Blood Elves.
        </p>

        <Audio />

        <p class="hint">
          Astuce : tu peux laisser la page ouverte et naviguer ailleurs si ton site garde le son.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
// si Nuxt auto-import -> rien
// sinon : import Audio from '~/components/Audio.vue'
</script>

<style lang="scss" scoped>
#ambiance {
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

.hint {
  @apply text-xs text-gray-300;
}
</style>

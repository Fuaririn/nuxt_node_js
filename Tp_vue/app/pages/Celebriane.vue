
<template>
    <div v-if="getCharacterById" class="text">
        <h1>{{ getCharacterById('celebriane').name }}</h1>
        <img :src="getCharacterById('celebriane').Img" :alt="getCharacterById('celebriane').name" class="picture" />
        <p class="text">Faction : {{ getCharacterById('celebriane').faction }} | Classe : Chevalier de la mort</p>
    </div>

    <!-- <div v-else>
        <p>Personnage introuvable.</p>
    </div> -->
</template>

<script setup>
    import { useCharactersStore } from '@/stores/useCharacters.store'
    const CharactersStore = useCharactersStore()
    const { getCharacterById } = storeToRefs(CharactersStore)
</script>

<style>
/* Page container */
.text{
  /* Layout */
  @apply w-full px-4 py-10 flex flex-col items-center justify-center gap-6;

  /* Look */
  @apply bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-yellow-200;
}

/* Title */
.text h1{
  @apply text-3xl md:text-5xl font-extrabold tracking-wide text-yellow-300;
  @apply drop-shadow-[0_2px_14px_rgba(250,204,21,0.18)];
}

/* Image */
.picture{
  @apply w-56 h-56 md:w-[420px] md:h-[420px];
  @apply object-cover rounded-2xl;

  /* Frame / glow */
  @apply ring-2 ring-yellow-400/35 shadow-2xl shadow-black/50;
  @apply transition-transform duration-300 ease-out;
}

/* Nice hover (desktop) */
.picture:hover{
  @apply scale-[1.02] ring-yellow-300/60;
}

/* Faction text */
.text p{
  @apply text-lg md:text-xl font-semibold text-yellow-100/90;
}

/* Small spacing improvement for mobile */
@media (max-width: 768px) {
  .text{
    @apply gap-5;
  }
}
</style>
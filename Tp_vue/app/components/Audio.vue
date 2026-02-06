<template>
  <div id="audioWrap">
    <div id="audioCard">
        <Atome_audio />
    </div>

    <div class="meta">
      <Atome_badge />
      <span class="text">Blood Elf</span>
    </div>
  </div>
</template>

<script setup>
import Atome_badge from './Atome_badge.vue';


</script>

<style lang="scss" scoped>
#audioWrap {
  @apply flex flex-col gap-3;
}

/* carte cohérente avec tes forms */
#audioCard {
  @apply rounded-xl overflow-hidden;
  @apply bg-gray-900 border border-gray-700 shadow;
  @apply p-3;
}

/* petite ligne d’info en dessous */
.meta {
  @apply flex items-center gap-2;
}

.text {
  @apply text-xs text-gray-200;
}
</style>

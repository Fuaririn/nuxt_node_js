<template>
    <audio id="audio" controls preload="metadata">
        <source src="/audio/videoplayback.m4a" type="audio/mp4" />
        <source src="/audio/videoplayback.ogg" type="audio/ogg" />
        Ton navigateur ne supporte pas la lecture audio.
    </audio>
</template>

<script>

</script>

<style>
/* lecteur responsive */
#audio {
  @apply w-full block;
}
</style>
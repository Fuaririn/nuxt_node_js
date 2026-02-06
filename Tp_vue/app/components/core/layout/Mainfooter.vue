<template>
    <div id="footer">
       <div id="text_mainheader">
            <NuxtLink to="/Contact">Contact</NuxtLink>
        </div>
       <div>
            <NuxtLink to="https://www.instagram.com/">Instagram</NuxtLink>
       </div>
       <div>
            <NuxtLink to="https://discord.com/">Discord</NuxtLink>
       </div>
    </div>
</template>

<script setup>

  


</script>

<style lang="scss" scoped>
#footer {
    @apply bg-red-900
    text-yellow-400 grid grid-cols-3 place-items-center;
}
</style>
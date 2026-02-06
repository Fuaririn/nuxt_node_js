<template>
    <div id="header">
        <NuxtLink to="/"><Applogo /></NuxtLink>
        <div id="text_mainheader">
            <NuxtLink to="/Login">Login</NuxtLink>
        </div>
        <div id="text_mainheader">
            <NuxtLink to="/Newsletter">Newsletter</NuxtLink>
        </div>
        <div id="text_mainheader">
            <NuxtLink to="/Registration">Registration</NuxtLink>
        </div>
    </div>
</template>

<script setup>

  


</script>

<style lang="scss" scoped>
#header {
    @apply bg-red-900 grid grid-cols-4 flex items-center justify-center gap-8;
}
#text_mainheader {
    @apply text-yellow-400 ;
}
</style>
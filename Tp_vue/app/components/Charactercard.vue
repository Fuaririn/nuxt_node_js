<template>
    <div id="card" class="">
        <NuxtLink :to="`/${character.name}`"><img :src="character.Img" id="picture"></NuxtLink>
        <h1>{{ character.name }}</h1>
    </div>
</template>

<script setup>
const props = defineProps({
    character : {
        type : Object,
        required : true,
        default : () => null
    }
})
</script>

<style lang="scss">
    #card {
        @apply flex gap-4 flex-col bg-[#030317] p-3 border border-slate-800/40 rounded-lg transition-all hover:border-blue-900/50 hover:shadow-lg shadow-slate-200/50 cursor-pointer text-yellow-400;
    }

    #picture {
        @apply w-8 h-8 md:w-96 md:h-96 font-bold text-sm;
    }
</style>
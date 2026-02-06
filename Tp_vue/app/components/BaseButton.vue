<template>
    <div>
        <button 
        v-for="(article, index) in articles" 
        :key=" `article-${index}` " 
        @click="oncustomClick" 
        >
        {{ text }}
        </button>
        <h1>zjdnvhzbvh</h1>
    </div>
</template>

<script setup>
    const props = defineProps({
        text: { type: String, required: true, default: ''}
    }) 

    const articles = [{name: 'test'}, {name: 'test2'}, {name: 'test3'}]

    const emit = defineEmits(['customClick'])
    const oncustomClick = () => {
        // de la logique
        emit('customClick', true)
    }


</script>

<style lang="scss" scoped>
    button {
        display: block;
    }

    h1 {
        @apply text-7xl text-red-500 font-bold pt-4 py-20;
    }
</style>
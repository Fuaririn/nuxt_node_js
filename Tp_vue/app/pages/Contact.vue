<template>
    <div>
        {{ $t('button.save') }}

        <ContactForm />
        
        {{ rscMailobject }} {{ getNotDisabled }}

    </div>
</template>

<script setup>
import { useRessourceStore } from '~/stores/ressources.store';

const ressourceStore = useRessourceStore()
const { rscMailobject, getNotDisabled } = storeToRefs(ressourceStore)



onMounted(()=> {
   // if (rscMailobject) rscMailobject.value = []
   ressourceStore.login()
})

const { t, setLocale } = useI18n()
const isEditiongMode = ref(false)
const generatedTitle = computed(() => {
    isEditiongMode.value ? t('modal.creation') : t('modal.modification')
})

setLocale('en')

</script>

<style>

</style>
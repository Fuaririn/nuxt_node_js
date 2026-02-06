<template>
    <form @submit="onSubmit" novalidate>

        <input v-model="emailvalue" type="text" />
        {{ emailerrorMessage }}

        <input v-model="uservalue" type="text" />
        {{ usererrorMessage }}

        <button type="submit" :disabled="!meta.valid">Envoyer</button>
    </form>
</template>

<script setup>
    import { useForm, useField } from 'vee-validate'
    const username = ref(null)

    const { handleSubmit, meta } = useForm()

    const { value : emailvalue, errorMessage : emailerrorMessage } = useField('email', 'required|email', { label: 'email' })
    const { value : uservalue, errorMessage : usererrorMessage } = useField('username', 'required|username', { label: 'username' })
    
    const onSubmit = handleSubmit((values) => {
        console.log(values)
    })

</script>

<style lang="scss" scoped>

</style>
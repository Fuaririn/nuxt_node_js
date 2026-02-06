import { defineRule, Form, Field, FieldArray, ErrorMessage } from 'vee-validate'
import { required, email } from '@vee-validate/rules'

defineRule('required', required)
defineRule('email', email)

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.component('VeeForm', Form)
    nuxtApp.vueApp.component('VeeField', Field)
    nuxtApp.vueApp.component('VeeFieldArray', FieldArray)
    nuxtApp.vueApp.component('VeeErrorMessage', ErrorMessage)
})

// 4) “Email normalisé” : supprime espaces + met en minuscule
// ⚠️ Une règle ne peut pas modifier la value, mais peut forcer l’utilisateur.
// Option UX : tu normalises dans le component (je te montre après).
defineRule('no_spaces', (value) => {
    if (!value) return true
    return String(value).includes(' ')
        ? 'Ne mets pas d’espace dans ton email'
        : true
})

// 5) Vérifie longueur max (évite payloads bizarres)
defineRule('max', (value, [n]) => {
    if (!value) return true
    const maxLen = Number(n ?? 0)
    return String(value).length <= maxLen ? true : `Maximum ${maxLen} caractères`
})
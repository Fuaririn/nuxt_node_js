<template>
  <div id="contact">
    <div id="title">
      Contact
    </div>

    <form id="card" @submit.prevent="onSubmit" novalidate>
      <!-- NAME -->
      <label class="field">
        <span class="label">Nom</span>
        <input v-model="name" type="text" autocomplete="name" />
        <span class="error">{{ nameError }}</span>
      </label>

      <!-- EMAIL -->
      <label class="field">
        <span class="label">Email</span>
        <input v-model="email" type="email" autocomplete="email" />
        <span class="error">{{ emailError }}</span>
      </label>

      <!-- SUBJECT -->
      <label class="field">
        <span class="label">Sujet</span>
        <input v-model="subject" type="text" autocomplete="off" />
        <span class="error">{{ subjectError }}</span>
      </label>

      <!-- MESSAGE -->
      <label class="field">
        <span class="label">Message</span>
        <textarea v-model="message" rows="6" />
        <span class="error">{{ messageError }}</span>
      </label>

      <div class="actions">
        <button type="submit" :disabled="isSubmitting || !meta.valid">
          <span v-if="isSubmitting">Envoi…</span>
          <span v-else>Envoyer</span>
        </button>

        <p class="server" v-if="serverMessage">{{ serverMessage }}</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { defineRule, useForm, useField } from 'vee-validate'

/**
 * Règles custom (optionnelles) pour rester cohérent avec ton approche.
 * required/email sont déjà enregistrées dans ton plugin vee-validate.js 
 */
defineRule('min', (value, [n]) => {
  if (!value) return true
  const minLen = Number(n ?? 0)
  return value.length >= minLen ? true : `Minimum ${minLen} caractères`
})

defineRule('max', (value, [n]) => {
  if (!value) return true
  const maxLen = Number(n ?? 0)
  return value.length <= maxLen ? true : `Maximum ${maxLen} caractères`
})

const { handleSubmit, meta, resetForm } = useForm()

const { value: name, errorMessage: nameError } =
  useField('name', 'required|min:2|max:60', { label: 'nom' })

const { value: email, errorMessage: emailError } =
  useField('email', 'required|email', { label: 'email' })

const { value: subject, errorMessage: subjectError } =
  useField('subject', 'required|min:3|max:120', { label: 'sujet' })

const { value: message, errorMessage: messageError } =
  useField('message', 'required|min:10|max:2000', { label: 'message' })

const isSubmitting = ref(false)
const serverMessage = ref('')

const onSubmit = handleSubmit(async (values) => {
  serverMessage.value = ''
  isSubmitting.value = true

  try {
    // Adapte l’URL à ton backend (Nuxt server: /api/contact, etc.)
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
      },
    })

    serverMessage.value = 'Message envoyé ✅'
    resetForm()
  } catch (e) {
    serverMessage.value = "Impossible d'envoyer le message (réessaie plus tard)"
  } finally {
    isSubmitting.value = false
  }
})
</script>

<style lang="scss" scoped>
#contact {
  @apply bg-gray-900 min-h-[calc(100vh-0px)];
}

#title {
  @apply text-yellow-400 px-4 sm:px-6 h-14 flex items-center justify-center;
  background: rgba(18, 18, 20, 0.95);
  backdrop-filter: blur(10px);
}

#card {
  @apply mx-auto max-w-md mt-8 p-6 rounded-xl bg-gray-800 shadow;
  @apply flex flex-col gap-4;
}

.field {
  @apply flex flex-col gap-1;
}

.label {
  @apply text-sm text-gray-200;
}

input,
textarea {
  @apply rounded-lg px-3 py-2 bg-gray-900 text-gray-100;
  @apply border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400;
}

textarea {
  @apply resize-none;
}

.error {
  @apply text-xs text-red-400 min-h-[1rem];
}

.actions {
  @apply mt-2 flex flex-col gap-2;
}

button {
  @apply rounded-lg px-4 py-2 font-semibold;
  @apply bg-yellow-400 text-gray-900 hover:bg-yellow-300;
  @apply disabled:opacity-50 disabled:cursor-not-allowed;
}

.server {
  @apply text-sm text-gray-200;
}
</style>
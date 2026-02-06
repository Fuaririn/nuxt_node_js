<template>
  <div id="newsletter">
    <div id="title">
      Newsletter
    </div>

    <form id="card" @submit.prevent="onSubmit" novalidate>
      <p class="intro">
        Reçois les nouveautés, promos et annonces importantes.
      </p>

      <!-- EMAIL -->
      <label class="field">
        <span class="label">Email</span>
        <input v-model="email" type="email" autocomplete="email" />
        <span class="error">{{ emailError }}</span>
      </label>

      <!-- OPT-IN (optionnel mais conseillé) -->
      <label class="checkbox">
        <input v-model="consent" type="checkbox" />
        <span>
          J’accepte de recevoir des emails (je peux me désinscrire à tout moment).
        </span>
      </label>
      <span class="error">{{ consentError }}</span>

      <div class="actions">
        <button type="submit" :disabled="isSubmitting || !meta.valid">
          <span v-if="isSubmitting">Inscription…</span>
          <span v-else>S’inscrire</span>
        </button>

        <p class="server" v-if="serverMessage">{{ serverMessage }}</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { defineRule, useForm, useField } from 'vee-validate'

/**
 * required/email viennent déjà de ton plugin vee-validate.js 
 * Ici on ajoute une règle "checked" pour obliger la case consentement (opt-in).
 */
defineRule('checked', (value) => {
  return value === true ? true : 'Tu dois accepter pour t’inscrire.'
})

const { handleSubmit, meta, resetForm } = useForm()

const { value: email, errorMessage: emailError } =
  useField('email', 'required|email', { label: 'email' })

const { value: consent, errorMessage: consentError } =
  useField('consent', 'checked', { label: 'consentement' })

const isSubmitting = ref(false)
const serverMessage = ref('')

const onSubmit = handleSubmit(async (values) => {
  serverMessage.value = ''
  isSubmitting.value = true

  try {
    // Adapte l’URL à ton backend (Nuxt server: /api/newsletter/subscribe, etc.)
    await $fetch('/api/newsletter/subscribe', {
      method: 'POST',
      body: {
        email: values.email,
        consent: values.consent,
      },
    })

    serverMessage.value = 'Inscription confirmée ✅'
    resetForm()
  } catch (e) {
    serverMessage.value = "Impossible de t’inscrire (email déjà inscrit ?)"
  } finally {
    isSubmitting.value = false
  }
})
</script>

<style lang="scss" scoped>
#newsletter {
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

.intro {
  @apply text-sm text-gray-200;
}

.field {
  @apply flex flex-col gap-1;
}

.label {
  @apply text-sm text-gray-200;
}

input[type="email"] {
  @apply rounded-lg px-3 py-2 bg-gray-900 text-gray-100;
  @apply border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400;
}

.checkbox {
  @apply flex gap-3 items-start text-sm text-gray-200;
  user-select: none;
}

.checkbox input {
  @apply mt-1;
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
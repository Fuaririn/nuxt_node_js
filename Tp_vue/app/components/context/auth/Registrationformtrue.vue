<template>
  <div id="register">
    <div id="title">
      Créer un compte
    </div>

    <form id="card" @submit.prevent="onSubmit" novalidate>
      <!-- EMAIL -->
      <label class="field">
        <span class="label">Email</span>
        <input v-model="email" type="email" autocomplete="email" />
        <span class="error">{{ emailError }}</span>
      </label>

      <!-- USERNAME -->
      <label class="field">
        <span class="label">Nom d’utilisateur</span>
        <input v-model="username" type="text" autocomplete="username" />
        <span class="error">{{ usernameError }}</span>
      </label>

      <!-- PASSWORD -->
      <label class="field">
        <span class="label">Mot de passe</span>
        <input v-model="password" type="password" autocomplete="new-password" />
        <span class="error">{{ passwordError }}</span>
      </label>

      <!-- CONFIRM PASSWORD -->
      <label class="field">
        <span class="label">Confirmer le mot de passe</span>
        <input v-model="confirmPassword" type="password" autocomplete="new-password" />
        <span class="error">{{ confirmPasswordError }}</span>
      </label>

      <div class="actions">
        <button type="submit" :disabled="isSubmitting || !meta.valid">
          <span v-if="isSubmitting">Création…</span>
          <span v-else>Créer mon compte</span>
        </button>

        <p class="server" v-if="serverMessage">{{ serverMessage }}</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { defineRule, useForm, useField } from 'vee-validate'

/**
 * Ton plugin vee-validate.js enregistre déjà required/email globalement,
 * mais ici on ajoute les règles spécifiques "username", "min" et "confirmed".
 */
defineRule('username', (value) => {
  if (!value) return true // "required" gère le vide
  if (value.length < 3) return 'Minimum 3 caractères'
  if (value.length > 20) return 'Maximum 20 caractères'
  if (!/^[a-zA-Z0-9_-]+$/.test(value)) return 'Uniquement lettres, chiffres, _ et -'
  return true
})

defineRule('min', (value, [n]) => {
  if (!value) return true
  const minLen = Number(n ?? 0)
  return value.length >= minLen ? true : `Minimum ${minLen} caractères`
})

defineRule('confirmed', (value, [target], ctx) => {
  // ctx.form contient les valeurs du formulaire
  if (!value) return true
  return value === ctx.form[target] ? true : 'Les mots de passe ne correspondent pas'
})

const { handleSubmit, meta } = useForm()

const { value: email, errorMessage: emailError } =
  useField('email', 'required|email', { label: 'email' })

const { value: username, errorMessage: usernameError } =
  useField('username', 'required|username', { label: "nom d'utilisateur" })

const { value: password, errorMessage: passwordError } =
  useField('password', 'required|min:8', { label: 'mot de passe' })

const { value: confirmPassword, errorMessage: confirmPasswordError } =
  useField('confirmPassword', 'required|confirmed:password', { label: 'confirmation' })

const isSubmitting = ref(false)
const serverMessage = ref('')

const onSubmit = handleSubmit(async (values) => {
  serverMessage.value = ''
  isSubmitting.value = true

  try {
    // Adapte l’URL à ton backend / tes routes Nuxt server (/server/api/...)
    // Exemple Nuxt: /api/auth/register
    await $fetch('/api/auth/register', {
      method: 'POST',
      body: {
        email: values.email,
        username: values.username,
        password: values.password,
      },
    })

    serverMessage.value = 'Compte créé ✅'
  } catch (e) {
    // Message simple (tu peux gérer le status / e.data si ton API renvoie des détails)
    serverMessage.value = 'Impossible de créer le compte (email déjà utilisé ?)'
  } finally {
    isSubmitting.value = false
  }
})
</script>

<style lang="scss" scoped>
#register {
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

input {
  @apply rounded-lg px-3 py-2 bg-gray-900 text-gray-100;
  @apply border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400;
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
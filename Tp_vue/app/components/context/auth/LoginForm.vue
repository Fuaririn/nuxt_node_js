<template>
  <div id="login">
    <div id="title">
      Connexion
    </div>

    <form id="card" @submit.prevent="onSubmit" novalidate>
      <!-- EMAIL -->
      <label class="field">
        <span class="label">Email</span>
        <input v-model="email" type="email" autocomplete="email" />
        <span class="error">{{ emailError }}</span>
      </label>

      <!-- PASSWORD -->
      <label class="field">
        <span class="label">Mot de passe</span>
        <input v-model="password" type="password" autocomplete="current-password" />
        <span class="error">{{ passwordError }}</span>
      </label>

      <div class="actions">
        <button type="submit" :disabled="isSubmitting || !meta.valid">
          <span v-if="isSubmitting">Connexion…</span>
          <span v-else>Se connecter</span>
        </button>

        <p class="server" v-if="serverMessage">{{ serverMessage }}</p>
      </div>
    </form>
  </div>
</template>

<script setup>
import { defineRule, useForm, useField } from 'vee-validate'

/**
 * Optionnel: règle min (utile si tu veux exiger un mdp minimum).
 * Ton plugin vee-validate.js gère déjà required/email. 
 */
defineRule('min', (value, [n]) => {
  if (!value) return true
  const minLen = Number(n ?? 0)
  return value.length >= minLen ? true : `Minimum ${minLen} caractères`
})

const { handleSubmit, meta } = useForm()

const { value: email, errorMessage: emailError } =
  useField('email', 'required|email', { label: 'email' })

// Si tu ne veux pas de min, remplace par 'required'
const { value: password, errorMessage: passwordError } =
  useField('password', 'required|min:8', { label: 'mot de passe' })

const isSubmitting = ref(false)
const serverMessage = ref('')

const onSubmit = handleSubmit(async (values) => {
  serverMessage.value = ''
  isSubmitting.value = true

  try {
    // Adapte l’URL à ton backend (Nuxt server: /api/auth/login, etc.)
    const res = await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: values.email,
        password: values.password,
      },
    })

    // Optionnel: si ton API renvoie un token / user, tu peux le stocker ici.
    // ex: useAuth().setUser(res.user); useAuth().setToken(res.token);

    serverMessage.value = 'Connecté ✅'
  } catch (e) {
    serverMessage.value = 'Email ou mot de passe incorrect'
  } finally {
    isSubmitting.value = false
  }
})
</script>

<style lang="scss" scoped>
#login {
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
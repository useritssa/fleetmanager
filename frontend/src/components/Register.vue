<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({ name: '', email: '', password: '', password_confirmation: '' })
const errorMessage = ref('')
const successMessage = ref('')
const submitting = ref(false)
const fieldErrors = ref({})

const validateLocal = () => {
  fieldErrors.value = {}
  let valid = true

  if (!form.value.name.trim() || form.value.name.trim().length < 2) {
    fieldErrors.value.name = 'Le nom doit contenir au moins 2 caracteres.'
    valid = false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    fieldErrors.value.email = 'Le format de l\'email est invalide.'
    valid = false
  }
  if (form.value.password.length < 8) {
    fieldErrors.value.password = 'Le mot de passe doit contenir au moins 8 caracteres.'
    valid = false
  }
  if (form.value.password !== form.value.password_confirmation) {
    fieldErrors.value.password_confirmation = 'Les mots de passe ne correspondent pas.'
    valid = false
  }

  return valid
}

const submitRegister = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!validateLocal()) return

  submitting.value = true
  try {
    const res = await axios.post('http://localhost:8000/api/register', form.value)
    successMessage.value = res.data.message
    setTimeout(() => router.push('/login'), 1500)
  } catch (err) {
    if (err.response?.status === 422) {
      const errors = err.response.data.errors
      fieldErrors.value = Object.fromEntries(
        Object.entries(errors).map(([key, msgs]) => [key, msgs[0]])
      )
      errorMessage.value = 'Veuillez corriger les erreurs ci-dessous.'
    } else {
      errorMessage.value = 'Une erreur est survenue. Reessayez plus tard.'
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="register-box">
    <h1>Creer un compte</h1>

    <form @submit.prevent="submitRegister">
      <div class="field">
        <input v-model="form.name" placeholder="Nom complet" :class="{ invalid: fieldErrors.name }" />
        <p v-if="fieldErrors.name" class="field-error">{{ fieldErrors.name }}</p>
      </div>

      <div class="field">
        <input v-model="form.email" type="email" placeholder="Email" :class="{ invalid: fieldErrors.email }" />
        <p v-if="fieldErrors.email" class="field-error">{{ fieldErrors.email }}</p>
      </div>

      <div class="field">
        <input v-model="form.password" type="password" placeholder="Mot de passe" :class="{ invalid: fieldErrors.password }" />
        <p v-if="fieldErrors.password" class="field-error">{{ fieldErrors.password }}</p>
      </div>

      <div class="field">
        <input v-model="form.password_confirmation" type="password" placeholder="Confirmer le mot de passe" :class="{ invalid: fieldErrors.password_confirmation }" />
        <p v-if="fieldErrors.password_confirmation" class="field-error">{{ fieldErrors.password_confirmation }}</p>
      </div>

      <button type="submit" :disabled="submitting">
        {{ submitting ? 'Creation...' : 'Creer mon compte' }}
      </button>
    </form>

    <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
    <p v-if="successMessage" class="success-msg">{{ successMessage }} — redirection...</p>

    <p class="mt-3">
      Deja un compte ? <router-link to="/login">Se connecter</router-link>
    </p>
  </div>
</template>

<style scoped>
.register-box {
  max-width: 360px;
  margin: 60px auto;
  font-family: system-ui, sans-serif;
  text-align: center;
}
form {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.field {
  text-align: left;
  margin-bottom: 8px;
}
input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}
input.invalid {
  border-color: #e74c3c;
}
.field-error {
  color: #e74c3c;
  font-size: 12px;
  margin: 4px 0 0;
}
button {
  padding: 10px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 8px;
}
button:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}
.error-msg {
  color: #e74c3c;
  margin-top: 12px;
}
.success-msg {
  color: #2ecc71;
  margin-top: 12px;
  font-weight: 500;
}
</style>
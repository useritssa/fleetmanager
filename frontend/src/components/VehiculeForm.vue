<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'

axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`

const API = 'http://localhost:8000/api/vehicules'
const route = useRoute()
const router = useRouter()

const form = ref({ immatriculation: '', marque: '', modele: '', kilometrage: 0 })
const errorMessage = ref('')
const isEditing = ref(false)
const submitting = ref(false)
const loadingData = ref(false)

onMounted(async () => {
  if (route.params.id) {
    isEditing.value = true
    loadingData.value = true
    const res = await axios.get(API)
    const vehicule = res.data.find(v => v.id == route.params.id)
    if (vehicule) form.value = { ...vehicule }
    loadingData.value = false
  }
})

const validateForm = () => {
  if (!form.value.immatriculation.trim() || !form.value.marque.trim() || !form.value.modele.trim()) {
    errorMessage.value = 'Tous les champs (sauf kilométrage) sont obligatoires.'
    return false
  }
  if (form.value.kilometrage < 0) {
    errorMessage.value = 'Le kilométrage ne peut pas être négatif.'
    return false
  }
  errorMessage.value = ''
  return true
}

const submitForm = async () => {
  if (!validateForm()) return
  submitting.value = true

  try {
    if (isEditing.value) {
      await axios.put(`${API}/${route.params.id}`, form.value)
    } else {
      await axios.post(API, form.value)
    }
    router.push({ path: '/vehicules', query: { success: isEditing.value ? 'modifie' : 'ajoute' } })
  } catch (err) {
    if (err.response?.status === 422) {
      const errors = err.response.data.errors
      errorMessage.value = Object.values(errors).flat().join(' ')
    } else {
      errorMessage.value = 'Une erreur est survenue.'
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <h2>{{ isEditing ? 'Modifier le véhicule' : 'Ajouter un véhicule' }}</h2>

  <form @submit.prevent="submitForm" class="mt-3" style="max-width: 400px;">
    <div class="mb-3">
      <label class="form-label">Immatriculation</label>
      <input v-model="form.immatriculation" class="form-control" />
    </div>
    <div class="mb-3">
      <label class="form-label">Marque</label>
      <input v-model="form.marque" class="form-control" />
    </div>
    <div class="mb-3">
      <label class="form-label">Modèle</label>
      <input v-model="form.modele" class="form-control" />
    </div>
    <div class="mb-3">
      <label class="form-label">Kilométrage</label>
      <input v-model.number="form.kilometrage" type="number" min="0" class="form-control" />
    </div>

    <p v-if="errorMessage" class="text-danger">{{ errorMessage }}</p>

    <button type="submit" class="btn btn-primary" :disabled="submitting">
        {{ submitting ? 'Enregistrement...' : (isEditing ? 'Enregistrer' : 'Ajouter') }}
    </button>
    <router-link to="/vehicules" class="btn btn-outline-secondary ms-2">
      Annuler
    </router-link>
  </form>
</template>
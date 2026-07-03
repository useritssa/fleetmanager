<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'
import Toast from './Toast.vue'

axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`

const API = 'http://localhost:8000/api/vehicules'
const vehicules = ref([])
const loading = ref(true)
const router = useRouter()
const route = useRoute()
const toastMessage = ref('')
const toastType = ref('success')

const showToast = (msg, type = 'success') => {
  toastMessage.value = msg
  toastType.value = type
  setTimeout(() => { toastMessage.value = '' }, 3000)
}

const loadVehicules = async () => {
  loading.value = true
  const res = await axios.get(API)
  vehicules.value = res.data
  loading.value = false
}

    const editVehicule = (id) => {
        router.push(`/vehicules/modifier/${id}`)
    }

    const deleteVehicule = async (v) => {
        if (!confirm(`Supprimer le vehicule ${v.immatriculation} ? Cette action est irreversible.`)) return

        try {
            await axios.delete(`${API}/${v.id}`)
            showToast('Vehicule supprime avec succes')
            loadVehicules()
        } catch (err) {
            showToast('Erreur lors de la suppression', 'error')
        }
    }

    onMounted(() => {
        loadVehicules()
        if (route.query.success === 'ajoute') showToast('Véhicule ajouté avec succès')
        if (route.query.success === 'modifie') showToast('Véhicule modifié avec succès')
    })
</script>

<template>
  <Toast :message="toastMessage" :type="toastType" />

  <h2>Liste des véhicules</h2>

  <router-link to="/vehicules/ajouter" class="btn btn-primary mb-3">
    ➕ Ajouter un véhicule
  </router-link>

  <div v-if="loading" class="text-muted">Chargement...</div>

  <table v-else class="table table-hover">
    <thead>
      <tr><th>Immat.</th><th>Marque</th><th>Modèle</th><th>Km</th><th></th></tr>
    </thead>
    <tbody>
      <tr v-for="v in vehicules" :key="v.id">
        <td>{{ v.immatriculation }}</td>
        <td>{{ v.marque }}</td>
        <td>{{ v.modele }}</td>
        <td>{{ v.kilometrage }}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary me-1" @click="editVehicule(v.id)">
            Modifier
          </button>
          <button class="btn btn-sm btn-outline-danger" @click="deleteVehicule(v)">
            Supprimer
          </button>
        </td>
      </tr>
      <tr v-if="vehicules.length === 0">
        <td colspan="5" class="text-center text-muted">Aucun véhicule enregistré.</td>
      </tr>
    </tbody>
  </table>
</template>
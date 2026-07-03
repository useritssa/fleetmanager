<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

axios.defaults.headers.common['Authorization'] = `Bearer ${localStorage.getItem('token')}`

const totalVehicules = ref(0)

onMounted(async () => {
  const res = await axios.get('http://localhost:8000/api/vehicules')
  totalVehicules.value = res.data.length
})
</script>

<template>
  <h2>Tableau de bord</h2>
  <div class="card mt-3" style="max-width: 250px;">
    <div class="card-body">
      <h5 class="card-title">Véhicules enregistrés</h5>
      <p class="display-4">{{ totalVehicules }}</p>
    </div>
  </div>
</template>
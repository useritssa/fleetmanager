<script setup>
defineProps({ message: String, type: { type: String, default: 'success' } })
</script>

<template>
  <div v-if="message" class="toast-box" :class="type">
    {{ message }}
  </div>
</template>

<style scoped>
.toast-box {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px 20px;
  border-radius: 6px;
  color: white;
  font-weight: 500;
  z-index: 1000;
  animation: slideIn 0.3s ease;
}
.toast-box.success { background: #2ecc71; }
.toast-box.error { background: #e74c3c; }

@keyframes slideIn {
  from { transform: translateX(100%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
</style>
<template>
  <div>
    <p>Доставка возможна: {{ nextDelivery }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const nextDelivery = ref('')

function calculateDelivery() {
  const now = new Date()
  now.setHours(now.getHours() + 2) // минимум 2 часа
  nextDelivery.value = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

calculateDelivery()
</script>

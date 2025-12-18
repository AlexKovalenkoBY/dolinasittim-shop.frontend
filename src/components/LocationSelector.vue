<template>
  <div>
    <p>Ваш город: {{ city }}</p>
    <button @click="detectLocation">Определить автоматически</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const city = ref('Москва')

function detectLocation() {
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude, longitude } = pos.coords
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
    const data = await res.json()
    city.value = data.address.city || data.address.town || 'Неизвестно'
  })
}
</script>

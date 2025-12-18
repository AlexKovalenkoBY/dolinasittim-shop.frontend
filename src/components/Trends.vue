<template>
  <div class="trends">
    <h2>Тренды</h2>
    <div v-for="item in trends" :key="item.id" class="trend-card">
      <img :src="item.imagePath" :alt="item.name" />
      <p>{{ item.name }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const trends = ref([])

onMounted(async () => {
  const res = await fetch('/api/trends')
  trends.value = await res.json()
})
</script>

<template>
  <div>
    <h2>Страница товара</h2>
    <p>ID: {{ id }}</p>
    <!-- здесь можно сделать запрос к API /products/:id -->
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/services/api'

const route = useRoute()
const id = route.params.id

onMounted(async () => {
  const res = await api.get(`/products/${id}`)
  console.log('Товар:', res.data)
})
</script>

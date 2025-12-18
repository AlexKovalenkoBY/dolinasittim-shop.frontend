<template>
  <div class="delivery-date-section">
    <h2>Выберите дату доставки</h2>
    <input type="date" id="deliveryDate" />
    <button @click="scrollToTop">Наверх</button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { scrollToElementById, generateRandomId } from '@/script.js'
import { initCalendar, setToday } from '@/calendar.js'

const scrollToTop = () => {
  scrollToElementById('top')
}

onMounted(() => {
  initCalendar('#deliveryDate')
  setToday('#deliveryDate')
})
</script>

<style scoped>
.delivery-date-section {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
}
input[type="date"] {
  padding: 8px;
  font-size: 16px;
  margin-right: 10px;
}
button {
  padding: 8px 16px;
  background-color: #4a7c59;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

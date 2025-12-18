<template>
   <div>
     <!-- список товаров -->
     <ProductGrid
       :category="selectedCategory"
       @view-product="openProduct"
       @order-product="orderProduct"
     />
 
     <!-- модалка -->
     <ProductModal
       v-if="showModal"
       :product="selectedProduct"
       @close="closeModal"
       @order="orderProduct"
     />
   </div>
 </template>
 
 <script setup>
 import { ref } from 'vue'
 import ProductGrid from './ProductGrid.vue'
 import ProductModal from './ProductModal.vue'
 
 const selectedCategory = ref('electronics')
 const showModal = ref(false)
 const selectedProduct = ref(null)
 
 function openProduct(product) {
   selectedProduct.value = product
   showModal.value = true
 }
 
 function closeModal() {
   showModal.value = false
   selectedProduct.value = null
 }
 
 function orderProduct(product) {
   console.log('Заказ товара:', product)
   // здесь можно вызвать API для оформления заказа
 }
 </script>
 
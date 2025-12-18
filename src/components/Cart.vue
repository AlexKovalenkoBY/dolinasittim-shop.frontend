<template>
   <div>
     <h2>Корзина</h2>
     <table border="1" width="100%">
       <tr>
         <th>Название</th>
         <th>Цена</th>
         <th>Количество</th>
         <th>Действия</th>
       </tr>
       <tr v-for="item in cart.items" :key="item.productId">
         <td>{{ item.productId }}</td>
         <td>{{ item.price }} $</td>
         <td>{{ item.quantity }}</td>
         <td>
           <button @click="cart.removeFromCart(item.productId)">Удалить</button>
         </td>
       </tr>
     </table>
   </div>
 </template>
 
 <script setup>
 import { useCartStore } from '../store/cart'
 import { onMounted } from 'vue'
 
 const cart = useCartStore()
 
 onMounted(() => {
   cart.loadCart()
 })
 </script>
 
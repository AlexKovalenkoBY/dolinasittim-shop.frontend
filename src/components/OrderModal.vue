<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Оформление заказа</h3>
        <button class="close-modal" @click="$emit('close')">&times;</button>
      </div>
      <form @submit.prevent="submitOrder">
        <div class="form-group">
          <label for="product-name">Товар:</label>
          <input type="text" id="product-name" :value="product.name" readonly>
        </div>
        <div class="form-group">
          <label for="product-price">Цена:</label>
          <input type="text" id="product-price" :value="product.price + ' руб.'" readonly>
        </div>
        <div class="form-group">
          <label for="customer-name">ФИО:</label>
          <input type="text" id="customer-name" v-model="orderForm.customerName" required>
        </div>
        <div class="form-group">
          <label for="customer-phone">Номер телефона:</label>
          <input type="tel" id="customer-phone" v-model="orderForm.customerPhone" required>
        </div>
        <div class="form-group">
          <label for="delivery-address">Адрес доставки (если нужна доставка):</label>
          <textarea id="delivery-address" v-model="orderForm.deliveryAddress" rows="3"></textarea>
        </div>
        <div class="checkbox-group">
          <input type="checkbox" id="agreement" v-model="orderForm.agreement" required>
          <label for="agreement">Я ознакомлен(а) с условиями доставки и возврата</label>
        </div>
        <button type="submit" class="submit-order" :disabled="loading">
          {{ loading ? 'Оформление...' : 'Оформить заказ' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import api from '@/services/api'

export default {
  name: 'OrderModal',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['close', 'submit'],
  setup(props, { emit }) {
    const orderForm = ref({
      customerName: '',
      customerPhone: '',
      deliveryAddress: '',
      agreement: false
    })
    const loading = ref(false)

    const submitOrder = async () => {
      loading.value = true
      try {
        await api.post('/orders', {
          productName: props.product.name,
          productPrice: props.product.price,
          customerName: orderForm.value.customerName,
          customerPhone: orderForm.value.customerPhone,
          deliveryAddress: orderForm.value.deliveryAddress
        })
        
        emit('submit')
        emit('close')
        alert('Ваш заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.')
      } catch (error) {
        console.error('Error creating order:', error)
        alert('Произошла ошибка при оформлении заказа. Пожалуйста, попробуйте еще раз.')
      } finally {
        loading.value = false
      }
    }

    return {
      orderForm,
      loading,
      submitOrder
    }
  }
}
</script>

<style scoped>
/* Стили из оригинального CSS для модального окна заказа */
</style>
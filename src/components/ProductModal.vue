<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal-content product-modal-content">
      <div class="modal-header">
        <h3>Просмотр товара</h3>
        <button class="close-modal" @click="$emit('close')">&times;</button>
      </div>
      <div class="product-details">
        <div class="product-image-large">
          <img :src="getImageUrl(product.imagePath)" :alt="product.name">
        </div>
        <div class="product-info-large">
          <h4>{{ product.name }}</h4>
          <p class="product-price-large">{{ product.price }} руб.</p>
          <div class="product-description">
            <h5>Описание:</h5>
            <p>{{ product.description || 'Описание отсутствует' }}</p>
          </div>
          <button class="order-btn-large" @click="$emit('order', product)">Заказать</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductModal',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  emits: ['close', 'order'],
  setup(props) {
    const getImageUrl = (imagePath) => {
      if (!imagePath) return '/api/images/default-product.jpg'
      return `/api/images/${imagePath}`
    }

    return {
      getImageUrl
    }
  }
}
</script>

<style scoped>
/* Стили из оригинального CSS для модального окна товара */
</style>
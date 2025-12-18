<template>
  <div class="products-grid">
    <div v-if="loading" class="loading">Загрузка товаров...</div>
    <div v-else-if="products.length === 0" class="no-products">
      <p>В этой категории пока нет товаров</p>
    </div>
    <div v-else>
      <div v-for="product in products" :key="product.id" class="product-card">
        <div class="product-image-container" @click="viewProduct(product)">
          <img :src="getImageUrl(product.imagePath)" :alt="product.name" class="product-image">
          <div class="product-image-overlay">
            <span class="view-product-btn">👁️ Посмотреть</span>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-title">{{ product.name }}</h3>
          <p class="product-price">{{ product.price }} руб.</p>
          <button class="order-btn" @click="orderProduct(product)">Заказать</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/services/api'
import { useRouter } from 'vue-router'
const router = useRouter()
export default {
  name: 'ProductGrid',
  props: {
    category: {
      type: String,
      required: true
    }
  },
  emits: ['view-product', 'order-product'],
  setup(props, { emit }) {
    const products = ref([])
    const loading = ref(false)
    const route = useRoute()

    const loadProducts = async () => {
      loading.value = true
      try {
        const response = await api.get(`/products?category=${props.category}`)
        products.value = response.data
      } catch (error) {
        console.error('Error loading products:', error)
        products.value = []
      } finally {
        loading.value = false
      }
    }

    const getImageUrl = (imagePath) => {
      if (!imagePath) return '/images/default-product.jpg'
      return `/api/images/${imagePath}`
    }

    const viewProduct = (product) => {
      const viewProduct = (product) => {
  router.push({ name: 'product-detail', params: { id: product.id } })
}
    }

    const orderProduct = (product) => {
      emit('order-product', product)
    }

    // Загружаем продукты при монтировании
    onMounted(() => {
      loadProducts()
    })

    // Реактивно загружаем продукты при изменении категории
    watch(() => props.category, (newCategory, oldCategory) => {
      if (newCategory !== oldCategory) {
        loadProducts()
      }
    })

    return {
      products,
      loading,
      getImageUrl,
      viewProduct,
      orderProduct
    }
  }
}
</script>

<style scoped>
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px 0;
}

.product-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 15px;
}

.product-title {
  font-weight: 600;
  margin-bottom: 10px;
  font-family: 'Playfair Display', serif;
  font-size: 16px;
  line-height: 1.3;
}

.product-price {
  color: #4a7c59;
  font-weight: bold;
  margin-bottom: 10px;
  font-size: 18px;
}

.order-btn {
  background-color: #4a7c59;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  font-weight: 500;
  transition: background-color 0.3s;
  font-family: 'Cormorant Garamond', serif;
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.order-btn:hover {
  background-color: #3a6b49;
}

.product-image-container {
  position: relative;
  cursor: pointer;
  overflow: hidden;
}

.product-image-container:hover .product-image-overlay {
  opacity: 1;
}

.product-image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.view-product-btn {
  color: white;
  font-size: 16px;
  font-weight: 500;
  padding: 10px 15px;
  background: rgba(74, 124, 89, 0.8);
  border-radius: 4px;
  cursor: pointer;
}

.loading {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

.no-products {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #666;
}

/* Адаптивность */
@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 15px;
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .product-image {
    height: 180px;
  }
}
</style>
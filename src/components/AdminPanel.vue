<template>
  <div class="admin-panel">
    <h1 style="color: red;">Админка загружена</h1>

    <div class="admin-tabs">
      <div class="admin-tab" :class="{ active: activeTab === 'orders' }" @click="activeTab = 'orders'">Заказы</div>
      <div class="admin-tab" :class="{ active: activeTab === 'products' }" @click="activeTab = 'products'">Товары</div>
    </div>

    <!-- Заказы -->
    <div v-if="activeTab === 'orders'" class="admin-content">
      <h2>Список заказов</h2>
      <button @click="exportOrders">Экспорт в Excel</button>
      <DeliveryDatePicker />

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Товар</th><th>ФИО</th><th>Телефон</th><th>Адрес</th><th>Дата</th><th>Статус</th><th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.productName }}</td>
            <td>{{ order.customerName }}</td>
            <td>{{ order.customerPhone }}</td>
            <td>{{ order.deliveryAddress }}</td>
            <td>{{ formatDate(order.orderDate) }}</td>
            <td>
              <select v-model="order.status">
                <option value="NEW">Новый</option>
                <option value="PROCESSING">В обработке</option>
                <option value="COMPLETED">Завершен</option>
                <option value="CANCELLED">Отменен</option>
              </select>
            </td>
            <td><button @click="deleteOrder(order.id)">Удалить</button></td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Товары -->
    <div v-if="activeTab === 'products'" class="admin-content">
      <h2>Список товаров</h2>
      <button @click="showAddProductModal = true">Добавить товар</button>
      <table>
        <thead>
          <tr><th>ID</th><th>Название</th><th>Категория</th><th>Цена</th><th>Изображения</th><th>Действия</th></tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id">
            <td>{{ product.id }}</td>
            <td>{{ product.name }}</td>
            <td>{{ getCategoryName(product.category) }}</td>
            <td>{{ product.price }} руб.</td>
            <td>
              <img v-if="product.imagePath" :src="`/api/images/${product.imagePath}`" width="60" />
              <div v-if="product.imagesNames && product.imagesNames.length">
                <img v-for="img in product.imagesNames" :key="img" :src="`/api/images/${img}`" width="40" style="margin:2px;" />
              </div>
            </td>
            <td>
              <button @click="editProduct(product)">Изменить</button>
              <button @click="deleteProduct(product.id)">Удалить</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Модалка -->
    <div v-if="showAddProductModal" class="modal">
      <div class="modal-content">
        <h3>{{ editingProduct ? 'Редактировать товар' : 'Добавить товар' }}</h3>
        <form @submit.prevent="saveProduct">
          <input v-model="productForm.name" placeholder="Название" required />
          <select v-model="productForm.category" required>
            <option value="">Выберите категорию</option>
            <option value="compositions">Композиции</option>
            <option value="bouquets">Букеты</option>
            <option value="wedding-compositions">Свадебные композиции</option>
            <option value="wedding-bouquets">Свадебные букеты</option>
            <option value="decoration">Оформление и декор</option>
          </select>
          <input type="number" v-model="productForm.price" placeholder="Цена" min="0" required />
          <textarea v-model="productForm.description" placeholder="Описание" rows="3" />

          <!-- Основное изображение -->
          <label>Основное изображение:</label>
          <input type="file" @change="handleMainImageUpload" />

          <!-- Дополнительные изображения -->
          <label>Дополнительные изображения:</label>
          <input type="file" multiple @change="handleImagesUpload" />

          <div>
            <button type="submit">Сохранить</button>
            <button type="button" @click="closeProductModal">Отмена</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'
import * as XLSX from 'xlsx'
import { saveAs } from 'file-saver'
import DeliveryDatePicker from '@/components/DeliveryDatePicker.vue'

const activeTab = ref('orders')
const showAddProductModal = ref(false)
const editingProduct = ref(null)

const orders = ref([])
const products = ref([])

const productForm = ref({
  name: '',
  category: '',
  price: 0,
  description: '',
  image: null,
  images: []
})

const categoryNames = {
  'compositions': 'Композиции',
  'bouquets': 'Букеты',
  'wedding-compositions': 'Свадебные композиции',
  'wedding-bouquets': 'Свадебные букеты',
  'decoration': 'Оформление и декор'
}

const formatDate = (date) => new Date(date).toLocaleDateString('ru-RU')
const getCategoryName = (key) => categoryNames[key] || key

const handleMainImageUpload = (e) => {
  productForm.value.image = e.target.files[0]
}
const handleImagesUpload = (e) => {
  productForm.value.images = Array.from(e.target.files)
}

const closeProductModal = () => {
  showAddProductModal.value = false
  editingProduct.value = null
  productForm.value = { name: '', category: '', price: 0, description: '', image: null, images: [] }
}

const editProduct = (product) => {
  editingProduct.value = product
  productForm.value = {
    name: product.name,
    category: product.category,
    price: product.price,
    description: product.description,
    image: null,
    images: []
  }
  showAddProductModal.value = true
}

// 🔑 Получение токена из localStorage
const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token.trim()}` } : {}
}

const saveProduct = async () => {
   console.log('Токен из localStorage:', localStorage.getItem('token'))
  const formData = new FormData()
  formData.append('name', productForm.value.name)
  formData.append('description', productForm.value.description)
  formData.append('price', parseFloat(productForm.value.price))
  formData.append('category', productForm.value.category)

  if (productForm.value.image) {
    formData.append('image', productForm.value.image)
  }
  if (productForm.value.images && productForm.value.images.length > 0) {
    productForm.value.images.forEach(file => formData.append('images', file))
  }

  try {
    if (editingProduct.value) {
      await api.put(`/products/${editingProduct.value.id}`, formData, {
        headers: { ...getAuthHeaders(), 'Content-Type': 'multipart/form-data' }
      })
    } else {
      await api.post('/products', formData, {
        headers: { ...getAuthHeaders(), 'Content-Type': 'multipart/form-data' }
      })
    }
    await loadProducts()
    closeProductModal()
  } catch (err) {
    console.error('Ошибка при сохранении товара:', err)
     console.error('Полная ошибка:', err)
    console.error('Статус ошибки:', err.response?.status)
    console.error('Данные ошибки:', err.response?.data)
  }
}

const loadProducts = async () => {
  try {
    const response = await api.get('/products', { headers: getAuthHeaders() })
    products.value = response.data
  } catch (err) {
    console.error('Ошибка загрузки товаров:', err)
  }
}

const loadOrders = async () => {
  try {
    const response = await api.get('/orders', { headers: getAuthHeaders() })
    orders.value = response.data
  } catch (err) {
    console.error('Ошибка загрузки заказов:', err)
  }
}

const deleteProduct = async (id) => {
  try {
    await api.delete(`/products/${id}`, { headers: getAuthHeaders() })
    await loadProducts()
  } catch (err) {
    console.error('Ошибка удаления товара:', err)
  }
}

const deleteOrder = async (id) => {
  try {
    await api.delete(`/orders/${id}`, { headers: getAuthHeaders() })
    await loadOrders()
  } catch (err) {
    console.error('Ошибка удаления заказа:', err)
  }
}

const exportOrders = () => {
  const data = orders.value.map(order => ({
    ID: order.id,
    Товар: order.productName,
    ФИО: order.customerName,
    Телефон: order.customerPhone,
    Адрес: order.deliveryAddress,
    Дата: formatDate(order.orderDate),
    Статус: order.status
  }))
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Заказы')
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' })
  const blob = new Blob([excelBuffer], { type: 'application/octet-stream' })
  saveAs(blob, 'orders.xlsx')
}

onMounted(() => {
  loadOrders()
  loadProducts()
})
</script>

<style scoped>
.admin-panel {
  padding: 20px;
}
.admin-tabs {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.admin-tab {
  padding: 10px 20px;
  background: #eee;
  cursor: pointer;
}
.admin-tab.active {
  background: #4a7c59;
  color: white;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}
th, td {
  border: 1px solid #ccc;
  padding: 8px;
}
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: white;
  padding: 20px;
  width: 500px;
  border-radius: 8px;
}
img {
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>

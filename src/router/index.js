import { createRouter, createWebHistory } from 'vue-router'

// Импорт компонентов
const ProductGrid = () => import('@/components/ProductGrid.vue')
const ProductDetail = () => import('@/components/ProductDetail.vue') // новый компонент
const AdminPanel = () => import('@/components/AdminPanel.vue')
const DeliveryInfo = () => import('@/components/DeliveryInfo.vue')
const Categories = () => import('@/components/CategoriesComponent.vue')

const routes = [
  {
    path: '/',
    redirect: '/compositions'
  },
  {
    path: '/compositions',
    name: 'compositions',
    component: ProductGrid,
    props: { category: 'compositions' }
  },
  {
    path: '/categories',
    name: 'categories',
    component: Categories
  },
  {
    path: '/bouquets',
    name: 'bouquets',
    component: ProductGrid,
    props: { category: 'bouquets' }
  },
  {
    path: '/wedding-compositions',
    name: 'wedding-compositions',
    component: ProductGrid,
    props: { category: 'wedding-compositions' }
  },
  {
    path: '/wedding-bouquets',
    name: 'wedding-bouquets',
    component: ProductGrid,
    props: { category: 'wedding-bouquets' }
  },
  {
    path: '/decoration',
    name: 'decoration',
    component: ProductGrid,
    props: { category: 'decoration' }
  },
  {
    path: '/delivery',
    name: 'delivery',
    component: DeliveryInfo
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminPanel,
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetail,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Навигационный guard
router.beforeEach(async (to, from, next) => {
  const { useAuthStore } = await import('@/stores/auth')
  const authStore = useAuthStore()
  await authStore.checkAuth()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/')
  }

  if (to.meta.requiresAdmin && (!authStore.isAuthenticated || authStore.user?.role !== 'ADMIN')) {
    return next('/')
  }

  next()
})

export default router

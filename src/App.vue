<template>
  <div id="app">
    <header>
      <div class="container">
        <div class="header-content">
          <div class="logo">
            <router-link to="/" class="logo-link">
              <h1>Долина Ситтим</h1>
            </router-link>
          </div>
          <button class="mobile-menu-btn" @click="toggleMobileMenu">☰</button>
          <nav :class="{ 'mobile-open': isMobileMenuOpen }">
            <ul class="nav-menu">
              <li><router-link to="/compositions">Композиции</router-link></li>
              <li><router-link to="/bouquets">Букеты</router-link></li>
              <li><router-link to="/wedding-compositions">Свадебные композиции</router-link></li>
              <li><router-link to="/wedding-bouquets">Свадебные букеты</router-link></li>
              <li><router-link to="/decoration">Оформление и декор</router-link></li>
              <li><router-link to="/delivery">Доставка</router-link></li>
              <li v-if="isAdmin"><router-link to="/admin">Админка</router-link></li>
              <li v-if="!isAuthenticated"><a href="#" @click.prevent="showLogin = true">Вход</a></li>
              <li v-else><a href="#" @click.prevent="logout">Выход ({{ user?.username }})</a></li>
              <li>
                <LocationSelector />
              </li>
              <li>
                <DeliveryTime />
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>

    <div class="container">
      <div class="page-title">
        <h1>{{ currentSection }}</h1>
      </div>
      <!-- новые блоки -->

      <Trends />
      <router-view />
    </div>

    <LoginModal v-if="showLogin" @close="showLogin = false" @login="handleLogin" />
    <ProductModal v-if="selectedProduct" :product="selectedProduct" @close="selectedProduct = null"
      @order="orderProduct = $event" />
    <OrderModal v-if="orderProduct" :product="orderProduct" @close="orderProduct = null" @submit="handleOrderSubmit" />
    <Footer />
  </div>
</template>

<script>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import LoginModal from '@/components/LoginModal.vue'
import ProductModal from '@/components/ProductModal.vue'
import OrderModal from '@/components/OrderModal.vue'
import Footer from '@/components/Footer.vue'
// новые компоненты
import Trends from '@/components/Trends.vue'
import DeliveryTime from '@/components/DeliveryTime.vue'
import LocationSelector from '@/components/LocationSelector.vue'

export default {
  name: 'App',
  components: {
    Trends, DeliveryTime, LocationSelector,
    LoginModal,
    ProductModal,
    OrderModal,
    Footer
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const authStore = useAuthStore()

    const isMobileMenuOpen = ref(false)
    const showLogin = ref(false)
    const selectedProduct = ref(null)
    const orderProduct = ref(null)

    const sectionTitles = {
      'compositions': 'Композиции',
      'bouquets': 'Букеты',
      'wedding-compositions': 'Свадебные композиции',
      'wedding-bouquets': 'Свадебные букеты',
      'decoration': 'Оформление и декор',
      'delivery': 'Информация о доставке',
      'admin': 'Административная панель'
    }

    const currentSection = computed(() => sectionTitles[route.name] || 'Композиции')
    const isAuthenticated = computed(() => authStore.isAuthenticated)
    const isAdmin = computed(() => authStore.user?.role === 'ADMIN')
    const user = computed(() => authStore.user)

    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value
    }

    const handleLogin = (userData) => {
      authStore.setUser(userData)
      showLogin.value = false
    }

    const logout = () => {
      authStore.logout()
      router.push('/')
    }

    const handleOrderSubmit = () => {
      orderProduct.value = null
    }

    watch(route, () => {
      isMobileMenuOpen.value = false
    })

    onMounted(() => {
      authStore.checkAuth()
    })

    return {
      isMobileMenuOpen,
      showLogin,
      selectedProduct,
      orderProduct,
      currentSection,
      isAuthenticated,
      isAdmin,
      user,
      toggleMobileMenu,
      handleLogin,
      logout,
      handleOrderSubmit
    }
  }
}

</script>

<style>
/* Общие стили */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background-color: #f9f9f9;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

/* Шапка */
header {
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
}

.logo h1 {
  color: #4a7c59;
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
}

.logo-link {
  text-decoration: none;
}

/* Навигационное меню */
.nav-menu {
  display: flex;
  list-style: none;
  gap: 5px;
}

.nav-menu li {
  text-align: center;
}

.nav-menu a {
  text-decoration: none;
  color: #555;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 8px;
  border-radius: 4px;
  font-family: 'Cormorant Garamond', serif;
  font-size: 14px;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  color: #666;
  height: 60px;
  line-height: 1.2;
  word-wrap: break-word;
  white-space: normal;
  min-width: 120px;
}

.nav-menu a:hover,
.nav-menu a.router-link-active {
  background: #4a7c59;
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(74, 124, 89, 0.2);
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
}

/* Заголовок страницы */
.page-title {
  margin: 30px 0;
  text-align: center;
}

.page-title h1 {
  color: #4a7c59;
  font-size: 2.5rem;
  font-weight: 300;
  border-bottom: 2px solid #d4a574;
  padding-bottom: 10px;
  display: inline-block;
  font-family: 'Cormorant Garamond', serif;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Адаптивность */
@media (max-width: 1024px) {
  .nav-menu a {
    font-size: 13px;
    min-width: 100px;
  }
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }

  nav {
    width: 100%;
    margin-top: 15px;
    display: none;
  }

  nav.mobile-open {
    display: block;
  }

  .nav-menu {
    flex-direction: column;
    gap: 3px;
  }

  .nav-menu li {
    margin: 3px 0;
  }

  .nav-menu a {
    font-size: 14px;
    padding: 12px 6px;
    height: auto;
    min-width: auto;
  }

  .mobile-menu-btn {
    display: block;
    position: absolute;
    top: 15px;
    right: 15px;
  }

  .page-title h1 {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .nav-menu a {
    font-size: 13px;
    padding: 10px 4px;
  }

  .logo h1 {
    font-size: 24px;
  }
}
</style>
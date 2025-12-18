import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// Создаем экземпляр приложения
const app = createApp(App)

// Используем плагины
app.use(createPinia())
app.use(router)

// Монтируем приложение
app.mount('#app')
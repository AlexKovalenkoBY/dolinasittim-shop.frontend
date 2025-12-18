<template>
  <div class="modal" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Вход в систему</h3>
        <button class="close-modal" @click="$emit('close')">&times;</button>
      </div>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username">Имя пользователя:</label>
          <input type="text" id="username" v-model="loginForm.username" required>
        </div>
        <div class="form-group">
          <label for="password">Пароль:</label>
          <input type="password" id="password" v-model="loginForm.password" required>
        </div>
        <button type="submit" class="submit-order" :disabled="loading">
          {{ loading ? 'Вход...' : 'Войти' }}
        </button>
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import api from '@/services/api'

export default {
  name: 'LoginModal',
  emits: ['close', 'login'],
  setup(props, { emit }) {
    const loginForm = ref({
      username: '',
      password: ''
    })
    const loading = ref(false)
    const error = ref('')

    const handleLogin = async () => {
      loading.value = true
      error.value = ''
      
      try {
        const response = await api.post('/auth/login', loginForm.value)
        emit('login', response.data)
        emit('close')
      } catch (err) {
        error.value = 'Ошибка входа. Проверьте имя пользователя и пароль.'
      } finally {
        loading.value = false
      }
    }

    return {
      loginForm,
      loading,
      error,
      handleLogin
    }
  }
}
</script>

<style scoped>
.error-message {
  color: #dc3545;
  margin-top: 10px;
  text-align: center;
}
</style>
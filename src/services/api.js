import axios from 'axios'

// Создаем экземпляр axios
const api = axios.create({
  baseURL: '/api', // соответствует прокси в vite.config.js
  timeout: 10000
})

// Интерцептор запроса: добавляем токен, если есть
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Интерцептор ответа: обработка ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      delete api.defaults.headers.common['Authorization']
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export default api

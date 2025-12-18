import { defineStore } from 'pinia'
import Cookies from 'js-cookie'

export const useSessionStore = defineStore('session', {
  state: () => ({
    user: null,
    token: null
  }),
  actions: {
    login(user, token) {
      this.user = user
      this.token = token
      Cookies.set('session_user', JSON.stringify(user))
      Cookies.set('session_token', token)
    },
    logout() {
      this.user = null
      this.token = null
      Cookies.remove('session_user')
      Cookies.remove('session_token')
    },
    restore() {
      const user = Cookies.get('session_user')
      const token = Cookies.get('session_token')
      if (user && token) {
        this.user = JSON.parse(user)
        this.token = token
      }
    }
  }
})

import { defineStore } from 'pinia'
import cartService from '../services/cartService'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    userId: 1 // временно фиксированный пользователь
  }),
  actions: {
    async loadCart() {
      this.items = (await cartService.getCart(this.userId)).items
    },
    async addToCart(productId, quantity = 1) {
      this.items = (await cartService.addItem(this.userId, productId, quantity)).items
    },
    async removeFromCart(productId) {
      this.items = (await cartService.removeItem(this.userId, productId)).items
    }
  }
})

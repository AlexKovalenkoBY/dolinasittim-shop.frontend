import axios from 'axios'

const API_URL = 'http://localhost:8080/cart'

export default {
  async getCart(userId) {
    const res = await axios.get(API_URL, { params: { userId } })
    return res.data
  },
  async addItem(userId, productId, quantity) {
    const res = await axios.post(`${API_URL}/add`, null, {
      params: { userId, productId, quantity }
    })
    return res.data
  },
  async removeItem(userId, productId) {
    const res = await axios.delete(`${API_URL}/remove/${productId}`, {
      params: { userId }
    })
    return res.data
  }
}

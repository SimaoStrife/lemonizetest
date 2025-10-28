const API_BASE = 'https://dummyjson.com'


export const api = {
  async getProducts() {
    const response = await fetch(`${API_BASE}/products`)
    return response.json()
  },

  async searchProducts(query) {
    const response = await fetch(`${API_BASE}/products/search?q=${query}`)
    return response.json()
  },

  async getProductsByCategory(category) {
    const response = await fetch(`${API_BASE}/products/category/${category}`)
    return response.json()
  },

  async getProductById(id) {
    const response = await fetch(`${API_BASE}/products/${id}`)
    return response.json()
  }
}

import { api } from "./api"

export const productService = {
  async list(params = {}) {
    const { data } = await api.get("/products", { params })
    return data
  },
  async getBySlug(slug) {
    const { data } = await api.get(`/products/${encodeURIComponent(slug)}`)
    return data.product
  },
  async create(payload) {
    const { data } = await api.post("/products", payload)
    return data.product
  },
  async update(id, payload) {
    const { data } = await api.put(`/products/${id}`, payload)
    return data.product
  },
  async remove(id) {
    const { data } = await api.delete(`/products/${id}`)
    return data
  },
}

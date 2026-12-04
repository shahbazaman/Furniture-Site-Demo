import { api } from "./api"

export const categoryService = {
  async list(params = {}) {
    const { data } = await api.get("/categories", { params })
    return data.categories || []
  },
  async getBySlug(slug) {
    const { data } = await api.get(`/categories/${encodeURIComponent(slug)}`)
    return data.category
  },
  async create(payload) {
    const { data } = await api.post("/categories", payload)
    return data.category
  },
  async update(id, payload) {
    const { data } = await api.put(`/categories/${id}`, payload)
    return data.category
  },
  async remove(id) {
    const { data } = await api.delete(`/categories/${id}`)
    return data
  },
}

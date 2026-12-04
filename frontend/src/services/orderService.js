import { api } from "./api"

export const orderService = {
  async create(payload) {
    const { data } = await api.post("/orders", payload)
    return data
  },
  async verifyPayment(payload) {
    const { data } = await api.post("/orders/verify-payment", payload)
    return data.order
  },
  async list() {
    const { data } = await api.get("/orders")
    return data.orders || []
  },
  async getById(id) {
    const { data } = await api.get(`/orders/${id}`)
    return data.order
  },
  async updateStatus(id, payload) {
    const { data } = await api.put(`/orders/${id}/status`, payload)
    return data.order
  },
}

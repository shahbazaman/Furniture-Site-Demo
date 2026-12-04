import { api } from "./api"

export const testimonialService = {
  async list(params = {}) {
    const { data } = await api.get("/testimonials", { params })
    return data.testimonials || []
  },
  async create(payload) {
    const { data } = await api.post("/testimonials", payload)
    return data.testimonial
  },
  async update(id, payload) {
    const { data } = await api.put(`/testimonials/${id}`, payload)
    return data.testimonial
  },
  async remove(id) {
    const { data } = await api.delete(`/testimonials/${id}`)
    return data
  },
}

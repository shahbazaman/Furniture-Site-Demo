import { api } from "./api"

export const enquiryService = {
  async create(payload) {
    const { data } = await api.post("/enquiries", payload)
    return data
  },
  async list(params = {}) {
    const { data } = await api.get("/enquiries", { params })
    return data.enquiries || []
  },
  async updateStatus(id, status) {
    const { data } = await api.put(`/enquiries/${id}`, { status })
    return data.enquiry
  },
  async remove(id) {
    const { data } = await api.delete(`/enquiries/${id}`)
    return data
  },
}

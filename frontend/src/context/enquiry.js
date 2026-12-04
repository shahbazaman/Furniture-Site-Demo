// Tiny shared store so the configurator can prefill the contact form.
export const enquiry = { message: "", meta: null, listeners: new Set() }
export const setEnquiry = (m, meta = null) => {
  enquiry.message = m
  enquiry.meta = meta
  enquiry.listeners.forEach((f) => f(m, meta))
}

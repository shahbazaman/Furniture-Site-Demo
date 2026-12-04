// Tiny shared store so the configurator can prefill the contact form.
export const enquiry = { message: "", listeners: new Set() }
export const setEnquiry = (m) => { enquiry.message = m; enquiry.listeners.forEach((f) => f(m)) }

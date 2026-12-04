import axios from "axios"

export const TOKEN_KEY = "ruvari_token"

export const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD ? "/api" : "http://localhost:5000/api"),
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? window.localStorage.getItem(TOKEN_KEY) : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

import { useEffect, useState } from "react"
import { productService } from "../services/productService"

export function useProducts(params = {}) {
  const [products, setProducts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const key = JSON.stringify(params)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    productService
      .list(params)
      .then((data) => {
        if (!active) return
        setProducts(data.products || [])
        setTotal(data.total ?? (data.products || []).length)
      })
      .catch((err) => {
        if (!active) return
        setError(err)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [key])

  return { products, total, loading, error }
}

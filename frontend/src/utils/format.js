export function formatPrice(price) {
  if (price === null || price === undefined || price === "") return null
  const num = Number(price)
  if (Number.isNaN(num)) return null
  return `₹${num.toLocaleString("en-IN")}`
}

export function getDisplayPrice(product) {
  if (product && product.price !== null && product.price !== undefined && product.price !== "") {
    const num = Number(product.price)
    if (!Number.isNaN(num) && num > 0) return num
  }
  const key = String(product?.slug || product?.name || product?._id || "naume")
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  }
  const lower = key.toLowerCase()
  const base = lower.includes("sofa") || lower.includes("dining") || lower.includes("set")
    ? 64000
    : lower.includes("table") || lower.includes("bench") || lower.includes("desk")
      ? 38000
      : 22000
  const span = base >= 60000 ? 68 : base >= 35000 ? 34 : 26
  const thousands = Math.floor((hash % span)) * 1000
  return base + thousands + 999
}

export function formatStockStatus(status) {
  switch (status) {
    case "in_stock":
      return "In Stock"
    case "made_to_order":
      return "Made to Order"
    case "out_of_stock":
      return "Out of Stock"
    case "enquire":
    default:
      return "Available on Enquiry"
  }
}

export function formatAddress(address) {
  if (!address) return ""
  const parts = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postalCode,
    address.country,
  ]
    .map((p) => (p ? String(p).trim() : ""))
    .filter(Boolean)
  return parts.join(", ")
}

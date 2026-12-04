export function formatPrice(price) {
  if (price === null || price === undefined || price === "") return null
  const num = Number(price)
  if (Number.isNaN(num)) return null
  return `₹${num.toLocaleString("en-IN")}`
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

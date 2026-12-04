export function normalizeWhatsAppNumber(raw = "") {
  const digits = String(raw).replace(/\D/g, "")
  return digits.length >= 7 ? digits : ""
}

export function buildWhatsAppUrl(
  whatsappNumber,
  { productName, url, material, colour, wood, customMessage } = {}
) {
  const digits = normalizeWhatsAppNumber(whatsappNumber)
  if (!digits) return null

  if (customMessage) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(customMessage)}`
  }

  const lines = []
  if (productName) {
    lines.push(`Hello RUVARI, I would like to enquire about ${productName}.`)
  } else {
    lines.push("Hello RUVARI, I would like to enquire about a bespoke furniture piece.")
  }

  const details = []
  if (material) details.push(`Material: ${material}`)
  if (colour) details.push(`Colour: ${colour}`)
  if (wood) details.push(`Wood finish: ${wood}`)
  if (details.length > 0) lines.push(details.join(" | "))
  if (url) lines.push(`Link: ${url}`)

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`
}

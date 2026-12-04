export function buildProductJsonLd(product, url) {
  if (!product) return null
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || undefined,
    sku: product.sku || undefined,
    image: Array.isArray(product.images) && product.images.length > 0 ? product.images : undefined,
    brand: {
      "@type": "Brand",
      name: "RUVARI",
    },
    category: product.category?.name || undefined,
    url,
  }

  if (typeof product.price === "number" && product.price > 0) {
    data.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability:
        product.stockStatus === "out_of_stock"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url,
    }
  }

  return data
}

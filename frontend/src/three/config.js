// Swatches shown in the configurator fallback when backend is offline.
export const FABRICS = [
  { id: "linen", label: "Premium Linen", rough: 0.92, metal: 0 },
  { id: "velvet", label: "Velvet", rough: 0.65, metal: 0 },
  { id: "leather", label: "Leather", rough: 0.42, metal: 0.05 },
  { id: "boucle", label: "Bouclé", rough: 1, metal: 0 },
  { id: "textured", label: "Textured Fabric", rough: 0.85, metal: 0 },
]
export const COLOURS = [
  { id: "ivory", label: "Ivory", hex: "#EFE9DD" },
  { id: "beige", label: "Beige", hex: "#C9B79C" },
  { id: "charcoal", label: "Charcoal", hex: "#3A3836" },
  { id: "walnut", label: "Walnut Brown", hex: "#6B4A35" },
  { id: "burgundy", label: "Burgundy", hex: "#603637" },
  { id: "olive", label: "Olive Green", hex: "#66684A" },
]
export const WOODS = [
  { id: "oak", label: "Natural Oak", hex: "#B58B5A" },
  { id: "walnut", label: "Walnut", hex: "#6F4B32" },
  { id: "dark", label: "Dark Walnut", hex: "#3B2619" },
  { id: "black", label: "Black Wood", hex: "#1C1A19" },
  { id: "ash", label: "Natural Ash", hex: "#D2BC98" },
]
// Material-name matchers for GLB models.
export const GLB_MATCH = {
  upholstery: /fabric|upholster|cushion|velvet|leather|cloth|sofa|couch|pillow/i,
  wood: /wood|leg|frame|feet|foot|bois/i,
}
export const MODEL_URL = "/models/GlamVelvetSofa.glb"

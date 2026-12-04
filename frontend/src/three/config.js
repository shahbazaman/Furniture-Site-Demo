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

// Distinct showcase models cycled on the Hero section on every page refresh.
export const HERO_MODELS = [
  "/models/SheenWoodLeatherSofa.glb",
  "/models/Sofa_01_1k.glb",
  "/models/living-room-sofa.glb",
  "/models/modern-leather-sofa.glb",
  "/models/SheenChair.glb",
  "/models/ChairDamaskPurplegold.glb",
  "/models/arm-chair-furniture.glb",
  "/models/furniture_couch.glb",
  "/models/table_and_chairs.glb",
  "/models/lounge_furniture.glb",
  "/models/office_furniture.glb",
  "/models/furniture_set_sofa_and_2_armchairs.glb",
  "/models/chair.glb",
  "/models/table.glb",
]

export function pickRandomHeroModel() {
  if (typeof window === "undefined" || HERO_MODELS.length === 0) return HERO_MODELS[0]
  try {
    const key = "ruvari_hero_model_idx"
    const prev = parseInt(window.sessionStorage.getItem(key) ?? "-1", 10)
    let next = Math.floor(Math.random() * HERO_MODELS.length)
    if (HERO_MODELS.length > 1 && next === prev) {
      next = (next + 1 + Math.floor(Math.random() * (HERO_MODELS.length - 1))) % HERO_MODELS.length
    }
    window.sessionStorage.setItem(key, String(next))
    return HERO_MODELS[next]
  } catch {
    return HERO_MODELS[Math.floor(Math.random() * HERO_MODELS.length)]
  }
}

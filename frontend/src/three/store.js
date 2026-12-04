// Shared scroll progress (0..1) written by GSAP ScrollTrigger, read by R3F useFrame.
export const scrollState = { hero: 0, story: 0 }
export const canWebGL = () => {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")) } catch { return false }
}

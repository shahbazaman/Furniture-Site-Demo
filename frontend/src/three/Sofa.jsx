import { useEffect, useMemo, useState, Suspense } from "react"
import { useGLTF } from "@react-three/drei"
import { GLB_MATCH, MODEL_URL } from "./config"

// PLACEHOLDER sofa built from primitives. Used when no GLB exists at modelUrl.
function PlaceholderSofa({ fabric, colour, wood }) {
  const up = { color: colour || "#603637", roughness: fabric?.rough ?? 0.75, metalness: fabric?.metal ?? 0 }
  const w = { color: wood || "#6F4B32", roughness: 0.55 }
  return (
    <group position={[0, 0.1, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}><boxGeometry args={[3.2, 0.35, 1.2]} /><meshStandardMaterial name="upholstery" {...up} /></mesh>
      {[-1.05, 0, 1.05].map((x) => <mesh key={x} castShadow position={[x, 0.75, 0.05]}><boxGeometry args={[1, 0.28, 1.05]} /><meshStandardMaterial name="upholstery" {...up} /></mesh>)}
      <mesh castShadow position={[0, 1.15, -0.5]}><boxGeometry args={[3.2, 0.9, 0.3]} /><meshStandardMaterial name="upholstery" {...up} /></mesh>
      {[-1.7, 1.7].map((x) => <mesh key={x} castShadow position={[x, 0.8, 0]}><boxGeometry args={[0.28, 0.9, 1.2]} /><meshStandardMaterial name="upholstery" {...up} /></mesh>)}
      {[[-1.45, -0.45], [1.45, -0.45], [-1.45, 0.45], [1.45, 0.45]].map(([x, z], i) => <mesh key={i} castShadow position={[x, 0.12, z]}><cylinderGeometry args={[0.07, 0.05, 0.3, 16]} /><meshStandardMaterial name="wood" {...w} /></mesh>)}
      <mesh position={[0, 0.3, 0]}><boxGeometry args={[3.3, 0.06, 1.25]} /><meshStandardMaterial name="wood" {...w} /></mesh>
    </group>
  )
}

function GlbSofa({ modelUrl, fabric, colour, wood }) {
  const { scene } = useGLTF(modelUrl)

  // Clone scene + materials so multiple Canvases (Hero, ScrollStory, Configurator)
  // on the same page do not steal the cached Object3D from each other.
  const cloned = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material = Array.isArray(o.material)
          ? o.material.map((m) => m.clone())
          : o.material.clone()
      }
    })
    return copy
  }, [scene])

  useEffect(() => {
    cloned.traverse((o) => {
      if (o.isLight) {
        o.intensity = 0
        return
      }
      if (!o.isMesh) return
      o.castShadow = true
      o.receiveShadow = true
      const mats = Array.isArray(o.material) ? o.material : [o.material]
      mats.forEach((m) => {
        if (!m?.color) return
        if (GLB_MATCH.wood.test(m.name) && wood) {
          m.color.set(wood)
        } else if (GLB_MATCH.upholstery.test(m.name)) {
          if (colour) m.color.set(colour)
          if (fabric?.rough !== undefined) m.roughness = fabric.rough
          if (fabric?.metal !== undefined) m.metalness = fabric.metal
        }
      })
    })
  }, [cloned, fabric, colour, wood])

  return <primitive object={cloned} scale={1.35} position={[0, 0, 0]} />
}

// Checks if a real model exists; otherwise shows the labelled placeholder.
export default function Sofa({ modelUrl = MODEL_URL, ...props }) {
  const targetUrl = modelUrl || MODEL_URL
  const [hasGlb, setHasGlb] = useState(false)

  useEffect(() => {
    let active = true
    setHasGlb(false)
    fetch(targetUrl, { method: "HEAD" })
      .then((r) => {
        if (!active) return
        setHasGlb(r.ok && !(r.headers.get("content-type") || "").includes("html"))
      })
      .catch(() => {
        if (active) setHasGlb(false)
      })
    return () => {
      active = false
    }
  }, [targetUrl])

  return hasGlb ? (
    <Suspense fallback={<PlaceholderSofa {...props} />}>
      <GlbSofa modelUrl={targetUrl} {...props} />
    </Suspense>
  ) : (
    <PlaceholderSofa {...props} />
  )
}

export const usingPlaceholder = (url = MODEL_URL) =>
  fetch(url, { method: "HEAD" })
    .then((r) => !(r.ok && !(r.headers.get("content-type") || "").includes("html")))
    .catch(() => true)

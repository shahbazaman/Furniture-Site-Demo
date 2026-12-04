import { useEffect, useState, Suspense } from "react"
import { useGLTF } from "@react-three/drei"
import { GLB_MATCH, MODEL_URL } from "./config"

// PLACEHOLDER sofa built from primitives. Used until /public/models/sofa.glb exists.
function PlaceholderSofa({ fabric, colour, wood }) {
  const up = { color: colour, roughness: fabric.rough, metalness: fabric.metal }
  const w = { color: wood, roughness: 0.55 }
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

function GlbSofa({ fabric, colour, wood }) {
  const { scene } = useGLTF(MODEL_URL)
  useEffect(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = true
      const m = o.material
      if (!m?.color) return
      if (GLB_MATCH.wood.test(m.name)) m.color.set(wood)
      else if (GLB_MATCH.upholstery.test(m.name)) { m.color.set(colour); m.roughness = fabric.rough }
    })
  }, [scene, fabric, colour, wood])
  return <primitive object={scene} />
}

// Checks if a real model exists; otherwise shows the labelled placeholder.
export default function Sofa(props) {
  const [hasGlb, setHasGlb] = useState(false)
  useEffect(() => {
    fetch(MODEL_URL, { method: "HEAD" }).then((r) => setHasGlb(r.ok && !(r.headers.get("content-type") || "").includes("html"))).catch(() => {})
  }, [])
  return hasGlb ? <Suspense fallback={<PlaceholderSofa {...props} />}><GlbSofa {...props} /></Suspense> : <PlaceholderSofa {...props} />
}
export const usingPlaceholder = () => fetch(MODEL_URL, { method: "HEAD" }).then((r) => !(r.ok && !(r.headers.get("content-type") || "").includes("html"))).catch(() => true)

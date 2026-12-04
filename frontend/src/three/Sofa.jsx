import { useEffect, useMemo, useState, Suspense } from "react"
import { useGLTF } from "@react-three/drei"
import * as THREE from "three"
import { GLB_MATCH, MODEL_URL } from "./config"

function GlbSofa({ modelUrl, fabric, colour, wood }) {
  const { scene } = useGLTF(modelUrl)

  // Clone scene + materials and normalize bounding box so any GLB fits the stage cleanly.
  const cloned = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse((o) => {
      if (o.isLight) {
        o.intensity = 0
        o.visible = false
        return
      }
      if (o.isMesh && o.material) {
        o.castShadow = true
        o.receiveShadow = true
        o.material = Array.isArray(o.material)
          ? o.material.map((m) => m.clone())
          : o.material.clone()
      }
    })

    copy.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(copy)
    const size = new THREE.Vector3()
    const center = new THREE.Vector3()
    box.getSize(size)
    box.getCenter(center)

    const maxDim = Math.max(size.x, size.y, size.z)
    if (maxDim > 0 && Number.isFinite(maxDim)) {
      const horizMax = Math.max(size.x, size.z, 0.001)
      const scale = Math.min(2.8 / horizMax, 1.85 / (size.y || 1))
      copy.scale.setScalar(scale)
      copy.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale)
    }
    return copy
  }, [scene])

  useEffect(() => {
    if (!fabric && !colour && !wood) return
    cloned.traverse((o) => {
      if (!o.isMesh) return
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

  return <primitive object={cloned} />
}

// Loads real GLB directly with no boxy primitive skeleton or loader while fetching.
export default function Sofa({ modelUrl = MODEL_URL, ...props }) {
  const targetUrl = modelUrl || MODEL_URL
  const isLocalModel = targetUrl.startsWith("/models/")
  const [hasGlb, setHasGlb] = useState(isLocalModel)

  useEffect(() => {
    if (isLocalModel) {
      setHasGlb(true)
      return
    }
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
  }, [targetUrl, isLocalModel])

  if (!hasGlb) return null
  return (
    <Suspense fallback={null}>
      <GlbSofa modelUrl={targetUrl} {...props} />
    </Suspense>
  )
}

export const usingPlaceholder = (url = MODEL_URL) =>
  fetch(url, { method: "HEAD" })
    .then((r) => !(r.ok && !(r.headers.get("content-type") || "").includes("html")))
    .catch(() => true)

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, ContactShadows, OrbitControls } from "@react-three/drei"
import { useRef, Suspense } from "react"
import * as THREE from "three"
import Sofa from "./Sofa"
import { scrollState } from "./store"
import { FABRICS, COLOURS, WOODS, MODEL_URL } from "./config"

const mobile = () => typeof window !== "undefined" && window.innerWidth < 768

function ScrollRig({ k, children }) {
  const g = useRef(); const mouse = useRef({ x: 0 })
  const { camera } = useThree()
  useFrame((s, dt) => {
    const p = scrollState[k]
    mouse.current.x += (s.pointer.x - mouse.current.x) * 0.05
    g.current.rotation.y = -0.5 + p * Math.PI * 1.4 + mouse.current.x * 0.15
    const z = THREE.MathUtils.lerp(8, k === "hero" ? 5.2 : 3.4, Math.min(1, p * 1.4))
    const y = THREE.MathUtils.lerp(1.8, k === "hero" ? 1.4 : 1.1, p)
    camera.position.z += (z - camera.position.z) * Math.min(1, dt * 4)
    camera.position.y += (y - camera.position.y) * Math.min(1, dt * 4)
    camera.lookAt(0, 0.8, 0)
  })
  return <group ref={g}>{children}</group>
}

function Room() {
  const mats = useRef([])
  useFrame(() => { const o = THREE.MathUtils.smoothstep(scrollState.story, 0.6, 0.9); mats.current.forEach((m) => m && (m.opacity = o)) })
  const mk = (i) => (m) => (mats.current[i] = m)
  return (
    <group>
      <mesh position={[0, 2.5, -2.2]}><planeGeometry args={[14, 6]} /><meshStandardMaterial ref={mk(0)} color="#EAE2D6" transparent opacity={0} /></mesh>
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[10, 6]} /><meshStandardMaterial ref={mk(1)} color="#75523D" transparent opacity={0} /></mesh>
      <mesh position={[0, 0.02, 0.5]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[5, 3.4]} /><meshStandardMaterial ref={mk(2)} color="#C6AE91" transparent opacity={0} /></mesh>
    </group>
  )
}

export function ScrollStage({ k = "hero", room = false, fabricId = "velvet", colourId = "burgundy", woodId = "walnut" }) {
  const fabric = FABRICS.find((f) => f.id === fabricId) || FABRICS[0]
  const colour = (COLOURS.find((c) => c.id === colourId) || COLOURS[0]).hex
  const wood = (WOODS.find((w) => w.id === woodId) || WOODS[0]).hex
  return (
    <Canvas shadows={!mobile()} dpr={mobile() ? [1, 1.25] : [1, 1.75]} camera={{ position: [0, 1.8, 8], fov: 35 }} gl={{ antialias: !mobile() }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 3]} intensity={1.4} castShadow />
        <Environment preset="apartment" />
        <ScrollRig k={k}><Sofa fabric={fabric} colour={colour} wood={wood} /></ScrollRig>
        {room && <Room />}
        <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={10} blur={2.4} far={3} />
      </Suspense>
    </Canvas>
  )
}

const PRESETS = { front: [0, 1.4, 6], side: [6, 1.4, 0.01], rear: [0, 1.4, -6], reset: [3.5, 2, 5.5] }
function CamMove({ view }) {
  const { camera } = useThree(); const t = useRef(0)
  useFrame((_, dt) => {
    if (!view) return
    const [x, y, z] = PRESETS[view.name]; t.current = view.stamp
    camera.position.lerp(new THREE.Vector3(x, y, z), Math.min(1, dt * 4)); camera.lookAt(0, 0.8, 0)
  })
  return null
}

export function ConfigStage({
  fabric,
  colour,
  wood,
  modelUrl = MODEL_URL,
  fabricId,
  colourId,
  woodId,
  view,
}) {
  const resolvedFabric = fabric || FABRICS.find((f) => f.id === fabricId) || FABRICS[0]
  const resolvedColour = colour || (COLOURS.find((c) => c.id === colourId) || COLOURS[0]).hex
  const resolvedWood = wood || (WOODS.find((w) => w.id === woodId) || WOODS[0]).hex

  return (
    <Canvas shadows={!mobile()} dpr={[1, 1.5]} camera={{ position: [3.5, 2, 5.5], fov: 35 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} /><directionalLight position={[4, 6, 3]} intensity={1.3} castShadow />
        <Environment preset="apartment" />
        <Sofa modelUrl={modelUrl} fabric={resolvedFabric} colour={resolvedColour} wood={resolvedWood} />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={10} blur={2.4} far={3} />
        <OrbitControls enablePan={false} minDistance={3} maxDistance={9} maxPolarAngle={Math.PI / 2.05} target={[0, 0.8, 0]} />
        <CamMove view={view} />
      </Suspense>
    </Canvas>
  )
}

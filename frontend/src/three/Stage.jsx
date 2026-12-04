import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, Lightformer, ContactShadows, OrbitControls } from "@react-three/drei"
import { Component, useRef, Suspense } from "react"
import * as THREE from "three"
import Sofa from "./Sofa"
import { scrollState } from "./store"
import { FABRICS, COLOURS, WOODS, MODEL_URL } from "./config"

const mobile = () => typeof window !== "undefined" && window.innerWidth < 768

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(err) {
    console.error("R3F CanvasErrorBoundary:", err)
  }
  render() {
    if (this.state.hasError) return this.props.fallback || null
    return this.props.children
  }
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer
        form="rect"
        intensity={2.2}
        color="#fff8ee"
        position={[0, 5, 2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[12, 8, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.5}
        color="#f3e5d3"
        position={[6, 2.5, 4]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[8, 5, 1]}
      />
      <Lightformer
        form="rect"
        intensity={0.9}
        color="#d7c4b0"
        position={[-6, 2, -2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[8, 5, 1]}
      />
      <Lightformer
        form="ring"
        intensity={0.8}
        color="#ffffff"
        position={[0, 3, -6]}
        scale={5}
      />
    </Environment>
  )
}

function ScrollRig({ k, children }) {
  const g = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const { camera, size } = useThree()

  useFrame((s, dt) => {
    if (!g.current) return
    const p = scrollState[k] || 0
    mouse.current.x += (s.pointer.x - mouse.current.x) * 0.05
    mouse.current.y += (s.pointer.y - mouse.current.y) * 0.05

    const isWide = size.width >= 1024
    const isTablet = size.width >= 640 && size.width < 1024
    const aspect = size.width / Math.max(1, size.height)

    // Keep wide models framed cleanly on portrait/tablet screens and shifted right on desktop hero.
    const startX = k === "hero" ? (isWide ? 1.35 : isTablet ? 0.55 : 0) : 0
    const targetX = THREE.MathUtils.lerp(startX, 0, Math.min(1, p * 1.6))
    const targetY = k === "hero" && !isWide ? THREE.MathUtils.lerp(isTablet ? -0.65 : -0.5, 0, Math.min(1, p * 1.5)) : 0

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const idleYaw = !reduced && p < 0.05 ? Math.sin(s.clock.elapsedTime * 0.5) * 0.08 : 0

    g.current.position.x += (targetX - g.current.position.x) * Math.min(1, dt * 4)
    g.current.position.y += (targetY - g.current.position.y) * Math.min(1, dt * 4)
    g.current.rotation.y = -0.45 + idleYaw + p * Math.PI * 1.4 + mouse.current.x * 0.22
    g.current.rotation.x = mouse.current.y * 0.04

    const baseZ = THREE.MathUtils.lerp(
      k === "hero" ? 6.6 : 7.5,
      k === "hero" ? 4.8 : 3.6,
      Math.min(1, p * 1.4)
    )
    const aspectBoost = aspect < 1 ? 1 / Math.max(0.62, aspect) : 1
    const z = baseZ * aspectBoost
    const y = THREE.MathUtils.lerp(1.65, k === "hero" ? 1.3 : 1.05, p)

    camera.position.z += (z - camera.position.z) * Math.min(1, dt * 4)
    camera.position.y += (y - camera.position.y) * Math.min(1, dt * 4)
    camera.lookAt(0, k === "hero" && !isWide ? 0.35 : 0.55, 0)
  })
  return <group ref={g}>{children}</group>
}

function Room() {
  const mats = useRef([])
  useFrame(() => {
    const o = THREE.MathUtils.smoothstep(scrollState.story, 0.6, 0.9)
    mats.current.forEach((m) => m && (m.opacity = o))
  })
  const mk = (i) => (m) => (mats.current[i] = m)
  return (
    <group>
      <mesh position={[0, 2.5, -2.2]}>
        <planeGeometry args={[14, 6]} />
        <meshStandardMaterial ref={mk(0)} color="#EAE2D6" transparent opacity={0} />
      </mesh>
      <mesh position={[-5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial ref={mk(1)} color="#75523D" transparent opacity={0} />
      </mesh>
      <mesh position={[0, 0.02, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 3.4]} />
        <meshStandardMaterial ref={mk(2)} color="#C6AE91" transparent opacity={0} />
      </mesh>
    </group>
  )
}

export function ScrollStage({
  k = "hero",
  room = false,
  modelUrl = MODEL_URL,
  fabricId = null,
  colourId = null,
  woodId = null,
}) {
  const fabric = fabricId ? FABRICS.find((f) => f.id === fabricId) || FABRICS[0] : null
  const colour = colourId ? (COLOURS.find((c) => c.id === colourId) || COLOURS[0]).hex : null
  const wood = woodId ? (WOODS.find((w) => w.id === woodId) || WOODS[0]).hex : null
  return (
    <Canvas
      shadows={!mobile()}
      dpr={mobile() ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 1.65, 6.6], fov: 35 }}
      gl={{ antialias: !mobile() }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.8} castShadow />
      <directionalLight position={[-4, 3, -2]} intensity={0.5} color="#C6AE91" />
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <StudioEnvironment />
        </Suspense>
      </CanvasErrorBoundary>
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <ScrollRig k={k}>
            <Sofa modelUrl={modelUrl} fabric={fabric} colour={colour} wood={wood} />
          </ScrollRig>
        </Suspense>
      </CanvasErrorBoundary>
      {room && <Room />}
      <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={10} blur={2.4} far={3} />
    </Canvas>
  )
}

const PRESETS = {
  front: [0, 1.25, 5.5],
  side: [5.5, 1.25, 0.01],
  rear: [0, 1.25, -5.5],
  reset: [3.4, 1.85, 5.2],
}

function CamMove({ view }) {
  const { camera } = useThree()
  const active = useRef(0)
  useFrame((_, dt) => {
    if (!view || view.stamp === active.current) return
    const [x, y, z] = PRESETS[view.name]
    const target = new THREE.Vector3(x, y, z)
    camera.position.lerp(target, Math.min(1, dt * 6))
    camera.lookAt(0, 0.55, 0)
    if (camera.position.distanceTo(target) < 0.05) {
      active.current = view.stamp
    }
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
    <Canvas shadows={!mobile()} dpr={[1, 1.5]} camera={{ position: [3.4, 1.85, 5.2], fov: 35 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.7} castShadow />
      <directionalLight position={[-4, 3, -2]} intensity={0.5} color="#C6AE91" />
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <StudioEnvironment />
        </Suspense>
      </CanvasErrorBoundary>
      <CanvasErrorBoundary>
        <Suspense fallback={null}>
          <Sofa modelUrl={modelUrl} fabric={resolvedFabric} colour={resolvedColour} wood={resolvedWood} />
        </Suspense>
      </CanvasErrorBoundary>
      <ContactShadows position={[0, 0.01, 0]} opacity={0.45} scale={10} blur={2.4} far={3} />
      <OrbitControls
        enablePan={false}
        minDistance={2.8}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.55, 0]}
      />
      <CamMove view={view} />
    </Canvas>
  )
}

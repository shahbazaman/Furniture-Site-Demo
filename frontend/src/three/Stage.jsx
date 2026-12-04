import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, Lightformer, ContactShadows, OrbitControls, Html } from "@react-three/drei"
import { Component, Suspense, useEffect, useRef, useState } from "react"
import * as THREE from "three"
import Sofa from "./Sofa"
import { scrollState } from "./store"
import { FABRICS, COLOURS, WOODS, MODEL_URL } from "./config"

const mobile = () => typeof window !== "undefined" && window.innerWidth < 768

function useCanvasState(ref, { eager = false, rootMargin = "500px 0px" } = {}) {
  const [state, setState] = useState({ activated: eager, inView: eager })
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setState({ activated: true, inView: true })
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setState((prev) => ({
            activated: prev.activated || entry.isIntersecting,
            inView: entry.isIntersecting,
          }))
        })
      },
      { rootMargin }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, rootMargin])
  return state
}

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

const STORY_CALLOUTS = [
  {
    id: "cushion",
    part: "Cushion",
    material: "Leather Fabric",
    pos: [0.0, 1.08, 0.1],
    range: [0.14, 0.39],
    side: "right",
  },
  {
    id: "shell",
    part: "Shell",
    material: "Molded Timber",
    pos: [-0.56, 0.92, -0.05],
    range: [0.36, 0.61],
    side: "left",
  },
  {
    id: "leg",
    part: "Legs & Base",
    material: "Brushed Steel",
    pos: [-0.26, 0.18, -0.26],
    range: [0.58, 0.83],
    side: "right",
  },
]

function StoryHotspot({ part, material, pos, range, side }) {
  const cardRef = useRef()
  const [start, end] = range

  useFrame(() => {
    const el = cardRef.current
    if (!el) return
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      el.style.opacity = "1"
      el.style.transform = "translate3d(0, 0, 0) scale(1)"
      return
    }
    const p = scrollState.story || 0
    const fadeIn = THREE.MathUtils.smoothstep(p, start, start + 0.05)
    const fadeOut = 1 - THREE.MathUtils.smoothstep(p, end - 0.05, end)
    const alpha = Math.max(0, Math.min(1, fadeIn * fadeOut))
    el.style.opacity = alpha.toFixed(3)
    el.style.transform = `translate3d(0, ${(1 - alpha) * 8}px, 0) scale(${0.9 + alpha * 0.1})`
  })

  const isLeft = side === "left"

  return (
    <Html position={pos} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        ref={cardRef}
        style={{ opacity: 0 }}
        className={
          "flex items-center select-none transition-none " +
          (isLeft ? "flex-row-reverse -translate-x-1/2" : "translate-x-1/2")
        }
      >
        <span className="relative flex h-3.5 w-3.5 shrink-0 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-burgundy opacity-45" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-burgundy ring-2 ring-ivory" />
        </span>
        <span className="h-px w-7 sm:w-12 bg-burgundy/80 shrink-0" />
        <div className="bg-ivory/95 backdrop-blur-md border border-champagne px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-lg whitespace-nowrap">
          <p className="text-[9px] tracking-[0.22em] uppercase text-walnut leading-none">{part}</p>
          <p className="serif text-base sm:text-lg text-charcoal leading-tight mt-0.5">
            {material}
          </p>
        </div>
      </div>
    </Html>
  )
}

function ScrollRig({ k, showCallouts = false, children }) {
  const g = useRef()
  const mouse = useRef({ x: 0, y: 0 })
  const lookTarget = useRef(new THREE.Vector3(0, 0.55, 0))
  const { camera, size } = useThree()

  useFrame((s, dt) => {
    if (!g.current) return
    const p = scrollState[k] || 0
    mouse.current.x += (s.pointer.x - mouse.current.x) * 0.05
    mouse.current.y += (s.pointer.y - mouse.current.y) * 0.05

    const isWide = size.width >= 1024
    const isTablet = size.width >= 640 && size.width < 1024
    const aspect = size.width / Math.max(1, size.height)

    const startX = k === "hero" ? (isWide ? 1.35 : isTablet ? 0.55 : 0) : 0
    const targetX = THREE.MathUtils.lerp(startX, 0, Math.min(1, p * 1.6))
    const targetY =
      k === "hero" && !isWide
        ? THREE.MathUtils.lerp(isTablet ? -0.65 : -0.5, 0, Math.min(1, p * 1.5))
        : 0

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const idleYaw = !reduced && p < 0.05 ? Math.sin(s.clock.elapsedTime * 0.5) * 0.08 : 0

    g.current.position.x += (targetX - g.current.position.x) * Math.min(1, dt * 4)
    g.current.position.y += (targetY - g.current.position.y) * Math.min(1, dt * 4)
    g.current.rotation.y =
      (k === "story" ? -0.35 : -0.45) + idleYaw + p * Math.PI * 1.35 + mouse.current.x * 0.18
    g.current.rotation.x = mouse.current.y * 0.04

    const aspectBoost = aspect < 1 ? 1 / Math.max(0.62, aspect) : 1
    let desiredZ
    let desiredY
    let desiredLookY = k === "hero" && !isWide ? 0.35 : 0.55

    if (k === "story") {
      // Choreography: Overview -> Cushion (Leather) -> Shell (Wood) -> Steel Leg -> Full Room
      const legFocus =
        THREE.MathUtils.smoothstep(p, 0.54, 0.64) *
        (1 - THREE.MathUtils.smoothstep(p, 0.78, 0.88))
      const cushionFocus =
        THREE.MathUtils.smoothstep(p, 0.12, 0.22) *
        (1 - THREE.MathUtils.smoothstep(p, 0.36, 0.46))

      desiredZ = THREE.MathUtils.lerp(6.4, 3.85, Math.min(1, p * 2.2))
      desiredZ = THREE.MathUtils.lerp(desiredZ, 5.1, THREE.MathUtils.smoothstep(p, 0.8, 0.96))
      desiredZ -= legFocus * 0.55
      desiredZ *= aspectBoost

      desiredY = THREE.MathUtils.lerp(1.55, 1.15, Math.min(1, p * 1.5))
      desiredY = THREE.MathUtils.lerp(desiredY, 0.65, legFocus)
      desiredY = THREE.MathUtils.lerp(desiredY, 1.35, THREE.MathUtils.smoothstep(p, 0.82, 0.98))

      desiredLookY = 0.72 + cushionFocus * 0.16 - legFocus * 0.48
    } else {
      const baseZ = THREE.MathUtils.lerp(6.6, 4.8, Math.min(1, p * 1.4))
      desiredZ = baseZ * aspectBoost
      desiredY = THREE.MathUtils.lerp(1.65, 1.3, p)
    }

    camera.position.z += (desiredZ - camera.position.z) * Math.min(1, dt * 4.5)
    camera.position.y += (desiredY - camera.position.y) * Math.min(1, dt * 4.5)
    lookTarget.current.y += (desiredLookY - lookTarget.current.y) * Math.min(1, dt * 4.5)
    camera.lookAt(lookTarget.current)
  })

  return (
    <group ref={g}>
      {children}
      {showCallouts && STORY_CALLOUTS.map((c) => <StoryHotspot key={c.id} {...c} />)}
    </group>
  )
}

function Room() {
  const mats = useRef([])
  useFrame(() => {
    const o = THREE.MathUtils.smoothstep(scrollState.story, 0.76, 0.96)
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
  callouts = false,
  modelUrl = MODEL_URL,
  fabricId = null,
  colourId = null,
  woodId = null,
}) {
  const wrapRef = useRef()
  const { activated, inView } = useCanvasState(wrapRef, { eager: k === "hero" })
  const fabric = fabricId ? FABRICS.find((f) => f.id === fabricId) || FABRICS[0] : null
  const colour = colourId ? (COLOURS.find((c) => c.id === colourId) || COLOURS[0]).hex : null
  const wood = woodId ? (WOODS.find((w) => w.id === woodId) || WOODS[0]).hex : null
  return (
    <div ref={wrapRef} className="w-full h-full">
      {activated && (
        <Canvas
          frameloop={inView ? "always" : "never"}
          shadows={!mobile()}
          dpr={mobile() ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 1.65, 6.6], fov: 35 }}
          gl={{ antialias: !mobile(), powerPreference: "high-performance" }}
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
              <ScrollRig k={k} showCallouts={callouts}>
                <Sofa modelUrl={modelUrl} fabric={fabric} colour={colour} wood={wood} />
              </ScrollRig>
            </Suspense>
          </CanvasErrorBoundary>
          {room && <Room />}
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.45}
            scale={10}
            blur={2.4}
            far={3}
            resolution={256}
          />
        </Canvas>
      )}
    </div>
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
  const wrapRef = useRef()
  const { activated, inView } = useCanvasState(wrapRef)
  const resolvedFabric = fabric || FABRICS.find((f) => f.id === fabricId) || FABRICS[0]
  const resolvedColour = colour || (COLOURS.find((c) => c.id === colourId) || COLOURS[0]).hex
  const resolvedWood = wood || (WOODS.find((w) => w.id === woodId) || WOODS[0]).hex

  return (
    <div ref={wrapRef} className="w-full h-full">
      {activated && (
        <Canvas
          frameloop={inView ? "always" : "never"}
          shadows={!mobile()}
          dpr={[1, 1.5]}
          camera={{ position: [3.4, 1.85, 5.2], fov: 35 }}
        >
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
              <Sofa
                modelUrl={modelUrl}
                fabric={resolvedFabric}
                colour={resolvedColour}
                wood={resolvedWood}
              />
            </Suspense>
          </CanvasErrorBoundary>
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.45}
            scale={10}
            blur={2.4}
            far={3}
            resolution={256}
            frames={1}
          />
          <OrbitControls
            enablePan={false}
            minDistance={2.8}
            maxDistance={9}
            maxPolarAngle={Math.PI / 2.05}
            target={[0, 0.55, 0]}
          />
          <CamMove view={view} />
        </Canvas>
      )}
    </div>
  )
}

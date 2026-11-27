import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import AbstractSculpture from './AbstractSculpture.jsx'

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl')
    const supported = Boolean(gl && window.WebGLRenderingContext)
    if (gl && typeof gl.getExtension === 'function') {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
    return supported
  } catch {
    return false
  }
}

const INITIAL_WEBGL_SUPPORT = detectWebGLSupport()

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('[HeroScene] Three.js rendering error:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function SculptureFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="absolute inset-6 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 60% 38%, rgba(182, 255, 72, 0.16), rgba(255, 255, 255, 0.04) 45%, transparent 72%)',
        }}
      />
      <div
        className="relative flex h-[60%] w-[60%] items-center justify-center rounded-full border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #484848 0%, #1c1c1c 32%, #0d0d0d 68%, #060606 100%)',
        }}
      >
        <div
          className="h-[52%] w-[52%] rounded-full border border-white/15"
          style={{
            background:
              'conic-gradient(from 210deg at 50% 50%, rgba(255,255,255,0.22) 0deg, transparent 85deg, rgba(182,255,72,0.26) 190deg, transparent 275deg, rgba(255,255,255,0.12) 360deg)',
          }}
        />
      </div>
    </div>
  )
}

function WebGLContextGuard({ onContextLost, onContextRestored }) {
  const gl = useThree((state) => state.gl)

  useEffect(() => {
    const domElement = gl?.domElement
    if (!domElement) return

    let active = true

    const handleLost = (event) => {
      event.preventDefault()
      if (active) {
        onContextLost()
      }
    }

    const handleRestored = () => {
      if (active) {
        onContextRestored()
      }
    }

    domElement.addEventListener('webglcontextlost', handleLost)
    domElement.addEventListener('webglcontextrestored', handleRestored)

    return () => {
      active = false
      domElement.removeEventListener('webglcontextlost', handleLost)
      domElement.removeEventListener('webglcontextrestored', handleRestored)
    }
  }, [gl, onContextLost, onContextRestored])

  return null
}

function StudioEnvironment() {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    invalidate()
  }, [invalidate])

  return (
    <Environment resolution={256} frames={1}>
      {/* Deep near-black studio shell */}
      <color attach="background" args={['#090909']} />

      {/* Overhead crisp white softbox for liquid-chrome specular streaks */}
      <Lightformer
        form="rect"
        intensity={4.2}
        color="#ffffff"
        position={[0, 4.5, 1.5]}
        rotation={[Math.PI / 2.2, 0, 0]}
        scale={[7, 1.8, 1]}
      />

      {/* Cool silver key panel on upper-left */}
      <Lightformer
        form="rect"
        intensity={3}
        color="#e6edf5"
        position={[-4.5, 2, 2.5]}
        rotation={[0, Math.PI / 3, 0]}
        scale={[3.2, 5.5, 1]}
      />

      {/* Sculpting rim highlight on right */}
      <Lightformer
        form="rect"
        intensity={2.4}
        color="#f5f7fa"
        position={[4.5, 0.5, -1.5]}
        rotation={[0, -Math.PI / 2.2, 0]}
        scale={[2.2, 6, 1]}
      />

      {/* Subtle electric-lime edge reflection strip */}
      <Lightformer
        form="rect"
        intensity={2.6}
        color="#b6ff48"
        position={[3.2, -2.6, -2.2]}
        rotation={[-Math.PI / 4, -Math.PI / 3, 0]}
        scale={[3.8, 1.1, 1]}
      />

      {/* Faint secondary lime accent bounce */}
      <Lightformer
        form="ring"
        intensity={1.1}
        color="#b6ff48"
        position={[-3.4, -3, 1.5]}
        rotation={[Math.PI / 3, Math.PI / 4, 0]}
        scale={2}
      />
    </Environment>
  )
}

function SceneFrameController({ active, isCompactViewport }) {
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    if (!active) {
      invalidate()
      return
    }

    const frameIntervalMs = isCompactViewport ? 24 : 22
    let rafId = null
    let lastDrawTime = 0
    let running = true

    const kick = () => {
      if (!running) return
      const now = performance.now()
      if (now - lastDrawTime >= frameIntervalMs) {
        lastDrawTime = now
        invalidate()
      }
    }

    window.addEventListener('pointermove', kick, { passive: true })
    window.addEventListener('scroll', kick, { passive: true })

    // Brief yield after Canvas mount so Hero hydration and LCP paint stay unblocked
    const startTimer = window.setTimeout(() => {
      const tick = (now) => {
        if (!running) return
        if (now - lastDrawTime >= frameIntervalMs) {
          lastDrawTime = now
          invalidate()
        }
        rafId = window.requestAnimationFrame(tick)
      }
      invalidate()
      rafId = window.requestAnimationFrame(tick)
    }, 240)

    return () => {
      running = false
      window.clearTimeout(startTimer)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', kick)
      window.removeEventListener('scroll', kick)
    }
  }, [active, isCompactViewport, invalidate])

  return null
}

export default function HeroScene({ scrollProgressRef }) {
  const containerRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  const [contextLost, setContextLost] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion)
  const [isCompactViewport, setIsCompactViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  )
  const [isVisible, setIsVisible] = useState(true)
  const [pageActive, setPageActive] = useState(
    () => typeof document === 'undefined' || document.visibilityState === 'visible',
  )
  const [sceneReady, setSceneReady] = useState(false)

  // Track mobile/desktop breakpoint cleanly for adaptive DPR and frame pacing
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (event) => setIsCompactViewport(event.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => {
      setReducedMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Pause render loop when scrolled off-screen or browser tab is hidden
  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleVisibility = () => {
      setPageActive(document.visibilityState === 'visible')
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Gentle mouse-responsive parallax scoped safely without excessive rotation
  useEffect(() => {
    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return
      const normalizedX = (event.clientX / window.innerWidth) * 2 - 1
      const normalizedY = (event.clientY / window.innerHeight) * 2 - 1
      pointerRef.current.x = THREE.MathUtils.clamp(normalizedX, -1, 1)
      pointerRef.current.y = THREE.MathUtils.clamp(normalizedY, -1, 1)
    }

    const handlePointerLeave = () => {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  const isLoopActive = !reducedMotion && isVisible && pageActive

  if (!INITIAL_WEBGL_SUPPORT) {
    return (
      <div ref={containerRef} className="pointer-events-none absolute inset-0">
        <SculptureFallback />
      </div>
    )
  }

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0">
      {/* Subtle stage backlight matching the dark + electric-lime hero mood */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 58% 40%, rgba(182, 255, 72, 0.14), rgba(255, 255, 255, 0.03) 45%, transparent 72%)',
        }}
      />

      {/* Lightweight loading indicator until WebGL context initializes */}
      {!sceneReady && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="size-16 rounded-full border border-subtle bg-surface/60" />
        </div>
      )}

      <CanvasErrorBoundary fallback={<SculptureFallback />}>
        {contextLost ? (
          <SculptureFallback />
        ) : null}
        <Canvas
          frameloop="demand"
          dpr={isCompactViewport ? [1.25, 2] : [1, 1.6]}
          camera={{ position: [0, 0, 4.15], fov: 36, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
          style={{
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            display: contextLost ? 'none' : 'block',
          }}
          onCreated={({ invalidate }) => {
            setSceneReady(true)
            invalidate()
          }}
        >
          <WebGLContextGuard
            onContextLost={() => setContextLost(true)}
            onContextRestored={() => setContextLost(false)}
          />
          <SceneFrameController
            active={isLoopActive}
            isCompactViewport={isCompactViewport}
          />
          <ambientLight intensity={0.25} />
          <directionalLight position={[4, 5, 4]} intensity={2.1} color="#ffffff" />
          <pointLight
            position={[-3.8, -2.6, 2.8]}
            intensity={1.4}
            distance={10}
            color="#dce5f0"
          />
          <pointLight
            position={[2.5, -2.2, 2]}
            intensity={3.8}
            distance={9}
            color="#b6ff48"
          />

          <Suspense fallback={null}>
            <StudioEnvironment />
            <AbstractSculpture
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={reducedMotion}
            />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}

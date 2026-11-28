import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Generates a closed organic curve in 3D space with asymmetric harmonic modulation
 * so the silhouette stays fluid and sculptural from every viewing angle.
 */
function createOrganicLoopCurve({
  majorRadius = 0.72,
  minorRadius = 0.34,
  depthScale = 0.44,
  warpAmount = 0.08,
  phaseOffset = 0,
  samples = 160,
}) {
  const points = []

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * Math.PI * 2
    const radialWave = majorRadius + minorRadius * Math.cos(3 * t + phaseOffset)
    const x = radialWave * Math.cos(2 * t) + warpAmount * Math.sin(t + phaseOffset)
    const y =
      radialWave * Math.sin(2 * t) * 0.92 +
      warpAmount * 0.85 * Math.cos(4 * t - phaseOffset)
    const z =
      depthScale * Math.sin(3 * t + phaseOffset) +
      warpAmount * 0.7 * Math.cos(t)

    points.push(new THREE.Vector3(x, y, z))
  }

  return new THREE.CatmullRomCurve3(points, true, 'centripetal')
}

/**
 * Builds a watertight procedural organic tube whose cross-section swells,
 * tapers, and twists elliptically along the spline before recomputing normals.
 */
function createSculptedRibbonGeometry({
  curve,
  tubularSegments = 160,
  radialSegments = 32,
  baseRadius = 0.14,
  swellFrequency = 3,
  twistTurns = 3,
}) {
  const geometry = new THREE.TubeGeometry(
    curve,
    tubularSegments,
    baseRadius,
    radialSegments,
    true,
  )

  const position = geometry.attributes.position
  const vertex = new THREE.Vector3()
  const center = new THREE.Vector3()
  const offset = new THREE.Vector3()

  for (let i = 0; i <= tubularSegments; i++) {
    const u = i / tubularSegments
    const uAngle = u * Math.PI * 2
    curve.getPointAt(u % 1, center)

    const longitudinalScale =
      1 +
      0.34 * Math.sin(uAngle * swellFrequency) +
      0.16 * Math.cos(uAngle * 2 + 0.6)

    for (let j = 0; j <= radialSegments; j++) {
      const vAngle = (j / radialSegments) * Math.PI * 2
      const idx = i * (radialSegments + 1) + j

      vertex.fromBufferAttribute(position, idx)
      offset.subVectors(vertex, center)

      const ellipticalScale =
        1 + 0.28 * Math.cos(2 * vAngle + uAngle * twistTurns)
      offset.multiplyScalar(longitudinalScale * ellipticalScale)

      vertex.copy(center).add(offset)
      position.setXYZ(idx, vertex.x, vertex.y, vertex.z)
    }
  }

  position.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

export default function AbstractSculpture({
  pointerRef,
  scrollProgressRef,
  reducedMotion = false,
  isCompactViewport = false,
}) {
  const scrollGroupRef = useRef(null)
  const motionGroupRef = useRef(null)
  const primaryMeshRef = useRef(null)
  const filamentMeshRef = useRef(null)
  const entranceRef = useRef(reducedMotion ? 1 : 0)

  const { viewport, invalidate } = useThree()

  const { primaryGeometry, filamentGeometry } = useMemo(() => {
    const primaryCurve = createOrganicLoopCurve({
      majorRadius: 0.72,
      minorRadius: 0.33,
      depthScale: 0.44,
      warpAmount: 0.085,
      phaseOffset: 0.25,
      samples: isCompactViewport ? 136 : 168,
    })

    const filamentCurve = createOrganicLoopCurve({
      majorRadius: 0.79,
      minorRadius: 0.26,
      depthScale: 0.48,
      warpAmount: 0.11,
      phaseOffset: Math.PI * 0.55,
      samples: isCompactViewport ? 104 : 128,
    })

    const primary = createSculptedRibbonGeometry({
      curve: primaryCurve,
      tubularSegments: isCompactViewport ? 128 : 160,
      radialSegments: isCompactViewport ? 24 : 32,
      baseRadius: 0.145,
      swellFrequency: 3,
      twistTurns: 3,
    })

    const filament = createSculptedRibbonGeometry({
      curve: filamentCurve,
      tubularSegments: isCompactViewport ? 96 : 120,
      radialSegments: isCompactViewport ? 18 : 22,
      baseRadius: 0.042,
      swellFrequency: 4,
      twistTurns: 2,
    })

    return {
      primaryGeometry: primary,
      filamentGeometry: filament,
    }
  }, [isCompactViewport])

  useEffect(() => {
    return () => {
      primaryGeometry.dispose()
      filamentGeometry.dispose()
    }
  }, [primaryGeometry, filamentGeometry])

  // Keep sculpture comfortably framed within the square stage across viewports
  const baseScale = useMemo(() => {
    const minDim = Math.min(viewport.width, viewport.height)
    return THREE.MathUtils.clamp(minDim / 3.45, 0.78, 1.06)
  }, [viewport.width, viewport.height])

  // Ensure demand-mode rendering updates immediately on mount and motion/scale changes
  useEffect(() => {
    invalidate()
  }, [invalidate, reducedMotion, baseScale])

  useFrame((state, delta) => {
    const group = motionGroupRef.current
    const scrollGroup = scrollGroupRef.current
    if (!group || !scrollGroup) return

    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.getElapsedTime()

    const pointerX = pointerRef?.current?.x ?? 0
    const pointerY = pointerRef?.current?.y ?? 0
    const scrollProgress = reducedMotion ? 0 : (scrollProgressRef?.current ?? 0)

    // Scroll-responsive position, scale, and rotation (outer group)
    const targetScrollScale = baseScale * (1 - scrollProgress * 0.2)
    const dampedScrollScale = THREE.MathUtils.damp(
      scrollGroup.scale.x,
      targetScrollScale,
      5.5,
      dt,
    )
    scrollGroup.scale.setScalar(dampedScrollScale)
    scrollGroup.position.x = THREE.MathUtils.damp(
      scrollGroup.position.x,
      -scrollProgress * 0.22,
      5.5,
      dt,
    )
    scrollGroup.position.y = THREE.MathUtils.damp(
      scrollGroup.position.y,
      scrollProgress * 0.36,
      5.5,
      dt,
    )
    scrollGroup.rotation.y = THREE.MathUtils.damp(
      scrollGroup.rotation.y,
      scrollProgress * 0.55,
      5.5,
      dt,
    )
    scrollGroup.rotation.x = THREE.MathUtils.damp(
      scrollGroup.rotation.x,
      -scrollProgress * 0.16,
      5.5,
      dt,
    )

    if (reducedMotion) {
      entranceRef.current = 1
      group.scale.setScalar(1)
      group.position.y = 0
      group.rotation.x = THREE.MathUtils.damp(
        group.rotation.x,
        0.18 - pointerY * 0.08,
        5,
        dt,
      )
      group.rotation.y = THREE.MathUtils.damp(
        group.rotation.y,
        -0.35 + pointerX * 0.1,
        5,
        dt,
      )
      group.rotation.z = THREE.MathUtils.damp(group.rotation.z, 0.08, 5, dt)
      return
    }

    // Smooth Three.js entrance scale & sweep
    entranceRef.current = THREE.MathUtils.damp(entranceRef.current, 1, 2.5, dt)
    const entranceScale = THREE.MathUtils.lerp(0.68, 1, entranceRef.current)
    const entranceRotOffset = (1 - entranceRef.current) * 0.85
    group.scale.setScalar(entranceScale)

    // Gentle floating vertical oscillation
    const floatTarget = Math.sin(elapsed * 0.85) * 0.085
    group.position.y = THREE.MathUtils.damp(group.position.y, floatTarget, 4.5, dt)

    // Smooth continuous drift + subtle pointer-driven tilt (clamped)
    const targetRotX =
      0.18 + Math.sin(elapsed * 0.45) * 0.07 - pointerY * 0.22
    const targetRotY =
      -0.35 - entranceRotOffset + elapsed * 0.18 + pointerX * 0.3
    const targetRotZ = 0.08 + Math.cos(elapsed * 0.38) * 0.05

    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3.8, dt)
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3.8, dt)
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, targetRotZ, 3.8, dt)

    // Subtle counter-flow on the secondary chrome filament for layered depth
    if (filamentMeshRef.current) {
      filamentMeshRef.current.rotation.z = Math.sin(elapsed * 0.32) * 0.12
    }
  })

  return (
    <group ref={scrollGroupRef} scale={baseScale}>
      <group ref={motionGroupRef} rotation={[0.18, -0.35, 0.08]}>
        <mesh
          ref={primaryMeshRef}
          geometry={primaryGeometry}
          castShadow={false}
          receiveShadow={false}
        >
          {isCompactViewport ? (
            <meshStandardMaterial
              color="#eef1f5"
              metalness={1}
              roughness={0.07}
              envMapIntensity={1.8}
            />
          ) : (
            <meshPhysicalMaterial
              color="#e7eaee"
              metalness={1}
              roughness={0.075}
              clearcoat={1}
              clearcoatRoughness={0.05}
              reflectivity={1}
              envMapIntensity={1.65}
            />
          )}
        </mesh>

        <mesh
          ref={filamentMeshRef}
          geometry={filamentGeometry}
          rotation={[0.42, 0.28, -0.22]}
          castShadow={false}
          receiveShadow={false}
        >
          {isCompactViewport ? (
            <meshStandardMaterial
              color="#a6adb5"
              metalness={0.98}
              roughness={0.14}
              envMapIntensity={1.5}
            />
          ) : (
            <meshPhysicalMaterial
              color="#9fa6ad"
              metalness={0.98}
              roughness={0.16}
              clearcoat={0.75}
              clearcoatRoughness={0.12}
              reflectivity={0.95}
              envMapIntensity={1.4}
            />
          )}
        </mesh>
      </group>
    </group>
  )
}

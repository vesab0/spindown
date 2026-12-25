import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function D20({ mouseDelta, spinKick, onSpinSettle }) {
  const groupRef = useRef()
  const rot = useRef({ x: -2.58, y: -1.58 })
  const mouseVel = useRef({ x: 0, y: 0 })
  const kickVel = useRef({ x: 0, y: 0 })
  const spinning = useRef(false)

  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.9, 0), [])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  useFrame((state) => {
    if (!groupRef.current) return

    if (spinKick.current) {
      kickVel.current.x += spinKick.current.x
      kickVel.current.y += spinKick.current.y
      spinKick.current = null
      spinning.current = true
    }
    kickVel.current.x *= 0.93
    kickVel.current.y *= 0.93

    if (spinning.current) {
      const speed = Math.abs(kickVel.current.x) + Math.abs(kickVel.current.y)
      if (speed < 0.05) {
        spinning.current = false
        onSpinSettle?.()
      }
    }

    // Mouse drags add momentum; friction lets the die keep gliding after you stop
    const sensitivity = 1
    mouseVel.current.y += mouseDelta.current.x * sensitivity
    mouseVel.current.x += mouseDelta.current.y * sensitivity
    mouseDelta.current.x = 0
    mouseDelta.current.y = 0
    mouseVel.current.x *= 0.8
    mouseVel.current.y *= 0.8

    // Gentle idle drift so it's never static
    const t = state.clock.elapsedTime
    rot.current.x += kickVel.current.x + mouseVel.current.x + 0.0003
    rot.current.y += kickVel.current.y + mouseVel.current.y + 0.0006

    const targetScale = 1 + Math.sin(t * 1.5) * 0.015
    groupRef.current.scale.setScalar(targetScale)
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.12

    groupRef.current.rotation.x = rot.current.x
    groupRef.current.rotation.y = rot.current.y

  })


  return (
    <group ref={groupRef}>
      <mesh geometry={geo}>
        <meshPhongMaterial
          color="#D93A44"
          specular="#ff9999"
          shininess={50}
          side={THREE.FrontSide}
        />
      </mesh>
      <lineSegments geometry={edgesGeo}>
        <lineBasicMaterial color="#a8d8f0" linewidth={1.5} />
      </lineSegments>
    </group>
  )
}

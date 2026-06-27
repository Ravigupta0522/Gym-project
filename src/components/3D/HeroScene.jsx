import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshDistortMaterial, Sphere, Torus } from '@react-three/drei'
import * as THREE from 'three'

// Floating dumbbell (simplified as capsule-like shape)
function FloatingDumbbell({ position, scale = 1 }) {
  const group = useRef()
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.4
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3 + 1) * 0.15
    }
  })
  return (
    <group ref={group} position={position} scale={scale}>
      {/* Bar */}
      <mesh>
        <cylinderGeometry args={[0.06, 0.06, 1.2, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.15} />
      </mesh>
      {/* Left plate */}
      <mesh position={[-0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.28, 0.18, 32]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Right plate */}
      <mesh position={[0.65, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.28, 0.28, 0.18, 32]} />
        <meshStandardMaterial color="#f1f5f9" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

// Emerald energy ring
function EnergyRing({ position, scale = 1, speed = 1, color = '#10B981' }) {
  const mesh = useRef()
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.4 * speed
      mesh.current.rotation.y = state.clock.elapsedTime * 0.25 * speed
    }
  })
  return (
    <Torus ref={mesh} position={position} args={[1, 0.025, 16, 100]} scale={scale}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.5}
        metalness={0.1}
        roughness={0.1}
        transparent
        opacity={0.85}
      />
    </Torus>
  )
}

// Floating particle field
function Particles({ count = 80 }) {
  const mesh = useRef()
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6
    }
    return pos
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.04
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#10B981"
        size={0.04}
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  )
}

// Central glowing orb
function GlowOrb() {
  const mesh = useRef()
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.distort = 0.25 + Math.sin(state.clock.elapsedTime * 0.7) * 0.1
    }
  })
  return (
    <Float speed={1.5} floatIntensity={0.8}>
      <Sphere ref={mesh} args={[1.2, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#f0fdf4"
          emissive="#10B981"
          emissiveIntensity={0.12}
          metalness={0.05}
          roughness={0.05}
          distort={0.3}
          speed={1.5}
          transparent
          opacity={0.55}
        />
      </Sphere>
    </Float>
  )
}

// Floating kettlebell
function Kettlebell({ position }) {
  const g = useRef()
  useFrame((s) => {
    if (g.current) {
      g.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.6) * 0.2
    }
  })
  return (
    <Float speed={1.2} floatIntensity={1.2}>
      <group ref={g} position={position}>
        {/* Body */}
        <Sphere args={[0.28, 32, 32]} position={[0, -0.1, 0]}>
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.12} />
        </Sphere>
        {/* Handle */}
        <mesh>
          <torusGeometry args={[0.22, 0.045, 12, 24, Math.PI]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  )
}

function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={2.5} color="#ffffff" />
      <pointLight position={[4, 6, 4]} intensity={60} color="#10B981" />
      <pointLight position={[-4, 3, -2]} intensity={40} color="#38BDF8" />
      <pointLight position={[0, -4, 3]} intensity={30} color="#14B8A6" />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />

      {/* Central glow orb */}
      <GlowOrb />

      {/* Energy rings */}
      <Float speed={1} floatIntensity={0.5}>
        <EnergyRing position={[0, 0, 0]} scale={2.2} speed={0.6} color="#10B981" />
        <EnergyRing position={[0, 0, 0]} scale={3.0} speed={0.4} color="#14B8A6" />
        <EnergyRing position={[0, 0, 0]} scale={3.8} speed={0.3} color="#38BDF8" />
      </Float>

      {/* Floating dumbbells */}
      <Float speed={1.5} floatIntensity={1.2}>
        <FloatingDumbbell position={[-3.5, 1.2, -1]} scale={0.7} />
      </Float>
      <Float speed={2} floatIntensity={1.5} rotationIntensity={0.5}>
        <FloatingDumbbell position={[3.2, -1, -0.5]} scale={0.55} />
      </Float>

      {/* Kettlebells */}
      <Kettlebell position={[2.8, 1.8, -1.5]} />
      <Kettlebell position={[-2.5, -1.5, -0.8]} />

      {/* Particles */}
      <Particles count={90} />
    </>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  )
}

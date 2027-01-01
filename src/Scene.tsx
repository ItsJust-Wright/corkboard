import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Text } from '@react-three/drei'
import { polaroids } from './content'
import { useEffect, useState } from 'react'

function Wall() {
  return (
    <mesh position={[0, 0, -0.15]} receiveShadow>
      <planeGeometry args={[14, 9]} />
      <meshStandardMaterial color="#4a3f35" roughness={0.95} />
    </mesh>
  )
}

function Corkboard() {
  return (
    <group position={[0, 0.1, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[6.2, 4.2, 0.1]} />
        <meshStandardMaterial color="#9a7548" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <boxGeometry args={[6.5, 4.5, 0.05]} />
        <meshStandardMaterial color="#2c1e14" />
      </mesh>
    </group>
  )
}

function Polaroid({ x, y, rot, title, date }: { x: number; y: number; rot: number; title: string; date: string }) {
  return (
    <group position={[x, y, 0.14]} rotation={[0, 0, rot]}>
      <mesh castShadow>
        <boxGeometry args={[1.05, 1.35, 0.025]} />
        <meshStandardMaterial color="#f7f3ea" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.12, 0.013]}>
        <planeGeometry args={[0.85, 0.95]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0, 0.62, 0.02]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
      <Text position={[0, -0.48, 0.014]} fontSize={0.07} color="#333" anchorX="center">
        {title}
      </Text>
      <Text position={[0, -0.56, 0.014]} fontSize={0.05} color="#666" anchorX="center">
        {date}
      </Text>
    </group>
  )
}

function Casio() {
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <group position={[2.4, -1.3, 0.16]}>
      <mesh>
        <boxGeometry args={[0.7, 0.4, 0.06]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <Text position={[0, 0, 0.04]} fontSize={0.12} color="#0f0">
        {time}
      </Text>
    </group>
  )
}

function Notebook() {
  return (
    <group position={[0.2, -1.5, 0.15]}>
      <mesh>
        <boxGeometry args={[1.1, 1.4, 0.04]} />
        <meshStandardMaterial color="#f5f0e0" />
      </mesh>
      <Text position={[0, 0.5, 0.03]} fontSize={0.08} color="#333">
        Field Notes
      </Text>
    </group>
  )
}

function Pen() {
  return (
    <group position={[2.8, -0.8, 0.2]}>
      <mesh>
        <cylinderGeometry args={[0.03, 0.03, 0.8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0, -0.45, 0]}>
        <sphereGeometry args={[0.05]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
    </group>
  )
}

export function Scene() {
  const positions = [
    { x: -1.8, y: 0.9, rot: -0.12 },
    { x: -0.3, y: 1.1, rot: 0.06 },
    { x: 1.2, y: 0.7, rot: -0.04 },
    { x: -1.4, y: -0.5, rot: 0.15 },
    { x: 0.3, y: -0.2, rot: -0.08 },
    { x: 1.6, y: -0.6, rot: 0.1 },
  ]

  return (
    <Canvas shadows camera={{ position: [0, 0.2, 5.5], fov: 40 }} style={{ height: '100vh', background: '#1a1612' }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 4, 3]} intensity={1.4} castShadow />
      <spotLight position={[-2, 3, 2]} intensity={0.5} angle={0.5} penumbra={0.6} />
      <Environment preset="warehouse" />
      <Wall />
      <Corkboard />
      {polaroids.slice(0, 6).map((p, i) => (
        <Polaroid key={p.id} x={positions[i].x} y={positions[i].y} rot={positions[i].rot} title={p.title} date={p.date} />
      ))}
      <Casio />
      <Notebook />
      <Pen />
      <ContactShadows opacity={0.45} scale={12} blur={2.8} far={5} />
      <OrbitControls enablePan={true} minDistance={3.5} maxDistance={9} />
    </Canvas>
  )
}
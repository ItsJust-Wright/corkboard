import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { polaroids } from './content'

function Wall() {
  return (
    <mesh position={[0, 0, -0.1]} receiveShadow>
      <planeGeometry args={[12, 8]} />
      <meshStandardMaterial color="#2a2420" />
    </mesh>
  )
}

function Corkboard() {
  return (
    <group position={[0, 0.2, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[5.5, 3.8, 0.08]} />
        <meshStandardMaterial color="#8a6a4a" roughness={0.9} />
      </mesh>
      {/* Frame */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[5.7, 4.0, 0.04]} />
        <meshStandardMaterial color="#3d2a20" />
      </mesh>
    </group>
  )
}

function Polaroid({ x, y, rot, title }: { x: number; y: number; rot: number; title: string }) {
  return (
    <group position={[x, y, 0.12]} rotation={[0, 0, rot]}>
      <mesh castShadow>
        <boxGeometry args={[0.9, 1.15, 0.02]} />
        <meshStandardMaterial color="#f5f0e6" />
      </mesh>
      <mesh position={[0, 0.08, 0.011]}>
        <planeGeometry args={[0.75, 0.85]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}

export function Scene() {
  return (
    <Canvas shadows camera={{ position: [0, 0, 5], fov: 42 }} style={{ height: '100vh', background: '#0c0a08' }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} castShadow />
      <Environment preset="warehouse" />
      <Wall />
      <Corkboard />
      {polaroids.slice(0, 6).map((p, i) => (
        <Polaroid
          key={p.id}
          x={((i % 3) - 1) * 1.4}
          y={0.6 - Math.floor(i / 3) * 1.4}
          rot={(i - 2) * 0.08}
          title={p.title}
        />
      ))}
      <ContactShadows opacity={0.4} scale={10} blur={2.5} far={4} />
      <OrbitControls enablePan={true} minDistance={3} maxDistance={8} />
    </Canvas>
  )
}
import { Scene } from './Scene'

export default function App() {
  return (
    <div className="h-screen w-screen bg-black">
      <Scene />
      <div className="absolute bottom-4 left-4 text-[10px] text-white/60 pointer-events-none z-10">
        drag or arrows to look around · 3D wall
      </div>
    </div>
  )
}

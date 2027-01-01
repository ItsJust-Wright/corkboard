import { useEffect, useState } from 'react'
import { polaroids } from './content'
import { Casio } from './components/Casio'
import { Notebook } from './components/Notebook'
import { SignaturePad } from './components/SignaturePad'

export default function App() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [showPad, setShowPad] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step = 40
      if (e.key === 'ArrowLeft') setOffset(o => ({ ...o, x: o.x + step }))
      if (e.key === 'ArrowRight') setOffset(o => ({ ...o, x: o.x - step }))
      if (e.key === 'ArrowUp') setOffset(o => ({ ...o, y: o.y + step }))
      if (e.key === 'ArrowDown') setOffset(o => ({ ...o, y: o.y - step }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#1c1917] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#2a2420_0%,_#141210_70%)]" />
      <div
        className="absolute left-1/2 top-1/2 w-[72vw] h-[68vh] bg-[#c4a574] border-[12px] border-[#5c4033] shadow-2xl rounded-sm"
        style={{ transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))` }}
      >
        {polaroids.map(p => (
          <div
            key={p.id}
            className="absolute bg-white p-2 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
            style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.rotation}deg)`, width: 140 }}
          >
            <div className="bg-neutral-300 aspect-[3/4] mb-1" />
            <div className="text-[10px] text-center leading-tight">
              <div className="font-medium">{p.title}</div>
              <div className="text-neutral-500">{p.date}</div>
            </div>
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-700" />
          </div>
        ))}
        <Notebook />
        <Casio />
        <div className="absolute bottom-4 right-8 cursor-pointer" onClick={() => setShowPad(true)}>
          <div className="w-1 h-16 bg-neutral-800 mx-auto" />
          <div className="w-3 h-3 rounded-full bg-red-600 mx-auto -mt-1" />
        </div>
      </div>
      {showPad && <SignaturePad onClose={() => setShowPad(false)} />}
      <div className="absolute bottom-4 left-4 text-[10px] text-neutral-600">arrow keys to pan</div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { polaroids } from './content'
import { Casio } from './components/Casio'
import { Notebook } from './components/Notebook'
import { SignaturePad } from './components/SignaturePad'
import { Polaroid } from './components/Polaroid'

export default function App() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [showPad, setShowPad] = useState(false)
  const [selected, setSelected] = useState<typeof polaroids[0] | null>(null)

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
        className="absolute left-1/2 top-1/2 w-[72vw] h-[68vh] bg-[#c4a574] border-[12px] border-[#5c4033] shadow-2xl rounded-sm overflow-hidden"
        style={{ 
          transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px)',
          backgroundColor: '#c4a574'
        }}
      >
        {polaroids.map(p => (
          <Polaroid key={p.id} p={p} onClick={() => setSelected(p)} />
        ))}
        <Notebook />
        <Casio />
        <div className="absolute bottom-4 right-8 cursor-pointer" onClick={() => setShowPad(true)}>
          <div className="w-1 h-16 bg-neutral-800 mx-auto" />
          <div className="w-3 h-3 rounded-full bg-red-600 mx-auto -mt-1" />
        </div>
      </div>
      {showPad && <SignaturePad onClose={() => setShowPad(false)} />}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40" onClick={() => setSelected(null)}>
          <div className="bg-white p-6 rounded shadow-2xl max-w-sm" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-medium mb-1">{selected.title}</h2>
            <p className="text-sm text-neutral-500 mb-3">{selected.date}</p>
            <div className="bg-neutral-200 aspect-[3/4] mb-3 flex items-center justify-center text-xs text-neutral-400">Photo placeholder</div>
            <p className="text-sm text-neutral-700">Story and details for {selected.title} will go here. Work in progress.</p>
            <button onClick={() => setSelected(null)} className="mt-4 text-xs px-3 py-1 bg-neutral-900 text-white">Close</button>
          </div>
        </div>
      )}
      <div className="absolute bottom-4 left-4 text-[10px] text-neutral-600">arrow keys to pan · click polaroids · live from Grok</div>
    </div>
  )
}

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
      const step = 50
      if (e.key === 'ArrowLeft') setOffset(o => ({ ...o, x: o.x + step }))
      if (e.key === 'ArrowRight') setOffset(o => ({ ...o, x: o.x - step }))
      if (e.key === 'ArrowUp') setOffset(o => ({ ...o, y: o.y + step }))
      if (e.key === 'ArrowDown') setOffset(o => ({ ...o, y: o.y - step }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="h-screen w-screen overflow-hidden relative">
      <div className="garage-wall absolute inset-0" />
      <div
        className="cork absolute left-1/2 top-1/2 w-[74vw] h-[70vh] border-[14px] border-[#4a3428] rounded-sm"
        style={{ 
          transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
          boxShadow: '0 20px 60px rgba(0,0,0,.6), inset 0 0 0 1px rgba(255,255,255,.05)'
        }}
      >
        {polaroids.map(p => (
          <Polaroid key={p.id} p={p} onClick={() => setSelected(p)} />
        ))}
        <Notebook />
        <Casio />
        <div className="absolute bottom-6 right-10 cursor-pointer group" onClick={() => setShowPad(true)}>
          <div className="w-1.5 h-20 bg-gradient-to-b from-neutral-600 to-neutral-900 mx-auto rounded-full" />
          <div className="w-4 h-4 rounded-full bg-red-700 mx-auto -mt-1 shadow-lg group-hover:scale-110 transition" />
        </div>
      </div>
      {showPad && <SignaturePad onClose={() => setShowPad(false)} />}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40" onClick={() => setSelected(null)}>
          <div className="bg-[#f8f4ec] p-6 rounded shadow-2xl max-w-sm" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-medium mb-1">{selected.title}</h2>
            <p className="text-sm text-neutral-500 mb-3">{selected.date}</p>
            <div className="bg-neutral-300 aspect-[3/4] mb-3 flex items-center justify-center text-xs text-neutral-500">Photo</div>
            <p className="text-sm text-neutral-700">Details for {selected.title}.</p>
            <button onClick={() => setSelected(null)} className="mt-4 text-xs px-3 py-1 bg-neutral-900 text-white">Close</button>
          </div>
        </div>
      )}
      <div className="absolute bottom-4 left-4 text-[10px] text-neutral-500">arrow keys to pan</div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { polaroids } from './content'
import { Casio } from './components/Casio'
import { Notebook } from './components/Notebook'
import { SignaturePad } from './components/SignaturePad'
import { Polaroid } from './components/Polaroid'

export default function App() {
  const [cam, setCam] = useState({ x: 0, y: 0 })
  const [showPad, setShowPad] = useState(false)
  const [selected, setSelected] = useState<typeof polaroids[0] | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step = 60
      if (e.key === 'ArrowLeft') setCam(c => ({ ...c, x: c.x + step }))
      if (e.key === 'ArrowRight') setCam(c => ({ ...c, x: c.x - step }))
      if (e.key === 'ArrowUp') setCam(c => ({ ...c, y: c.y + step }))
      if (e.key === 'ArrowDown') setCam(c => ({ ...c, y: c.y - step }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-[#141210]">
      {/* Large world / wall */}
      <div
        className="absolute"
        style={{
          width: '160vw',
          height: '140vh',
          left: '50%',
          top: '50%',
          transform: `translate(calc(-50% + ${cam.x}px), calc(-50% + ${cam.y}px))`,
          background: 'radial-gradient(ellipse at 40% 45%, #3a322c 0%, #1e1a16 50%, #0d0b09 100%)',
        }}
      >
        {/* Corkboard positioned on the wall */}
        <div
          className="cork absolute border-[16px] border-[#4a3428] rounded-sm"
          style={{
            left: '28%',
            top: '22%',
            width: '48%',
            height: '52%',
            boxShadow: '0 30px 80px rgba(0,0,0,.55), inset 0 0 40px rgba(0,0,0,.2)',
          }}
        >
          {polaroids.map(p => (
            <Polaroid key={p.id} p={p} onClick={() => setSelected(p)} />
          ))}
        </div>

        {/* Notebook hanging below board, open */}
        <div className="absolute" style={{ left: '42%', top: '72%', width: 160 }}>
          <Notebook />
        </div>

        {/* Casio to the right of notebook */}
        <div className="absolute" style={{ left: '56%', top: '74%' }}>
          <Casio />
        </div>

        {/* Pen hanging on the right */}
        <div
          className="absolute cursor-pointer"
          style={{ left: '68%', top: '38%' }}
          onClick={() => setShowPad(true)}
        >
          <div className="w-1.5 h-24 bg-gradient-to-b from-neutral-500 to-neutral-800 rounded-full mx-auto" />
          <div className="w-3.5 h-3.5 rounded-full bg-red-700 mx-auto -mt-1 shadow" />
        </div>
      </div>

      {showPad && <SignaturePad onClose={() => setShowPad(false)} />}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40" onClick={() => setSelected(null)}>
          <div className="bg-[#f8f4ec] p-6 rounded shadow-2xl max-w-sm" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-medium mb-1">{selected.title}</h2>
            <p className="text-sm text-neutral-500 mb-3">{selected.date}</p>
            <div className="bg-neutral-300 aspect-[3/4] mb-3" />
            <button onClick={() => setSelected(null)} className="mt-4 text-xs px-3 py-1 bg-neutral-900 text-white">Close</button>
          </div>
        </div>
      )}
      <div className="absolute bottom-4 left-4 text-[10px] text-neutral-500 pointer-events-none">arrow keys to look around</div>
    </div>
  )
}

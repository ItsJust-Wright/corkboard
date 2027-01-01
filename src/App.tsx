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
      const step = 60
      setOffset(o => {
        let { x, y } = o
        if (e.key === 'ArrowLeft') x = Math.min(x + step, 400)
        if (e.key === 'ArrowRight') x = Math.max(x - step, -400)
        if (e.key === 'ArrowUp') y = Math.min(y + step, 200)
        if (e.key === 'ArrowDown') y = Math.max(y - step, -200)
        return { x, y }
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="h-screen w-screen overflow-hidden bg-black relative">
      {/* Large wall that the viewport pans across */}
      <div
        className="absolute inset-0 transition-transform duration-100 ease-out"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
          width: '140vw',
          height: '140vh',
          left: '-20vw',
          top: '-20vh',
          backgroundImage: 'url(https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'contrast(1.05) saturate(0.9)'
        }}
      >
        {/* Lighting overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(255,220,180,.12) 0%, transparent 50%)' }} />

        {/* Corkboard mounted on the wall */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[600px] border-[16px] border-[#3a2a1e] shadow-2xl"
          style={{
            backgroundColor: '#8a6a4a',
            backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(255,255,255,.06) 0%, transparent 40%), repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,.05) 1px, rgba(0,0,0,.05) 2px)',
            boxShadow: '0 30px 80px rgba(0,0,0,.7), inset 0 0 40px rgba(0,0,0,.3)'
          }}
        >
          {polaroids.map(p => (
            <Polaroid key={p.id} p={p} onClick={() => setSelected(p)} />
          ))}
          <Notebook />
          <Casio />
          <div className="absolute bottom-8 right-12 cursor-pointer" onClick={() => setShowPad(true)}>
            <div className="w-1.5 h-24 bg-stone-800 mx-auto rounded-full shadow" />
            <div className="w-4 h-4 rounded-full bg-red-700 mx-auto -mt-1 shadow-lg" />
          </div>
        </div>
      </div>

      {showPad && <SignaturePad onClose={() => setShowPad(false)} />}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setSelected(null)}>
          <div className="bg-[#f5f0e6] p-8 shadow-2xl max-w-md" onClick={e => e.stopPropagation()}>
            <div className="text-xs text-orange-700 font-mono mb-2">{selected.date}</div>
            <h2 className="text-xl font-serif mb-4">{selected.title}</h2>
            <p className="text-stone-800 text-sm leading-relaxed">Details for {selected.title}.</p>
            <button onClick={() => setSelected(null)} className="mt-6 text-sm text-stone-500">close</button>
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 text-[10px] text-white/50 font-mono">arrows to look around the wall</div>
    </div>
  )
}
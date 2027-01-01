import { useRef, useState, useEffect } from 'react'

export function SignaturePad({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [drawing, setDrawing] = useState(false)
  const [name, setName] = useState('')
  const [guests, setGuests] = useState<string[]>([])

  useEffect(() => {
    try {
      const s = localStorage.getItem('guests')
      if (s) setGuests(JSON.parse(s))
    } catch {}
  }, [])

  const save = () => {
    const entry = name.trim() || 'Guest'
    const next = [...guests, entry]
    setGuests(next)
    localStorage.setItem('guests', JSON.stringify(next))
    onClose()
  }

  const startDraw = (e: React.MouseEvent) => {
    setDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const r = canvas.getBoundingClientRect()
    ctx.beginPath()
    ctx.moveTo(e.clientX - r.left, e.clientY - r.top)
  }

  const draw = (e: React.MouseEvent) => {
    if (!drawing) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const r = canvas.getBoundingClientRect()
    ctx.lineTo(e.clientX - r.left, e.clientY - r.top)
    ctx.strokeStyle = '#1a1a1a'
    ctx.lineWidth = 1.5
    ctx.lineCap = 'round'
    ctx.stroke()
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-[#f8f4ec] p-5 rounded shadow-2xl w-80" onClick={e => e.stopPropagation()}>
        <div className="text-sm mb-3 font-medium">Add your name to the guest list</div>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Type name" className="w-full border border-neutral-300 px-2 py-1 mb-3 text-sm" />
        <canvas ref={canvasRef} width={280} height={100} className="border border-neutral-300 bg-white w-full" onMouseDown={startDraw} onMouseMove={draw} onMouseUp={() => setDrawing(false)} onMouseLeave={() => setDrawing(false)} />
        <div className="mt-3 flex gap-2 justify-end">
          <button onClick={onClose} className="text-xs px-3 py-1 border">Cancel</button>
          <button onClick={save} className="text-xs px-3 py-1 bg-neutral-900 text-white">Add</button>
        </div>
        {guests.length > 0 && <div className="mt-3 text-[10px] text-neutral-600">Signed: {guests.join(', ')}</div>}
      </div>
    </div>
  )
}

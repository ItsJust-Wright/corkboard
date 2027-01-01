import { useEffect, useState } from 'react'

export function Casio() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const h = time.getHours().toString().padStart(2, '0')
  const m = time.getMinutes().toString().padStart(2, '0')

  return (
    <div className="absolute right-10 bottom-28 z-20 select-none">
      <div className="bg-neutral-950 rounded-md p-2.5 shadow-2xl border border-neutral-800 w-32">
        <div className="bg-[#061806] text-[#6eff6e] font-mono text-xl tracking-widest text-center py-1 rounded-sm">
          {h}:{m}
        </div>
        <div className="text-[8px] text-neutral-600 text-center mt-0.5 tracking-widest">CASIO</div>
      </div>
    </div>
  )
}

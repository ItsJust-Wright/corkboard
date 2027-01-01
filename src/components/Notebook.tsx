import { useState } from 'react'
import { notebookEntries } from '../content'

export function Notebook() {
  const [open, setOpen] = useState(false)

  return (
    <div className="absolute right-16 top-20 z-20 cursor-pointer" onClick={() => setOpen(o => !o)}>
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-px h-10 bg-neutral-700" />
      <div className={`bg-[#f5f0e6] border border-amber-900/60 w-36 h-48 shadow-xl p-3 text-[11px] text-amber-950 transition-all ${open ? 'scale-105' : ''}`}>
        {open ? (
          <div className="space-y-1.5">
            {notebookEntries.map(e => (
              <div key={e.id} className="border-b border-amber-900/20 pb-0.5">{e.title}</div>
            ))}
          </div>
        ) : (
          <div className="font-serif">Field Notes</div>
        )}
      </div>
    </div>
  )
}

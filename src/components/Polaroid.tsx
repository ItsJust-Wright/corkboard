import type { Polaroid as PolaroidType } from '../content'

export function Polaroid({ p, onClick }: { p: PolaroidType; onClick: () => void }) {
  const pins = {
    pushpin: (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <div className="w-3 h-3 rounded-full bg-red-700 shadow-md border border-red-900" />
        <div className="w-1 h-4 bg-neutral-700 mx-auto -mt-0.5" />
      </div>
    ),
    clip: (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-6 border-2 border-neutral-500 rounded-t-sm bg-gradient-to-b from-neutral-200 to-neutral-400 shadow" />
    ),
    string: (
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-px h-10 bg-neutral-600" />
    ),
    tape: (
      <div className="absolute -top-2 left-3 right-3 h-4 bg-amber-100/60 rotate-1 shadow-sm" style={{ backdropFilter: 'blur(0.5px)' }} />
    ),
  }

  return (
    <div
      className="absolute polaroid-paper p-2.5 cursor-pointer transition-all duration-200 hover:scale-[1.03] hover:shadow-2xl"
      style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.rotation}deg)`, width: 150 }}
      onClick={onClick}
    >
      {pins[p.pin]}
      <div className="bg-neutral-800 aspect-[3/4] mb-2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 opacity-80" />
        <div className="absolute bottom-1 left-1 right-1 text-[8px] text-neutral-300 text-center">{p.title}</div>
      </div>
      <div className="text-[11px] text-center leading-tight text-neutral-800">
        <div className="font-medium">{p.title}</div>
        <div className="text-neutral-500 text-[10px]">{p.date}</div>
      </div>
    </div>
  )
}

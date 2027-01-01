import { useState } from 'react'
import type { Polaroid as PolaroidType } from '../content'

export function Polaroid({ p, onClick }: { p: PolaroidType; onClick: () => void }) {
  const pinStyle = {
    pushpin: <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-600 shadow" />,
    clip: <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-5 border-2 border-neutral-600 rounded-t bg-neutral-300" />,
    string: <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-px h-8 bg-neutral-700" />,
    tape: <div className="absolute -top-1 left-4 right-4 h-3 bg-amber-200/70 rotate-2" />,
  }[p.pin]

  return (
    <div
      className="absolute bg-white p-2 shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition-all"
      style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `rotate(${p.rotation}deg)`, width: 140 }}
      onClick={onClick}
    >
      {pinStyle}
      <div className="bg-neutral-200 aspect-[3/4] mb-1 flex items-center justify-center text-[8px] text-neutral-500">
        {p.title}
      </div>
      <div className="text-[10px] text-center leading-tight">
        <div className="font-medium">{p.title}</div>
        <div className="text-neutral-500">{p.date}</div>
      </div>
    </div>
  )
}

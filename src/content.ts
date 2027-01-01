export type Polaroid = {
  id: string
  title: string
  date: string
  image: string
  rotation: number
  x: number
  y: number
  pin: 'pushpin' | 'clip' | 'string' | 'tape'
}

export const polaroids: Polaroid[] = [
  { id: 'edge', title: 'Edge Mandrel', date: '03 15 25', image: '/photos/edge/01.jpg', rotation: -4, x: 12, y: 18, pin: 'pushpin' },
  { id: 'wind', title: 'Wind Tunnel', date: '04 02 25', image: '/photos/wind/01.jpg', rotation: 3, x: 38, y: 12, pin: 'clip' },
  { id: 'hadrian', title: 'Hadrian Bench', date: '11 20 24', image: '/photos/hadrian/01.jpg', rotation: -2, x: 62, y: 22, pin: 'string' },
  { id: 'zone', title: 'Zone 5', date: '09 10 24', image: '/photos/zone/01.jpg', rotation: 5, x: 22, y: 48, pin: 'tape' },
  { id: 'baja', title: 'Baja', date: '06 18 24', image: '/photos/baja/01.jpg', rotation: -6, x: 48, y: 42, pin: 'pushpin' },
  { id: 'hangar', title: 'Hangar', date: '08 30 23', image: '/photos/hangar/01.jpg', rotation: 2, x: 70, y: 50, pin: 'clip' },
]

export const notebookEntries = [
  { id: 'hangar-life', title: 'Hangar Life' },
  { id: 'busiest', title: "The World's Busiest Airport" },
  { id: 'oshkosh', title: 'Oshkosh' },
  { id: 'guest', title: 'Guest List' },
]

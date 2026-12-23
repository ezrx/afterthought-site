import { COLORS, LINKS, NOTES, RAW } from './graph'

// Every dot on the page. Order: notes, copies in the team vault, AI roles, loose thoughts.
const COPY = NOTES.length
const COPIES: { kind: 'project' | 'session' | 'idea'; x: number; y: number; size: number }[] = [
  { kind: 'project', x: 1.15, y: -1.35, size: 0.24 },
  { kind: 'project', x: 1.85, y: -0.95, size: 0.14 },
  { kind: 'project', x: 0.45, y: -1.0, size: 0.14 },
  { kind: 'session', x: 1.75, y: -1.95, size: 0.14 },
  { kind: 'idea', x: 0.6, y: -2.0, size: 0.14 },
]
const ROLE = COPY + COPIES.length
const ROLES = 3
const DUST = ROLE + ROLES
const DUST_COUNT = 84
export const COUNT = DUST + DUST_COUNT
export const FIRST_DUST = DUST

const PWYW = 15
const CART = 21
const ESPRESSO = 19
const PERSONAL = 16
const NEW = 0
const CHAT_A = 13
const CHAT_B = 27

const EXTRA: [number, number][] = [
  [CART, COPY], [COPY, COPY + 1], [COPY, COPY + 2], [COPY, COPY + 3], [COPY, COPY + 4],
  [ROLE, ESPRESSO], [ROLE + 1, ESPRESSO], [ROLE + 2, ESPRESSO],
  [NEW, CART], [NEW, 26],
  [CHAT_A, PERSONAL], [CART, PERSONAL], [10, PERSONAL], [22, PERSONAL], [17, PERSONAL], [26, PERSONAL],
]
export const EDGES = [...LINKS, ...EXTRA]
const X = LINKS.length
const E_COPY = [X, X + 1, X + 2, X + 3, X + 4]
const E_ROLE = [X + 5, X + 6, X + 7]
const E_NEW = [X + 8, X + 9]
const E_PERSONAL = [X + 10, X + 11, X + 12, X + 13, X + 14, X + 15]

export const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)

export const nodeColors: number[][] = [
  ...NOTES.map((o) => rgb(COLORS[o.kind])),
  ...COPIES.map((o) => rgb(COLORS[o.kind])),
  ...Array.from({ length: ROLES }, () => rgb(COLORS.role)),
  ...Array.from({ length: DUST_COUNT }, () => rgb(COLORS.raw)),
]

// Small seeded generator, so the page looks the same on every visit.
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

export interface State {
  x: Float32Array; y: Float32Array; z: Float32Array
  size: Float32Array; tint: Float32Array; alpha: Float32Array
  edge: Float32Array; draw: Float32Array
}

export interface Label { text: { en: string; id: string }; cls?: string; node?: number; at?: [number, number]; on: number[]; small?: boolean }

export type ToLocal = (nx: number, ny: number) => [number, number]

const BASE = 0.135
const depth = NOTES.map((_, i) => Math.sin(i * 12.9898) * 0.7)

function blank(): State {
  const f = (n: number) => new Float32Array(n)
  return { x: f(COUNT), y: f(COUNT), z: f(COUNT), size: f(COUNT), tint: f(COUNT), alpha: f(COUNT), edge: f(EDGES.length), draw: f(EDGES.length) }
}

function put(s: State, i: number, x: number, y: number, size: number, alpha = 1, tint = 1, z = 0) {
  s.x[i] = x; s.y[i] = y; s.z[i] = z; s.size[i] = size; s.alpha[i] = alpha; s.tint[i] = tint
}

/** The finished graph, optionally moved, scaled or dimmed. Everything else is folded into it. */
function graph(o: { scale?: number; dx?: number; dy?: number; alpha?: number; edge?: number } = {}): State {
  const { scale = 1, dx = 0, dy = 0, alpha = 1, edge = 0.34 } = o
  const s = blank()
  NOTES.forEach((note, i) => put(s, i, note.x * scale + dx, note.y * scale + dy, note.size * BASE * Math.sqrt(scale), alpha, 1, depth[i] * scale))
  put(s, NEW, -2.1, -1.35, 0, 0, 0)
  for (let i = 0; i < COPIES.length; i++) put(s, COPY + i, s.x[CART], s.y[CART], 0, 0)
  for (let i = 0; i < ROLES; i++) put(s, ROLE + i, s.x[ESPRESSO], s.y[ESPRESSO], 0, 0)
  for (let i = 0; i < DUST_COUNT; i++) {
    const home = 1 + (i % (NOTES.length - 1))
    put(s, DUST + i, s.x[home], s.y[home], 0, 0, 0)
  }
  LINKS.forEach((_, i) => { s.edge[i] = edge; s.draw[i] = 1 })
  return s
}

function linkNew(s: State) {
  put(s, NEW, -2.1, -1.35, 0.15, 1, 1)
  for (const e of E_NEW) { s.edge[e] = 0.45; s.draw[e] = 1 }
}

/** Loose thoughts over the whole screen, leaving room for the headline. */
function hero(toLocal: ToLocal, wide: boolean, floor: number): State {
  const s = blank()
  const next = random(41)
  const spot = (r: (typeof RAW)[number]) => (wide ? [r.x, r.y] : [r.x * 2.4 - 0.98, -0.86 + (floor + 0.78) * ((r.y + 0.4) / 0.82)])
  const spots = RAW.filter((r) => wide || r.small).map(spot)
  const onLabel = (nx: number, ny: number) => spots.some(([x, y]) => Math.abs(nx - x) < (wide ? 0.19 : 0.5) && Math.abs(ny - y + 0.04) < (wide ? 0.1 : 0.05))
  for (let i = 0; i < COUNT; i++) {
    let nx = 0, ny = 0
    do {
      nx = next() * 1.96 - 0.98
      ny = wide ? next() * 1.8 - 0.94 : -0.97 + next() * (floor + 0.97)
    } while ((wide && nx < 0.16 && Math.abs(ny + 0.02) < 0.76) || onLabel(nx, ny))
    const [x, y] = toLocal(nx, ny)
    const real = i > 0 && i < COPY
    put(s, i, x, y, real ? 0.13 : 0.05 + next() * 0.07, real ? 0.95 : i >= DUST ? 0.6 : 0, 0, next() - 0.5)
  }
  for (const r of RAW) {
    const [nx, ny] = spot(r)
    const [x, y] = toLocal(nx, ny)
    put(s, r.note, x, y, 0.16, 1, 0)
  }
  return s
}

/** A chat history: rows in the order they happened. The same idea sits in two places, unconnected. */
function history(): State {
  const s = blank()
  const cols = 10
  const cell = (c: number, r: number): [number, number] => [(c - (cols - 1) / 2) * 0.48, (6 - r) * 0.36]
  const taken = new Set<string>()
  const mark = (node: number, c: number, r: number) => {
    const [x, y] = cell(c, r)
    put(s, node, x, y, 0.2)
    for (let k = -1; k <= 1; k++) { taken.add(`${c + k},${r}`); taken.add(`${c + k},${r + 1}`) }
  }
  mark(CHAT_A, 2, 2)
  mark(CHAT_B, 7, 9)
  let k = 0
  for (let i = 1; i < COUNT; i++) {
    if (i === CHAT_A || i === CHAT_B || (i >= COPY && i < DUST)) continue
    while (taken.has(`${k % cols},${Math.floor(k / cols)}`)) k++
    const [x, y] = cell(k % cols, Math.floor(k / cols))
    k++
    put(s, i, x, y, 0.1, 0.6, 0)
  }
  return s
}

/** One chat, taken apart. */
function unpacked(): State {
  const s = graph({ alpha: 0, edge: 0 })
  put(s, CHAT_A, -1.25, 0.95, 0.46)
  put(s, PWYW, 1.25, 0.55, 0.46)
  put(s, CART, -0.1, -1.25, 0.62)
  LINKS.forEach(([a, b], i) => {
    const trio = [CHAT_A, PWYW, CART]
    if (trio.includes(a) && trio.includes(b)) s.edge[i] = 0.45
    else s.draw[i] = 0
  })
  return s
}

function step(which: 1 | 2 | 3): State {
  const s = graph({ alpha: which === 3 ? 1 : 0.4, edge: which === 3 ? 0.3 : 0.14 })
  if (which === 1) put(s, NEW, -1.7, 1.95, 0.24, 1, 0)
  if (which === 2) put(s, NEW, 1.55, -2.05, 0.24, 1, 0)
  if (which === 3) { linkNew(s); s.size[NEW] = 0.24 }
  return s
}

function shared(): State {
  const s = graph({ scale: 0.62, dx: -0.75, dy: 1.05, alpha: 0.5, edge: 0.14 })
  linkNew(s)
  put(s, NEW, -2.05, 0.2, 0.1, 0.5)
  for (const e of E_NEW) s.edge[e] = 0.14
  s.alpha[CART] = 1
  s.size[CART] = 0.24
  COPIES.forEach((c, i) => put(s, COPY + i, c.x, c.y, c.size))
  E_COPY.forEach((e, i) => { s.edge[e] = i === 0 ? 0.6 : 0.4; s.draw[e] = 1 })
  return s
}

function council(): State {
  const s = graph({ scale: 1.25, alpha: 0.12, edge: 0.04 })
  put(s, ESPRESSO, 0, 0, 0.42)
  const spots = [[-1.45, 0.95], [1.5, 0.7], [0.1, -1.6]]
  spots.forEach(([x, y], i) => put(s, ROLE + i, x, y, 0.2))
  for (const e of E_ROLE) { s.edge[e] = 0.6; s.draw[e] = 1 }
  return s
}

/** The personal note stays where it is; links stop before they reach it. */
function personal(): State {
  const s = graph({ alpha: 0.5, edge: 0.1 })
  NOTES.forEach((note, i) => {
    const r = Math.hypot(note.x, note.y) || 1
    const push = 1.5 + r * 0.36
    s.x[i] = (note.x / r) * push
    s.y[i] = (note.y / r) * push
  })
  LINKS.forEach(([a, b], i) => { if (a === PERSONAL || b === PERSONAL) s.edge[i] = 0; else s.edge[i] = 0.07 })
  put(s, PERSONAL, 0, 0, 0.46)
  for (const e of E_PERSONAL) { s.edge[e] = 0.5; s.draw[e] = 0.55 }
  return s
}

/** The AfterThought icon, built from the notes. */
function icon(): State {
  const s = graph({ scale: 0.3, alpha: 0, edge: 0 })
  const at = (i: number, px: number, py: number, r: number, tint = 1) => put(s, i, (px - 250) / 95, (268 - py) / 95, (r * 2) / 95, 1, tint)
  at(CHAT_A, 214, 292, 40)
  at(PWYW, 318, 166, 52)
  at(CART, 384, 292, 34)
  at(14, 236, 128, 24)
  at(DUST, 156, 356, 20, 0)
  at(DUST + 1, 112, 408, 14, 0)
  const pairs = new Set(['13,15', '13,21', '15,21', '15,14'])
  LINKS.forEach((l, i) => { if (pairs.has(l.join())) s.edge[i] = 0.7; else s.draw[i] = 0 })
  return s
}

export function buildStates(toLocal: ToLocal, wide: boolean, floor: number): State[] {
  const withNew = (s: State) => { linkNew(s); return s }
  return [
    hero(toLocal, wide, floor), history(), unpacked(), graph(), graph(),
    step(1), step(2), step(3), shared(), council(), personal(),
    withNew(graph({ alpha: 0.45, edge: 0.12 })), icon(),
  ]
}

const note = (i: number, on: number[], extra: Partial<Label> = {}): Label => ({ node: i, on, text: { en: NOTES[i].en, id: NOTES[i].id }, small: true, ...extra })

export const LABELS: Label[] = [
  ...RAW.map((r): Label => ({ node: r.note, on: [0], cls: 'raw', text: { en: r.en, id: r.id }, small: r.small })),
  { node: CHAT_A, on: [1], cls: 'strong', small: true, text: { en: '15 Jan, ChatGPT', id: '15 Jan, ChatGPT' } },
  { node: CHAT_B, on: [1], cls: 'strong', small: true, text: { en: '29 Jan, Claude', id: '29 Jan, Claude' } },
  note(CHAT_A, [2], { cls: 'strong' }), note(PWYW, [2, 3], { cls: 'strong' }), note(CART, [2, 3, 4, 7], { cls: 'strong' }),
  note(CHAT_A, [3, 4], { small: false }), note(PWYW, [4]), note(2, [3, 4]), note(6, [3, 4], { small: false }), note(11, [3, 4], { small: false }),
  note(24, [3, 4], { small: false }), note(25, [3, 4], { small: false }), note(31, [3, 4], { small: false }), note(14, [3, 4], { small: false }),
  { node: NEW, on: [5], cls: 'strong', small: true, text: { en: 'cart permit: who do I ask?', id: 'izin gerobak: tanya siapa ya?' } },
  { node: NEW, on: [6], cls: 'strong', small: true, text: { en: '00 Inbox', id: '00 Inbox' } },
  { node: NEW, on: [7], cls: 'strong', small: true, text: { en: 'Cart permit', id: 'Izin gerobak' } },
  { at: [-0.75, 2.62], on: [8], cls: 'area', small: true, text: { en: 'Your vault', id: 'Vault-mu' } },
  { at: [1.15, -2.2], on: [8], cls: 'area', small: true, text: { en: 'Team vault', id: 'Vault tim' } },
  { node: COPY, on: [8], cls: 'strong', small: true, text: { en: NOTES[CART].en, id: NOTES[CART].id } },
  note(ESPRESSO, [9], { cls: 'strong' }),
  ...['Finance', 'Critic', 'Strategist'].map((r, i): Label => ({ node: ROLE + i, on: [9], cls: 'strong', small: true, text: { en: r, id: r } })),
  { node: PERSONAL, on: [10], cls: 'strong', small: true, text: { en: '60 Personal', id: '60 Personal' } },
]

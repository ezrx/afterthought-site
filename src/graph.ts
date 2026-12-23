// The example vault, laid out like the real Obsidian screenshot in the AfterThought README.
export type Kind = 'session' | 'idea' | 'project' | 'topic' | 'recap' | 'personal' | 'role'

export const COLORS: Record<Kind | 'raw', string> = {
  raw: '#a3aba8',
  session: '#3f86d2',
  idea: '#eeae1f',
  project: '#3d9a45',
  topic: '#8a5cc4',
  recap: '#e36c33',
  personal: '#d14f7c',
  role: '#1d2422',
}

export interface Note { kind: Kind; x: number; y: number; size: number; en: string; id: string }

const n = (kind: Kind, px: number, py: number, en: string, id: string, size = 1): Note =>
  ({ kind, x: (px - 540) / 112, y: (440 - py) / 112, size, en, id })

export const NOTES: Note[] = [
  /* 0 */ n('session', 695, 193, 'Quick note', 'Catatan cepat', 1.1),
  /* 1 */ n('session', 437, 239, 'Neighbourhood swap day', 'Hari tukar barang'),
  /* 2 */ n('topic', 663, 248, 'Gardening', 'Berkebun'),
  /* 3 */ n('project', 615, 283, 'Decisions', 'Keputusan', 0.9),
  /* 4 */ n('idea', 319, 282, 'Loyalty stamps', 'Stempel pelanggan'),
  /* 5 */ n('idea', 540, 308, 'Seed swap', 'Tukar benih'),
  /* 6 */ n('project', 745, 320, 'Garden Planner', 'Rencana Kebun', 1.2),
  /* 7 */ n('idea', 354, 331, 'Tool library shelf', 'Rak pinjam alat'),
  /* 8 */ n('idea', 702, 367, 'Self-watering bottle', 'Botol siram otomatis'),
  /* 9 */ n('idea', 786, 364, 'Sun-hours estimator', 'Penghitung jam matahari'),
  /* 10 */ n('topic', 408, 389, 'Side business', 'Usaha sampingan'),
  /* 11 */ n('project', 468, 384, 'Swap Day', 'Hari Tukar', 1.1),
  /* 12 */ n('session', 653, 401, 'Garden planner app', 'Aplikasi kebun'),
  /* 13 */ n('session', 350, 411, 'Weekend coffee cart', 'Gerobak kopi akhir pekan', 1.1),
  /* 14 */ n('recap', 572, 422, 'January recap', 'Recap Januari', 1.2),
  /* 15 */ n('idea', 504, 451, 'Pay-what-you-want pricing', 'Bayar seikhlasnya', 1.25),
  /* 16 */ n('personal', 272, 473, 'Why I want a side business', 'Kenapa aku mau usaha sendiri', 1.1),
  /* 17 */ n('topic', 392, 450, 'Community', 'Komunitas', 1.1),
  /* 18 */ n('session', 764, 476, 'Balcony watering', 'Siram tanaman balkon'),
  /* 19 */ n('idea', 556, 492, 'Second-hand espresso machine', 'Mesin espresso bekas'),
  /* 20 */ n('idea', 470, 501, 'Cart route by foot traffic', 'Rute gerobak yang ramai'),
  /* 21 */ n('project', 390, 520, 'Coffee Cart', 'Gerobak Kopi', 1.7),
  /* 22 */ n('idea', 300, 530, 'Coffee at swap day', 'Kopi di hari tukar'),
  /* 23 */ n('idea', 686, 532, 'Sunday 20-minute review', 'Tinjauan 20 menit'),
  /* 24 */ n('topic', 546, 552, 'Habits', 'Kebiasaan', 1.1),
  /* 25 */ n('recap', 654, 582, 'Recap, week 4', 'Recap minggu 4', 1.2),
  /* 26 */ n('session', 406, 602, 'Coffee cart launch plan', 'Rencana buka gerobak'),
  /* 27 */ n('session', 507, 598, 'Coffee cart costs', 'Biaya gerobak kopi'),
  /* 28 */ n('session', 590, 593, 'Reading habit reset', 'Mulai rajin membaca'),
  /* 29 */ n('idea', 485, 654, 'Reading streak with friends', 'Baca rutin bareng teman'),
  /* 30 */ n('session', 628, 661, 'Weekly planning ritual', 'Rencana mingguan'),
  /* 31 */ n('idea', 541, 702, 'One-page book summaries', 'Ringkasan buku satu halaman'),
]

export const LINKS: [number, number][] = [
  [1, 4], [1, 7], [1, 11], [1, 5], [5, 2], [5, 11], [5, 12], [5, 14], [2, 6], [2, 12], [2, 8], [3, 6], [3, 12],
  [6, 8], [6, 12], [6, 18], [6, 9], [9, 18], [8, 18], [4, 13], [7, 11], [7, 17], [10, 14], [10, 21], [10, 15],
  [10, 22], [11, 17], [11, 21], [13, 21], [13, 15], [13, 17], [15, 21], [15, 14], [15, 27], [15, 26], [16, 21],
  [17, 22], [17, 21], [17, 14], [19, 27], [19, 21], [20, 21], [20, 27], [21, 22], [21, 26], [21, 27], [22, 26],
  [14, 25], [14, 21], [18, 25], [23, 24], [23, 25], [24, 28], [24, 31], [24, 29], [25, 27], [25, 28], [25, 29],
  [25, 30], [28, 29], [29, 30], [28, 31],
]

// What the notes looked like before anyone filed them.
export const RAW: { note: number; x: number; y: number; en: string; id: string; small?: boolean }[] = [
  { note: 15, x: 0.36, y: 0.42, en: 'what if people pay what they want?', id: 'gimana kalau bayarnya seikhlasnya?', small: true },
  { note: 20, x: 0.55, y: 0.08, en: 'where do people walk at 8am', id: 'jam 8 pagi orang lewat mana ya', small: true },
  { note: 5, x: 0.7, y: 0.64, en: 'swap seeds with the neighbours', id: 'tukar benih sama tetangga' },
  { note: 19, x: 0.32, y: -0.4, en: 'espresso machine, second-hand??', id: 'mesin espresso, bekas aja??', small: true },
  { note: 31, x: 0.72, y: -0.16, en: 'summarise each book on one page', id: 'rangkum tiap buku satu halaman' },
  { note: 23, x: 0.46, y: -0.68, en: '20 min review, sundays', id: 'review 20 menit tiap minggu' },
  { note: 8, x: -0.02, y: -0.74, en: 'bottle upside down = self-watering', id: 'botol dibalik = siram sendiri' },
]

/** Static picture of the graph, for browsers without WebGL or JavaScript. */
export function graphSvg(): string {
  const X = (v: number) => (v * 100).toFixed(0)
  const Y = (v: number) => (-v * 100).toFixed(0)
  const lines = LINKS.map(([a, b]) => `<path d="M${X(NOTES[a].x)} ${Y(NOTES[a].y)}L${X(NOTES[b].x)} ${Y(NOTES[b].y)}"/>`).join('')
  const dots = NOTES.map((o) => `<circle cx="${X(o.x)}" cy="${Y(o.y)}" r="${(o.size * 6.5).toFixed(1)}" fill="${COLORS[o.kind]}"/>`).join('')
  return `<svg class="stage__static" viewBox="-260 -260 520 520" aria-hidden="true"><g stroke="#1d2422" stroke-opacity=".2">${lines}</g>${dots}</svg>`
}

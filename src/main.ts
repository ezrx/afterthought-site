import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from './content'
import { CENTER, createScene, type GraphScene } from './scene'

gsap.registerPlugin(ScrollTrigger)

const lang: Lang = document.documentElement.lang === 'id' ? 'id' : 'en'
const stage = document.querySelector<HTMLElement>('.stage')!
const reader = stage.querySelector<HTMLElement>('.reader')!
const readers = [...reader.querySelectorAll('li')]
const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
const READER_STATE = 4
const phone = window.matchMedia('(max-width: 860px)')

/** Phones: how much of the graph is behind text right now, from 0 to 1. */
function textCover() {
  const blocks = [...document.querySelectorAll<HTMLElement>('main :is(h2, h3, p, ul, dl, .button, footer)')]
  let spans: [number, number][] = []
  const measure = () => {
    spans = blocks.map((el) => {
      const r = el.getBoundingClientRect()
      return [r.top + window.scrollY, r.bottom + window.scrollY]
    })
  }
  measure()
  ScrollTrigger.addEventListener('refresh', measure)
  return () => {
    const half = Math.min(window.innerWidth / 2, 256) * 0.9
    const middle = window.scrollY + stage.clientHeight * CENTER
    const covered = spans.reduce((sum, [a, b]) => sum + Math.max(0, Math.min(b, middle + half) - Math.max(a, middle - half)), 0)
    return Math.min(1, covered / (half * 0.5))
  }
}

function start(scene: GraphScene) {
  document.documentElement.classList.add('has-scene')

  // Each section moves the story from the previous state to its own while it scrolls into view.
  const steps = [...document.querySelectorAll<HTMLElement>('[data-state]')]
    .filter((el) => el.dataset.state !== '0')
    .map((el) => ScrollTrigger.create({
      trigger: el,
      start: () => (phone.matches ? 'top 75%' : 'top 85%'),
      end: () => (phone.matches ? 'top 28%' : 'top 20%'),
      invalidateOnRefresh: true,
    }))
  const contextSection = document.querySelector<HTMLElement>(`[data-state="${READER_STATE}"]`)!
  const reading = ScrollTrigger.create({ trigger: contextSection,
    start: 'top 20%',
    end: () => (phone.matches ? 'top -40%' : 'bottom 95%'),
    invalidateOnRefresh: true,
  })
  const cover = textCover()
  const canvas = stage.querySelector('canvas')!
  const labels = stage.querySelector<HTMLElement>('.labels')!
  let dim = 0

  const target = () => steps.reduce((sum, s) => sum + s.progress, 0)
  let p = target()
  let drawn = ''

  gsap.ticker.add((time, delta) => {
    const goal = target()
    const moving = !calm.matches
    p = moving ? p + (goal - p) * (1 - Math.exp(-delta / 130)) : Math.round(goal)
    if (Math.abs(goal - p) < 0.0005) p = goal

    // The hero keeps its dots clear of the text, so nothing fades there.
    const wanted = phone.matches ? cover() * Math.min(1, p * 2) : 0
    dim = moving ? dim + (wanted - dim) * (1 - Math.exp(-delta / 110)) : wanted

    const key = `${p}|${dim}|${reading.progress}|${stage.clientWidth}x${stage.clientHeight}`
    if (!moving && key === drawn) return
    drawn = key

    scene.render(p, time, moving)
    const clear = Math.max(0, 1 - dim * 1.8)
    canvas.style.opacity = (1 - dim * 0.84).toFixed(3)
    labels.style.opacity = clear.toFixed(3)
    reader.style.opacity = (Math.max(0, 1 - Math.abs(p - READER_STATE) * 3) * clear).toFixed(3)
    const current = Math.min(readers.length - 1, Math.floor(reading.progress * readers.length))
    readers.forEach((li, i) => li.classList.toggle('on', i === current))
  })

  new ResizeObserver(() => { drawn = ''; scene.resize() }).observe(stage)
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    Object.assign(scene.pointer, { x: e.clientX, y: e.clientY, active: true })
  }, { passive: true })
  document.documentElement.addEventListener('pointerleave', () => { scene.pointer.active = false })

  if (!calm.matches && window.scrollY < 10) {
    gsap.from('.hero > *', { y: 24, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.09, clearProps: 'all' })
  }
}

// Label widths depend on the web font, so wait for it before measuring.
await document.fonts.ready
try {
  start(createScene(stage, lang))
} catch (error) {
  console.warn('Animated graph unavailable, showing the static one.', error)
}

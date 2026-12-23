import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from './content'
import { createScene, type GraphScene } from './scene'

gsap.registerPlugin(ScrollTrigger)

const lang: Lang = document.documentElement.lang === 'id' ? 'id' : 'en'
const stage = document.querySelector<HTMLElement>('.stage')!
const reader = stage.querySelector<HTMLElement>('.reader')!
const readers = [...reader.querySelectorAll('li')]
const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
const READER_STATE = 4

function start(scene: GraphScene) {
  document.documentElement.classList.add('has-scene')

  // Each section moves the story from the previous state to its own while it scrolls into view.
  const steps = [...document.querySelectorAll<HTMLElement>('[data-state]')]
    .filter((el) => el.dataset.state !== '0')
    .map((el) => ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      end: () => (window.innerWidth > 860 ? 'top 20%' : 'top 55%'),
      invalidateOnRefresh: true,
    }))
  const contextSection = document.querySelector<HTMLElement>(`[data-state="${READER_STATE}"]`)!
  const reading = ScrollTrigger.create({ trigger: contextSection, start: 'top 20%', end: 'bottom 95%' })

  const target = () => steps.reduce((sum, s) => sum + s.progress, 0)
  let p = target()
  let drawn = ''

  gsap.ticker.add((time, delta) => {
    const goal = target()
    const moving = !calm.matches
    p = moving ? p + (goal - p) * (1 - Math.exp(-delta / 130)) : Math.round(goal)
    if (Math.abs(goal - p) < 0.0005) p = goal

    const key = `${p}|${reading.progress}|${stage.clientWidth}x${stage.clientHeight}`
    if (!moving && key === drawn) return
    drawn = key

    scene.render(p, time, moving)
    reader.style.opacity = String(Math.max(0, 1 - Math.abs(p - READER_STATE) * 3))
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

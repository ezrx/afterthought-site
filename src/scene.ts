import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Group, LineSegments, PerspectiveCamera, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer } from 'three'
import type { Lang } from './content'
import { COLORS } from './graph'
import { buildStates, COUNT, EDGES, FIRST_DUST, LABELS, nodeColors, rgb, type State } from './states'

const RAW_COLOR = rgb(COLORS.raw)
const EDGE_COLOR = rgb('#1d2422')
const FOV = 30
/** On phones: vertical middle of the graph, as a share of the stage. */
export const CENTER = 0.44
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (t: number) => t * t * (3 - 2 * t)

const flat = { transparent: true, depthTest: false, depthWrite: false }

export interface GraphScene {
  resize(): void
  /** p is the position in the story: 0 = hero, 1 = first section, and so on. Fractions are in between. */
  render(p: number, time: number, moving: boolean): void
  pointer: { x: number; y: number; active: boolean }
}

export function createScene(stage: HTMLElement, lang: Lang): GraphScene {
  const canvas = stage.querySelector('canvas')!
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 1, 10000)
  const group = new Group()
  scene.add(group)

  const attribute = (n: number, k: number) => new BufferAttribute(new Float32Array(n * k), k).setUsage(DynamicDrawUsage)
  const dots = { position: attribute(COUNT, 3), color: attribute(COUNT, 4), size: attribute(COUNT, 1) }
  const dotGeometry = new BufferGeometry()
  dotGeometry.setAttribute('position', dots.position)
  dotGeometry.setAttribute('aColor', dots.color)
  dotGeometry.setAttribute('aSize', dots.size)
  // Loose thoughts are drawn first so that notes always sit on top of them.
  dotGeometry.setIndex([...Array(COUNT).keys()].sort((a, b) => Number(b >= FIRST_DUST) - Number(a >= FIRST_DUST) || a - b))
  const dotMaterial = new ShaderMaterial({
    ...flat,
    uniforms: { uScale: { value: 1 } },
    vertexShader: `
      attribute vec4 aColor; attribute float aSize; uniform float uScale;
      varying vec4 vColor; varying float vSize;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vColor = aColor;
        vSize = aSize * uScale / -mv.z;
        gl_PointSize = vSize + 2.0;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec4 vColor; varying float vSize;
      void main() {
        float d = length(gl_PointCoord - 0.5) * (vSize + 2.0);
        float a = vColor.a * clamp(vSize * 0.5 + 0.5 - d, 0.0, 1.0);
        if (a < 0.004) discard;
        gl_FragColor = vec4(vColor.rgb, a);
      }`,
  })
  const points = new Points(dotGeometry, dotMaterial)

  const lines = { position: attribute(EDGES.length * 2, 3), alpha: attribute(EDGES.length * 2, 1) }
  const lineGeometry = new BufferGeometry()
  lineGeometry.setAttribute('position', lines.position)
  lineGeometry.setAttribute('aAlpha', lines.alpha)
  const lineMaterial = new ShaderMaterial({
    ...flat,
    uniforms: { uColor: { value: new Vector3(...EDGE_COLOR) } },
    vertexShader: 'attribute float aAlpha; varying float vAlpha; void main() { vAlpha = aAlpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uColor; varying float vAlpha; void main() { gl_FragColor = vec4(uColor, vAlpha); }',
  })
  const segments = new LineSegments(lineGeometry, lineMaterial)
  // Vertices move every frame, so the cached bounding spheres would be wrong.
  points.frustumCulled = segments.frustumCulled = false
  segments.renderOrder = 0
  points.renderOrder = 1
  group.add(segments, points)

  const holder = stage.querySelector('.labels')!
  const labels = LABELS.map((data) => {
    const el = document.createElement('span')
    el.textContent = data.text[lang]
    if (data.cls) el.className = data.cls
    holder.append(el)
    return { data, el, w: 0, half: 0, shown: false }
  })

  let states: State[] = []
  let width = 0
  let height = 0
  let distance = 1
  let scale = 1
  let wide = true
  let lastWidth = 0
  const pointer = { x: 0, y: 0, active: false }
  const v = new Vector3()

  /** Phones: loose thoughts stay below the hero text. Returns that line in -1..1 screen space. */
  function heroFloor() {
    if (wide) return 1
    const last = document.querySelector('.hero > :last-child')!.getBoundingClientRect()
    return Math.max(-0.45, 1 - (2 * (last.bottom + window.scrollY + 24)) / height)
  }

  function resize() {
    width = stage.clientWidth
    height = stage.clientHeight
    wide = window.innerWidth > 860
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const side = Math.min(width / 2 - 12, 256)
    const box = wide
      ? { l: width * 0.52, r: width * 0.96, t: rem * 4.5, b: height * 0.86 }
      : { l: width / 2 - side, r: width / 2 + side, t: height * CENTER - side, b: height * CENTER + side }
    scale = Math.min(box.r - box.l, box.b - box.t) / 5.1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height, false)
    // Camera distance chosen so that one world unit is one CSS pixel at z = 0.
    distance = height / 2 / Math.tan((FOV * Math.PI) / 360)
    camera.aspect = width / height
    camera.position.z = distance
    camera.far = distance * 3
    camera.updateProjectionMatrix()
    dotMaterial.uniforms.uScale.value = scale * distance * renderer.getPixelRatio()
    group.scale.setScalar(scale)
    group.position.set((box.l + box.r - width) / 2, (height - box.t - box.b) / 2, 0)
    if (width !== lastWidth || !states.length) for (const l of labels) l.half = l.el.offsetWidth / 2
    lastWidth = width
    states = buildStates((nx, ny) => [
      ((nx * width) / 2 - group.position.x) / scale,
      ((ny * height) / 2 - group.position.y) / scale,
    ], wide, heroFloor())
  }

  function render(p: number, time: number, moving: boolean) {
    const last = states.length - 1
    p = clamp(p, 0, last)
    const i = Math.min(Math.floor(p), last - 1)
    const f = p - i
    const a = states[i]
    const b = states[i + 1]
    const loose = 1 - clamp(p)
    const px = pointer.active ? (pointer.x - width / 2 - group.position.x) / scale : 99
    const py = pointer.active ? (height / 2 - pointer.y - group.position.y) / scale : 99
    const pos = dots.position.array
    const col = dots.color.array
    const size = dots.size.array

    for (let n = 0; n < COUNT; n++) {
      const delay = ((n * 37) % 100) / 100
      const t = smooth(clamp(f * 1.5 - delay * 0.5))
      let x = lerp(a.x[n], b.x[n], t)
      let y = lerp(a.y[n], b.y[n], t)
      if (moving) {
        const drift = 0.022 + loose * 0.09
        x += Math.sin(time * 0.5 + n * 1.7) * drift
        y += Math.cos(time * 0.42 + n * 2.3) * drift
        if (loose > 0) {
          const dx = x - px
          const dy = y - py
          const d = Math.hypot(dx, dy) || 1
          const push = (Math.max(0, 1 - d / 1.1) ** 2) * 0.5 * loose
          x += (dx / d) * push
          y += (dy / d) * push
        }
      }
      pos[n * 3] = x
      pos[n * 3 + 1] = y
      pos[n * 3 + 2] = lerp(a.z[n], b.z[n], t)
      size[n] = lerp(a.size[n], b.size[n], t)
      const tint = lerp(a.tint[n], b.tint[n], t)
      for (let c = 0; c < 3; c++) col[n * 4 + c] = lerp(RAW_COLOR[c], nodeColors[n][c], tint)
      col[n * 4 + 3] = lerp(a.alpha[n], b.alpha[n], t)
    }
    // The idea that came back: a slow pulse while its section is on screen.
    if (moving) size[15] *= 1 + clamp(1 - Math.abs(p - 3) * 2) * 0.22 * (0.5 + 0.5 * Math.sin(time * 2.6))

    const lp = lines.position.array
    const la = lines.alpha.array
    for (let e = 0; e < EDGES.length; e++) {
      const [from, to] = EDGES[e]
      const t = smooth(clamp(f * 1.6 - 0.6 * (((e * 53) % 100) / 100)))
      const drawn = lerp(a.draw[e], b.draw[e], t)
      for (let c = 0; c < 3; c++) {
        lp[e * 6 + c] = pos[from * 3 + c]
        lp[e * 6 + 3 + c] = lerp(pos[from * 3 + c], pos[to * 3 + c], drawn)
      }
      la[e * 2] = la[e * 2 + 1] = lerp(a.edge[e], b.edge[e], t)
    }

    const turn = clamp(p - 1)
    group.rotation.y = moving ? turn * (Math.sin(time * 0.22) * 0.1 + (pointer.active ? (pointer.x / width - 0.5) * 0.14 : 0)) : 0
    group.updateMatrixWorld()
    camera.updateMatrixWorld()

    for (const l of labels) {
      const on = (s: number) => (l.data.on.includes(s) ? 1 : 0)
      const w = on(i) && on(i + 1) ? 1 : Math.max(on(i) * (1 - f / 0.3), on(i + 1) * ((f - 0.7) / 0.3))
      const visible = w > 0.01 && (wide || !!l.data.small)
      if (!visible) {
        if (l.shown) { l.el.style.opacity = '0'; l.shown = false }
        continue
      }
      l.shown = true
      const n = l.data.node
      if (n === undefined) v.set(l.data.at![0], l.data.at![1], 0)
      else v.set(pos[n * 3], pos[n * 3 + 1], pos[n * 3 + 2])
      group.localToWorld(v).project(camera)
      const r = n === undefined ? -4 : (size[n] * scale) / 2
      const sx = clamp(((v.x + 1) / 2) * width, l.half + 8, width - l.half - 8)
      const sy = ((1 - v.y) / 2) * height + r + 5
      l.el.style.transform = `translate(${(sx - l.half).toFixed(1)}px, ${sy.toFixed(1)}px)`
      l.el.style.opacity = clamp(w).toFixed(2)
    }

    for (const at of [dots.position, dots.color, dots.size, lines.position, lines.alpha]) at.needsUpdate = true
    renderer.render(scene, camera)
  }

  resize()
  return { resize, render, pointer }
}

// The stage a publication is turned over on: one WebGL canvas, a book standing on a floor that only
// shows its shadow, and a turntable the reader drives.
//
// The canvas is clear, so the page's own ground shows through and the stage follows the site's
// light or dark theme; only the shadow's strength changes with it. The artwork is lit to keep its
// colours: no tone mapping, and the lights add up to the cover's own colour when it faces the reader.
//
// It is drawn on demand, not every frame: only while a turn is easing or spinning down.
//
// The turntable works the same with a mouse, a pen or a finger, with one difference for touch. On a
// phone the stage sits in a scrolling page, so a vertical swipe scrolls the page (touch-action:
// pan-y) and only a sideways swipe turns the book; two fingers pinch to zoom. With a mouse, an
// up-and-down drag tilts it, and a pinch on a trackpad (or Ctrl and the wheel) zooms; the plain
// wheel is left to scroll the page.

import * as THREE from 'three'

/** The named views: the turn (radians about the vertical) and the camera's tilt above the book. */
export const PRESETS = {
  turned: { turn: 0.55, tilt: 0.2 },
  front: { turn: 0, tilt: 0.06 },
  spine: { turn: Math.PI / 2, tilt: 0.06 },
  back: { turn: Math.PI, tilt: 0.06 }
}

const TILT_MIN = -0.35
const TILT_MAX = 1.05
const ZOOM_MIN = 0.85
const ZOOM_MAX = 3.2
const SHADOW = { light: 0.2, dark: 0.55 }
const clamp = (value, low, high) => Math.min(high, Math.max(low, value))
/** The nearest way round from one turn to another. */
const nearest = (from, to) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from))
const easeOut = (t) => 1 - (1 - t) ** 3

export class BookScene {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ reducedMotion?: boolean, onChange?: (state: {turn: number, tilt: number, zoom: number}) => void }} options
   */
  constructor (canvas, { reducedMotion = false, onChange } = {}) {
    this.canvas = canvas
    this.reducedMotion = reducedMotion
    this.onChange = onChange
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.setClearColor(0x000000, 0)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap

    this.scene = new THREE.Scene()
    // Lambertian light is divided by π, so these sum to about 1 on a cover facing the camera: its
    // printed colour, not a lighter or darker one. Mostly ambient, so a cover turned from the key
    // light still reads as its own colour.
    this.ambient = new THREE.AmbientLight('#ffffff', Math.PI * 0.7)
    this.key = new THREE.DirectionalLight('#fffaf2', Math.PI * 0.46)
    this.key.position.set(-5, 11, 10)
    this.key.castShadow = true
    this.key.shadow.mapSize.set(1024, 1024)
    this.key.shadow.radius = 6
    this.key.shadow.bias = -0.0006
    this.key.shadow.normalBias = 0.02
    Object.assign(this.key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 })
    this.scene.add(this.ambient, this.key, this.key.target)

    this.floorMaterial = new THREE.ShadowMaterial({ opacity: SHADOW.light })
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), this.floorMaterial)
    this.floor.rotation.x = -Math.PI / 2
    this.floor.receiveShadow = true
    this.scene.add(this.floor)

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.5, 200)
    this.book = null
    this.state = { ...PRESETS.turned, zoom: 1 }
    this.tween = null
    this.spin = 0
    this.frame = 0
    this.width = 1
    this.height = 1
    this.listen()
  }

  /** Puts a built book (bookModel.js) on the stage; the scene disposes of it when it is replaced. */
  setBook (group) {
    this.clearBook()
    this.book = group
    this.scene.add(group)
    const size = group.userData.size
    this.floor.position.y = -size.y / 2 - 0.001
    this.fit()
    this.apply()
  }

  clearBook () {
    if (!this.book) return
    this.scene.remove(this.book)
    this.book.userData.dispose?.()
    this.book = null
  }

  setTheme (name) {
    this.floorMaterial.opacity = SHADOW[name] ?? SHADOW.light
    this.render()
  }

  setShadowDetail (size) {
    this.key.shadow.mapSize.set(size, size)
    this.key.shadow.map?.dispose()
    this.key.shadow.map = null
  }

  resize (width, height) {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    this.renderer.setSize(this.width, this.height, false)
    this.camera.aspect = this.width / this.height
    this.fit()
    this.apply()
  }

  /** How far the camera stands to see the whole book from any side, at this stage's shape. */
  fit () {
    if (!this.book) return
    const size = this.book.userData.size
    const across = Math.hypot(size.x, size.z) / 2
    const half = THREE.MathUtils.degToRad(this.camera.fov / 2)
    const halfAcross = Math.atan(Math.tan(half) * this.camera.aspect)
    const forHeight = (size.y / 2) * 1.16 / Math.tan(half)
    const forWidth = across * 1.1 / Math.tan(halfAcross)
    // Turned edge-on, a cover reaches `across` towards the camera and looms larger; stand back by that much.
    this.distance = Math.max(forHeight, forWidth) + across
  }

  apply () {
    const { turn, tilt, zoom } = this.state
    if (this.book) this.book.rotation.y = turn
    const distance = (this.distance ?? 40) / zoom
    // The camera looks a touch below the middle, so a tilted book is not cut off at its foot.
    const size = this.book?.userData.size
    const aim = size ? -size.y * 0.03 : 0
    this.camera.position.set(0, aim + Math.sin(tilt) * distance, Math.cos(tilt) * distance)
    this.camera.lookAt(0, aim, 0)
    this.camera.updateProjectionMatrix()
    this.render()
    this.onChange?.(this.state)
  }

  render () {
    this.renderer.render(this.scene, this.camera)
  }

  /** Eases to a named view (or `{ turn, tilt, zoom }`); at once when motion is reduced. */
  turnTo (target) {
    const goal = typeof target === 'string' ? { ...PRESETS[target], zoom: 1 } : target
    this.spin = 0
    const from = { ...this.state }
    const to = {
      turn: nearest(from.turn, goal.turn ?? from.turn),
      tilt: goal.tilt ?? from.tilt,
      zoom: goal.zoom ?? from.zoom
    }
    if (this.reducedMotion) {
      this.state = to
      this.tween = null
      this.apply()
      return
    }
    this.tween = { from, to, start: performance.now(), duration: 650 }
    this.loop()
  }

  turnBy (turn, tilt = 0) {
    this.tween = null
    this.state.turn += turn
    this.state.tilt = clamp(this.state.tilt + tilt, TILT_MIN, TILT_MAX)
    this.apply()
  }

  zoomBy (factor) {
    this.tween = null
    this.state.zoom = clamp(this.state.zoom * factor, ZOOM_MIN, ZOOM_MAX)
    this.apply()
  }

  loop () {
    if (this.frame) return
    const step = (now) => {
      this.frame = 0
      let moving = false
      if (this.tween) {
        const { from, to, start, duration } = this.tween
        const t = Math.min(1, (now - start) / duration)
        const k = easeOut(t)
        this.state = {
          turn: from.turn + (to.turn - from.turn) * k,
          tilt: from.tilt + (to.tilt - from.tilt) * k,
          zoom: from.zoom + (to.zoom - from.zoom) * k
        }
        if (t < 1) moving = true
        else this.tween = null
      } else if (Math.abs(this.spin) > 0.0004) {
        // A flick keeps the book turning, slowing as it goes.
        this.state.turn += this.spin
        this.spin *= 0.93
        moving = true
      }
      this.apply()
      if (moving) this.frame = requestAnimationFrame(step)
    }
    this.frame = requestAnimationFrame(step)
  }

  listen () {
    const canvas = this.canvas
    const pointers = new Map()
    let pinch = null
    let last = null
    const onDown = (event) => {
      if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return
      canvas.setPointerCapture?.(event.pointerId)
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
      this.tween = null
      this.spin = 0
      last = { x: event.clientX, y: event.clientY, time: event.timeStamp, velocity: 0 }
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), zoom: this.state.zoom }
      }
      canvas.dataset.dragging = 'true'
    }
    const onMove = (event) => {
      if (!pointers.has(event.pointerId)) return
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
      if (pinch && pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        const distance = Math.hypot(a.x - b.x, a.y - b.y)
        this.state.zoom = clamp(pinch.zoom * (distance / pinch.distance), ZOOM_MIN, ZOOM_MAX)
        this.apply()
        return
      }
      if (!last) return
      const dx = event.clientX - last.x
      const dy = event.clientY - last.y
      const dt = Math.max(1, event.timeStamp - last.time)
      // A full drag across the stage is about one turn of the book.
      const turn = (dx / Math.max(260, this.width)) * Math.PI * 1.6
      this.state.turn += turn
      // A finger's up-and-down belongs to the page's scroll; only a mouse or pen tilts.
      if (event.pointerType !== 'touch') this.state.tilt = clamp(this.state.tilt + dy * 0.006, TILT_MIN, TILT_MAX)
      last = { x: event.clientX, y: event.clientY, time: event.timeStamp, velocity: turn / dt }
      this.apply()
    }
    const onUp = (event) => {
      if (!pointers.has(event.pointerId)) return
      pointers.delete(event.pointerId)
      if (pointers.size < 2) pinch = null
      if (pointers.size) return
      delete canvas.dataset.dragging
      // Let go while moving, and it keeps turning a little (unless motion is reduced).
      if (last && event.type === 'pointerup' && !this.reducedMotion && event.timeStamp - last.time < 80) {
        this.spin = clamp(last.velocity * 16, -0.25, 0.25)
        this.loop()
      }
      last = null
    }
    const onWheel = (event) => {
      // A trackpad pinch arrives as a wheel with Ctrl held; the plain wheel scrolls the page.
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      this.zoomBy(Math.exp(-event.deltaY * 0.01))
    }
    const onKey = (event) => {
      const step = event.shiftKey ? Math.PI / 2 : Math.PI / 12
      const moves = {
        ArrowLeft: () => this.turnBy(-step),
        ArrowRight: () => this.turnBy(step),
        ArrowUp: () => this.turnBy(0, -0.12),
        ArrowDown: () => this.turnBy(0, 0.12),
        '+': () => this.zoomBy(1.15),
        '=': () => this.zoomBy(1.15),
        '-': () => this.zoomBy(1 / 1.15),
        Home: () => this.turnTo('turned'),
        0: () => this.turnTo('turned')
      }
      const move = moves[event.key]
      if (!move || event.metaKey || event.ctrlKey || event.altKey) return
      event.preventDefault()
      move()
    }
    const onDouble = () => this.turnTo(this.state.zoom > 1.05 ? { ...this.state, zoom: 1 } : 'turned')
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('wheel', onWheel, { passive: false })
    canvas.addEventListener('keydown', onKey)
    canvas.addEventListener('dblclick', onDouble)
    this.unlisten = () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('keydown', onKey)
      canvas.removeEventListener('dblclick', onDouble)
    }
  }

  dispose () {
    cancelAnimationFrame(this.frame)
    this.unlisten?.()
    this.clearBook()
    this.floor.geometry.dispose()
    this.floorMaterial.dispose()
    this.key.shadow.map?.dispose()
    this.renderer.dispose()
  }
}

/** Whether this browser can draw WebGL at all. */
export const webglAvailable = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(globalThis.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

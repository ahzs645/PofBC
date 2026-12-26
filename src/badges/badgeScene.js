// The stage a metal badge is shown on: one WebGL canvas, an environment to reflect, orbit controls,
// named camera positions, the shared curvature, and PNG and GLB exports. Lighting, camera and the
// tight clip range follow the curved badge trial's viewer (src/main.ts).

import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { PreparedBadgeCurvature } from './curvature.js'

// The photographed shields reflect a cool surface below and broad, bright
// highlights above. These cards live outside the model, so the reflections
// move with the viewer and do not stain the exported metal blue.
function silverStudio (renderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color(0.2, 0.22, 0.25)
  const card = (x, y, z, width, height, color, intensity) => {
    const geometry = new THREE.PlaneGeometry(width, height)
    const material = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    material.color.multiplyScalar(intensity)
    const panel = new THREE.Mesh(geometry, material)
    panel.position.set(x, y, z)
    panel.lookAt(0, 0, 0)
    room.add(panel)
  }
  card(0, -2.8, 9, 36, 5, '#8bb3ce', 0.63)
  card(0.5, 0.9, 8, 17, 0.64, '#fff7ea', 1.65)
  card(-3, 4.6, 9, 10, 5.7, '#fff9eb', 2.6)
  card(7.7, 1.6, 6, 4, 9, '#e6f6ff', 3.8)
  card(-8, 0, 3, 1.8, 13, '#ffffff', 5)
  card(0, 9, -1, 18, 7, '#ffffff', 4.6)
  card(2, -8, -3, 14, 2.5, '#edf6ff', 2.8)
  const pmrem = new THREE.PMREMGenerator(renderer)
  const target = pmrem.fromScene(room, 0.024)
  for (const panel of room.children) { panel.material.dispose(); panel.geometry.dispose() }
  pmrem.dispose()
  return target
}

/** Camera directions, scaled to the badge's size when used. */
const VIEWS = {
  front: [0, 0, 1],
  oblique: [0.43, 0.15, 0.92],
  top: [0, 1, 0.08],
  side: [1, 0.04, 0],
  back: [-0.35, 0.12, -0.93]
}
export const VIEW_NAMES = Object.keys(VIEWS)

/** Exposure, environment and a scale on the three lights, by surface. */
const LIGHTING = {
  metal: { exposure: 1.15, environment: 0.85, lights: 1 },
  copper: { exposure: 0.85, environment: 0.85, lights: 1 },
  leather: { exposure: 0.72, environment: 0.85, lights: 0.55 },
  // Ink on a pale matte face, with the steel back and pin still reading as metal.
  printed: { exposure: 0.85, environment: 0.55, lights: 0.55 },
  // Glossy enamel between plated lines: the metal needs the room to shine, the enamel less light.
  enamel: { exposure: 0.8, environment: 0.6, lights: 0.45 },
  // Painted boards and timber outdoors (src/signs/fire-danger/SignModel.jsx): brighter than a
  // printed button, so a sign's colours read at a distance, without the room's reflections.
  sign: { exposure: 0.75, environment: 0.7, lights: 0.75 },
  // Licence plates (src/plates/PlateModel.jsx): paint keeps the drawing's own colours, so the tone
  // curve is the neutral one, which leaves mid-tones alone; polished metal still has the room.
  plate: { exposure: 0.8, environment: 0.62, lights: 0.62, neutral: true }
}

export class BadgeScene {
  /** @param {HTMLCanvasElement} canvas */
  constructor (canvas) {
    this.canvas = canvas
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true })
    this.renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 2))
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.15
    this.renderer.setClearColor(0x000000, 0)
    // Struck relief reads by its shadows: on a silver badge a raised letter is the field's own colour.
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap

    this.scene = new THREE.Scene()
    const room = new RoomEnvironment()
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.environment = pmrem.fromScene(room, 0.04).texture
    room.dispose()
    pmrem.dispose()
    this.scene.environment = this.environment
    // Less fill from the room than the trial's 1.1, so the key light's shadows are not washed out.
    this.scene.environmentIntensity = 0.85
    // From the upper left and lower than the trial's key, so a letter's shoulder catches the light
    // on one side and drops a short shadow on the other, as in the reference photographs.
    const key = new THREE.DirectionalLight('#fff0d8', 3.4)
    key.position.set(-45, 50, 50)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.bias = -0.0004
    key.shadow.normalBias = 0.02
    this.scene.add(key.target)
    const fill = new THREE.DirectionalLight('#b7d6ee', 1.7)
    fill.position.set(55, 20, 20)
    const rim = new THREE.DirectionalLight('#ffe2b1', 1.3)
    rim.position.set(-30, -30, 10)
    this.lights = [key, fill, rim]
    // A broad highlight on the reverse lets the pin fittings read when turned over.
    this.reverseLight = new THREE.DirectionalLight('#fff4df', 0)
    this.reverseLight.position.set(18, 24, -50)
    this.scene.add(key, fill, rim, this.reverseLight)

    this.camera = new THREE.PerspectiveCamera(40, 1, 1, 400)
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enablePan = false
    this.controls.enableDamping = false
    this.controls.addEventListener('change', () => this.render())
    this.model = null
    this.modelTextures = []
    this.curvature = null
    this.reach = 65
    this.viewName = 'oblique'
    this.fitWidth = false
    this.frame = null
    /** The pane's size over the framed object's, when seen from the front (see `render`). */
    this.room = { x: 1.2, y: 1.2 }
  }

  /**
   * Show a built badge (medalBadge.js), or a pin (src/pins/printedButton.js, enamelPin.js). The scene
   * owns it from here and disposes of it. Leather and a printed face take softer light: lit for
   * polished metal, a diffuse surface washes out. A model that is not `bendable` skips the
   * curvature's preparation, and `bend` leaves it as it is.
   */
  setModel (group, { metal = 'gold', bendable = true, study = false, surfaces, view = this.viewName, frame = false } = {}) {
    this.clearModel()
    const light = LIGHTING[metal] ?? LIGHTING.metal
    this.renderer.toneMappingExposure = light.exposure * (study ? 0.85 : 1)
    this.renderer.toneMapping = light.neutral ? THREE.NeutralToneMapping : THREE.ACESFilmicToneMapping
    const silver = study && metal === 'silver'
    if (silver) this.studio ??= silverStudio(this.renderer)
    // Camera moves leave the badge and its lights fixed. Reuse the study's
    // shadow map until a different model or bend changes its silhouette.
    this.renderer.shadowMap.autoUpdate = !study
    this.renderer.shadowMap.needsUpdate = true
    this.scene.environment = silver ? this.studio.texture : this.environment
    const pin = metal === 'printed' || metal === 'enamel'
    this.reverseLight.intensity = metal === 'leather' ? 0 : 1.35
    this.scene.environmentRotation.y = pin ? 0.65 : 0
    this.scene.environmentIntensity = light.environment
    // three.js reads a material's envMapIntensity only when the material holds the reflections
    // itself; under the scene's environment it is ignored, and a pin's plating and tin come out
    // dull and brown. Hand those materials the same room, turned the same way.
    if (pin) {
      group.traverse((o) => {
        for (const material of o.isMesh ? [o.material].flat() : []) {
          if (material.envMapIntensity === 1 || material.envMap) continue
          material.envMap = this.scene.environment
          material.envMapRotation.copy(this.scene.environmentRotation)
          material.envMapIntensity *= light.environment
        }
      })
    }
    this.lights.forEach((one, i) => { one.intensity = [3.4, 1.7, 1.3][i] * light.lights })
    this.model = group
    this.scene.add(group)
    // Keep long triangles short enough to bend smoothly; finer for a small badge.
    const box = new THREE.Box3().setFromObject(group)
    const size = box.getSize(new THREE.Vector3())
    this.reach = Math.max(size.x, size.y)
    // A licence plate is twice as wide as it is tall: framed by its longer side alone, it would sit
    // small in a wide pane.
    this.frame = frame ? { width: size.x, height: size.y } : null
    this.controls.enablePan = Boolean(frame)
    group.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = true
      o.receiveShadow = true
      if (o.userData.fieldMap) {
        this.texture(o.material, o.userData.fieldMap)
        // The pixels now live in the texture; left here, a GLB export would write them out as JSON.
        delete o.userData.fieldMap
      }
    })
    // The key light's shadow covers the badge and no more, so its texels stay finer than the relief.
    const shadow = this.lights[0].shadow.camera
    const half = this.reach * 0.75
    Object.assign(shadow, { left: -half, right: half, top: half, bottom: -half, near: 1, far: this.reach * 4 })
    this.lights[0].position.setLength(this.reach * 1.6)
    shadow.updateProjectionMatrix()
    this.curvature = bendable ? new PreparedBadgeCurvature(group, { maxEdgeLength: Math.max(0.8, this.reach / 36), maxVertices: 2_400_000, surfaces }) : null
    this.controls.minDistance = this.reach * 0.9
    this.controls.maxDistance = this.reach * this.stand * 2.06
    this.setView(view)
  }

  /** Give a field its struck texture: the normal map stipple.js made for this badge's field. */
  texture (material, field) {
    const map = new THREE.DataTexture(field.data, field.width, field.height, THREE.RGBAFormat)
    map.wrapS = THREE.ClampToEdgeWrapping
    map.wrapT = THREE.ClampToEdgeWrapping
    map.colorSpace = THREE.NoColorSpace
    map.magFilter = THREE.LinearFilter
    map.minFilter = THREE.LinearMipmapLinearFilter
    map.generateMipmaps = true
    map.anisotropy = this.renderer.capabilities.getMaxAnisotropy()
    map.needsUpdate = true
    this.modelTextures.push(map)
    material.normalMap = map
    if (field.patina) {
      const patina = new THREE.DataTexture(field.patina, field.width, field.height)
      patina.colorSpace = THREE.SRGBColorSpace
      patina.minFilter = map.minFilter
      patina.magFilter = map.magFilter
      patina.generateMipmaps = true
      patina.needsUpdate = true
      this.modelTextures.push(patina)
      material.map = patina
    }
    // The bumps' crowns catch the light: a little smoother than a plain satin field.
    material.roughness = field.roughness
    if (field.tone) material.color.multiplyScalar(field.tone)
    material.needsUpdate = true
  }

  clearModel () {
    if (!this.model) return
    this.curvature?.dispose()
    this.curvature = null
    this.scene.remove(this.model)
    // A mesh can carry several materials (an enamel pin's face and its edge).
    this.model.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [o.material].flat().forEach((m) => m.dispose()) } })
    this.modelTextures.forEach((map) => map.dispose())
    this.modelTextures = []
    this.model = null
  }

  /** The largest rise the current model allows for a mode, in mm. */
  maxRise (mode) {
    return this.curvature ? this.curvature.maxRise(mode) : 0
  }

  /** @param {'flat'|'cylinder'|'dome'} mode @param {number} rise in mm */
  bend (mode, rise) {
    // A pin is made flat, and stays so.
    if (!this.curvature) return mode === 'flat' ? { mode, rise: 0 } : null
    const safe = mode === 'flat' ? 0 : Math.min(rise, this.maxRise(mode))
    const result = this.curvature.apply({ mode, rise: safe, neutralZ: 0 })
    this.renderer.shadowMap.needsUpdate = true
    this.render()
    return result
  }

  /**
   * How far the presets stand from the object, in lengths of its longer side. A framed object is seen
   * from further back through a longer lens, so its near end stays in the picture when it is turned.
   */
  get stand () { return this.frame ? 2.8 : 1.75 }

  setView (name) {
    this.stopFlight()
    if (this.reach) this.controls.minDistance = this.reach * 0.9
    this.viewName = VIEWS[name] ? name : 'oblique'
    // The pin photos show the reverse straight on, including the fastening.
    const [x, y, z] = this.fitWidth && this.viewName === 'back' ? [0, 0, -1] : VIEWS[this.viewName]
    // At the side of a square pin the near edge is half a width closer.
    const distance = this.reach * (this.fitWidth && !this.frame && this.viewName === 'side' ? 2 : this.stand)
    this.camera.position.set(x, y, z).normalize().multiplyScalar(distance)
    this.camera.up.set(0, 1, 0)
    if (this.viewName === 'top') this.camera.up.set(0, 0, -1)
    this.controls.target.set(0, 0, -0.8)
    // OrbitControls dispatches a change (and draws) when update returns true.
    if (!this.controls.update()) this.render()
  }

  /**
   * Turn to a point of the model and come close enough that `size` (mm) fills about half the view,
   * looking from the current view's direction, slightly from the front. Glides there over `ms`.
   */
  focus ({ x, y, z = 0 }, size, ms = 520) {
    const target = new THREE.Vector3(x, y, z)
    const [dx, dy, dz] = VIEWS[this.viewName === 'back' || this.viewName === 'side' ? 'oblique' : this.viewName]
    const direction = new THREE.Vector3(dx * 0.6, dy * 0.6, dz).normalize()
    const fit = (size / 2) / Math.tan(THREE.MathUtils.degToRad(this.camera.getEffectiveFOV() / 2)) / Math.min(1, this.camera.aspect)
    const distance = Math.max(this.reach * 0.35, Math.min(this.reach * 1.75, fit * 1.5))
    this.controls.minDistance = Math.min(this.reach * 0.9, distance * 0.6)
    this.fly(target, target.clone().addScaledVector(direction, distance), ms)
  }

  /** Glide the camera and its target to new places. */
  fly (target, position, ms) {
    this.stopFlight()
    const fromTarget = this.controls.target.clone()
    const fromPosition = this.camera.position.clone()
    const reduce = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const start = performance.now()
    const step = (now) => {
      const t = reduce || ms <= 0 ? 1 : Math.min(1, (now - start) / ms)
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      this.controls.target.lerpVectors(fromTarget, target, ease)
      this.camera.position.lerpVectors(fromPosition, position, ease)
      if (!this.controls.update()) this.render()
      this.flight = t < 1 ? requestAnimationFrame(step) : null
    }
    this.flight = requestAnimationFrame(step)
  }

  stopFlight () {
    if (this.flight) cancelAnimationFrame(this.flight)
    this.flight = null
  }

  /** The first hit on `object` under a point of the canvas (client pixels), or null. */
  pick (clientX, clientY, object) {
    const rect = this.canvas.getBoundingClientRect()
    const pointer = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1)
    const ray = new THREE.Raycaster()
    ray.setFromCamera(pointer, this.camera)
    return ray.intersectObject(object, false)[0] ?? null
  }

  resize (width, height) {
    if (!width || !height) return
    this.renderer.setSize(width, height, false)
    this.camera.aspect = width / height
    if (this.comparePhoto !== undefined) this.camera.zoom = this.comparePhoto ? Math.min(1, this.camera.aspect / 0.82) : 1
    this.camera.updateProjectionMatrix()
    this.render()
  }

  render () {
    // The story panel and phone orientation can change the pane after a preset
    // is selected. Widen the lens to keep the object in frame while preserving
    // the reader's orbit, zoom and point of focus.
    if (this.frame) {
      // What the lens sees at the presets' distance, over the size of the object with its room round it.
      const seen = 2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.reach * this.stand
      this.camera.zoom = Math.min(seen / (this.frame.height * this.room.y), seen * this.camera.aspect / (this.frame.width * this.room.x))
      // OrbitControls does not count the zoom: without this the object runs ahead of the finger that moves it.
      this.controls.panSpeed = 1 / this.camera.zoom
    } else if (this.fitWidth) this.camera.zoom = Math.min(1, this.camera.aspect / 0.95)
    // A clip range local to the badge keeps the depth precision its thin layers need.
    // How deep the object lies in the view: not the target's distance, once the object has been moved aside.
    const distance = -this.camera.position.dot(this.camera.getWorldDirection(new THREE.Vector3()))
    this.camera.near = Math.max(1, distance - this.reach)
    this.camera.far = distance + this.reach
    this.camera.updateProjectionMatrix()
    this.renderer.render(this.scene, this.camera)
  }

  /** Rotate the camera about the badge by small steps, for the keyboard. */
  orbit (dTheta, dPhi) {
    const offset = this.camera.position.clone().sub(this.controls.target)
    const s = new THREE.Spherical().setFromVector3(offset)
    s.theta += dTheta
    s.phi = Math.max(0.05, Math.min(Math.PI - 0.05, s.phi + dPhi))
    this.camera.position.copy(new THREE.Vector3().setFromSpherical(s).add(this.controls.target))
    if (!this.controls.update()) this.render()
  }

  /** What a drag with one finger or the main button does to a framed object; two fingers and a right-drag always move it. */
  dragTo (action) {
    const move = action === 'move'
    this.controls.mouseButtons.LEFT = move ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE
    this.controls.touches.ONE = move ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE
  }

  /** Move a framed object across the view by fractions of its longer side, for the keyboard. */
  shift (right, up) {
    if (!this.frame) return
    this.stopFlight()
    const across = new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 0).multiplyScalar(-right * this.reach)
    across.add(new THREE.Vector3().setFromMatrixColumn(this.camera.matrix, 1).multiplyScalar(-up * this.reach))
    this.camera.position.add(across)
    this.controls.target.add(across)
    if (!this.controls.update()) this.render()
  }

  /** @returns {Promise<Blob>} */
  png () {
    this.render()
    return new Promise((resolve, reject) => this.canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('No image'))), 'image/png'))
  }

  /** The model as it is bent now, in metres, with what it is and is not recorded in its extras. */
  async glb (extras = {}) {
    if (!this.model) throw new Error('No badge to export')
    const wrapper = new THREE.Group()
    const snapshot = this.model.clone(true)
    // Curvature uses separate triangle vertices. Share identical position/normal/UV tuples in the
    // export while preserving sharp edges, and copy the buffers so later orbit/shape changes cannot
    // mutate an export that is still encoding its textures. The visible model keeps its own buffers.
    snapshot.traverse((mesh) => {
      if (mesh.isMesh) mesh.geometry = mergeVertices(mesh.geometry, 1e-6)
    })
    wrapper.add(snapshot)
    wrapper.scale.setScalar(0.001)
    wrapper.userData = extras
    try {
      const buffer = await new GLTFExporter().parseAsync(wrapper, { binary: true, onlyVisible: true })
      return new Blob([buffer], { type: 'model/gltf-binary' })
    } finally {
      snapshot.traverse((mesh) => { if (mesh.isMesh) mesh.geometry.dispose() })
    }
  }

  dispose () {
    this.stopFlight()
    this.clearModel()
    this.controls.dispose()
    this.studio?.dispose()
    this.environment.dispose()
    this.renderer.dispose()
  }
}

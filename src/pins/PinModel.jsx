// A pin as the object: its construction recipe (construction.js) built in 3D on the badges' stage
// (src/badges/BadgeStage.jsx), with its own drawing printed on the face. Loaded only when a pin's
// 3D view is opened, so the shelf does not carry three.js.
//
// It works as the drawing does on the poster stage: the part that is open (from the dock, the
// story or the tour) is spotlit on the printed face, as the stage spotlights it, and the camera
// turns to it; clicking a part of the face opens it. The face is the drawing projected straight on
// (printedButton.js), so a part's box in the drawing is a place on the button.
//
// Two kinds of pin are built: a printed button (printedButton.js), whose face can be flat or domed,
// and an enamel pin (enamelPin.js), a metal blank cut to the drawing's outline, whose enamel can be
// soft or hard. Each recipe says which it is (construction.js).

import { useEffect, useRef, useState } from 'react'
import { BadgeStage } from '../badges/BadgeStage.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { buildPrintedButton, drawingPoint, faceCanvas, facePoint, faceTexture } from './printedButton.js'
import { spotlitMarkup } from '../posters/stage/spotlight.js'
import { buildEnamelPin, enamelFacePoint, reliefCanvases, reliefTexture } from './enamelPin.js'
import { ENAMEL_STYLES, FACE_SHAPES, diameterWords, faceShapeFor } from './construction.js'
import './pinModel.css'

const cameras = (back) => [
  { value: 'front', label: 'Front' },
  { value: 'oblique', label: 'Oblique' },
  { value: 'side', label: 'Side' },
  { value: 'back', label: 'Back', title: `The back: ${back}` }
]
// A recipe can word its own note (construction.js); this is the usual one.
const NOTE = 'Illustrative: diameter, dome and the back are not known from the photograph; the face is printed artwork.'

/**
 * What a kind of pin offers to change in its 3D view, and how: a printed button its face's dome, an
 * enamel pin its enamel. `style` is the chosen option's value; `point` puts a point of the drawing on
 * the face.
 */
const domeOf = (style) => FACE_SHAPES.find((entry) => entry.value === style).dome
const KINDS = {
  'printed-button': {
    noun: 'button',
    cameras: cameras('a generic tin back and safety pin'),
    label: 'Face',
    options: FACE_SHAPES,
    initial: (recipe) => faceShapeFor(recipe.dome).value,
    build: (recipe, map, style) => buildPrintedButton(recipe, { map, dome: domeOf(style) }),
    restyle: (button, style) => button.setDome(domeOf(style)),
    point: (recipe, view, style, px, py) => ({ ...facePoint(recipe, view, domeOf(style), px, py), z: domeOf(style) }),
    lighting: 'printed',
    exported: (recipe, style) => ({ ...recipe, dome: domeOf(style) })
  },
  'enamel-pin': {
    noun: 'pin',
    cameras: cameras('a generic post and butterfly clutch'),
    label: 'Enamel',
    options: ENAMEL_STYLES,
    initial: (recipe) => recipe.enamel,
    build: (recipe, map, style, relief) => buildEnamelPin(recipe, { map, relief, enamel: style }),
    restyle: (button, style) => button.setEnamel(style),
    point: (recipe, view, style, px, py) => ({ ...enamelFacePoint(recipe, view, px, py), z: 0 }),
    lighting: 'enamel',
    // Spotlit, the rest of the face fades towards a dark ground, as the drawing's stage does; faded
    // towards the pale metal it reads as plating.
    dimGround: '#2b2a27',
    exported: (recipe, style) => ({ ...recipe, enamel: style })
  }
}

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** The drawing and its ground colour with a variation's colour swaps applied. */
const swapped = (text, swap) => (swap ?? []).reduce((out, [from, to]) => out.replace(new RegExp(escape(from), 'gi'), to), text)

const download = (blob, name) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

/** The smallest region whose box holds a point of the drawing: the part a click on the face means. */
const regionAt = (regions, point) => regions
  .filter(({ box, boxes }) => (boxes ?? [box]).some((b) => point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h))
  .sort((a, b) => a.box.w * a.box.h - b.box.w * b.box.h)[0] ?? null

export default function PinModel ({ meta, module, swap, variation, current = 'overview', regions = [], onSelect }) {
  const recipe = module.construction
  const note = recipe.note ?? NOTE
  const kind = KINDS[recipe.kind] ?? KINDS['printed-button']
  const sceneRef = useRef(null)
  const [scene, setScene] = useState(null)
  const [camera, setCamera] = useState('oblique')
  const cameraRef = useRef(camera)
  cameraRef.current = camera
  // The chosen face shape (a button) or enamel (an enamel pin).
  const [style, setStyle] = useState(() => kind.initial(recipe))
  const styleRef = useRef(style)
  styleRef.current = style
  const [built, setBuilt] = useState(null)
  // The face's texture now printed, whichever effect printed it, for disposal when it is replaced.
  const faceMap = useRef(null)
  // An enamel pin's relief maps, read once from the drawing as it is, unspotlit.
  const relief = useRef(null)
  const [phase, setPhase] = useState('building')
  const [exporting, setExporting] = useState(null)
  const [exportError, setExportError] = useState(null)
  const swapKey = JSON.stringify(swap ?? [])

  // Print the face, build the button and put it on the stage; again when the face's colours change.
  useEffect(() => {
    if (!scene) return undefined
    let gone = false
    setPhase('building')
    setBuilt(null)
    const background = swapped(recipe.face.background, swap)
    faceCanvas(swapped(module.svgRaw, swap), background)
      .then((canvas) => {
        if (gone) return
        const map = faceTexture(canvas, { anisotropy: scene.renderer.capabilities.getMaxAnisotropy() })
        faceMap.current = map
        if (recipe.kind === 'enamel-pin') {
          const { height, finish } = reliefCanvases(canvas, recipe.face.metal)
          relief.current = { height: reliefTexture(height, 'enamel relief'), finish: reliefTexture(finish, 'enamel finish') }
        }
        const button = kind.build(recipe, map, styleRef.current, relief.current)
        scene.fitWidth = true
        scene.setModel(button.group, { metal: kind.lighting, bendable: false })
        scene.setView(cameraRef.current)
        setBuilt({ button, scene, style: styleRef.current, layer: null })
        setPhase('ready')
      })
      .catch((error) => { console.error(error); if (!gone) setPhase('failed') })
    return () => {
      gone = true
      faceMap.current?.dispose()
      faceMap.current = null
      relief.current?.height.dispose()
      relief.current?.finish.dispose()
      relief.current = null
    }
  }, [scene, module.svgRaw, recipe, swapKey]) // eslint-disable-line react-hooks/exhaustive-deps

  // A new face shape or enamel changes the pin in place, so the view stays where it was turned to.
  useEffect(() => {
    if (!built || built.style === style || built.scene !== scene) return
    kind.restyle(built.button, style)
    built.style = style
    scene.render()
  }, [built, style, scene, kind])

  // The open part, spotlit on the face as the stage spotlights it, printed afresh when it changes.
  const layer = current !== 'overview' ? module.parts[current]?.layer ?? null : null
  useEffect(() => {
    if (!built || built.scene !== scene) return undefined
    if ((built.layer ?? null) === layer) return undefined
    let gone = false
    const background = layer && kind.dimGround ? kind.dimGround : swapped(recipe.face.background, swap)
    const markup = swapped(module.svgRaw, swap)
    faceCanvas(layer ? spotlitMarkup(markup, layer, module.spotlight ?? {}) : markup, background)
      .then((canvas) => {
        if (gone) return
        const map = faceTexture(canvas, { anisotropy: scene.renderer.capabilities.getMaxAnisotropy() })
        const before = faceMap.current
        built.button.setMap(map)
        faceMap.current = map
        built.layer = layer
        before?.dispose()
        scene.render()
      })
      .catch((error) => console.error(error))
    return () => { gone = true }
  }, [built, scene, layer]) // eslint-disable-line react-hooks/exhaustive-deps

  // The camera turns to the open part, and back to the chosen view for the whole pin.
  const view = meta.view
  useEffect(() => {
    if (!built || built.scene !== scene) return
    const box = current !== 'overview' ? module.parts[current]?.box : null
    if (!box) { scene.setView(cameraRef.current); return }
    const centre = kind.point(recipe, view, built.style, box.x + box.w / 2, box.y + box.h / 2)
    const corner = kind.point(recipe, view, built.style, box.x + box.w, box.y + box.h)
    const size = 2 * Math.max(Math.abs(corner.x - centre.x), Math.abs(corner.y - centre.y))
    scene.focus(centre, size)
  }, [built, scene, current]) // eslint-disable-line react-hooks/exhaustive-deps

  // A click on the face (not a drag to turn it) opens the part under it; the pointer says where one is.
  useEffect(() => {
    if (!built || built.scene !== scene || !onSelect) return undefined
    const canvas = scene.canvas
    const partAt = (event) => {
      const hit = scene.pick(event.clientX, event.clientY, built.button.shell)
      return hit?.uv ? regionAt(regions, drawingPoint(view, hit.uv)) : null
    }
    let down = null
    const onDown = (event) => { down = { x: event.clientX, y: event.clientY } }
    const onUp = (event) => {
      if (!down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 4) { down = null; return }
      down = null
      const region = partAt(event)
      if (region && region.id !== current) onSelect(region.id)
    }
    const onMove = (event) => {
      if (event.buttons) return
      const region = partAt(event)
      canvas.style.cursor = region && region.id !== current ? 'pointer' : ''
      canvas.title = region && region.id !== current ? region.label : ''
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointermove', onMove)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointermove', onMove)
      canvas.style.cursor = ''
      canvas.title = ''
    }
  }, [built, scene, regions, current, onSelect, view])

  const ready = phase === 'ready' && Boolean(built)
  const shapeLabel = kind.options.find((entry) => entry.value === style).label
  const stem = `${meta.id}-${shapeLabel.toLowerCase().replace(/\s+/g, '-')}${variation && variation !== module.variations?.options[0]?.id ? `-${variation}` : ''}`

  const exportModel = async (format) => {
    if (!ready || exporting) return
    setExporting(format)
    setExportError(null)
    try {
      const blob = format === 'png' ? await scene.png() : await scene.glb({
        pin: meta.id,
        title: meta.title,
        construction: kind.exported(recipe, style),
        faceVariation: variation,
        physicalMeasurements: false,
        limitations: note
      })
      download(blob, `${stem}.${format}`)
    } catch (error) {
      console.error(error)
      setExportError(`The ${format.toUpperCase()} export could not be created.`)
    } finally {
      setExporting(null)
    }
  }

  const status = phase === 'building' ? 'Printing the face…' : phase === 'failed' ? 'The 3D view could not be built.' : null
  const faceControl = (
    <Segmented label={kind.label} options={kind.options} value={style} onChange={setStyle} compact />
  )

  return (
    <div className="pin-model">
      <BadgeStage
        sceneRef={sceneRef}
        toolbar={faceControl}
        status={status}
        onReady={setScene}
        label={`${meta.title}, 3D model of the ${kind.noun}`}
        camera={camera}
        onCamera={setCamera}
        cameras={recipe.backStyle === 'recessed-well' ? cameras(recipe.fittingStyle === 'brooch-pin'
          ? 'a recessed metal centre and lower brass-coloured safety pin, reconstructed from the back photograph'
          : 'a recessed metal centre and upper wire fitting, reconstructed from the back photograph') : kind.cameras}
        unavailable="This browser can’t show 3D (WebGL is off or unavailable). The drawing is a switch away."
      />
      <div className="pin-model__foot">
        <p className="pin-model__note" title={`Built at ${diameterWords(recipe)}; ${recipe.evidence.join(' ')}`}>{note}</p>
        <div className="pin-model__exports">
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('png')} title="The view as it is now">{exporting === 'png' ? 'PNG…' : 'Export PNG'}</button>
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('glb')} title="The model, in metres, with its recipe">{exporting === 'glb' ? 'GLB…' : 'Export GLB'}</button>
        </div>
      </div>
      {exportError && <p className="pin-model__error" role="alert">{exportError}</p>}
    </div>
  )
}

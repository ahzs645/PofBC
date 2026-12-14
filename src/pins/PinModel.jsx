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
import { Disclosure } from '../site/Disclosure.jsx'
import { buildPrintedButton, faceCanvas, facePoint, faceTexture, pointOnFace } from './printedButton.js'
import { spotlitMarkup } from '../posters/stage/spotlight.js'
import { buildEnamelPin, enamelFacePoint, reliefCanvases, reliefTexture } from './enamelPin.js'
import { diameterWords } from './construction.js'
import './pinModel.css'

const cameras = (back) => [
  { value: 'front', label: 'Front' },
  { value: 'oblique', label: 'Oblique' },
  { value: 'side', label: 'Side' },
  { value: 'back', label: 'Back', title: `The back: ${back}` }
]
// A recipe can word its own note (construction.js); this is the usual one.
const NOTE = 'The face uses the printed artwork. The photograph leaves the diameter, dome and back unknown.'

// Display, chapter focus and GLB export all use the same unmodified recipe.
const KINDS = {
  'printed-button': {
    noun: 'button',
    cameras: cameras('a generic tin back and safety pin'),
    build: buildPrintedButton,
    point: (recipe, view, px, py) => ({ ...facePoint(recipe, view, recipe.dome, px, py), z: recipe.dome * recipe.diameterMm }),
    lighting: 'printed'
  },
  'enamel-pin': {
    noun: 'pin',
    cameras: cameras('a generic post and butterfly clutch'),
    build: buildEnamelPin,
    point: enamelFacePoint,
    lighting: 'enamel',
    // Fading the face towards pale metal would make the dimmed areas look plated.
    dimGround: '#2b2a27'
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

export default function PinModel ({ meta, module, swap, variation, telling, current = 'overview', regions = [], onSelect, onUnavailable }) {
  const recipe = module.construction
  const note = recipe.note ?? NOTE
  const kind = KINDS[recipe.kind]
  const sceneRef = useRef(null)
  const [scene, setScene] = useState(null)
  const [camera, setCamera] = useState('oblique')
  const [comparing, setComparing] = useState(false)
  const photoSide = camera === 'back' ? 'back' : 'front'
  const photo = module.figures?.[`${photoSide}-photo`]
  const showPhoto = photo && comparing && current === 'overview'
  const cameraRef = useRef(camera)
  cameraRef.current = camera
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
        const button = kind.build(recipe, { map, relief: relief.current })
        scene.fitWidth = true
        scene.setModel(button.group, { metal: kind.lighting, bendable: false, view: cameraRef.current })
        if (button.reverseMap) scene.modelTextures.push(button.reverseMap)
        setBuilt({ button, scene, layer: null })
        setPhase('ready')
      })
      .catch((error) => {
        if (gone) return
        console.error(error)
        setPhase('failed')
        onUnavailable?.()
      })
    return () => {
      gone = true
      faceMap.current?.dispose()
      faceMap.current = null
      relief.current?.height.dispose()
      relief.current?.finish.dispose()
      relief.current = null
    }
  }, [scene, module.svgRaw, recipe, swapKey, onUnavailable]) // eslint-disable-line react-hooks/exhaustive-deps

  // The open part, spotlit on the face as the stage spotlights it, printed afresh when it changes.
  const part = current === 'overview' ? null : module.parts[current]
  const chapterCamera = telling ? part?.storyCamera : null
  const layer = chapterCamera === 'back' ? null : part?.layer ?? null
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
    // A chapter about the reverse turns the object over. Keep the reader's
    // previous angle for the next chapter and allow manual orbit throughout.
    if (chapterCamera) {
      built.beforeChapter ??= cameraRef.current
      scene.setView(chapterCamera)
      setCamera(chapterCamera)
      return
    }
    if (built.beforeChapter) {
      scene.setView(built.beforeChapter)
      setCamera(built.beforeChapter)
      built.beforeChapter = null
      built.focused = false
    }
    const box = part?.box
    if (!box) {
      // setModel already framed a new pin. Only reset when leaving a part.
      if (built.focused) scene.setView(cameraRef.current)
      built.focused = false
      return
    }
    built.focused = true
    const centre = kind.point(recipe, view, box.x + box.w / 2, box.y + box.h / 2)
    const corner = kind.point(recipe, view, box.x + box.w, box.y + box.h)
    const size = 2 * Math.max(Math.abs(corner.x - centre.x), Math.abs(corner.y - centre.y))
    scene.focus(centre, size)
  }, [built, scene, part, chapterCamera, kind, recipe, view])

  // A click on the face (not a drag to turn it) opens the part under it; the pointer says where one is.
  useEffect(() => {
    if (!built || built.scene !== scene || !onSelect) return undefined
    const canvas = scene.canvas
    const partAt = (event) => {
      const hit = scene.pick(event.clientX, event.clientY, built.button.shell)
      const point = pointOnFace(view, hit)
      return point && regionAt(regions, point)
    }
    let down = null
    // A second finger starts a pinch, never a tap. Once a drag starts, returning
    // to the original point must not open a part either.
    const cancel = () => { down = null }
    const onDown = (event) => { down = event.isPrimary && event.button === 0 ? event : null }
    const isTap = (event) => down && Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY) <= 5
    // Wait for the click before moving the canvas. On touch, moving it at
    // pointerup can deliver the following click to the drawing underneath.
    const onClick = (event) => {
      const tapped = isTap(event)
      cancel()
      if (!tapped) return
      const region = partAt(event)
      if (region && region.id !== current) onSelect(region.id)
    }
    const onMove = (event) => {
      if (event.buttons) {
        if (!isTap(event)) cancel()
        return
      }
      const region = partAt(event)
      canvas.style.cursor = region && region.id !== current ? 'pointer' : ''
      canvas.title = region && region.id !== current ? region.label : ''
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointercancel', cancel)
    canvas.addEventListener('click', onClick)
    canvas.addEventListener('pointermove', onMove)
    return () => {
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointercancel', cancel)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('pointermove', onMove)
      canvas.style.cursor = ''
      canvas.title = ''
    }
  }, [built, scene, regions, current, onSelect, view])

  const ready = phase === 'ready' && Boolean(built)
  const stem = variation && variation !== module.variations?.options[0]?.id ? `${meta.id}-${variation}` : meta.id

  const exportModel = async (format) => {
    if (!ready || exporting) return
    setExporting(format)
    setExportError(null)
    try {
      const blob = format === 'png' ? await scene.png() : await scene.glb({
        pin: meta.id,
        title: meta.title,
        construction: recipe,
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

  const status = phase === 'building' ? 'Loading 3D…' : phase === 'failed' ? '3D unavailable.' : null

  return (
    <div className="pin-model pin-viewer">
      <BadgeStage
        sceneRef={sceneRef}
        companion={showPhoto && (
          <figure className="pin-model__photo">
            <img src={photo} alt={`${meta.title}, reference photograph of the ${photoSide}`} />
            <figcaption>Photo · {photoSide}</figcaption>
          </figure>
        )}
        status={status}
        onReady={setScene}
        onUnavailable={onUnavailable}
        label={`${meta.title}, 3D model of the ${kind.noun}`}
        camera={camera}
        onCamera={setCamera}
        cameras={recipe.backFinish === 'stippled' ? cameras('stippled gold-tone metal with a round butterfly clutch')
          : recipe.backStyle === 'recessed-well' ? cameras(recipe.fittingStyle === 'brooch-pin'
          ? 'a recessed metal centre and lower brass-coloured safety pin, reconstructed from the back photograph'
          : 'a recessed metal centre and upper wire fitting, reconstructed from the back photograph') : kind.cameras}
        unavailable="3D unavailable. Choose Drawing to view the pin."
      />
      <div className="pin-model__foot">
        {photo && current === 'overview' && (
          <button type="button" className="pv-ghost pin-model__compare" aria-pressed={comparing}
            aria-label="Compare with reference photo" onClick={() => {
              if (!comparing && camera !== 'back') {
                sceneRef.current?.setView('front')
                setCamera('front')
              }
              setComparing(!comparing)
            }}>Photo</button>
        )}
        <Disclosure className="pin-model__details" summary="Model details">
          <div className="pin-model__notes" tabIndex={0}>
            <strong>{diameterWords(recipe)}</strong>
            <p>{note}</p>
            <ul>{recipe.evidence.map((line) => <li key={line}>{line}</li>)}</ul>
          </div>
        </Disclosure>
        <div className="pin-model__exports">
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('png')} aria-label="Download current view as PNG" title="Download current view">{exporting === 'png' ? 'PNG…' : '↓ PNG'}</button>
          <button type="button" className="pv-ghost" disabled={!ready || Boolean(exporting)} onClick={() => exportModel('glb')} aria-label="Download 3D model as GLB" title="Download 3D model in metres">{exporting === 'glb' ? 'GLB…' : '↓ GLB'}</button>
        </div>
      </div>
      {exportError && <p className="pin-model__error" role="alert">{exportError}</p>}
    </div>
  )
}

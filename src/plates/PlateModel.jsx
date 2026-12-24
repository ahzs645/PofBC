// A plate as an object, on the badges' stage (src/badges/BadgeStage.jsx): PlateForge builds it from
// the plate's own drawing (vendor/plateforge/src/embed/model.ts), pressed, enamelled or in leather as
// that design was made. The material can be changed, to see any plate in another. A pressed plate can also
// show the dies that struck it, and be pressed the other way (steel into steel, or into rubber). Loaded only when a
// plate is first shown in 3D, so the catalogue does not carry three.js.
//
// It draws only the model, on a clear ground in the drawing's place. Its controls and notes are the
// viewer's (PlateViewer.jsx), which is told what was built through `onBuilt`.

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PlateView, researchDiesEnabled, useResearchDiesVersion } from 'plateforge'
import { createPlateModel, modelPlate, plateConstruction } from 'plateforge/model'
import { BadgeStage } from '../badges/BadgeStage.jsx'

/**
 * @param {object} props
 * @param {object} props.plate      The plate on screen, with its edited serial and appearance.
 * @param {boolean} props.invalid   Its serial cannot be drawn; the last model stays.
 * @param {string} props.material   One of platePlace.js's MODEL_MATERIALS.
 * @param {string|null} props.press  One of MODEL_PRESSES, or null for as it was made.
 * @param {'plate'|'dies'} props.show
 * @param {object} props.under  A ref to the drawing it stands in for, which gives its size.
 * @param {{ name: string }} props.camera  The preset to look from; a new object looks from it again.
 * @param {'turn'|'move'} props.drag  What dragging the plate does.
 * @param {(name: string) => void} props.onCamera
 * @param {(built: object|null) => void} props.onBuilt  The model on the stage: what it is
 *   (`chosen`, `construction`, `original`, `pressing`, `originalPressing`, `dies`) and its downloads
 *   (`png`, `glb`, `stl`, each a promise of a file). Null while there is none.
 */
export default function PlateModel ({ plate, invalid, material, press, show, under, camera, drag, onCamera, onBuilt }) {
  const sceneRef = useRef(null)
  const drawing = useRef(null)
  const [scene, setScene] = useState(null)
  const cameraRef = useRef(camera)
  cameraRef.current = camera
  const [phase, setPhase] = useState('building')
  const [model, setModel] = useState(null)
  const onStage = useRef(null)
  const version = useResearchDiesVersion()
  const original = plateConstruction(plate)
  // A leather plate's "leather" is the plate as it was made.
  const chosen = material === original.material ? 'made' : material
  const key = JSON.stringify([plate.format.id, plate.parts, chosen, press, version, researchDiesEnabled()])

  const failed = (error) => {
    console.error(error)
    setPhase('failed')
    onBuilt(null)
  }

  // Build the plate again when it changes, once typing pauses; the last one stays until then.
  useEffect(() => {
    if (!scene || invalid) return undefined
    let gone = false
    setPhase('building')
    const timer = setTimeout(async () => {
      try {
        const svg = drawing.current?.querySelector('svg')
        if (!svg) throw new Error('The plate has no drawing')
        const next = await createPlateModel(svg, plate, { material: chosen === 'made' ? undefined : chosen, pressing: press ?? undefined })
        if (!gone) setModel({ ...next, only: plate.parts.only ?? 'plate' })
      } catch (error) {
        if (!gone) failed(error)
      }
    }, scene.model ? 250 : 0)
    return () => { gone = true; clearTimeout(timer) }
  }, [scene, key, invalid]) // eslint-disable-line react-hooks/exhaustive-deps

  // Put the plate, or its dies, on the stage.
  const dies = show === 'dies' ? model?.dies ?? null : null
  const what = dies ? 'dies' : model?.only
  useEffect(() => {
    if (!scene || !model) return
    try {
      const { group, textures } = (dies ?? model).build({ anisotropy: scene.renderer.capabilities.getMaxAnisotropy() })
      const { position, up } = scene.camera
      // A new serial or material leaves the reader's angle alone; going between plate, dies and totem does not.
      const held = scene.model && onStage.current === what ? { position: position.clone(), up: up.clone(), target: scene.controls.target.clone() } : null
      scene.setModel(group, { metal: model.construction.material === 'leather' ? 'leather' : 'plate', bendable: false, frame: true, view: cameraRef.current.name })
      scene.modelTextures.push(...textures)
      onStage.current = what
      if (held) {
        position.copy(held.position)
        up.copy(held.up)
        scene.controls.target.copy(held.target)
        if (!scene.controls.update()) scene.render()
      }
      setPhase('ready')
      const { construction, pressing, originalPressing } = model
      onBuilt({
        chosen, construction, original: model.original, pressing, originalPressing, dies,
        png: () => scene.png(),
        stl: async () => (dies ?? model).stl(),
        glb: () => scene.glb({
          plate: plate.format.id, title: plate.format.label, serial: plate.text, construction: construction.label, asMade: chosen === 'made' && pressing?.basis !== 'chosen',
          ...(pressing ? { pressing: pressing.note } : {}), ...(dies ? { shows: 'dies', dieSets: dies.sets.map(({ label }) => label) } : {}),
          physicalMeasurements: false, limitations: construction.note
        })
      })
    } catch (error) { failed(error) }
  }, [scene, model, what]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onBuilt(null), [onBuilt])
  useEffect(() => { if (scene?.model) scene.setView(camera.name) }, [scene, camera])

  useEffect(() => { scene?.dragTo(drag) }, [scene, drag])

  // The canvas is wider than the drawing it stands in for, so the plate has room to be turned and moved in;
  // the scene is told by how much, and draws the plate at the drawing's size.
  const holder = useRef(null)
  useLayoutEffect(() => {
    if (!scene) return undefined
    const measure = () => {
      const canvas = holder.current, drawn = under.current
      if (!drawn?.clientWidth || !drawn.clientHeight) return
      scene.room = { x: canvas.clientWidth / drawn.clientWidth, y: canvas.clientHeight / drawn.clientHeight }
      scene.render()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(holder.current)
    observer.observe(under.current)
    measure()
    return () => observer.disconnect()
  }, [scene])

  const status = phase === 'building' && !invalid && !model ? 'Building…' : phase === 'failed' ? 'The 3D model could not be built.' : null
  return (
    <div ref={holder} className="plate__model">
      <BadgeStage
        bare
        movable
        sceneRef={sceneRef}
        onReady={setScene}
        status={status}
        onCamera={onCamera}
        label={`${plate.format.label}, 3D model${dies ? ' of its dies' : ''}${plate.text ? `, ${plate.text}` : ''}`}
        unavailable="This browser can’t show 3D (WebGL is off or unavailable). This is the drawing."
      />
      {/* The drawing the model is built from, without its drawn shading. */}
      <div ref={drawing} className="plate__source" aria-hidden="true">
        <PlateView plate={modelPlate(plate)} />
      </div>
    </div>
  )
}

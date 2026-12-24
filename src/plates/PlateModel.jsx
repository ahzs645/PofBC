// A plate as an object, on the badges' stage (src/badges/BadgeStage.jsx): PlateForge builds it from
// the plate's own drawing (vendor/plateforge/src/embed/model.ts), pressed, enamelled or in leather as
// that design was made. The material can be changed, to see any plate in another. A pressed plate can also
// show the dies that struck it, and be pressed the other way (steel into steel, or into rubber). Loaded only when a
// plate is first shown in 3D, so the catalogue does not carry three.js.

import { useEffect, useRef, useState } from 'react'
import { PlateView, researchDiesEnabled, useResearchDiesVersion } from 'plateforge'
import { createPlateModel, modelPlate, plateConstruction } from 'plateforge/model'
import { BadgeStage } from '../badges/BadgeStage.jsx'
import { Segmented } from '../site/Segmented.jsx'

const CAMERAS = [
  { value: 'front', label: 'Front' },
  { value: 'oblique', label: 'Oblique' },
  { value: 'side', label: 'Side' },
  { value: 'back', label: 'Back', title: 'The back: generated, not from a photograph' }
]
const MATERIALS = [
  { value: 'made', label: 'As made' },
  { value: 'pressed', label: 'Pressed' },
  { value: 'porcelain', label: 'Porcelain' },
  { value: 'leather', label: 'Leather' }
]

const SHOWN = [
  { value: 'plate', label: 'Plate' },
  { value: 'dies', label: 'Dies', title: 'The dies that would press this plate’s lettering' }
]
const PRESSES = [
  { value: 'steel', label: 'Into steel', title: 'Between raised dies and matching hollow ones: crisp edges' },
  { value: 'rubber', label: 'Into rubber', title: 'Raised dies against a rubber sheet: soft, rounded edges' }
]

/**
 * @param {object} props
 * @param {object} props.plate      The plate on screen, with its edited serial and appearance.
 * @param {boolean} props.invalid   Its serial cannot be drawn; the last model stays.
 * @param {string} props.material   One of platePlace.js's MODEL_MATERIALS.
 * @param {string|null} props.press  One of MODEL_PRESSES, or null for as it was made.
 * @param {'plate'|'dies'} props.show
 * @param {(change: { model?: string, press?: string|null, show?: string|null }) => void} props.onChange
 * @param {(exports: object|null) => void} props.onExports  The downloads, once there is a model.
 */
export default function PlateModel ({ plate, invalid, material, press, show, onChange, onExports }) {
  const sceneRef = useRef(null)
  const drawing = useRef(null)
  const [scene, setScene] = useState(null)
  const [camera, setCamera] = useState('oblique')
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
    onExports(null)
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
        if (!gone) setModel(next)
      } catch (error) {
        if (!gone) failed(error)
      }
    }, scene.model ? 250 : 0)
    return () => { gone = true; clearTimeout(timer) }
  }, [scene, key, invalid]) // eslint-disable-line react-hooks/exhaustive-deps

  // Put the plate, or its dies, on the stage.
  const dies = show === 'dies' ? model?.dies ?? null : null
  useEffect(() => {
    if (!scene || !model) return
    try {
      const { group, textures } = (dies ?? model).build({ anisotropy: scene.renderer.capabilities.getMaxAnisotropy() })
      const { position, up } = scene.camera
      // A new serial or material leaves the reader's angle alone; going between plate and dies does not.
      const held = scene.model && onStage.current === !!dies ? { position: position.clone(), up: up.clone(), target: scene.controls.target.clone() } : null
      scene.setModel(group, { metal: model.construction.material === 'leather' ? 'leather' : 'plate', bendable: false, frame: true, view: cameraRef.current })
      scene.modelTextures.push(...textures)
      onStage.current = !!dies
      if (held) {
        position.copy(held.position)
        up.copy(held.up)
        scene.controls.target.copy(held.target)
        if (!scene.controls.update()) scene.render()
      }
      setPhase('ready')
      const { construction, pressing } = model
      onExports({
        dies: !!dies,
        png: () => scene.png(),
        stl: async () => (dies ?? model).stl(),
        glb: () => scene.glb({
          plate: plate.format.id, title: plate.format.label, serial: plate.text, construction: construction.label, asMade: chosen === 'made' && pressing?.basis !== 'chosen',
          ...(pressing ? { pressing: pressing.note } : {}), ...(dies ? { shows: 'dies', dieSets: dies.sets.map(({ label }) => label) } : {}),
          physicalMeasurements: false, limitations: construction.note
        })
      })
    } catch (error) { failed(error) }
  }, [scene, model, !!dies]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onExports(null), [onExports])

  const shown = model?.construction ?? original
  const first = model?.original ?? original
  const { pressing, originalPressing } = model ?? {}
  const status = phase === 'building' && !invalid ? 'Building…' : phase === 'failed' ? 'The model could not be built.' : null
  const setsFor = (use) => dies.sets.filter((set) => set.for === use).map(({ label }) => label).join('; ')
  return (
    <div className="plate__model">
      <BadgeStage
        sceneRef={sceneRef}
        onReady={setScene}
        status={status}
        camera={camera}
        onCamera={setCamera}
        cameras={CAMERAS}
        toolbar={(
          <>
            <Segmented compact ariaLabel="Material" options={MATERIALS.filter(({ value }) => value !== original.material)} value={chosen} onChange={(value) => onChange({ model: value })} />
            {pressing && (
              <>
                <Segmented compact ariaLabel="Show the plate or its dies" options={SHOWN} value={dies ? 'dies' : 'plate'} onChange={(value) => onChange({ show: value === 'dies' ? 'dies' : null })} />
                <Segmented compact ariaLabel="Pressed" options={PRESSES} value={press ?? pressing.method} onChange={(value) => onChange({ press: value === originalPressing.method ? null : value })} />
              </>
            )}
          </>
        )}
        label={`${plate.format.label}, 3D model${dies ? ' of its dies' : ''}${plate.text ? `, ${plate.text}` : ''}`}
        unavailable="This browser can’t show 3D (WebGL is off or unavailable). Choose Drawing to see the plate."
      />
      {dies && (
        <p className="plate__model-note">
          <strong>{pressing.method === 'rubber' ? 'Rubber sheet above, letter dies below.' : 'Hollow dies above, turned over so they read backwards; letter dies below.'}</strong>{' '}
          {setsFor('number') && `Number: ${setsFor('number')}. `}{setsFor('wording') && `Wording: ${setsFor('wording')}. `}
          The letters are this plate’s own; block sizes and depths are estimates.
        </p>
      )}
      <p className="plate__model-note">
        <strong>{shown.label}{shown.material !== first.material && `. The original is ${first.label.toLowerCase()}`}.</strong>{' '}
        {pressing?.basis === 'chosen' && `${pressing.note} This is for comparison; the plate is otherwise shown pressed ${originalPressing.method === 'steel' ? 'between steel dies' : 'against rubber'}. `}
        {pressing && pressing.basis !== 'chosen' && <>{originalPressing.note}{originalPressing.source && <> <a href={originalPressing.source} target="_blank" rel="noreferrer">BCpl8s</a>.</>}{' '}</>}
        {shown.note}
      </p>
      {/* The drawing the model is built from, without its drawn shading. */}
      <div ref={drawing} className="plate__art-frame plate__art-frame--away" aria-hidden="true">
        <PlateView plate={modelPlate(plate)} />
      </div>
    </div>
  )
}

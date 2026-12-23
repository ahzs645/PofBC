// A plate as an object, on the badges' stage (src/badges/BadgeStage.jsx): PlateForge builds it from
// the plate's own drawing (vendor/plateforge/src/embed/model.ts), pressed, enamelled or in leather as
// that design was made. The material can be changed, to see any plate in another. Loaded only when a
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

/**
 * @param {object} props
 * @param {object} props.plate      The plate on screen, with its edited serial and appearance.
 * @param {boolean} props.invalid   Its serial cannot be drawn; the last model stays.
 * @param {string} props.material   One of platePlace.js's MODEL_MATERIALS.
 * @param {(material: string) => void} props.onMaterial
 * @param {(exports: object|null) => void} props.onExports  The downloads, once there is a model.
 */
export default function PlateModel ({ plate, invalid, material, onMaterial, onExports }) {
  const sceneRef = useRef(null)
  const drawing = useRef(null)
  const [scene, setScene] = useState(null)
  const [camera, setCamera] = useState('oblique')
  const cameraRef = useRef(camera)
  cameraRef.current = camera
  const [phase, setPhase] = useState('building')
  const [made, setMade] = useState(null)
  const version = useResearchDiesVersion()
  const original = plateConstruction(plate)
  // A leather plate's "leather" is the plate as it was made.
  const chosen = material === original.material ? 'made' : material
  const key = JSON.stringify([plate.format.id, plate.parts, chosen, version, researchDiesEnabled()])

  // Build the plate again when it changes, once typing pauses; the last one stays until then.
  useEffect(() => {
    if (!scene || invalid) return undefined
    let gone = false
    setPhase('building')
    const timer = setTimeout(async () => {
      try {
        const svg = drawing.current?.querySelector('svg')
        if (!svg) throw new Error('The plate has no drawing')
        const model = await createPlateModel(svg, plate, { material: chosen === 'made' ? undefined : chosen })
        if (gone) return
        const { group, textures } = model.build({ anisotropy: scene.renderer.capabilities.getMaxAnisotropy() })
        const { position, up } = scene.camera
        const held = scene.model ? { position: position.clone(), up: up.clone(), target: scene.controls.target.clone() } : null
        scene.setModel(group, { metal: model.construction.material === 'leather' ? 'leather' : 'plate', bendable: false, frame: true, view: cameraRef.current })
        scene.modelTextures.push(...textures)
        // A new serial or material leaves the reader's angle alone.
        if (held) {
          position.copy(held.position)
          up.copy(held.up)
          scene.controls.target.copy(held.target)
          if (!scene.controls.update()) scene.render()
        }
        const { construction } = model
        setMade({ construction, original: model.original })
        setPhase('ready')
        onExports({
          png: () => scene.png(),
          stl: async () => model.stl(),
          glb: () => scene.glb({
            plate: plate.format.id, title: plate.format.label, serial: plate.text, construction: construction.label, asMade: chosen === 'made',
            physicalMeasurements: false, limitations: construction.note
          })
        })
      } catch (error) {
        if (gone) return
        console.error(error)
        setPhase('failed')
        onExports(null)
      }
    }, scene.model ? 250 : 0)
    return () => { gone = true; clearTimeout(timer) }
  }, [scene, key, invalid]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onExports(null), [onExports])

  const { construction: shown, original: first } = made ?? { construction: original, original }
  const status = phase === 'building' && !invalid ? 'Building…' : phase === 'failed' ? 'The model could not be built.' : null
  return (
    <div className="plate__model">
      <BadgeStage
        sceneRef={sceneRef}
        onReady={setScene}
        status={status}
        camera={camera}
        onCamera={setCamera}
        cameras={CAMERAS}
        toolbar={<Segmented compact ariaLabel="Material" options={MATERIALS.filter(({ value }) => value !== original.material)} value={chosen} onChange={onMaterial} />}
        label={`${plate.format.label}, 3D model${plate.text ? `, ${plate.text}` : ''}`}
        unavailable="This browser can’t show 3D (WebGL is off or unavailable). Choose Drawing to see the plate."
      />
      <p className="plate__model-note">
        <strong>{shown.label}{shown.material !== first.material && `. The original is ${first.label.toLowerCase()}`}.</strong>{' '}
        {shown.note}
      </p>
      {/* The drawing the model is built from, without its drawn shading. */}
      <div ref={drawing} className="plate__art-frame plate__art-frame--away" aria-hidden="true">
        <PlateView plate={modelPlate(plate)} />
      </div>
    </div>
  )
}

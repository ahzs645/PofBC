// A publication in 3D: the book built to its record (bookModel.js) on a turntable (bookScene.js),
// with buttons for its front, spine and back. Loaded only when a publication is opened, so the list
// of publications does not carry three.js.
//
// Where WebGL is off, the book is shown as the shelf draws it (CssBook), which still turns.

import { useEffect, useRef, useState } from 'react'
import { BookScene, PRESETS, webglAvailable } from './bookScene.js'
import { buildBook, paintBook } from './bookModel.js'
import { inferredParts } from './handbook.js'
import { CssBook } from './CssBook.jsx'
import { useMedia } from '../posters/hooks/useMedia.js'

const VIEWS = [
  { value: 'turned', label: 'Turned' },
  { value: 'front', label: 'Front' },
  { value: 'spine', label: 'Spine' },
  { value: 'back', label: 'Back' }
]

const TAP = 8
const TAU = Math.PI * 2
/** The named view the book is at now, if it is at one. */
const presetAt = ({ turn, tilt, zoom }) => {
  if (Math.abs(zoom - 1) > 0.02) return null
  const at = ((turn % TAU) + TAU) % TAU
  return Object.entries(PRESETS).find(([, p]) => {
    const gap = Math.abs(Math.atan2(Math.sin(at - p.turn), Math.cos(at - p.turn)))
    return gap < 0.02 && Math.abs(tilt - p.tilt) < 0.02
  })?.[0] ?? null
}

/** `onExpand`, where given, is called when the book is clicked or tapped rather than dragged. */
export default function BookStage ({ record, surfaces, theme, onExpand }) {
  const press = useRef(null)
  const frame = useRef(null)
  const canvas = useRef(null)
  const sceneRef = useRef(null)
  const [phase, setPhase] = useState(() => (webglAvailable() ? 'building' : 'unavailable'))
  const [active, setActive] = useState('turned')
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  const coarse = useMedia('(pointer: coarse)')

  // Build the stage and the book once per publication; free the GPU's copies when it closes.
  useEffect(() => {
    if (phase === 'unavailable') return undefined
    let scene
    try {
      scene = new BookScene(canvas.current, { reducedMotion, onChange: (state) => setActive(presetAt(state)) })
    } catch (error) {
      console.error(error)
      setPhase('unavailable')
      return undefined
    }
    sceneRef.current = scene
    scene.setTheme(theme)
    // A phone gets lighter textures and a coarser shadow: the screen is smaller, and so is its memory.
    const small = Math.min(globalThis.screen?.width ?? 1200, globalThis.screen?.height ?? 1200) < 700
    scene.setShadowDetail(small ? 1024 : 2048)
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      scene.resize(width, height)
    })
    observer.observe(frame.current)
    let gone = false
    let maps = null
    setPhase('building')
    paintBook(record, surfaces, scene.renderer, small ? 1024 : 2048)
      .then((painted) => {
        if (gone) { Object.values(painted).forEach((map) => map.dispose()); return }
        maps = painted
        scene.setBook(buildBook(record, painted))
        // Open on the turned view, eased in from a little to the left, so it reads as an object.
        if (!reducedMotion) {
          scene.state = { turn: PRESETS.turned.turn - 0.7, tilt: PRESETS.turned.tilt, zoom: 1 }
          scene.apply()
        }
        scene.turnTo('turned')
        setPhase('ready')
      })
      .catch((error) => { console.error(error); if (!gone) setPhase('failed') })
    const lost = (event) => { event.preventDefault(); setPhase('failed') }
    canvas.current.addEventListener('webglcontextlost', lost)
    const element = canvas.current
    return () => {
      gone = true
      element.removeEventListener('webglcontextlost', lost)
      observer.disconnect()
      scene.dispose()
      if (maps) Object.values(maps).forEach((map) => map.dispose())
      sceneRef.current = null
    }
  }, [record, surfaces]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { sceneRef.current?.setTheme(theme) }, [theme])
  useEffect(() => { if (sceneRef.current) sceneRef.current.reducedMotion = reducedMotion }, [reducedMotion])

  const inferred = inferredParts(surfaces)
  const caution = inferred.length ? 'Inferred ' + inferred.join(' and ') + '. ' : ''
  if (phase === 'unavailable') {
    return (
      <div className="pub-stage pub-stage--flat">
        <div className="pub-stage__flat">
          <CssBook record={record} surfaces={surfaces} size="large" turned />
        </div>
        <p className="pub-stage__hint">{caution}This browser can’t show 3D (WebGL is off or unavailable), so the book is drawn flat.</p>
      </div>
    )
  }

  const hint = onExpand
    ? coarse ? 'Tap for full screen · swipe sideways to turn' : 'Click for full screen · drag to turn · pinch or Ctrl-scroll to zoom'
    : coarse ? 'Swipe sideways to turn · pinch to zoom' : 'Drag to turn · pinch or Ctrl-scroll to zoom · double-click to reset'

  const viewNotes = {
    spine: surfaces.spine.evidence === 'generated'
      ? 'The original spine is unconfirmed. This label comes from the title.'
      : surfaces.spine.evidence === 'inferred' ? 'The spine design is an estimate.'
      : surfaces.spine.plain ? 'No lettering is legible on the photographed edge.'
        : surfaces.spine.handwritten ? 'The title was added by hand on this copy.' : null,
    back: surfaces.back.evidence === 'missing'
      ? 'Back cover unrecorded. The model shows the paper colour.'
      : surfaces.back.evidence === 'inferred' ? 'The back design is an estimate.'
      : surfaces.back.plain ? 'No printing is visible on the photographed area of the back.' : null
  }
  return (
    <div className="pub-stage" data-phase={phase}>
      <div className="pub-stage__frame" ref={frame}>
        <canvas
          ref={canvas}
          className="pub-stage__canvas"
          data-expands={onExpand ? '' : undefined}
          onPointerDown={(event) => { press.current = { x: event.clientX, y: event.clientY } }}
          onClick={(event) => {
            // The end of a drag is a click too: only one that stayed put opens the book.
            const start = press.current
            if (onExpand && start && Math.hypot(event.clientX - start.x, event.clientY - start.y) < TAP) onExpand()
          }}
          tabIndex={0}
          role="img"
          aria-label={`${record.title}, 3D view of the book. Arrow keys turn and tilt it, plus and minus zoom, Home resets.`}
        />
        {phase !== 'ready' && (
          <p className="pub-stage__status" role={phase === 'failed' ? 'alert' : 'status'}>
            {phase === 'failed' ? 'The 3D view could not be built.' : 'Building the book…'}
          </p>
        )}
      </div>
      <div className="pub-stage__bar">
        <div className="pub-stage__views" role="group" aria-label="Show the book from">
          {VIEWS.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={active === value} disabled={phase !== 'ready'} onClick={() => sceneRef.current?.turnTo(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="pub-stage__zoom" role="group" aria-label="Zoom">
          <button type="button" disabled={phase !== 'ready'} onClick={() => sceneRef.current?.zoomBy(1 / 1.25)} aria-label="Zoom out">−</button>
          <button type="button" disabled={phase !== 'ready'} onClick={() => sceneRef.current?.zoomBy(1.25)} aria-label="Zoom in">+</button>
        </div>
      </div>
      <p className="pub-stage__hint" aria-live="polite">{viewNotes[active] ?? caution + hint}</p>
    </div>
  )
}

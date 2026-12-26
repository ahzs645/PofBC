// The controls for a back, the same for every pin and badge (backOptions.js lists the choices). They
// go in the order the back is made: the pattern, the box that clears it, the text, the fitting.
// What a reader picks here is a try-out on the model. The record keeps what its photographs show.

import { useId, useState } from 'react'
import { Disclosure } from '../site/Disclosure.jsx'
import { Select } from '../site/ui/Select.jsx'
import { Slider } from '../site/ui/Slider.jsx'
import { BOX_EDGES, BOX_SHAPES, FITTINGS, METAL_COLOURS, PATTERNS, TEXT_STYLES, USUAL_BAR, USUAL_BOX, backingOf } from './backOptions.js'
import './backOptions.css'

const choices = (options) => Object.entries(options).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)
const percent = (value) => `${Math.round(value * 100)}%`

function Pick ({ label, value, onChange, children }) {
  const id = useId()
  return (
    <div className="back-options__row">
      <span id={id}>{label}</span>
      <Select aria-labelledby={id} value={value} onChange={onChange} keepPlace>{children}</Select>
    </div>
  )
}
function Slide ({ label, value, min, max, step = 0.01, words = percent, onChange }) {
  return (
    <label className="back-options__row">
      <span>{label}</span>
      <Slider min={min} max={max} step={step} value={value} onChange={onChange} aria-valuetext={words(value)} />
    </label>
  )
}

/**
 * @param {object} props
 * @param {object} [props.recorded]  The backing the record gives.
 * @param {object|null} props.value  The reader's own, or null while the record's is shown.
 * @param {(backing: object|null) => void} props.onChange
 */
export function BackOptions ({ recorded, value, onChange, className }) {
  const shown = value ?? recorded ?? {}
  const { pattern, turn, repeat, metal, boxes, text, fitting, bar, spread } = backingOf({ backing: shown })
  const [box] = boxes
  const [words] = text
  // What is being typed, which can end in an empty line the model has no use for.
  const [draft, setDraft] = useState(null)
  const set = (change) => onChange({ ...shown, ...change })
  const setBox = (change) => set({ boxes: [{ ...box, ...change }, ...boxes.slice(1)] })
  const setText = (change) => set({ text: [{ ...words, ...change }, ...text.slice(1)] })
  const lay = (lines, style) => ({ lines, style, ...(box ? { box: 0 } : { x: USUAL_BOX.x, y: USUAL_BOX.y }) })
  const written = (words?.lines ?? []).map((line) => line ?? '…').join('\n')

  const chooseBox = (shape) => {
    if (shape === 'none') {
      set({ boxes: [], text: text.map(({ box: held, ...one }) => (held === undefined ? one : { ...one, x: boxes[held].x, y: boxes[held].y })) })
    } else if (box) setBox({ shape })
    else set({ boxes: [{ ...USUAL_BOX, shape }], text: text.map(({ x, y, cap, ...one }) => ({ ...one, box: 0 })) })
  }
  const write = (entry) => {
    setDraft(entry)
    const lines = entry.split('\n').map((line) => line.trim()).filter(Boolean).slice(0, 5).map((line) => (line === '…' ? null : line.slice(0, 40)))
    set({ text: lines.length ? [words ? { ...words, lines } : lay(lines, 'raised'), ...text.slice(1)] : [] })
  }

  return (
    <Disclosure className={className ? `back-options ${className}` : 'back-options'} summary="Back options">
      <div className="back-options__panel">
        <fieldset>
          <legend>1. Pattern</legend>
          <Pick label="Pattern" value={pattern} onChange={(next) => set({ pattern: next, ...(next === 'lettered' && { repeat: repeat || 'TAIWAN' }) })}>{choices(PATTERNS)}</Pick>
          {pattern === 'lettered' && <label className="back-options__row"><span>Word</span>
            <input type="text" maxLength={40} value={repeat} onChange={(event) => { if (event.target.value.trim()) set({ repeat: event.target.value }) }} /></label>}
          {!['smooth', 'stippled', 'pebbled', 'hammered'].includes(pattern) && <Slide label="Lean" min={-90} max={90} step={5} value={turn} words={(v) => `${v} degrees`} onChange={(next) => set({ turn: next })} />}
          <Pick label="Metal" value={metal ?? 'own'} onChange={(next) => set({ metal: next === 'own' ? undefined : next })}>
            <option value="own">As the front</option>{choices(METAL_COLOURS)}
          </Pick>
        </fieldset>
        <fieldset>
          <legend>2. Clear box</legend>
          <Pick label="Shape" value={box?.shape ?? 'none'} onChange={chooseBox}><option value="none">No box</option>{choices(BOX_SHAPES)}</Pick>
          {box && <>
            <Pick label="Edge" value={box.edge} onChange={(edge) => setBox({ edge })}>{choices(BOX_EDGES)}</Pick>
            <Slide label="Width" min={0.1} max={1} value={box.w} onChange={(w) => setBox({ w })} />
            <Slide label="Height" min={0.06} max={1} value={box.h} onChange={(h) => setBox({ h })} />
            <Slide label="Across" min={-0.45} max={0.45} value={box.x} onChange={(x) => setBox({ x })} />
            <Slide label="Up" min={-0.45} max={0.45} value={box.y} onChange={(y) => setBox({ y })} />
          </>}
        </fieldset>
        <fieldset>
          <legend>3. Text</legend>
          <label className="back-options__row back-options__row--text"><span>Words</span>
            <textarea rows={2} value={draft ?? written} placeholder="MADE IN TAIWAN" onChange={(event) => write(event.target.value)} onBlur={() => setDraft(null)} /></label>
          {words && <>
            <Pick label="Style" value={words.style} onChange={(style) => setText({ style })}>{choices(TEXT_STYLES)}</Pick>
            {words.box === undefined && <>
              <Slide label="Size" min={0.6} max={4} step={0.1} value={words.cap ?? 1.3} words={(v) => `${v} millimetres`} onChange={(cap) => setText({ cap })} />
              <Slide label="Across" min={-0.45} max={0.45} value={words.x} onChange={(x) => setText({ x })} />
              <Slide label="Up" min={-0.45} max={0.45} value={words.y} onChange={(y) => setText({ y })} />
            </>}
          </>}
        </fieldset>
        <fieldset>
          <legend>4. Fastening</legend>
          <Pick label="Type" value={fitting} onChange={(next) => set({ fitting: next })}>{choices(FITTINGS)}</Pick>
          {FITTINGS[fitting].bar && <>
            <Pick label="Lies" value={Math.abs(bar.angle) > 45 ? 'up' : 'across'}
              onChange={(way) => set({ bar: way === 'up' ? { span: bar.span, offset: 0, angle: 90 } : { ...USUAL_BAR, span: bar.span } })}>
              <option value="across">Across</option><option value="up">Up and down</option>
            </Pick>
            <Slide label="Length" min={0.2} max={0.95} value={bar.span} onChange={(span) => set({ bar: { ...bar, span } })} />
            <Slide label="Up" min={-0.45} max={0.45} value={bar.offset} onChange={(offset) => set({ bar: { ...bar, offset } })} />
          </>}
          {fitting === 'two-clutches' && <Slide label="Apart" min={0.2} max={0.9} value={spread} onChange={(next) => set({ spread: next })} />}
        </fieldset>
        <p className="back-options__note" role="status">{value ? 'Your own back. The record is unchanged.' : 'The back this page opens with.'}</p>
        {value && <button type="button" className="back-options__reset" onClick={() => { setDraft(null); onChange(null) }}>Undo my changes</button>}
      </div>
    </Disclosure>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { Select } from '../../../site/ui/Select.jsx'
import { datesInText } from '../../../site/dates.js'
import { Evidence, IconCard, IconPicture, reading } from './IconCard.jsx'
import { compare, edgeAgreement, SIDE, unpack } from './overlap.js'
import masks from './outlines.json'

// Keep the data for the comparisons in this lazy chunk. Only unpack the
// two shapes on screen. Draw their intersection in a third, darker colour.
const colours = [[250, 250, 247], [15, 156, 156], [237, 151, 49], [37, 40, 72]]
const Bitmap = ({ regions, label, className }) => {
  const canvas = useRef(null)
  useEffect(() => {
    const ctx = canvas.current.getContext('2d')
    if (!ctx) return
    const bitmap = ctx.createImageData(SIDE, SIDE)
    for (let i = 0; i < regions.length; i++) {
      const colour = colours[regions[i]]
      bitmap.data[4 * i] = colour[0]
      bitmap.data[4 * i + 1] = colour[1]
      bitmap.data[4 * i + 2] = colour[2]
      bitmap.data[4 * i + 3] = 255
    }
    ctx.putImageData(bitmap, 0, 0)
  }, [regions])
  return <canvas className={className} ref={canvas} width={SIDE} height={SIDE}
    role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
}

const Overlay = ({ first, second, reflect }) => {
  const { regions, overlap, counts } = useMemo(() => compare(
    unpack(masks[first.type][first.id]), unpack(masks[second.type][second.id]), reflect
  ), [first, second, reflect])
  const edges = useMemo(() => edgeAgreement(regions), [regions])
  const union = counts[1] + counts[2] + counts[3]
  const share = (n) => (counts[n] * 100 / union).toFixed(1) + '%'
  return (
    <figure className="street-icons__overlay">
      <Bitmap regions={regions} label={'Aligned shapes for ' + first.label + ' and ' + second.label + (reflect ? ', reflected' : '')} />
      <figcaption aria-live="polite">
        <strong>{overlap.toFixed(1)}% overlap</strong>
        <span>{edges.toFixed(1)}% edge agreement</span>
        <span>A only {share(1)} · B only {share(2)}</span>
      </figcaption>
    </figure>
  )
}

const choices = (entries) => {
  const files = entries.map((entry) => ({
    entry, label: entry.title, code: 'v-' + entry.key, id: entry.key, type: 'vector'
  }))
  const details = entries.flatMap((entry) => entry.checks.map((check) => ({
    entry, check, label: check.label, code: 's-' + check.id,
    id: check.id, type: 'reference'
  })))
  return { files, details, byCode: new Map([...files, ...details].map((item) => [item.code, item])) }
}

const Picker = ({ side, selected, list, change }) => {
  const id = 'street-icon-' + side
  const option = ({ label, code }) => <option key={code} value={code}>{label}</option>
  return (
    <div className="street-icons__field">
      <label htmlFor={id}>{side} · {selected.check ? 'Source outline' : 'SVG'}</label>
      <Select id={id} value={selected.code} onChange={change}>
        <optgroup label="SVG drawings">{list.files.map(option)}</optgroup>
        <optgroup label="Source outlines">{list.details.map(option)}</optgroup>
      </Select>
    </div>
  )
}

const SourceCard = ({ item, onCheck }) => {
  const { entry, check } = item
  const regions = useMemo(() => unpack(masks.reference[check.id]).map((value) => value * 3), [check.id])
  return (
    <article className="street-icon">
      <div className="street-icon__head">
        <Bitmap regions={regions} className="street-icon__picture" />
        <div>
          <h4>{check.label}</h4>
          <span>Measured outline · {entry.family}</span>
          <div className="street-icon__files">
            <button className="button" type="button" onClick={onCheck}>Compare to its SVG</button>
          </div>
        </div>
      </div>
      <ul className="street-icon__checks"><Evidence check={check} /></ul>
      <p>{datesInText(entry.note)}</p>
    </article>
  )
}

// Counts include all the examples using a drawing, even when the search has
// narrowed the directory to one place. Selecting a tile opens its evidence.
const Repeated = ({ entries, pair }) => {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  const shared = entries.map((entry) => ({
    ...entry, count: Object.values(entry.uses).flat().length
  })).filter(({ count }) => count > 1).sort((a, b) => b.count - a.count)
  if (!shared.length) return null
  const inspect = ({ key, checks }) => {
    pair('v-' + key, 's-' + checks[0].id)
    toggle.current.focus()
    setExpanded(false)
  }
  return (
    <>
      <button ref={toggle} type="button" className="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        Shared drawings ({shared.length})
      </button>
      {expanded && (
        <div className="street-icons__shared">
          {shared.map((entry) => {
            const layouts = Object.keys(entry.uses).length
            return (
              <button key={entry.key} type="button" className="button" onClick={() => inspect(entry)}>
                <IconPicture name={entry.key} />
                <span>{entry.title}<small>{entry.count} examples · {layouts} {layouts === 1 ? 'layout' : 'layouts'}</small></span>
              </button>
            )
          })}
        </div>
      )}
    </>
  )
}

export default function IconCompare({ entries }) {
  const list = useMemo(() => choices(entries), [entries])
  const [left, setLeft] = useState('v-bicycle-lakewood')
  const [right, setRight] = useState('s-ridgeway')
  const [reflect, setReflect] = useState(false)
  const first = list.byCode.get(left) ?? list.files[0]
  const second = list.byCode.get(right) ?? list.details[0]
  const pair = (a, b, flip = false) => { setLeft(a); setRight(b); setReflect(flip) }
  const detail = (item) => item.check
    ? <SourceCard item={item} onCheck={() => pair('v-' + item.entry.key, item.code)} />
    : <IconCard entry={item.entry} />
  const presets = [
    ['Vancouver bicycles', 's-lakewood', 's-yukon', true],
    ['Richmond poppies', 's-richmond', 's-scotchbrook'],
    ['Guide arrows', 's-g7-right', 's-g8-right'],
    ['Canoe ends', 's-raven-left', 's-raven-right', true],
    ['Campus shields', 's-ubco', 's-point'],
    ['Similar outlines', 's-sooke', 's-hudlin']
  ].filter(([, a, b]) => list.byCode.has(a) && list.byCode.has(b))
  return (
    <>
      <p>{reading}</p>
      <p>Choose a vector or a measured source outline on either side. The coloured areas belong to one shape alone. The dark area belongs to both.</p>
      <div className="street-icons__presets">
        {presets.map(([label, a, b, flip]) =>
          <button key={label} className="button" type="button" onClick={() => pair(a, b, flip)}>{label}</button>)}
        <Repeated entries={entries} pair={pair} />
      </div>
      <div className="street-icons__comparison">
        <Picker side="A" selected={first} list={list} change={setLeft} />
        <Picker side="B" selected={second} list={list} change={setRight} />
        <div className="street-icons__middle">
          <Overlay first={first} second={second} reflect={reflect} />
          <label><input type="checkbox" checked={reflect} onChange={() => setReflect(!reflect)} /> Mirror B horizontally</label>
        </div>
        <p className="street-icons__help">The diagram compares A and B. Edges match within four pixels on the 512-pixel square. Edge agreement combines the two match rates using their harmonic mean. Each source also has its own score against its SVG.</p>
        {detail(first)}
        {detail(second)}
      </div>
    </>
  )
}

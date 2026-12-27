// Every current Act as a block, by area of life. An area opens in place: its Acts grow to fill the map
// and become links, with a small square for each regulation under them.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { DirectoryFilter } from '../site/ui/Directory.jsx'
import { readAddressText, useAddressText } from '../site/useAddressText.js'
import { writeHistory } from '../site/browserHistory.js'
import { acts, areaLink, areas, count, portfolios } from './lawIndex.js'
import { CONSTITUTION, FEDERAL, NOT_IN_FORCE, PREVAILS } from './lawPages.js'
import { linesOf, neighbour, squarify, textWidth, widestWord } from './mapLayout.js'
import { LawHeading } from './LawPieces.jsx'
import { lawLink } from './links.js'

const useWide = typeof window === 'undefined' ? useEffect : useLayoutEffect
const sizes = { sections: (act) => act.sections, regulations: (act) => act.regs, named: (act) => act.named }
const sizeOptions = [{ value: 'sections', label: 'Sections' }, { value: 'regulations', label: 'Regulations' }, { value: 'named', label: 'Named by' }]
const marks = [
  ['prevails', 'Says it prevails over other Acts', (act) => act.marks & PREVAILS],
  ['constitution', 'Names the Constitution', (act) => act.marks & CONSTITUTION],
  ['federal', 'Names a federal Act', (act) => act.marks & FEDERAL],
  ['none', 'Has no regulations', (act) => !act.regs],
  ['new', 'Chapter year 2020 or later', (act) => act.year >= 2020],
  ['waiting', 'Not in force', (act) => act.marks & NOT_IN_FORCE]
]
const ministries = portfolios.map(({ code, title }, i) => [code, title, i]).sort((a, b) => a[1].localeCompare(b[1]))
const marked = (mark) => {
  const place = portfolios.findIndex(({ code }) => code === mark)
  return place >= 0 ? (act) => act.offices.includes(place) : marks.find(([id]) => id === mark)?.[2] ?? null
}

// The more regulations under an Act, the darker its block.
const steps = [['0', 0], ['1', 6], ['2–5', 13], ['6–20', 21], ['21+', 30]]
const shade = (regs) => steps[regs === 0 ? 0 : regs === 1 ? 1 : regs <= 5 ? 2 : regs <= 20 ? 3 : 4][1]
const tint = (percent) => `color-mix(in srgb, var(--ink) ${percent}%, var(--surface))`
const names = acts.map(({ title }) => title.replace(/ Act$/, ''))
const arrows = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }

const layOut = (width, area, size, tall) => {
  const phone = width < 560
  const value = sizes[size]
  const least = size === 'sections' ? 0.5 : 0.35
  const items = (list) => list.map((act) => [act.i, Math.max(value(act), least)])
  if (area) {
    const height = phone ? 620 : Math.max(520, Math.min(720, tall - 190))
    return { phone, height, areas: [], acts: squarify(items(area.acts), 0, 0, width, height) }
  }
  const sums = areas.map((item) => [item.i, items(item.acts).reduce((sum, [, share]) => sum + share, 0)])
  let height = Math.max(600, Math.min(780, width * 0.58))
  let boxes
  if (phone) {
    const all = sums.reduce((sum, [, share]) => sum + share, 0)
    let y = 0
    boxes = [...sums].sort((a, b) => b[1] - a[1]).map(([id, share]) => {
      const tallness = Math.max(20, share / all * 820) + 33
      const box = [id, 0, y, width, tallness]
      y += tallness
      return box
    })
    height = y
  } else boxes = squarify(sums, 0, 0, width, height)
  const top = phone ? 28 : 23
  return { phone, height, areas: boxes, acts: boxes.flatMap(([id, x, y, w, h]) => squarify(items(areas[id].acts), x + 4, y + top, w - 8, h - top - 4)) }
}

const Squares = ({ regs, width, height, above }) => {
  const across = Math.floor((width - 20) / 9)
  const shown = Math.min(regs, across * Math.max(0, Math.floor((height - above - 12) / 9)))
  if (shown <= 0 || across <= 0) return null
  return <svg className="law-block__regs" width={across * 9} height={Math.ceil(shown / across) * 9} aria-hidden="true">
    <path fill="currentColor" d={Array.from({ length: shown }, (_, i) => `M${i % across * 9} ${Math.floor(i / across) * 9}h7v7h-7z`).join('')} />
  </svg>
}

const AreaName = ({ area, width, phone }) => {
  const size = phone ? 14 : 13
  const wide = textWidth(area.name, size, 650)
  const fit = wide > width - 16 ? Math.max(10, Math.floor(size * (width - 22) / wide * 2) / 2) : size
  return <b style={{ fontSize: fit }}>{area.name}{wide + 30 < width - 16 && <span>{area.acts.length}</span>}</b>
}

export function LawMap({ area, params }) {
  const navigate = useNavigate()
  const box = useRef(null)
  const [width, setWidth] = useState(0)
  const [moving, setMoving] = useState(false)
  const [address, setSize] = useAddressText('lawSize')
  const [mark, setMark] = useAddressText('lawMark')
  const [tip, setTip] = useState(null)
  useEffect(() => { setSize(readAddressText('lawSize')); setMark(readAddressText('lawMark')) }, [params, setSize, setMark])
  const size = sizes[address] ? address : 'sections'
  const hit = useMemo(() => marked(mark), [mark])
  useWide(() => {
    const measure = () => { setMoving(false); setWidth(box.current?.clientWidth ?? 0) }
    measure()
    if (!globalThis.ResizeObserver) return undefined
    const watch = new ResizeObserver(measure)
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [])
  // Blocks slide only when the reader changes what is shown, never when the window does.
  const shown = area?.id ?? ''
  const [last, setLast] = useState(shown + size)
  if (last !== shown + size) { setLast(shown + size); setMoving(true); setTip(null) }
  const map = useMemo(() => width ? layOut(width, area, size, globalThis.innerHeight ?? 900) : null, [width, area, size])
  const at = useMemo(() => new Map(map?.acts.map((row) => [row[0], row]) ?? []), [map])
  // Coming back from an area, by its link or the browser's Back, the keyboard is on that area again.
  const [stop, setStop] = useState(null)
  const from = useRef(globalThis.history?.state?.lawArea ?? null)
  const placed = Boolean(map)
  useEffect(() => {
    if (area) { from.current = area.id; return }
    if (!placed || !from.current) return
    const tile = box.current.querySelector(`[data-area="${CSS.escape(from.current)}"]`)
    const at = document.activeElement
    if (tile && (!at || at === document.body || at.id === 'law-map-heading')) { tile.focus({ preventScroll: true }); tile.scrollIntoView({ block: 'nearest' }) }
    from.current = null
  }, [area, placed])

  const boxes = area ? map?.acts : map?.areas
  const first = boxes?.some(([id]) => id === stop) ? stop : boxes?.[0]?.[0]
  const settings = { lawSize: size === 'sections' ? null : size, lawMark: hit ? mark : null }
  const whole = { view: 'laws', ...settings }
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && area) { event.preventDefault(); document.activeElement?.blur(); navigate(whole); return }
    const way = arrows[event.key]
    const here = event.target.closest('[data-block]')
    if (!way || !here || event.metaKey || event.ctrlKey || event.altKey) return
    event.preventDefault()
    const next = neighbour(boxes, Number(here.dataset.block), way)
    if (next === null) return
    setStop(next)
    box.current.querySelector(`[data-block="${next}"]`)?.focus()
  }
  const onPointerMove = (event) => {
    if (event.pointerType === 'touch' || !map) return
    const { left, top } = box.current.getBoundingClientRect()
    const x = event.clientX - left, y = event.clientY - top
    const found = map.acts.find(([, a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)
    setTip(found ? { act: acts[found[0]], x, y } : null)
  }
  const list = area?.acts ?? acts
  const found = hit ? list.filter(hit).length : 0
  const near = area && [areas[(area.i + areas.length - 1) % areas.length], areas[(area.i + 1) % areas.length]]
  const regulations = area?.acts.reduce((sum, act) => sum + act.regs, 0)

  return <section className="law-shelf law-map-panel" aria-labelledby="law-map-heading">
    <div className="law-map-head" key={area?.id ?? ''}>
      <div>
        {area && <p><SiteLink to={whole}>← The whole map</SiteLink></p>}
        {area ? <div className="law-heading"><LawHeading id="law-map-heading">{area.name}</LawHeading></div> : <LawHeading id="law-map-heading">Every Act, by area of life</LawHeading>}
        <p className="law-note">{area ? `${count(area.acts.length, 'Act')} · ${count(regulations, 'regulation')} under them, one small square each`
          : `Each block is one of ${acts.length} Acts. Pick an area to go in.`}</p>
      </div>
      {near && <nav className="law-map-near" aria-label="Areas beside this one">{near.map((item, i) => <SiteLink key={item.id} to={areaLink(item, settings)}>{i ? item.name + ' →' : '← ' + item.name}</SiteLink>)}</nav>}
    </div>
    <div className="law-map-bar">
      <span className="law-note" aria-hidden="true">Size by</span>
      <Segmented compact ariaLabel="Size blocks by" value={size} options={sizeOptions} onChange={(next) => setSize(next === 'sections' ? '' : next)} />
      <DirectoryFilter label="Highlight" value={hit ? mark : ''} onChange={setMark}>
        <option value="">Nothing</option>
        {marks.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        <optgroup label="Run by">{ministries.map(([code, title]) => <option key={code} value={code}>{title}</option>)}</optgroup>
      </DirectoryFilter>
      <span className="law-note" role="status">{hit ? count(found, 'Act') : ''}</span>
      <span className="law-key"><span>Regulations</span>{steps.map(([label, depth]) => <span key={label}><i style={{ background: tint(depth) }} />{label}</span>)}</span>
    </div>
    <div className="law-treemap" ref={box} style={{ height: map?.height ?? 640 }} data-area={area ? '' : undefined} data-moving={moving || undefined}
      onKeyDown={onKeyDown} onPointerMove={onPointerMove} onPointerLeave={() => setTip(null)}>
      {map && acts.map((act) => {
        const place = at.get(act.i)
        const [, x, y, w, h] = place ?? [0, 0, 0, 0, 0]
        const edge = area ? 1.5 : 0.5
        const pad = area ? 24 : 10
        const text = !area ? 11 : widestWord(names[act.i], 13.5, 600) <= w - pad ? 13.5 : 11.5
        const fits = place && widestWord(names[act.i], text, area ? 600 : 400) <= w - pad && h >= text * 1.25 + 6
        const lines = Math.max(1, Math.floor((h - (area ? 18 : 6)) / (text * (area ? 1.26 : 1.2))))
        return <SiteLink key={act.key} to={lawLink(act.key)} className="law-tile" data-hit={hit?.(act) ? '' : undefined}
          data-block={area ? act.i : undefined} tabIndex={area && act.i === first ? 0 : -1} aria-hidden={area && place ? undefined : true}
          aria-label={area ? `${act.title}, ${count(act.sections, 'section')}, ${count(act.regs, 'regulation')}` : undefined}
          style={{ left: x + edge, top: y + edge, width: Math.max(0, w - edge * 2), height: Math.max(0, h - edge * 2), '--tint': tint(shade(act.regs)), visibility: place ? undefined : 'hidden', opacity: place ? 1 : 0 }}>
          {fits && <span style={{ fontSize: text, WebkitLineClamp: lines }}>{names[act.i]}{area && h >= 70 && <small>{count(act.sections, 'section')}</small>}</span>}
          {area && place && <Squares regs={act.regs} width={w} height={h} above={fits ? 12 + Math.min(lines, linesOf(names[act.i], text, 600, w - pad)) * text * 1.26 + (h >= 70 ? 18 : 0) : 6} />}
        </SiteLink>
      })}
      {map?.areas.map(([i, x, y, w, h]) => <SiteLink key={areas[i].id} to={areaLink(areas[i], settings)} className="law-tile-area" data-block={i} data-area={areas[i].id}
        aria-label={`${areas[i].name}, ${count(areas[i].acts.length, 'Act')}. ${areas[i].about}`}
        onClick={() => writeHistory(globalThis.location.href, { replace: true, state: { ...globalThis.history?.state, lawArea: areas[i].id } })}
        style={{ left: x + 1.5, top: y + 1.5, width: w - 3, height: h - 3 }}><AreaName area={areas[i]} width={w} phone={map.phone} /></SiteLink>)}
      {tip && <div className="law-tip" aria-hidden="true" style={{ left: Math.max(0, Math.min(tip.x + 14, width - 270)), top: tip.y + (tip.y > map.height - 120 ? -96 : 20) }}>
        {tip.act.title}<small>{count(tip.act.sections, 'section')} · {count(tip.act.regs, 'regulation')} · named by {count(tip.act.named, 'law')}</small>
      </div>}
    </div>
    <p className="law-note">Areas are this site’s own grouping. “Named by” counts laws that mention an Act. It doesn’t mean they depend on it.</p>
  </section>
}

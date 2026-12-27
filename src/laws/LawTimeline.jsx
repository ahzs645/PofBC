// The laws by year: one square for each, by chapter year or year filed above the line, and by the year
// it was repealed below it. Choosing a year lists them. A mark is a link for the pointer; the keyboard
// uses the years, and the lists they open.
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { Segmented } from '../site/Segmented.jsx'
import { DirectoryFilter } from '../site/ui/Directory.jsx'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { formatDate, formatDateRange } from '../site/dates.js'
import { useAsset } from './LawParts.jsx'
import { lawAsset } from './lawAssets.js'
import { actByKey, acts, areas, chapterOf, count, dates, number } from './lawIndex.js'
import { Few, LawHeading, LawRow } from './LawPieces.jsx'
import { lawLink } from './links.js'

const useWide = typeof window === 'undefined' ? useEffect : useLayoutEffect
const FIRST = 1997, LAST = Number(dates.laws.slice(0, 4))
const years = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i)
const timeline = (extra) => ({ view: 'laws', lawScope: 'timeline', ...extra })

/** Every mark, by column: 'old' before the 1996 revision, 'revision', or a year. */
export function timelineData(names, kind) {
  const up = {}, down = {}, add = (side, at, mark) => (side[at] ??= []).push(mark)
  const column = (year) => year < 1996 ? 'old' : year === 1996 ? 'revision' : year
  if (kind === 'acts') {
    for (const act of acts) add(up, act.year ? column(act.year) : 'old', { id: act.key, key: act.key, title: act.title, note: chapterOf(act), area: act.area, is: 'now' })
    for (const [key, title, law, year, chapter, status, date] of names.gone) {
      if (law !== 0 || !['Repealed', 'Revised', 'Expired', 'Never in force'].includes(status)) continue
      const mark = { id: key, key, title, note: [year && year + ', chapter ' + chapter, date ? status.toLowerCase() + ' ' + formatDate(date) : status].filter(Boolean).join(' · '), date }
      if (year) add(up, column(year), { ...mark, is: 'since' })
      if (date) add(down, Number(date.slice(0, 4)), { ...mark, is: 'gone' })
    }
  } else {
    for (const [key, title, printed, parent, , year] of names.regs) if (year) add(up, year <= 1996 ? 'revision' : year, { id: key, key, title, note: 'B.C. Reg. ' + printed, area: acts[parent]?.area, is: 'now' })
    for (const [key, title, law, , printed, status, date] of names.gone) if (law === 1 && status === 'Repealed' && date) add(down, Number(date.slice(0, 4)), { id: key, key, title, note: `B.C. Reg. ${printed} · repealed ${formatDate(date)}`, date, is: 'gone' })
  }
  return { up, down }
}

/** Acts that repealed three or more others. Transitional Acts, which only tidy up, are left out. */
export function mergesOf(gone) {
  const into = new Map()
  for (const row of gone) if (row[2] === 0) for (const [key, kind] of row[7]) if (kind === 'repealed-by' && actByKey(key)) into.set(key, [...into.get(key) ?? [], row])
  return [...into].filter(([key, rows]) => rows.length > 2 && !/Transitional/.test(actByKey(key).title)).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
}

const since = (day) => {
  const [year, month = 1, date = 1] = (day || LAST + '-12-31').split('-').map(Number)
  return year + (month - 1) / 12 + (date - 1) / 365
}

/** Where every square, year button and premier's band sits. A phone runs the years down the page. */
function place({ up, down }, premiers, width, kind) {
  const marks = [], buttons = [], bands = [], words = []
  const isActs = kind === 'acts'
  const reigns = premiers.map(([name, from, to]) => ({ name, note: `${name}, ${to ? formatDateRange(from, to) : 'since ' + formatDate(from)}`, from: Math.max(FIRST, since(from)), to: Math.min(LAST + 1, since(to)) })).filter(({ from, to }) => to > from)
  const size = (at) => up[at]?.length ?? 0
  if (width >= 700) {
    const side = isActs ? 9 : 6.4, step = side + (isActs ? 2 : 1.4), per = isActs ? 2 : 3, wide = isActs ? 15 : 17
    const left = isActs ? 28 : 0, start = left + wide * step + 22, column = (width - start) / years.length
    const above = Math.max(...years.map((year) => Math.ceil(size(year) / per)), Math.ceil(size('revision') / wide)) * step
    const base = 34 + above, axis = 26, height = base + axis + Math.max(...years.map((year) => Math.ceil((down[year]?.length ?? 0) / per))) * step + 14
    reigns.forEach(({ name, note, from, to }, i) => {
      const x = start + (from - FIRST) * column, w = (to - from) * column, last = name.split(' ').at(-1)
      bands.push({ x, y: 0, width: w, height, shade: i % 2 === 1, note, label: w > name.length * 7 + 8 ? name : w > last.length * 7 + 8 ? last : '', lx: x + 5, ly: 15 })
    })
    const pile = (list, x, n, up) => list?.forEach((mark, i) => marks.push({ ...mark, side, x: x + i % n * step, y: up ? base - 8 - (Math.floor(i / n) + 1) * step : base + axis + 8 + Math.floor(i / n) * step }))
    pile(isActs ? up.old : null, 4, 1, true)
    pile(up.revision, left, wide, true)
    if (isActs && up.old) words.push({ x: 0, y: base + 17, text: 'Older' })
    buttons.push({ at: 'revision', label: isActs ? '1996 revision' : 'To 1996', x: isActs ? left + 8 : left, y: base, width: wide * step - (isActs ? 8 : 0), height: axis })
    if (isActs) ['BC reissued its general', 'laws in 1996. One dated', '1996 may be far older.'].forEach((text, i) => words.push({ x: left, y: base + axis + 22 + i * 17, text }))
    for (const year of years) {
      const x = start + (year - FIRST) * column, inset = x + (column - per * step + step - side) / 2
      pile(up[year], inset, per, true)
      pile(down[year], inset, per, false)
      buttons.push({ at: year, label: column > 34 ? String(year) : '’' + String(year).slice(2), x: x + 1, y: base, width: column - 2, height: axis })
    }
    return { height, marks, buttons, bands, words }
  }
  const side = 7.4, step = 9.2, middle = Math.round(width * 0.52), label = 48, per = isActs ? 3 : 4, wide = Math.floor(width / step)
  words.push({ x: 0, y: 14, text: isActs ? '1996 revision' : 'Filed to 1996', big: true })
  buttons.push({ at: 'revision', label: 'List', x: width - 64, y: -8, width: 64, height: 32 })
  let y = 32
  up.revision?.forEach((mark, i) => marks.push({ ...mark, side, x: i % wide * step, y: y + Math.floor(i / wide) * step }))
  y += Math.ceil(size('revision') / wide) * step + 16
  if (isActs) {
    words.push({ x: 0, y, text: 'BC reissued its general laws in 1996.' }, { x: 0, y: y + 16, text: 'One dated 1996 may be far older.' })
    y += 36
    if (up.old) { words.push({ x: 0, y, text: 'Older' }); up.old.forEach((mark, i) => marks.push({ ...mark, side, x: 40 + i * step, y: y - 8 })); y += 20 }
  }
  words.push({ x: 0, y, text: '← Repealed' }, { x: width, y, text: isActs ? 'New Acts →' : 'Filed →', end: true })
  y += 10
  const row = Math.max(32, per * step + 5), top = y
  reigns.forEach(({ name, note, from, to }, i) => {
    const h = (to - from) * row
    bands.push({ x: 0, y: top + (from - FIRST) * row, width, height: h, shade: i % 2 === 1, note, label: h > 17 ? name.split(' ').at(-1) : '', lx: width - 3, ly: top + (from - FIRST) * row + 13, end: true })
  })
  for (const year of years) {
    const inset = y + (row - per * step) / 2 + 1
    up[year]?.forEach((mark, i) => marks.push({ ...mark, side, x: middle + label / 2 + 5 + Math.floor(i / per) * step, y: inset + i % per * step }))
    down[year]?.forEach((mark, i) => marks.push({ ...mark, side, x: middle - label / 2 - 5 - side - Math.floor(i / per) * step, y: inset + i % per * step }))
    buttons.push({ at: year, label: String(year), x: middle - label / 2, y: y + 1, width: label, height: row - 2 })
    y += row
  }
  return { height: y + 4, marks, buttons, bands, words }
}

const Marks = memo(function Marks({ marks, area, hot, onPoint }) {
  return <g onPointerOver={(event) => { const at = event.target.dataset.mark; onPoint(at && event.pointerType !== 'touch' ? marks[at] : null) }} onPointerLeave={() => onPoint(null)}>
    {marks.map(({ key, x, y, side, is, area: own }, i) => <SiteLink key={i} to={lawLink(key)} tabIndex={-1} aria-hidden="true">
      <rect x={x} y={y} width={side} height={side} rx="1.5" data-mark={i} data-is={is} data-on={hot ? hot.has(key) || undefined : is === 'now' && own === area || undefined} data-dim={hot && !hot.has(key) || undefined} />
    </SiteLink>)}
  </g>
})

const Year = ({ at, kind, up, down, premiers }) => {
  const made = up[at] ?? [], ended = down[at] ?? []
  const people = at === 'revision' ? [] : premiers.filter(([, from, to]) => from.slice(0, 4) <= String(at) && (to || '9999').slice(0, 4) >= String(at)).map(([name]) => name)
  const lists = kind === 'acts' ? [['Current Acts', made.filter((mark) => mark.is === 'now')], ['Acts since repealed', made.filter((mark) => mark.is === 'since')], ['Repealed that year', ended]] : [['Current regulations', made], ['Repealed that year', ended]]
  return <section className="law-shelf" aria-labelledby="law-year-heading">
    <div className="law-between"><h2 id="law-year-heading" tabIndex={-1}>{at === 'revision' ? (kind === 'acts' ? 'The 1996 revision' : 'Filed to 1996') : at}</h2>{people.length > 0 && <span className="law-note">Premier: {people.join(', then ')}</span>}</div>
    <div className="law-groups">{lists.filter(([, list]) => list.length).map(([title, list]) => <div key={title}><h3>{title} <span className="law-note">{number(list.length)}</span></h3>
      <Few items={list} first={14} noun={kind === 'acts' ? 'Acts' : 'regulations'}>{(mark) => <LawRow key={mark.id} to={lawLink(mark.key)} title={mark.title} note={mark.note} />}</Few></div>)}
      {!made.length && !ended.length && <p>Nothing held is dated {at}.</p>}</div>
  </section>
}

export function LawTimeline({ params }) {
  const navigate = useNavigate()
  const { data, failed, retry } = useAsset(lawAsset('law-names.json.gz'))
  const box = useRef(null)
  const [width, setWidth] = useState(0)
  const [area, setArea] = useState('')
  const [point, setPoint] = useState(null)
  const kind = params.get('lawKind') === 'Regulation' ? 'regs' : 'acts'
  const asked = params.get('lawYear'), merge = params.get('lawMerge')
  const at = asked === 'revision' ? asked : Number(asked)
  const merges = useMemo(() => data ? mergesOf(data.gone) : [], [data])
  const chosen = merge ? merges.find(([key]) => key === merge) : null
  const wrong = asked && at !== 'revision' && !years.includes(at) ? 'Year' : merge && data && !chosen ? 'Law' : ''
  useWide(() => {
    if (!box.current) return undefined
    const measure = () => setWidth(box.current?.clientWidth ?? 0)
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [wrong])
  const held = useMemo(() => data ? timelineData(data, kind) : null, [data, kind])
  const view = useMemo(() => held && width ? place(held, data.premiers, width, kind) : null, [held, width, kind, data])
  const hot = useMemo(() => chosen ? new Set([chosen[0], ...chosen[1].map(([key]) => key)]) : null, [chosen])
  const lines = useMemo(() => {
    if (!view) return []
    const middle = ({ x, y, side }) => [x + side / 2, y + side / 2]
    const arc = (a, b) => { const [x1, y1] = middle(a), [x2, y2] = middle(b), mid = (x1 + x2) / 2; return `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` }
    const find = (key, is) => view.marks.find((mark) => mark.key === key && mark.is === is)
    if (chosen) return chosen[1].flatMap(([key]) => {
      const start = find(key, 'since'), end = find(key, 'gone'), next = find(chosen[0], 'now')
      return [start && end && arc(start, end), end && next && arc(end, next)].filter(Boolean)
    })
    if (!point) return []
    const pair = [find(point.key, 'since'), find(point.key, 'gone')]
    return pair[0] && pair[1] ? [arc(...pair)] : []
  }, [view, chosen, point])
  // Choosing a year or a merger keeps the drawing where it is, and brings the top of its list into view.
  const last = useRef(asked + '/' + merge)
  useEffect(() => {
    if (last.current === asked + '/' + merge) return
    last.current = asked + '/' + merge
    const list = document.getElementById(merge ? 'law-merge-heading' : asked ? 'law-year-heading' : '')
    list?.scrollIntoView({ block: 'nearest', behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    if (!list && (!document.activeElement || document.activeElement === document.body)) document.getElementById('law-time-heading')?.focus({ preventScroll: true })
  }, [asked, merge])
  const choose = (extra) => navigate(timeline({ lawKind: kind === 'regs' ? 'Regulation' : null, ...extra }))
  if (wrong) return <RecordNotFound noun={wrong}><SiteLink to={timeline()}>See the whole timeline</SiteLink></RecordNotFound>
  const gone = data ? new Set(Object.values(held.down).flat().map(({ key }) => key)).size : 0
  return <>
    <section className="law-shelf">
      <LawHeading id="law-time-heading">The laws of BC, year by year</LawHeading>
      <p className="law-note">{kind === 'acts' ? <>{number(acts.length)} current Acts{data && <> and {number(gone)} dated repeals</>}. One square each, by the year in its chapter number. That isn’t the day it passed.</>
        : <>{data && <>{number(data.regs.length)} current regulations and {number(gone)} dated repeals. </>}Repeals before 2003 are mostly missing.</>}</p>
      <div className="law-map-bar">
        <Segmented compact ariaLabel="Kind of law" value={kind} options={[{ value: 'acts', label: 'Acts' }, { value: 'regs', label: 'Regulations' }]} onChange={(next) => navigate(timeline({ lawKind: next === 'regs' ? 'Regulation' : null, lawYear: asked }))} />
        <DirectoryFilter label="Highlight" value={area} onChange={setArea}><option value="">No area</option>{areas.map(({ i, name }) => <option key={i} value={String(i)}>{name}</option>)}</DirectoryFilter>
        <span className="law-key law-key--time">{[['now', 'Current'], kind === 'acts' && ['since', 'Since repealed'], ['gone', 'Repealed that year']].filter(Boolean).map(([is, label]) => <span key={is}><i data-is={is} />{label}</span>)}</span>
      </div>
      <div className="law-time" ref={box} style={{ minHeight: view?.height ?? 620 }}>
        {failed && <p role="alert">Couldn’t open the timeline. <button type="button" onClick={retry}>Try again</button></p>}
        {!failed && !view && <p role="status">Loading…</p>}
        {view && <>
          <svg width={width} height={view.height} aria-hidden="true">
            {view.bands.map(({ note, shade, label, lx, ly, end, ...area }) => <g key={note}><rect {...area} data-shade={shade || undefined}><title>{note}</title></rect>{label && <text x={lx} y={ly} textAnchor={end ? 'end' : undefined}>{label}</text>}</g>)}
            {view.words.map(({ x, y, text, big, end }) => <text key={text} x={x} y={y} data-big={big || undefined} textAnchor={end ? 'end' : undefined}>{text}</text>)}
            <Marks marks={view.marks} area={area === '' ? -1 : Number(area)} hot={hot} onPoint={setPoint} />
            {lines.map((d) => <path key={d} d={d} />)}
          </svg>
          {view.buttons.map(({ at: year, label, ...area }) => <button key={year} type="button" aria-pressed={at === year}
            aria-label={`${year === 'revision' ? (kind === 'acts' ? '1996 revision' : 'To 1996') : year}: ${count(held.up[year]?.length ?? 0, kind === 'acts' ? 'Act' : 'regulation')}, ${count(held.down[year]?.length ?? 0, 'repeal')}`}
            style={{ left: area.x, top: area.y, width: area.width, height: area.height }} onClick={() => choose({ lawYear: at === year ? null : year })}>{label}</button>)}
          {point && <div className="law-tip" aria-hidden="true" style={{ left: Math.max(0, Math.min(point.x + 16, width - 270)), top: point.y + (point.y > view.height - 110 ? -80 : 18) }}>{point.title}<small>{point.note}</small></div>}
        </>}
      </div>
    </section>
    {data && asked && <Year at={at} kind={kind} {...held} premiers={data.premiers} />}
    {chosen && <section className="law-shelf" aria-labelledby="law-merge-heading">
      <div className="law-between"><h2 id="law-merge-heading" tabIndex={-1}>{chosen[1].length} laws, then one</h2><SiteLink to={timeline()}>Clear</SiteLink></div>
      <div className="law-merge">
        <ul>{chosen[1].map(([key, title, , , , , date]) => <li key={key}><SiteLink to={lawLink(key)}>{title}<small>Repealed {formatDate(date)}</small></SiteLink></li>)}</ul>
        <svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true">{chosen[1].map(([key], i) => { const y = (i + 0.5) * 100 / chosen[1].length; return <path key={key} d={`M0 ${y}C20 ${y} 20 50 40 50`} vectorEffect="non-scaling-stroke" /> })}</svg>
        <SiteLink to={lawLink(chosen[0])}>{actByKey(chosen[0]).title}<small>{chapterOf(actByKey(chosen[0]))}</small></SiteLink>
      </div>
    </section>}
    {merges.length > 0 && kind === 'acts' && <section className="law-shelf">
      <h2>Several laws, then one</h2>
      <p className="law-note">Acts that repealed three or more others.</p>
      <ul className="law-cards">{merges.map(([key, rows]) => <li key={key}><SiteLink to={timeline({ lawMerge: key })} aria-current={key === merge ? 'true' : undefined}><b>{actByKey(key).title}</b><span>{rows.length} → 1</span></SiteLink></li>)}</ul>
    </section>}
  </>
}

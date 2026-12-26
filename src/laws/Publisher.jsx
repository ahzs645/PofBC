import { Disclosure } from '../site/Disclosure.jsx'
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { External } from './LawParts.jsx'
import { lawLink } from './links.js'
import { byKey, federalActs } from './laws.js'
import { displayTitle } from './directory.js'
import { actChoices } from './titleCorrections.js'
import { organizationTarget } from './organizations.js'
import { fold } from './fullText.js'
import { mapForFile } from './treatyMaps.js'

// The source data contains a small set of tokens, never HTML. Only the checked
// local law IDs are navigable. Unresolved publisher links keep their wording.
const styles = { term: 'strong', doc: 'em', em: 'em', desc: 'em', strong: 'strong', sup: 'sup', sub: 'sub', u: 'u', strike: 's' }
const spans = ['bracket', 'indent1', 'indent2', 'indent3', 'centertext', 'righttext', 'rightsmalltext']
const Here = createContext(null)

function Reference({ tag, target, section, children }) {
  const { selection } = useContext(Here)
  const to = tag === 'agency' ? organizationTarget(target) : lawLink(target, section)
  return <SiteLink data-spot={selection === tag + ':' + target || undefined} to={to}>{children}</SiteLink>
}

function FormLink({ children, line, target }) {
  const { law, site } = useContext(Here)
  const to = lawLink(law, target || site, { lawTab: 'sections', lawLine: String(line + 1) })
  return <SiteLink to={to}>{children}</SiteLink>
}

function NoteMark({ mark, note }) {
  const { showNote } = useContext(Here)
  return <sup><button type="button" className="law-note-mark" aria-label={'Read note ' + mark}
    aria-haspopup="dialog" onClick={() => showNote(note)}>{mark}</button></sup>
}

// Some older forms print an unsecured web address. Readers can copy the
// address without following (or making requests to) that site.
function PrintedAddress({ children, url }) {
  const [open, setOpen] = useState(false)
  return <span className="law-address">
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{children}</button>
    {open && <span>{url}</span>}
  </span>
}

function words(text, query) {
  if (text === '\n') return <br />
  if (!query) return text
  const term = fold(query)
  const lower = fold(text)
  const result = []
  let start = 0
  let at
  while ((at = lower.indexOf(term, start)) >= 0) {
    result.push(text.slice(start, at), <mark key={at}>{text.slice(at, at + term.length)}</mark>)
    start = at + term.length
  }
  return start ? [...result, text.slice(start)] : text
}

function inline(value, query, inCell = false) {
  if (typeof value === 'string') return words(value, query)
  return value.map((item, i) => {
    if (typeof item === 'string') return item === '\n' ? <br key={i} /> : words(item, query)
    const [tag, body, key] = item
    if (tag === 'figure') {
      const sheet = mapForFile(key)
      const label = item[3].trim()
      if (!sheet || (query && fold(label).includes(fold(query)))) {
        return <External key={i} href={key}><span className="law-figure">{words(label, query)}</span></External>
      }
      const area = sheet.context.endsWith(' Sound') && sheet.context
      const caption = [sheet.action, area || sheet.number].filter(Boolean).join(' · ')
      return <External key={i} href={key} aria-label={sheet.action + ' · ' + sheet.name}>{words(caption, query)}</External>
    }
    if (tag === 'grid') return inCell ? <Grid key={i} value={body} query={query} />
      : <TableBlock key={i} value={body} query={query} />
    if (tag === 'line') return <span key={i} role="separator" className="law-fraction-line" />
    if (tag === 'noteref') return <NoteMark key={i} mark={body} note={key} />
    const children = inline(body, query, inCell)
    if (spans.includes(tag)) return <span key={i} className={'law-' + tag}>{children}</span>
    if (tag === 'label') return <b key={i}>({children})</b>
    if (tag === 'stack') return <span key={i} className="law-stack-glyph">{children}</span>
    if (tag === 'address') return <PrintedAddress key={i} url={key}>{children}</PrintedAddress>
    if (tag === 'choices') return <SiteLink key={i} to={actChoices(key)}>{children}</SiteLink>
    if (tag === 'canada') return <External key={i} href={federalActs.get(key).source}>{children}</External>
    if (tag === 'provincial') return <External key={i} href={key.source} title={key.province}>{children}</External>
    if (tag === 'contentsref') return <SiteLink key={i} to={key} aria-label={item[3]}>{children}</SiteLink>
    if (tag === 'sectionref') {
      const title = displayTitle(byKey.get(key.law))
      return <SiteLink key={i} to={key} title={title} aria-label={body + ' · ' + title}>{children}</SiteLink>
    }
    if (tag === 'formref') return <FormLink key={i} line={key} target={item[3]}>{children}</FormLink>
    if (tag === 'formlink') {
      const to = lawLink(key, item[3], { lawTab: 'sections', ...(item[4] && { lawLine: String(item[4]) }) })
      return <SiteLink key={i} to={to}>{children}</SiteLink>
    }
    if (tag === 'law' || tag === 'agency') return <Reference key={i} tag={tag} target={key} section={item[3]}>{children}</Reference>
    const Element = styles[tag]
    return <Element key={i}>{tag === 'term' ? <>&quot;{children}&quot;</> : children}</Element>
  })
}

function Grid({ value, query, position }) {
  const { caption, headers, rows, ruled, centered } = value
  // Some forms use a single column for a page of prose. The printed blanks
  // can be wider than the phone even when the words themselves fit.
  const single = !ruled && !headers.length && rows.every(row => row.length === 1 && row[0][0] === 1)
  function lines(items, Cell) {
    const target = index => Cell === 'td' && position?.row === index + 1 ? position.cell : 0
    return items.map((row, index) => <tr key={index}>
      {row.map(([columns, lines, align, vertical, contents, nowrap, layout], i) =>
        <Cell key={i} colSpan={columns} rowSpan={lines} data-shade={layout?.shade}
          data-destination={target(index) === i + 1 || undefined} tabIndex={target(index) === i + 1 ? -1 : undefined}
          style={{ width: layout?.width, height: layout?.height, textAlign: align, verticalAlign: vertical,
            whiteSpace: nowrap ? 'nowrap' : undefined }}>
          {inline(contents, query, true)}
        </Cell>)}
    </tr>)
  }
  return <table className={ruled ? 'law-table law-table--ruled' : 'law-table'} data-centered={centered} data-single={single || undefined}>
    {caption.length > 0 && <caption>{inline(caption, query, true)}</caption>}
    {headers.length > 0 && <thead>{lines(headers, 'th')}</thead>}
    <tbody>{lines(rows, 'td')}</tbody>
  </table>
}

function TableBlock({ value, query, position }) {
  const box = useRef(null)
  const start = position && !position.row
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const el = box.current
    const measure = () => setWide(el.scrollWidth > el.clientWidth + 1)
    const observer = new ResizeObserver(measure)
    measure()
    observer.observe(el)
    observer.observe(el.firstElementChild)
    return () => observer.disconnect()
  }, [value])
  return <div className="law-table-block" data-table-start={start || undefined}
    tabIndex={start ? -1 : undefined} role={start ? 'group' : undefined} aria-label={start ? 'Table' : undefined}>
    {wide && <span className="law-note">Scroll sideways to see all columns.</span>}
    <div className="law-table-scroll" ref={box} role={wide ? 'region' : undefined}
      aria-label={wide ? 'Table' : undefined} tabIndex={wide ? 0 : undefined}>
      <Grid value={value} query={query} position={position} />
    </div>
  </div>
}

function Row({ row, query, selected, destination, position }) {
  const [depth, number, value, note] = row
  if (note === 'table') return <TableBlock value={value} query={query} position={position} />
  const nested = Array.isArray(value) && value.some(item => item[0] === 'grid')
  const Element = nested ? 'div' : note === 'formtitle' ? 'h4' : 'p'
  const editorial = ['editorialnote', 'submarginalnote', 'hnote'].includes(note)
  return <Element className={note ? (editorial ? 'law-editorial ' : '') + 'law-' + note : undefined}
    data-destination={destination || undefined} tabIndex={destination ? -1 : undefined}
    style={{ paddingInlineStart: Math.min(5, Math.max(depth - 1, 0)) + 'em' }}>
    {number && <b>{selected ? <mark>{printedLabel(number)}</mark> : printedLabel(number)} </b>}
    {inline(value, query)}
  </Element>
}

const destination = '[data-destination], [data-spot], [data-table-start]'

function Text({ blocks, query, paragraph, line, selection, position }) {
  const box = useRef(null)
  const id = useId()
  const [long, setLong] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [found, setFound] = useState(false)
  useEffect(() => {
    const area = box.current
    if (expanded) return
    const measure = () => setLong(area.scrollHeight > area.clientHeight + 1)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(area)
    return () => observer.disconnect()
  }, [blocks, expanded])
  const term = !paragraph && query.trim().length >= 2 ? query.trim() : ''
  useEffect(() => {
    const area = box.current
    const match = area.querySelector('mark')
    const target = match || area.querySelector(destination)
    setFound(Boolean(match))
    if (!target) {
      area.scrollTop = 0
      return
    }
    const position = target.getBoundingClientRect()
    area.scrollTop += position.top - area.getBoundingClientRect().top - area.clientHeight / 4
    const table = target.closest('.law-table-scroll')
    if (table) table.scrollLeft += position.left - table.getBoundingClientRect().left - table.clientWidth / 4
  }, [blocks, term, paragraph?.index, expanded, line, selection, position?.block, position?.row, position?.cell])
  useEffect(() => {
    const area = box.current
    const title = area.querySelector(destination)
    if (!title) return
    const frame = requestAnimationFrame(() => {
      title.focus({ preventScroll: true })
      if (area.scrollHeight > area.clientHeight + 1) {
        area.scrollTop += title.getBoundingClientRect().top - area.getBoundingClientRect().top - 8
        area.scrollIntoView({ block: 'center', inline: 'nearest' })
      } else title.scrollIntoView({ block: 'start', inline: 'nearest' })
    })
    return () => cancelAnimationFrame(frame)
  }, [blocks, line, selection, position?.block, position?.row, position?.cell])
  const reveal = () => {
    const match = box.current.querySelector('mark')
    if (!match) return
    match.tabIndex = -1
    match.focus({ preventScroll: true })
    match.scrollIntoView({ block: 'center' })
  }
  return <>
    {paragraph?.index === -1 && <p className="law-note" role="status">Couldn’t locate {paragraph.label} in this section.</p>}
    {found && <button className="law-length law-reveal" type="button" onClick={reveal}>
      {paragraph ? 'Go to ' + paragraph.label : 'Show first match'} ↓
    </button>}
    {(long || expanded) && <button className="law-length" type="button" aria-controls={id} aria-expanded={expanded}
      onClick={() => setExpanded(!expanded)}>{expanded ? 'Collapse section ↑' : 'Expand section ↓'}</button>}
    <div id={id} className={'law-reading law-primary' + (expanded ? ' law-expanded' : '')} ref={box}
      data-focused={line && position ? true : undefined} role="region" aria-label="Section text" tabIndex={0}>
      {blocks.map((row, i) => <Row key={i} row={row} query={term} selected={paragraph?.index === i}
        position={position?.block === i + 1 ? position : null}
        destination={position ? position.block === i + 1 :
          ['formtitle', 'editorialnote', 'centertext'].includes(row[3]) && String(i + 1) === line} />)}
    </div>
  </>
}

const printedLabel = number => number.startsWith('(') ? number : '(' + number + ')'

const limits = {
  table: 'The table or formula is easier to read in the full document.',
  image: 'This section includes an illustration.',
  layout: 'The layout matters for this section.',
  number: 'The numbering varies here.',
  duplicate: 'This number appears more than once.',
  changed: 'The numbering has changed.',
  format: 'This part needs its full layout.',
  empty: 'This part has no separate text.'
}

function TableNote({ note, dismiss }) {
  const box = useRef(null)
  const title = useId()
  useEffect(() => { box.current.showModal() }, [])
  return <dialog className="law-table-note" ref={box} aria-labelledby={title} onClose={dismiss}
    onClick={event => { if (event.target === event.currentTarget) box.current.close() }}>
    <div>
      <div className="law-row">
        <h4 id={title}>Table note</h4>
        <button type="button" onClick={() => box.current.close()}>Close</button>
      </div>
      <div className="law-reading">{inline(note, '')}</div>
    </div>
  </dialog>
}

export function Publisher({ entry, query, href, paragraph, law, site, line, selection, position }) {
  const [note, showNote] = useState(null)
  const content = entry[1]
  if (!Array.isArray(content)) return <p className="law-note">{limits[content]} {href && <External href={href}>Read in full</External>}</p>
  return <>
    {containsFigure(content) && <p className="law-note">Linked images and documents open online.</p>}
    <Here.Provider value={{ law, site, selection, showNote }}>
      {note && <TableNote note={note} dismiss={() => showNote(null)} />}
      <Text blocks={content} query={query} paragraph={paragraph} line={line} selection={selection} position={position} />
    </Here.Provider>
  </>
}

function containsFigure(value) {
  if (typeof value !== 'object' || !value) return false
  if (Array.isArray(value)) return value[0] === 'figure' || value.some(containsFigure)
  return containsFigure(value.rows) || containsFigure(value.headers) || containsFigure(value.caption)
}

export function Supplement({ label, children }) {
  return <Disclosure className="law-supplement" summary={label}>{() => children}</Disclosure>
}

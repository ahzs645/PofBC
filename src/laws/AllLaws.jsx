// Every law by title. An Act holds its regulations, and what is no longer in force stays behind a switch.
import { useDeferredValue, useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { DirectoryFilter, DirectoryStatus, ShowMore, useOpenGroups, useShowMore } from '../site/ui/Directory.jsx'
import { Checkbox } from '../site/ui/Checkbox.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { formatDate } from '../site/dates.js'
import { useAsset } from './LawParts.jsx'
import { lawAsset } from './lawAssets.js'
import { acts, areaById, areas, chapterOf, count, counts } from './lawIndex.js'
import { LawHeading } from './LawPieces.jsx'
import { LawTools } from './LawTools.jsx'
import { lawLink } from './links.js'

const fold = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f’'.]/g, '').toLowerCase()

/** The rows of the list: Acts with the regulations that match, or regulations and old laws alone. */
export function lawRows(names, { term = '', kind = 'All', area = null, old = false }) {
  const words = fold(term).replace(/\bbc reg(ulation)?\b/g, ' ').split(/[^a-z0-9/]+/).filter(Boolean)
  const held = (...texts) => { const text = fold(texts.join(' ')); return words.every((word) => text.includes(word)) }
  const under = new Map(), rows = []
  names.regs.forEach(([key, title, printed, parent, , , orphan]) => {
    if (area && acts[parent]?.area !== area.i) return
    const reg = { key, title, note: 'B.C. Reg. ' + printed, parent: acts[parent], orphan }
    if (kind === 'Regulation' || !acts[parent]) { if (kind !== 'Act' && held(title, printed)) rows.push({ ...reg, note: [reg.note, acts[parent]?.title ?? orphan].filter(Boolean).join(' · ') }) }
    else under.set(parent, [...under.get(parent) ?? [], { ...reg, hit: held(title, printed) }])
  })
  if (kind !== 'Regulation') for (const act of acts) {
    if (area && act.area !== area.i) continue
    const own = under.get(act.i) ?? []
    const hits = words.length && kind === 'All' ? own.filter((reg) => reg.hit) : []
    const mine = held(act.title, act.year, act.chapter)
    if (mine || hits.length) rows.push({ key: act.key, title: act.title, note: chapterOf(act), regs: kind === 'All' ? (mine ? own : hits) : [], some: !mine })
  }
  if (old && !area) for (const [key, title, law, year, chapter, status, date] of names.gone) {
    if (kind !== 'All' && (law === 1) !== (kind === 'Regulation')) continue
    if (held(title, chapter, year)) rows.push({ key, title, old: true, note: [law ? 'B.C. Reg. ' + chapter : year ? year + ', chapter ' + chapter : 'Act', [status, date && formatDate(date)].filter(Boolean).join(' ')].join(' · ') })
  }
  return rows.sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true }) || Boolean(a.old) - Boolean(b.old))
}

export function AllLaws() {
  const { data, failed, retry } = useAsset(lawAsset('law-names.json.gz'))
  const [query, setQuery] = useAddressText('lawQuery')
  const [type, setType] = useAddressText('lawKind')
  const [where, setWhere] = useAddressText('lawArea')
  const [past, setPast] = useAddressText('lawOld')
  const open = useOpenGroups()
  const term = useDeferredValue(query.trim())
  const kind = ['Act', 'Regulation'].includes(type) ? type : 'All'
  const area = areaById(where)
  const { rows, only } = useMemo(() => {
    if (!data) return { rows: [] }
    const now = lawRows(data, { term, kind, area, old: past === '1' })
    if (now.length || !term || area) return { rows: now }
    // A search that only an old law answers shows it without the switch.
    const old = lawRows(data, { term, kind, old: true })
    return { rows: old, only: old.length > 0 }
  }, [data, term, kind, area, past])
  const page = useShowMore(rows)
  const set = (change) => (next) => { page.reset(); change(next) }
  const clear = query || kind !== 'All' || area || past ? () => { page.reset(); setQuery(''); setType(''); setWhere(''); setPast('') } : undefined
  const regs = rows.reduce((sum, row) => sum + (row.regs?.length ?? 0), 0)
  return <>
    <LawTools tab="laws" label="Search by title or number" value={query} onChange={set(setQuery)}>
      <DirectoryFilter label="Show" value={kind} onChange={(next) => set(setType)(next === 'All' ? '' : next)}>
        <option value="All">Acts and regulations</option><option value="Act">Acts</option><option value="Regulation">Regulations</option>
      </DirectoryFilter>
      <DirectoryFilter label="Area" value={area?.id ?? ''} onChange={set(setWhere)}>
        <option value="">Every area</option>{areas.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </DirectoryFilter>
      <label className="law-check"><Checkbox checked={past === '1' && !area} disabled={Boolean(area)} onChange={(next) => set(setPast)(next ? '1' : '')} />Show repealed and past laws</label>
    </LawTools>
    <DirectoryStatus count={data ? count(rows.length, kind === 'Regulation' ? 'regulation' : kind === 'Act' ? 'Act' : 'law') + (regs ? ` with ${count(regs, 'regulation')} under them` : '') + (only ? ' · no longer in force' : '') : failed ? 'Laws unavailable' : 'Opening the list…'} onClear={clear}>
      {term.length > 1 && <SiteLink className="law-wording" to={{ view: 'laws', lawQuery: term }}>Search sections too</SiteLink>}
    </DirectoryStatus>
    <section className="law-shelf">
      <LawHeading>All laws</LawHeading>
      <p className="law-note">{count(acts.length, 'current Act')}, {count(counts.regulations, 'regulation')} and {count(counts.gone, 'past law')}. Repealed laws are only the ones the source still lists.</p>
      {failed && <p role="alert">Couldn’t open the list. <button type="button" onClick={retry}>Try again</button></p>}
      {data && !rows.length && <div className="law-empty"><h2>No matches</h2><p>Try fewer words{term ? <>, or <SiteLink to={{ view: 'laws', lawQuery: term }}>search sections too</SiteLink></> : ''}.</p></div>}
      <ul className="law-lines law-nested" ref={page.list}>{page.shown.map(({ key, title, note, regs: own, some, old }) => {
        const shown = own?.length > 0 && (open.isOpen(key) || (some && own.length <= 8))
        return <li key={key} className="law-line" data-old={old || undefined}>
          <SiteLink to={lawLink(key)}><span>{title}</span><small>{note}</small></SiteLink>
          {own?.length > 0 && <button type="button" aria-expanded={shown} aria-label={`${count(own.length, 'regulation')} under the ${title}`} onClick={() => open.toggle(key)}>{count(own.length, 'regulation')}</button>}
          {shown && <ul className="law-lines">{own.map((reg) => <li key={reg.key} className="law-line"><SiteLink to={lawLink(reg.key)}><span>{reg.title}</span><small>{reg.note}</small></SiteLink></li>)}</ul>}
        </li>
      })}</ul>
      <ShowMore page={page} noun="laws" />
    </section>
  </>
}

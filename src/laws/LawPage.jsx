// One law: what it rests on, what is made under it, what is inside, which laws name it and what the
// rest of the site holds about it. The same page serves an Act and a regulation. Reading a section, and
// every mention section by section, is the reader's (LawReader.jsx).
import { lazy, useEffect, useMemo, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { Disclosure } from '../site/Disclosure.jsx'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { datesInText, formatDate } from '../site/dates.js'
import { CopyLaw, External, Legal, useAsset } from './LawParts.jsx'
import { lawAsset } from './lawAssets.js'
import { actByKey, areaLink, areas, chapterOf, count, dates, number, portfolioByCode, situationLink } from './lawIndex.js'
import { pageFile, siteLabel } from './lawPages.js'
import { ACROSS, BODIES, SITUATIONS, STORIES, storyLink, storyOf } from './lawSituations.js'
import { Few, LawHeading, LawRow } from './LawPieces.jsx'
import { governmentLink, lawLink, portfolioLink } from './links.js'

const LawReader = lazy(() => import('./LawReader.jsx').then(({ LawReader: Reader }) => ({ default: Reader })))
const read = (key, site) => lawLink(key, site, { lawTab: 'sections' })
const plain = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f’']/g, '').toLowerCase()
const listed = (items) => items.flatMap((item, i) => i ? [i === items.length - 1 ? ' and ' : ', ', item] : [item])

const Block = ({ id, title, note, children }) => <section className="law-shelf law-part" id={id} aria-labelledby={id + '-heading'}>
  <h2 id={id + '-heading'} tabIndex={-1}>{title}</h2>
  {note && <p className="law-note">{note}</p>}
  {children}
</section>

/** Moves to a part of the page, and the keyboard with it. */
const goTo = (id) => (event) => {
  event.preventDefault()
  const part = document.getElementById(id)
  part?.scrollIntoView({ block: 'start', behavior: globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  part?.querySelector('h2')?.focus({ preventScroll: true })
}

function Rests({ law, act, page }) {
  const general = act ? page.names.map(([key]) => key).filter((key) => ACROSS.some(([other]) => other === key)) : []
  return <Block id="law-rests" title="What it rests on">
    <dl className="law-rests">
      <dt>Constitution</dt>
      <dd>{page.constitution.length ? <>Names {listed(page.constitution.map(([label, sites]) => <span key={label}>{label} ({listed(sites.map(([site, name]) =>
        <SiteLink key={site} to={read(law, site)}>{siteLabel(site, name)}</SiteLink>))})</span>))}.</> : 'Not named here. Every law still has to fit within it.'}</dd>
      {page.federal.length > 0 && <><dt>Federal Acts it names</dt>
        <dd><Few className="law-inline" items={page.federal} first={5} noun="federal Acts">{([title, href]) => <li key={title}><External href={href}>{title}</External></li>}</Few></dd></>}
      {general.length > 0 && <><dt>General laws it names</dt><dd>{listed(general.map((key) => <SiteLink key={key} to={lawLink(key)}>{actByKey(key).title}</SiteLink>))}</dd></>}
      {act && <><dt>Who runs it</dt>
        <dd>{page.offices.length ? <>
          <ul className="law-runs">{page.offices.map(([code, scopes]) => {
            const portfolio = portfolioByCode(code)
            return <li key={code}>
              <SiteLink to={governmentLink(portfolio.node)}>{portfolio.title}</SiteLink>{' · '}<SiteLink to={portfolioLink(code)}>all its Acts</SiteLink>
              {scopes.length > 0 && <Disclosure summary="For part of the Act">{scopes.map((scope) => <p key={scope}>{datesInText(scope)}</p>)}</Disclosure>}
            </li>
          })}</ul>
          <span className="law-note">On {formatDate(dates.offices)}{page.index && <> · <SiteLink to={lawLink(law, null, { lawTab: 'records' })}>Earlier ministers</SiteLink></>}</span>
        </> : 'No ministry is listed for it.'}</dd></>}
    </dl>
  </Block>
}

const changed = { 'title-change': 'Renamed', 'revised-as': 'Revised', 'repealed-by': 'Repealed' }
function Changed({ law, act, page }) {
  if (!act && !page.earlier.length) return null
  return <Block id="law-changed" title="How it changed">
    <ol className="law-past">
      {page.earlier.map(([key, title, year, kind, date]) => <li key={key}><SiteLink to={lawLink(key)}>{title}</SiteLink>
        <span className="law-note">{[year === 1996 ? '1996 revision' : year ? 'Chapter year ' + year : '', changed[kind] + (date ? ' ' + formatDate(date) : '')].filter(Boolean).join(' · ')}</span></li>)}
      <li data-now=""><b>{act?.title ?? page.title}</b><span className="law-note">{act ? chapterOf(act) : 'B.C. Reg. ' + page.reg} · {page.flag || 'Current'}</span></li>
    </ol>
    <p className="law-note">{act?.year === 1996 ? 'In 1996 BC reissued its general laws with new chapter numbers. The rules here may be much older.'
      : act?.year > 0 && 'The year is part of its chapter number, not the day it passed. Sections can come into force later.'} Changes to single sections aren’t held.</p>
    {(page.earlier.length > 0 || page.old) && <p><SiteLink to={lawLink(law, null, { lawTab: 'references' })}>Dates and notices →</SiteLink></p>}
    {page.old && <Disclosure summary={count(page.old.length, 'repealed regulation')}>
      <Few items={page.old} first={20} noun="repealed regulations">{([key, title, printed, date]) => <LawRow key={key} to={lawLink(key)} title={title} note={`B.C. Reg. ${printed} · ${formatDate(date)}`} />}</Few>
    </Disclosure>}
  </Block>
}

/** Sections on the left, the regulations they allow on the right, and a line for each power. */
function Powers({ law, rows, titles, headings }) {
  const box = useRef(null)
  const [lines, setLines] = useState([])
  const [on, setOn] = useState('')
  const sites = [...new Set(rows.flatMap(([, own]) => own.length ? own : ['']))].sort((a, b) => (headings.get(a)?.at ?? 1e6) - (headings.get(b)?.at ?? 1e6))
  useEffect(() => {
    const draw = () => {
      const frame = box.current?.getBoundingClientRect()
      if (!frame?.width) return
      const spots = new Map([...box.current.querySelectorAll('[data-end]')].map((node) => [node.dataset.end, node.getBoundingClientRect()]))
      setLines(rows.flatMap(([reg, own]) => (own.length ? own : ['']).map((site) => {
        const a = spots.get('s' + site), b = spots.get('r' + reg)
        const x1 = a.right - frame.left, y1 = a.top + a.height / 2 - frame.top, x2 = b.left - frame.left, y2 = b.top + b.height / 2 - frame.top, mid = (x1 + x2) / 2
        return { from: 's' + site, to: 'r' + reg, d: `M${x1} ${y1}C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}` }
      })))
    }
    draw()
    const watch = new ResizeObserver(draw)
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [rows])
  const lit = new Set(lines.filter(({ from, to }) => on && (from === on || to === on)).flatMap(({ from, to }) => [from, to]))
  const light = (event) => setOn(event.target.closest('[data-end]')?.dataset.end ?? '')
  return <div className="law-powers" ref={box} data-many={lines.length > 24 || undefined} onPointerOver={light} onPointerLeave={() => setOn('')} onFocus={light} onBlur={() => setOn('')}>
    <svg aria-hidden="true">{[...lines].sort((a, b) => (a.from === on || a.to === on) - (b.from === on || b.to === on)).map(({ from, to, d }) =>
      <path key={from + to} d={d} data-on={on && (from === on || to === on) ? '' : undefined} />)}</svg>
    <ul aria-label="Sections that give the power">{sites.map((site) => <li key={site}>{site
      ? <SiteLink to={read(law, site)} data-end={'s' + site} data-on={lit.has('s' + site) ? '' : undefined}>{siteLabel(site, headings.get(site)?.label)}<small>{headings.get(site)?.heading}</small></SiteLink>
      : <span data-end="s" data-on={lit.has('s') ? '' : undefined}>Section not recorded</span>}</li>)}</ul>
    <ul aria-label="Regulations">{rows.map(([reg, , other, forms]) => <li key={reg}><SiteLink to={lawLink(reg)} data-end={'r' + reg} data-on={lit.has('r' + reg) ? '' : undefined}>
      {titles[reg][0]}<small>{['B.C. Reg. ' + titles[reg][1], forms > 0 && count(forms, 'form'), other && (other === -1 ? 'filed elsewhere' : 'filed under the ' + actByKey(other).title)].filter(Boolean).join(' · ')}</small></SiteLink></li>)}</ul>
  </div>
}

function Made({ law, act, page, titles, headings }) {
  const [open, setOpen] = useState(false)
  const rows = useMemo(() => {
    const at = (site) => headings.get(site)?.at ?? 1e6
    return page.regs.map(([key, sites, ...rest]) => [key, [...sites].sort((a, b) => at(a) - at(b)), ...rest])
      .sort((a, b) => (a[1].length ? at(a[1][0]) : 1e7) - (b[1].length ? at(b[1][0]) : 1e7) || titles[a[0]][0].localeCompare(titles[b[0]][0]))
  }, [page, titles, headings])
  const shown = useMemo(() => open || rows.length <= 14 ? rows : rows.slice(0, 12), [open, rows])
  if (!rows.length) return <Block id="law-made" title="Made under it"><p>No current regulation is filed under this Act.</p></Block>
  const under = (sites) => sites.length ? 'Under ' + sites.slice(0, 3).map((site) => siteLabel(site, headings.get(site)?.label)).join(', ') + (sites.length > 3 ? ' and ' + (sites.length - 3) + ' more' : '') : 'Section not recorded'
  return <Block id="law-made" title="Made under it" note={`${count(act.regs, 'current regulation')}, with the sections each one’s own note names.`}>
    <Powers law={law} rows={shown} titles={titles} headings={headings} />
    <ul className="law-lines law-powers-list">{shown.map(([key, sites]) => <LawRow key={key} to={lawLink(key)} title={titles[key][0]} note={'B.C. Reg. ' + titles[key][1] + ' · ' + under(sites)} />)}</ul>
    {shown.length < rows.length && <p className="law-rest"><button type="button" className="button button--ghost" onClick={() => setOpen(true)}>Show all {rows.length} regulations</button></p>}
  </Block>
}

const SectionLine = ({ law, row: [site, heading, , mentions, label] }) => <li><SiteLink to={read(law, site)}>
  <span>{siteLabel(site, label)}</span><b>{heading || 'No heading'}</b>{mentions > 0 && <small>{count(mentions, 'mention')}</small>}
</SiteLink></li>

function Inside({ law, act, page }) {
  const [filter, setFilter] = useState('')
  const { rows, parts } = page
  const most = Math.max(0, ...rows.map((row) => row[3]))
  const top = [...rows].filter((row) => row[3]).sort((a, b) => b[3] - a[3]).slice(0, 4)
  const looking = plain(filter).trim()
  const found = looking ? rows.filter(([site, heading, , , label]) => plain(siteLabel(site, label) + ' ' + heading).includes(looking)) : null
  const grouped = parts.length > 1 && rows.length > 30
  if (!rows.length) return <Block id="law-inside" title={act ? 'Inside the Act' : 'Inside the regulation'}><p>It has no numbered sections. <SiteLink to={lawLink(law, null, { lawTab: 'sections' })}>What is held</SiteLink></p></Block>
  return <Block id="law-inside" title={act ? 'Inside the Act' : 'Inside the regulation'} note={most > 1 ? 'Sections in order. A taller bar means more sections of other laws point to it.' : ''}>
    {most > 1 && <>
      <svg className="law-spark" viewBox={`0 0 ${rows.length} 60`} preserveAspectRatio="none" aria-hidden="true">
        <rect className="law-spark__base" x="0" y="58" width={rows.length} height="2" />
        {rows.map((row, i) => row[3] > 0 && <rect key={i} x={i + 0.08} y={58 - 54 * Math.sqrt(row[3] / most)} width={Math.max(0.84, rows.length / 500)} height={54 * Math.sqrt(row[3] / most)} />)}
      </svg>
      <p className="law-note">Most pointed to: {listed(top.map(([site, heading, , mentions, label]) => <SiteLink key={site} to={read(law, site)}>{siteLabel(site, label)} {heading} ({mentions})</SiteLink>))}</p>
    </>}
    {rows.length > 12 && <input type="search" className="directory-tools__search law-inside-search" aria-label="Filter sections by number or heading" placeholder={`Filter ${count(rows.length, 'section')}`} value={filter} onChange={(event) => setFilter(event.target.value)} />}
    {found ? <><p className="law-note" role="status">{count(found.length, 'section')}</p><ul className="law-sections">{found.slice(0, 80).map((row) => <SectionLine key={row[0]} law={law} row={row} />)}</ul></>
      : grouped ? parts.map((part, i) => {
        const own = rows.filter((row) => row[2] === i)
        return <Disclosure key={part + i} className="law-more-part" summary={<>{part || (i ? 'Other sections' : 'Opening sections')} <span className="law-note">{count(own.length, 'section')}</span></>}>
          {() => <ul className="law-sections">{own.map((row) => <SectionLine key={row[0]} law={law} row={row} />)}</ul>}</Disclosure>
      }) : <Few className="law-sections" items={rows} first={40} noun="sections">{(row) => <SectionLine key={row[0]} law={law} row={row} />}</Few>}
  </Block>
}

const Bars = ({ id, title, rows, titles, note }) => {
  const most = Math.max(1, ...rows.map((row) => row[1]))
  return <Block id={id} title={title} note={rows.length ? note : 'None recorded.'}>
    {rows.length > 0 && <Few className="law-bars" items={rows} first={7} noun="laws">{([key, sections]) => <li key={key}><SiteLink to={lawLink(key)}>
      <span>{actByKey(key)?.title ?? titles[key][0]}</span><i aria-hidden="true"><u style={{ width: 100 * sections / most + '%' }} /></i><small>{number(sections)}<span className="law-hidden"> {sections === 1 ? 'section' : 'sections'}</span></small>
    </SiteLink></li>}</Few>}
  </Block>
}

function Elsewhere({ law, page }) {
  const asked = [...SITUATIONS.filter(({ main }) => main.some(([key]) => key === law)).map(({ id, title }) => [id, title]),
    ...BODIES.filter(({ act }) => act === law).map(({ id, name }) => [id, name])]
  const stories = STORIES.filter((story) => story.act === law && story.law !== law)
  const rows = [
    ...asked.map(([id, title]) => ['What governs this?', title, situationLink(id), '']),
    ...stories.map((story) => ['Stories', story.title, storyLink(story.law), story.question]),
    ...page.records ?? []
  ]
  const groups = [...new Set(rows.map(([group]) => group))]
  if (!rows.length && !page.forms) return null
  return <Block id="law-elsewhere" title="Connected to">
    <div className="law-groups">
      {groups.map((group) => <div key={group}><h3>{group}</h3>
        <Few items={rows.filter(([other]) => other === group)} first={6} noun={group.toLowerCase()}>{([, title, to, note]) => <LawRow key={title + note} to={to} title={title} note={note} />}</Few></div>)}
      {page.forms && <div><h3>Forms</h3><Few items={page.forms} first={6} noun="forms">{([code, name, key, site, line]) =>
        <LawRow key={[key, site, line, code].join()} to={lawLink(key, site, { lawTab: 'sections', lawLine: line || null })} title={name || 'Form ' + code} note={name && code ? 'Form ' + code : ''} />}</Few></div>}
    </div>
  </Block>
}

const Under = ({ page }) => <Block id="law-under" title="Made under">
  {page.under.length ? page.under.map(([key, sites]) => <div key={key} className="law-under">
    <h3><SiteLink to={lawLink(key)}>{actByKey(key).title}</SiteLink></h3>
    {sites.length ? <Few className="law-sections" items={sites} first={8} noun="sections">{([site, heading, label]) => <SectionLine key={site} law={key} row={[site, heading, 0, 0, label]} />}</Few>
      : <p className="law-note">Section not recorded</p>}
  </div>)
    : <p>{page.orphan ? `The ${page.orphan}, which is no longer a current BC Act.` : 'No parent Act is recorded.'}</p>}
</Block>

function Law({ law, page, titles }) {
  const act = actByKey(law)
  const name = act?.title ?? page.title
  usePageTitle(name)
  const headings = useMemo(() => new Map(page.rows.map(([site, heading, , , label], at) => [site, { heading, label, at }])), [page])
  const parent = act ?? actByKey(page.under?.[0]?.[0])
  const story = storyOf(law)
  const across = ACROSS.find(([key]) => key === law)
  const facts = act ? [[page.rows.length, 'section', 'law-inside'], [act.regs, 'regulation under it', 'law-made', 'regulations under it'], [act.named, 'law names it', 'law-named', 'laws name it'], page.forms && [page.forms.length, 'form', 'law-elsewhere']]
    : [[page.rows.length, 'section', 'law-inside'], [page.names.length, 'Act it names', 'law-names', 'Acts it names'], page.forms && [page.forms.length, 'form', 'law-elsewhere']]
  return <>
    <article className="law-document law-front">
      <nav className="law-crumbs" aria-label="Where this law sits">
        <SiteLink to={{ view: 'laws' }}>Laws</SiteLink>
        {parent && <><span aria-hidden="true">›</span><SiteLink to={areaLink(areas[parent.area])}>{areas[parent.area].name}</SiteLink></>}
        {!act && parent && <><span aria-hidden="true">›</span><SiteLink to={lawLink(parent.key)}>{parent.title}</SiteLink></>}
        <CopyLaw />
      </nav>
      <div className="law-heading">
        <LawHeading>{name}</LawHeading>
        <p>{[act ? chapterOf(act) : 'Regulation · B.C. Reg. ' + page.reg, act && page.offices.slice(0, 2).map(([code]) => portfolioByCode(code).title).join(', '), page.flag].filter(Boolean).join(' · ')}</p>
      </div>
      {across ? <p className="law-quote">“{across[2][0].toUpperCase() + across[2].slice(1)}…” <SiteLink to={read(law, 'body:' + across[1])}>Section {across[1]}</SiteLink></p>
        : page.prevails && <p className="law-quote">It says it prevails over conflicting laws in some cases. <SiteLink to={read(law, page.prevails)}>Section {page.prevails.slice(5)}</SiteLink></p>}
      <ul className="law-facts">{facts.filter(Boolean).map(([value, one, id, more = one + 's']) => <li key={id + one}><a href={'#' + id} onClick={goTo(id)}><b>{number(value)}</b> <span>{value === 1 ? one : more}</span></a></li>)}</ul>
      <p className="law-row">
        <SiteLink className="law-button" to={lawLink(law, null, { lawTab: 'sections' })}>Read the {act ? 'Act' : 'regulation'}</SiteLink>
        {story && <SiteLink to={storyLink(law)}>Story: {story.question}</SiteLink>}
      </p>
    </article>
    {act ? <div className="law-two"><Rests law={law} act={act} page={page} /><Changed law={law} act={act} page={page} /></div> : <Under page={page} />}
    {act && <Made law={law} act={act} page={page} titles={titles} headings={headings} />}
    <Elsewhere law={law} page={page} />
    <Inside law={law} act={act} page={page} />
    <div className={act ? 'law-two' : undefined}>
      <Bars id="law-names" title={act ? 'Laws it names' : 'Acts it names'} rows={page.names} titles={titles} note="How many of its sections name each one." />
      {act && <Bars id="law-named" title="Laws that name it" rows={page.namedBy} titles={titles} note="How many of their sections do. Naming a law isn’t the same as depending on it." />}
    </div>
    {!act && (page.constitution.length > 0 || page.federal.length > 0) && <Rests law={law} page={page} />}
    {!act && <Changed law={law} page={page} />}
    <p className="law-shelf law-all-mentions"><SiteLink to={lawLink(law, null, { lawTab: 'references' })}>Every mention, section by section →</SiteLink></p>
  </>
}

export function LawPage({ lawKey, params }) {
  const { data, failed, retry } = useAsset(lawAsset(pageFile(lawKey)))
  const held = data?.laws[lawKey]
  const law = held?.same ?? lawKey
  const second = useAsset(held?.same ? lawAsset(pageFile(law)) : null)
  const file = held?.same ? second.data : data
  const page = file?.laws[law]
  // Titles come with the page, or from the index while it is on its way. The reader names its own.
  usePageTitle(page && page.old !== true ? null : data && !held ? 'Record not found' : held?.old === true ? null : actByKey(law)?.title ?? '')
  if (failed || second.failed) return <p className="law-loading" role="alert">Couldn’t open this law. <button type="button" onClick={failed ? retry : second.retry}>Try again</button></p>
  if (data && !held) return <RecordNotFound noun="Law"><SiteLink to={{ view: 'laws', lawScope: 'laws' }}>Browse all laws</SiteLink></RecordNotFound>
  if (page?.old === true) return <LawReader route={{ page: 'read', key: law }} params={params} />
  if (!page) return <article className="law-document law-front" aria-busy="true"><div className="law-heading"><h2>{actByKey(law)?.title ?? 'Opening the law…'}</h2><p role="status">Loading…</p></div></article>
  return <><Law law={law} page={page} titles={file.titles} /><Legal /></>
}

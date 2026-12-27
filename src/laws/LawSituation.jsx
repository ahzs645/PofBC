// What governs an everyday situation, or a public body: a stack of law from the Constitution down to the
// reader. Pointing at a law lights the others in the stack that it names or that name it.
import { useMemo, useState } from 'react'
import { SiteLink, useNavigate } from '../site/navigation.jsx'
import { usePageTitle } from '../site/pageTitle.js'
import { RecordNotFound } from '../site/RecordNotFound.jsx'
import { Select } from '../site/ui/Select.jsx'
import { DirectoryFilter } from '../site/ui/Directory.jsx'
import { useAsset } from './LawParts.jsx'
import { lawAsset } from './lawAssets.js'
import { actByKey, count, portfolioByCode, situationLink } from './lawIndex.js'
import { siteLabel } from './lawPages.js'
import { ACROSS, BODIES, PLACES, SITUATIONS, SITUATION_NOTE } from './lawSituations.js'
import { LawHeading } from './LawPieces.jsx'
import { governmentLink, lawLink, portfolioLink } from './links.js'

const groups = [...new Set(SITUATIONS.map(({ group }) => group))]
const read = (key, site) => lawLink(key, site, { lawTab: 'sections' })
const relatedLink = (node) => ({ view: 'government', mode: 'related', node })

export const Situations = () => <section className="law-shelf">
  <div className="law-heading"><LawHeading>What governs this?</LawHeading><p>{SITUATION_NOTE}</p></div>
  <div className="law-groups law-starts">
    {groups.map((group) => <div key={group}><h3>{group}</h3><ul className="law-lines">{SITUATIONS.filter((item) => item.group === group).map(({ id, title }) =>
      <li key={id} className="law-line"><SiteLink to={situationLink(id)}><span>{title}</span></SiteLink></li>)}</ul></div>)}
    <div><h3>A public body</h3><ul className="law-lines">{BODIES.map(({ id, name }) => <li key={id} className="law-line"><SiteLink to={situationLink(id)}><span>{name}</span></SiteLink></li>)}</ul></div>
  </div>
</section>

const Rail = ({ id }) => {
  const navigate = useNavigate()
  const item = (key, title) => <li key={key}><SiteLink to={situationLink(key)} aria-current={key === id ? 'page' : undefined}>{title}</SiteLink></li>
  return <nav className="law-shelf law-rail" aria-label="What governs this?">
    <h2><SiteLink to={{ view: 'laws', lawScope: 'situations' }}>What governs…</SiteLink></h2>
    <Select aria-label="Situation" value={id} onChange={(next) => navigate(situationLink(next))}>
      {groups.map((group) => <optgroup key={group} label={group}>{SITUATIONS.filter((one) => one.group === group).map((one) => <option key={one.id} value={one.id}>{one.title}</option>)}</optgroup>)}
      <optgroup label="A public body">{BODIES.map((body) => <option key={body.id} value={body.id}>{body.name}</option>)}</optgroup>
    </Select>
    <div className="law-rail__lists">
      {groups.map((group) => <div key={group}><h3>{group}</h3><ul>{SITUATIONS.filter((one) => one.group === group).map((one) => item(one.id, one.title))}</ul></div>)}
      <div><h3>A public body</h3><ul>{BODIES.map((body) => item(body.id, body.name))}</ul></div>
    </div>
  </nav>
}

const Layer = ({ title, aside, tone, depth, children }) => <section className="law-layer" data-tone={tone} style={{ '--depth': depth }}>
  <h3><span>{title}</span>{aside && <span>{aside}</span>}</h3>
  {children}
</section>

function Stack({ stack, laws, you, local, place, choosePlace }) {
  const [on, setOn] = useState(null)
  const [allRegs, setAllRegs] = useState(false)
  const main = stack.main.map(([key]) => key)
  const here = PLACES.find(({ id }) => id === place) ?? PLACES[0]
  const also = stack.also.filter((key) => !main.includes(key) && !ACROSS.some(([other]) => other === key))
  const placed = local ? here.acts : []
  const shown = [...new Set([...main, ...also, ...placed])]
  const federal = useMemo(() => {
    const by = new Map()
    for (const key of shown) for (const title of laws[key].federal) by.set(title, [...by.get(title) ?? [], key])
    const near = ([, keys]) => keys.some((key) => main.includes(key)) ? 1 : 0
    return [...by].sort((a, b) => near(b) - near(a) || b[1].length - a[1].length || a[0].localeCompare(b[0]))
  }, [shown.join(), laws]) // eslint-disable-line react-hooks/exhaustive-deps
  const naming = shown.filter((key) => laws[key].constitution)
  const lit = (key) => Boolean(on) && key !== on && (on.startsWith('federal:') ? laws[key]?.federal.includes(on.slice(8)) : laws[on]?.names.includes(key) || laws[key]?.names.includes(on)) || undefined
  const point = (event) => setOn(event.target.closest('[data-law]')?.dataset.law ?? null)
  const slab = (key, words) => <SiteLink key={key} to={lawLink(key)} className="law-slab" data-law={key} data-on={lit(key)}>{actByKey(key).title}{words && <small>{words}</small>}</SiteLink>
  const many = main.length > 1
  const regs = allRegs || stack.regs.length <= 8 ? stack.regs : stack.regs.slice(0, 6)
  let depth = 0
  return <div className="law-stack-of" onPointerOver={(event) => event.pointerType !== 'touch' && point(event)} onPointerLeave={() => setOn(null)} onFocus={point} onBlur={() => setOn(null)}>
    <Layer tone="top" depth={depth++} title="The Constitution of Canada"><p>Every BC law has to fit within it.{naming.length > 0 && ` Named here by the ${naming.map((key) => actByKey(key).title).join(' and the ')}.`}</p></Layer>
    <Layer depth={depth++} title="Federal laws the BC laws below name" aside={federal.length > 8 ? '8 of ' + federal.length : ''}>
      {federal.length ? <div className="law-slabs">{federal.slice(0, 8).map(([title, by]) => <span key={title} className="law-slab" data-law={'federal:' + title} data-on={on && by.includes(on) ? '' : undefined}>{title}</span>)}</div>
        : <p>None is named. Federal law can still apply.</p>}
    </Layer>
    <Layer depth={depth++} title="Laws that apply across the rest"><div className="law-slabs">{ACROSS.map(([key, , , words]) => slab(key, words))}</div></Layer>
    <Layer tone="main" depth={depth++} title={many ? 'The main laws' : 'The main law'}>
      <div className="law-mains">{stack.main.map(([key, sections]) => <div key={key}>
        <h4><SiteLink to={lawLink(key)} data-law={key} data-on={lit(key)}>{actByKey(key).title}</SiteLink></h4>
        <ul className="law-sections">{sections.map(([site, heading]) => <li key={site}><SiteLink to={read(key, site)}><span>{siteLabel(site)}</span><b>{heading}</b></SiteLink></li>)}</ul>
      </div>)}</div>
    </Layer>
    {also.length > 0 && <Layer depth={depth++} title={you.also ?? 'These can apply too'}><div className="law-slabs">{also.map((key) => slab(key))}</div></Layer>}
    {local && <Layer depth={depth++} title="Local government">
      <div className="law-local"><DirectoryFilter label="Where" value={here.id} onChange={choosePlace}>{PLACES.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</DirectoryFilter>
        <p>{here.about} Local bylaws aren’t held here.</p></div>
      <div className="law-slabs">{placed.map((key) => slab(key))}</div>
    </Layer>}
    <Layer depth={depth++} title={stack.regs.length ? `${count(stack.regs.length, 'regulation')} under ${many ? 'the main laws' : 'the main law'}` : 'Regulations'}>
      {stack.regs.length ? <div className="law-slabs">{regs.map(([key, title]) => <SiteLink key={key} to={lawLink(key)} className="law-slab">{title}</SiteLink>)}
        {regs.length < stack.regs.length && <button type="button" className="button button--ghost" onClick={() => setAllRegs(true)}>Show all {stack.regs.length} regulations</button>}</div> : <p>None filed under it.</p>}
    </Layer>
    <div className="law-half" style={{ '--depth': depth }}>
      <Layer title="Forms" aside={stack.forms > 5 ? '5 of ' + stack.forms : ''}>{stack.form.length ? <div className="law-slabs">{stack.form.map(([code, name, key, site, line]) =>
        <SiteLink key={[key, site, line, code].join()} to={lawLink(key, site, { lawTab: 'sections', lawLine: line || null })} className="law-slab">{name || 'Form ' + code}</SiteLink>)}</div> : <p>None held.</p>}</Layer>
      <Layer title="Who runs it">{stack.offices.length ? <ul className="law-runs">{stack.offices.map(([code, held]) => {
        const { title, node } = portfolioByCode(code)
        return <li key={code}><SiteLink to={governmentLink(node)}>{title}</SiteLink>{' · '}<SiteLink to={portfolioLink(code)}>all its Acts</SiteLink>{many && held.length < main.length && <small> {held.map((key) => actByKey(key).title).join(', ')}</small>}</li>
      })}</ul> : <p>No ministry is listed.</p>}</Layer>
    </div>
    <p className="law-you" style={{ '--depth': depth }}>{you.name}</p>
  </div>
}

export function Situation({ id, place }) {
  const navigate = useNavigate()
  const situation = SITUATIONS.find((item) => item.id === id)
  const body = BODIES.find((item) => item.id === id)
  const known = PLACES.some((item) => item.id === place)
  const { data, failed, retry } = useAsset(situation || body ? lawAsset('law-situations.json.gz') : null)
  usePageTitle(situation || body ? situation?.title ?? body.name : 'Record not found')
  if (!(situation || body) || !known) return <RecordNotFound noun={situation || body ? 'Place' : 'Situation'}><SiteLink to={{ view: 'laws', lawScope: 'situations' }}>See every situation</SiteLink></RecordNotFound>
  const stack = data?.stacks[id]
  return <div className="law-asking">
    <Rail id={id} />
    <section className="law-shelf">
      <div className="law-heading"><LawHeading key={id}>{situation?.title ?? body.name}</LawHeading>
        <p>{situation ? SITUATION_NOTE : `General information, not legal advice. ${stack?.chosen === false ? 'These are the first sections of its Act.' : 'These are the sections of its Act that other laws point to most.'}`}</p>
        {body?.node && <p><SiteLink to={body.related ? relatedLink(body.node) : governmentLink(body.node)}>{body.name} in Government →</SiteLink></p>}
      </div>
      {failed ? <p role="alert">Couldn’t open this. <button type="button" onClick={retry}>Try again</button></p>
        : !stack ? <p role="status" className="law-stack-wait">Loading…</p>
          : <Stack key={id} stack={stack} laws={data.laws} you={{ name: situation?.you ?? body.name, also: body && 'Acts it names most' }} local={situation?.local} place={place}
            choosePlace={(next) => navigate(situationLink(id, next))} />}
    </section>
  </div>
}

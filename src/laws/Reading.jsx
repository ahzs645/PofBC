import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { useAddressText } from '../site/useAddressText.js'
import { External, JsonFile, useAsset } from './LawParts.jsx'
import { Publisher } from './Publisher.jsx'
import { CodeProvisions } from './CriminalCode.jsx'
import { codeLocation } from './criminalCode.js'
import { EmployerLinks } from './EmployerLinks.jsx'
import { employerLocation } from './listedEmployers.js'
import { RelatedForms } from './RelatedForms.jsx'
import { formParts, formPosition, formRange } from './formLinks.js'
import { RelatedTables } from './RelatedTables.jsx'
import { ChangesNearby } from './ChangeHistory.jsx'
import { tablePosition } from './tableLinks.js'
import { familyApplication, familyOrder } from './discover.js'
import { creditorDefinitions, insuranceReturn } from './insurance.js'
import { filterPassages } from './fullText.js'
import { sectionMentions, sectionPosition } from './sectionLinks.js'
import { RelatedSections, ReturnToMention } from './RelatedSections.jsx'
import { PointTable, RelatedPoints } from './DrivingPoints.jsx'
import { pointPosition } from './drivingPoints.js'
import { contentsPosition, inContents } from './contentsLinks.js'
import { passage } from './passage.js'
import { notePosition } from './tableNotes.js'
import { PlaceMention } from './Places.jsx'
import { mapAt } from './treatyMaps.js'
import { commissioner, organizationLaws, organizationSections, organizationPosition, organizationPage, profiles } from './organizations.js'
import { bcLawsUrl, byKey, displayUnits, filterSections, lawAsset, normalize, paragraphAt, paragraphLabel,
  siteName, textSite, withWording } from './laws.js'

function NamedOrganizations({ law, site }) {
  const matches = organizationSections.filter(entry => entry.law === law.key && entry.site === site)
  if (!matches.length) return null
  return <section className="law-block">
    <h3>Where these names appear</h3>
    <div className="law-row">
      {matches.map(({ id }) => <SiteLink to={organizationPage(id)} key={id}>{profiles.get(id).title} →</SiteLink>)}
    </div>
  </section>
}

function CommissionerLinks({ law, site }) {
  if (law.key === commissioner.law && site === commissioner.section) {
    const entry = organizationLaws('bc-energy-regulator').find(item => item.law === '58_2022')
    return <section className="law-block">
      <h3>BC Energy Regulator</h3>
      <SiteLink to={entry.to}>Where does the public interest disclosure schedule list both titles?</SiteLink>
    </section>
  }
  if (law.key === '58_2022' && site === 'sch1:') return <section className="law-block">
    <h3>Why is the BC Energy Regulator listed twice?</h3>
    <p>The commissioner is also the regulator’s chief executive officer. The schedule lists both titles.</p>
    <SiteLink to={commissioner}>Energy Resource Activities Act · Section 6.1</SiteLink>
  </section>
  return null
}

function FamilyLinks({ law, site }) {
  if (law.key !== familyOrder.law) return null
  if (site === familyOrder.section) return <section className="law-block">
    <h3>Family homes on reserves</h3>
    <p>The definition includes orders under the federal Act and orders under a First Nation’s law made under that Act.</p>
    <SiteLink to={familyApplication}>Applications before a case conference · Rule 7-1 (3) (b.1)</SiteLink>
  </section>
  if (site !== familyApplication.section) return null
  return <section className="law-block">
    <h3>Family homes on reserves</h3>
    <p>Rule 7-1 (3) (b.1) mentions two sections of the federal Act. The section depends on who applies.</p>
    <ul className="law-list">
      <li><b>Section 32</b> · A spouse or common-law partner</li>
      <li><b>Section 39</b> · A survivor</li>
    </ul>
    <p>The rule also covers an equivalent matter under a First Nation’s law made under the Act.</p>
    <SiteLink to={familyOrder}>What does “FHRMIRA order” mean? · Rule 1-1</SiteLink>
  </section>
}

function InsuranceLinks({ law, site }) {
  if (law.key === '328_90' && site === 'body:2') return <section className="law-block">
    <h3>Creditor’s group insurance</h3>
    <p className="law-note">The Insurance Act defines this term twice.</p>
    <ul className="law-list">{creditorDefinitions.map(({ to, label, number }) =>
      <li key={number}><SiteLink to={to}>{label} · s. {number}</SiteLink></li>
    )}</ul>
  </section>
  if (law.key !== '12001') return null
  const to = insuranceReturn(site)
  return to && <section className="law-block">
    <h3>Mentioned in</h3>
    <SiteLink to={to}>{byKey.get(to.law).title} · s. {to.lawSection}</SiteLink>
  </section>
}

// Some schedules have headings independent of the numbered sections.
function Schedule({ law, site, href }) {
  return <JsonFile label="the schedule" url={lawAsset('text-' + law.key + '.json')} render={text => {
    const [, blocks] = text.sections[textSite(site)] ?? []
    if (!blocks) return <p className="law-note">This schedule uses a special layout. {href && <External href={href}>View schedule</External>}</p>
    return <div className="law-reading">
      {blocks.map(([ref, level, words], i) => {
        const label = paragraphLabel(ref, blocks[i - 1]?.[0])
        return <p key={i} style={{ paddingInlineStart: Math.min(Math.max(0, level - 1), 3) + 'em' }}>
          {label && <b>{label} </b>}{displayUnits(words)}
        </p>
      })}
    </div>
  }} />
}
function SectionTitle({ law, row, menu }) {
  const label = siteName(row.alias || row.site, law)
  const title = row.title && !label.includes(row.title) ? row.title : ''
  if (menu) return <><b>{label}</b>{title && <span>{title}</span>}</>
  return title ? label + ' · ' + title : label
}

function SectionMenu({ law, rows, site, pick, query, setQuery, heading, match }) {
  const id = useId()
  const list = useRef(null)
  const toggle = useRef(null)
  const [open, setOpen] = useState(false)
  const text = normalize(query)
  const visible = useMemo(() => match === 'text' ? filterPassages(rows, query) : filterSections(rows, query),
    [rows, query, match])
  const current = Math.max(0, visible.findIndex(r => r.site === site))
  const choose = next => {
    pick(next)
    if (toggle.current?.offsetWidth) {
      setOpen(false)
      requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }))
    }
  }
  const step = (e, index) => {
    const next = ({ ArrowUp: index - 1, ArrowLeft: index - 1, ArrowRight: index + 1, ArrowDown: index + 1,
      Home: 0, End: visible.length - 1 })[e.key]
    if (!Number.isInteger(next)) return
    e.preventDefault()
    const at = Math.max(0, Math.min(visible.length - 1, next))
    list.current.querySelectorAll('button')[at].focus()
    pick(visible[at].site)
  }
  useEffect(() => {
    const area = list.current
    const selected = area.querySelector('[aria-current]')
    if (!selected) area.scrollTop = 0
    else if (selected.offsetTop < area.scrollTop || selected.offsetTop + selected.offsetHeight > area.scrollTop + area.clientHeight) {
      area.scrollTop = selected.offsetTop - area.clientHeight / 3
    }
  }, [query, site, rows, open])
  return <div className="law-section-menu">
    <div className="law-section-search">
      <input type="search" aria-label="Filter sections" value={query} placeholder="Search here"
        onChange={e => {
          setQuery(e.target.value)
          setOpen(Boolean(e.target.value.trim()))
        }}
        onKeyDown={e => { if (e.key === 'Enter' && !e.nativeEvent.isComposing && visible.length) choose(visible[0].site) }} />
      <button type="button" className="law-contents" aria-expanded={open} aria-controls={id} ref={toggle}
        onClick={() => setOpen(!open)}>
        {open ? 'Hide list' : 'Contents'}
        <svg width="12" height="8" aria-hidden="true" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
    </div>
    {text && <p className="law-hits" role="status">{visible.length} matching {visible.length === 1 ? 'section' : 'sections'}</p>}
    <div className="law-section-list" id={id} data-open={open} ref={list} role="group" aria-label="Sections and schedules">
      {!visible.length && <p className="law-note">No matching sections.</p>}
      {visible.map((row, i) =>
        <button key={row.site} type="button" tabIndex={i === current ? 0 : -1} aria-current={site === row.site ? 'true' : undefined}
          onKeyDown={e => step(e, i)} onClick={() => choose(row.site)}>
          <SectionTitle law={law} row={row} menu />
        </button>)}
    </div>
  </div>
}

export function Sections({ law, data, site, pick, line, via, returnTo, selection, code, listing }) {
  const heading = useRef(null)
  const [query, changeQuery] = useAddressText('lawSection')
  const [match, setMatch] = useAddressText('lawMatch')
  const setQuery = value => {
    if (match) setMatch('')
    changeQuery(value)
  }
  const { data: text, failed, retry } = useAsset(lawAsset('reading-' + law.shard + '.json.gz'))
  const rows = useMemo(() => withWording(data, text?.laws[law.key], law), [law, data, text])
  const index = rows.findIndex(row => row.site === site)
  const row = rows[index]
  const entry = useMemo(() => passage(law, row), [law, row])
  const contents = inContents(law.key, site, line, via)
  const atHeading = Boolean(contents && via && !line && entry)
  useEffect(() => {
    if (atHeading) heading.current?.focus()
  }, [atHeading, via, site])
  const href = bcLawsUrl(law, data, site)
  if (!row) {
    const choices = rows.filter(item => item.base === site)
    if (!choices.length) return null
    return <section className="law-block">
      <h3>Choose a section</h3>
      {site.split(':')[1] && <p>This number appears in more than one part of the {law.kind.toLowerCase()}.</p>}
      <ul className="law-list">
        {choices.map(item => <li key={item.site}><div className="law-row">
          <button type="button" onClick={() => {
            pick(item.site)
            requestAnimationFrame(() => heading.current?.focus())
          }}><SectionTitle law={law} row={item} /></button>
        </div></li>)}
      </ul>
    </section>
  }
  const hasWords = Array.isArray(row.entry?.[1])
  const parts = formParts(law, site)
  const mentions = sectionMentions(law.key, site, line, via)
  const map = mapAt(law.key, site, line)
  const position = query ? null : codeLocation(law, site, code) || employerLocation(law.key, site, listing) ||
    organizationPosition(law.key, site, selection) || formPosition(law.key, site, line) ||
    tablePosition(law.key, site, line) || sectionPosition(law.key, site, line) ||
    pointPosition(law.key, site, line) || contentsPosition(law.key, site, line) ||
    notePosition(law.key, site, line) || (map && { block: map.heading || map.block })
  return <div className="law-columns">
    <SectionMenu law={law} rows={rows} site={site} pick={pick} query={query} setQuery={setQuery} heading={heading} match={match} />
    <div className="law-passage">
      <div className="law-between">
        <p className="law-path">{row.entry?.[2]?.join(' › ')}</p>
        <div className="law-row law-section-nav" role="group" aria-label="Move between sections">
          <button type="button" onClick={() => pick(rows[index - 1].site)} disabled={index === 0} aria-label="Previous section">←</button>
          <span>{index + 1} of {rows.length} in this law</span>
          <button type="button" onClick={() => pick(rows[index + 1].site)} disabled={index === rows.length - 1} aria-label="Next section">→</button>
        </div>
      </div>
      <h3 aria-live="polite" ref={heading} tabIndex={-1}><SectionTitle law={law} row={row} /></h3>
      <ReturnToMention back={mentions.back} law={law} />
      {contents && <div className="law-row law-back-to-mention">
        <SiteLink to={contents}>{via ? '← Back to contents' : 'See in contents'}</SiteLink>
      </div>}
      <PlaceMention law={law} site={site} via={via} />
      {returnTo && <div className="law-row law-back-to-mention">
        <SiteLink to={returnTo}>{returnTo.lawScope === 'maps' ? '← Back to treaty maps' : '← Back to driving points'}</SiteLink>
      </div>}
      <PointTable law={law} site={site} line={query ? null : line} code={query ? null : code} />
      {parts.length > 0 && <nav className="law-row" aria-label="Parts of this form">
        {parts.map(({ label, to }) => <SiteLink to={to} key={to.section}>{label}</SiteLink>)}
      </nav>}
      {row.pgOnly ? <Schedule key={site} law={law} site={site} href={href} />
        : entry ? <Publisher key={site} entry={entry} query={query} href={href} law={law.key} site={site}
            line={query ? null : line} position={position}
            selection={query ? null : selection} paragraph={match === 'text' ? null : paragraphAt(row, query)} />
          : failed ? <p className="law-note" role="alert">Couldn’t open this section. <button type="button" onClick={retry}>Try again</button></p>
            : !text ? <p className="law-note" role="status">Opening section…</p>
              : <p className="law-note">This section is available in the full document. {href && <External href={href}>Read in full</External>}</p>}
      {hasWords && href && <div className="law-row"><External href={bcLawsUrl(law, data)}>Read the whole {law.kind.toLowerCase()}</External></div>}
      {hasWords && <RelatedTables law={law} site={site} line={query ? null : line} />}
      {hasWords && <RelatedForms law={law} site={site} line={query ? null : line} />}
      {hasWords && <RelatedPoints law={law} site={site} line={query ? null : line} />}
      {hasWords && <RelatedSections key={law.key + '/' + site} law={law} links={mentions.links} />}
      <CodeProvisions law={law} site={site} range={query ? null : formRange(law.key, site, line)} inReader />
      <EmployerLinks law={law} site={site} />
      <InsuranceLinks law={law} site={site} />
      <FamilyLinks law={law} site={site} />
      <CommissionerLinks law={law} site={site} />
      <NamedOrganizations law={law} site={site} />
      <ChangesNearby law={law} site={site} />
    </div>
  </div>
}

import HistoryStory from './HistoryStory.jsx'
import { Select } from '../site/ui/Select.jsx'
import { datesInText, formatDate, formatDateRange } from '../site/dates.js'
import { ParcelStory } from './Parcel.jsx'
import SchoolWards from './SchoolWards.jsx'
import RoadStory from './RoadStory.jsx'
import { memo, useMemo } from 'react'
import { prepareMap } from './mapGeometry.js'
import { SiteLink } from '../site/navigation.jsx'
import { External, JsonFile } from './LawParts.jsx'
import { healthSchedule } from './discover.js'
import { organizationPage } from './organizations.js'
import { governmentLink, lawLink, maps, portfolioLink, portfolios, regions } from './links.js'
import { assignments, namedInExample } from './laws.js'
import { storyLink } from './lawStories.js'
import poster from '../posters/wildlife-trees/thumbnail.jpg'
import bear from './art/parks.webp'
import cove from './art/cove.webp'
import peaks from './art/mountains.webp'

const mapFile = (import.meta.env?.BASE_URL || '/') + 'health-geography/boundaries/authorities-2001.geojson'
const locations = [
  [287, 249, 319, 207, 'Interior'], [244, 300, 286, 334, 'Fraser'],
  [190, 237, 99, 223, 'Vancouver Coastal'], [182, 286, 115, 320, 'Vancouver Island'],
  [184, 140, 228, 78, 'Northern']
]

const RegionMap = memo(function RegionMap({ geo, active, select }) {
  const { features, path } = useMemo(() => prepareMap(geo, 396, 354), [geo])
  const drawing = useMemo(() => features.map(f => ({ code: f.id, d: path(f) })), [features, path])
  return <svg className="law-map" viewBox="-37 0 440 356" aria-label="Health regions in British Columbia in 2001" role="group">
    {drawing.map(({ code, d }) => {
      const region = regions.find(r => r.code === code)
      return <path d={d} key={code} className="law-map__area" data-active={region.id === active} onClick={() => select(region.id)}>
        <title>{region.name}</title>
      </path>
    })}
    {regions.map((r, i) => {
      const [x, y, a, b, name] = locations[i]
      const left = a < x
      return <g key={r.code} className="law-map__name" role="button" tabIndex="0" aria-pressed={r.id === active}
        aria-label={r.name + ' · ' + r.members.length + ' former organizations'} onClick={() => select(r.id)}
        onKeyDown={e => { if (['Enter', ' '].includes(e.key)) { e.preventDefault(); select(r.id) } }}>
        <path d={'M' + x + ' ' + y + ' L' + a + ' ' + b} />
        <circle cx={x} cy={y} r="4.1" />
        <rect x={a - (left ? 125 : 3)} y={b - 16} width={left ? 128 : 79} height="32" />
        <text x={a + (left ? -4 : 4)} y={b + 4} textAnchor={left ? 'end' : 'start'}>{name}</text>
      </g>
    })}
  </svg>
})

function HealthStory({ pair, choose }) {
  const { region, member } = pair
  return <section aria-label={'The ' + formatDate('2001-12') + ' reorganization'}>
    <div className="law-hero law-hero--health">
      <div className="law-hero__words">
        <span className="law-eyebrow">Health care</span>
        <h2>How BC formed five health regions</h2>
        <p>On {formatDate('2001-12-12')}, BC combined 44 local health organizations into five regional health authorities. Choose a region to see which groups joined it.</p>
        <div className="law-row">
          <SiteLink to={lawLink('96180', 'body:4')}>Health Authorities Act</SiteLink>
        </div>
      </div>
      <figure className="law-map-wrap">
        <JsonFile url={mapFile} label="the health map" render={geo => <RegionMap active={region.id} geo={geo} select={choose} />} />
        <figcaption>Regions in {formatDate('2001')} · <External href={maps + 'misc?tab=boundaries&source=bcHealth&level=healthAuthority'}>Open the current map</External></figcaption>
      </figure>
    </div>
    <div className="law-route">
      <div className="law-regions" role="group" aria-label="Choose a health region">
        {regions.map(r => <button key={r.id} type="button" aria-pressed={region.id === r.id} onClick={() => choose(r.id)}>
          {r.name} <span>{r.members.length}</span>
        </button>)}
      </div>
      <div className="law-pair">
        <div>
          <label htmlFor="law-member" className="law-tag">Former organization</label>
          <Select id="law-member" value={member.id} onChange={choose}>
            {region.members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </Select>
          <div className="law-row">
            <SiteLink to={{ view: 'health-map', area: member.area, layer: member.layer }}>{formatDate('1997')} map</SiteLink>
            <SiteLink to={governmentLink(member.id, 2000)}>Organization in {formatDate('2000')}</SiteLink>
            <SiteLink to={healthSchedule(pair)}>Find in Schedule A</SiteLink>
          </div>
        </div>
        <span className="law-direction" aria-hidden="true">→</span>
        <div aria-live="polite">
          <span className="law-tag">{formatDate('2001-12-12')}</span>
          <p>{member.name} joined <strong>{region.name} Health Authority</strong>.</p>
          <div className="law-row">
            <SiteLink to={governmentLink(region.id, 2001)}>View health authority</SiteLink>
            <SiteLink to={healthSchedule(pair, true)}>Boundaries in Schedule B</SiteLink>
          </div>
        </div>
      </div>
      {['central-coast-transitional-health-authority', 'bella-coola-and-district-transitional-health-authority'].includes(member.id) &&
        <p>This area moved to Vancouver Coastal in {formatDate('2002')}.</p>}
    </div>
  </section>
}

const plateArt = [
  ['parks-kermode', 'Kermode bear', bear], ['parks-purcell', 'Purcell Mountains', peaks], ['parks-porteau', 'Porteau Cove', cove]
]
function ParkStory({ selectedPlate, choosePlate }) {
  const selected = Math.max(0, plateArt.findIndex(([id]) => id === selectedPlate))
  const [plate, name, src] = plateArt[selected]
  return <section>
    <div className="law-hero law-hero--parks">
      <div className="law-hero__words">
        <span className="law-eyebrow">BC Parks</span>
        <h2>How licence plates help parks</h2>
        <p>All three designs support the Park Enhancement Fund. After costs, the money helps pay for conservation and improvements in BC parks.</p>
        <div className="law-row">
          <SiteLink to={lawLink('96318', 'body:12')}>Motor Vehicle Act</SiteLink>
          <SiteLink to={governmentLink('sub-park-enhancement-fund', 2017)}>Fund in {formatDate('2017')}</SiteLink>
          <SiteLink to={{ view: 'plates', plate: 'parks-prototype' }}>{formatDate('2016')} prototype</SiteLink>
        </div>
      </div>
      <figure className="law-print">
        <SiteLink to={{ view: 'plates', plate }}><img src={src} alt={name + ' BC Parks licence plate'} /></SiteLink>
        <figcaption><SiteLink to={{ view: 'plates', plate }}>View the {name} plate</SiteLink></figcaption>
        <div className="law-choose" role="group" aria-label="Choose a plate design">
          {plateArt.map(([id, label], i) => <button type="button" key={id} aria-pressed={i === selected} onClick={() => choosePlate(id)}>{label}</button>)}
        </div>
      </figure>
    </div>
    <div className="law-timeline">
      <div><span className="law-tag">{formatDate('2008-04-01')}</span>
        <SiteLink to={lawLink('96436', 'body:9.6', { lawTab: 'sections', plate })}>Park Enhancement Fund</SiteLink>
        <p>BC created the fund to support its parks.</p></div>
      <div><span className="law-tag">{formatDate('2017-01-29')}</span>
        <SiteLink to={governmentLink('icbc', 2017)}>ICBC</SiteLink>
        <p>Drivers could start displaying BC Parks plates.</p></div>
      <div><span className="law-tag">{formatDateRange('2024', '2025')}</span>
        <SiteLink to={{ view: 'gallery', logos: 'bc-parks' }}>BC Parks logos</SiteLink>
        <p>Plate sales helped pay for green crab monitoring at Porteau Cove.</p></div>
    </div>
  </section>
}

function Story({ label, title, summary, detail, children, art }) {
  return <div className="law-hero">
    <div className="law-hero__words">
      <span className="law-eyebrow">{label}</span>
      <h2>{title}</h2>
      <p>{datesInText(summary)}</p>
      {detail && <p>{datesInText(detail)}</p>}
      {children && <div className="law-row">{children}</div>}
    </div>
    <div className="law-art">{art}</div>
  </div>
}

const examples = {
  employee: {
    name: 'Employee', rule: 'Employee pay rules',
    summary: 'For most employees, the organization must list a name when annual pay exceeds $75,000. Include bonuses and taxable benefits. Leave out expenses and severance.',
    note: 'Board members, elected officials and employees appointed by cabinet are always named.'
  },
  supplier: {
    name: 'Supplier', rule: 'Supplier payment rules',
    summary: 'Add up the year’s payments to one supplier for goods and services. The organization must name the supplier if the total exceeds $25,000.',
    note: 'Leave out employee expenses.'
  },
  elected: {
    name: 'Elected official', rule: 'Elected officials’ pay rules',
    summary: 'Elected officials are listed by name at every pay level. Compare what council members received with the annual rates for their offices.',
    note: 'Pay and expenses are shown separately.'
  },
  board: {
    name: 'Board member', rule: 'Board pay rules',
    summary: 'The organization must list each director’s name and position, even when the director receives no pay. Select Employee to compare the same amount.',
    note: 'Pay and expenses are shown separately.'
  }
}
const amount = cents => '$' + (cents / 100).toLocaleString('en-CA', { minimumFractionDigits: 2 })
const payKind = category => category === 'elected' || category === 'board' ? category : null

function PayExample({ category, params, change }) {
  const supplier = category === 'supplier'
  const kind = payKind(category)
  const initial = Number(params.get('payCents'))
  const base = supplier ? 2500000 : 7500000
  const delta = Number.isInteger(initial) && initial >= -base && initial <= 500000 ? initial : 0
  const setDelta = next => change({ payCents: next || null }, true)
  // Compare the same annual amount when switching between people.
  const choose = next => {
    const toSupplier = next === 'supplier'
    change({ section: toSupplier ? 'sch1:7' : 'sch1:6',
      payKind: payKind(next), payCents: supplier === toSupplier && delta ? delta : null })
  }
  const { note, rule } = examples[category]
  const cents = base + delta
  const named = namedInExample(category, cents)
  return <div className="law-example">
    <div className="law-choose law-pay-kind" role="group" aria-label="Kind of payment">
      {Object.entries(examples).map(([key, { name }]) => <button key={key} type="button" aria-pressed={category === key}
        onClick={() => choose(key)}>{name}</button>)}
    </div>
    <label htmlFor="law-value" className="law-tag">{supplier ? 'Eligible annual payments' : 'Annual pay'}</label>
    <output htmlFor="law-value">{amount(cents)}</output>
    <input id="law-value" type="range" min={-base} max={500000} step={1}
      value={delta} aria-valuetext={amount(cents)} onChange={e => setDelta(Number(e.target.value))} />
    {kind && <div className="law-choose" role="group" aria-label="Compare pay levels">
      <button type="button" onClick={() => setDelta(-base)} aria-pressed={cents === 0}>No pay</button>
      <button type="button" onClick={() => setDelta(0)} aria-pressed={delta === 0}>$75,000</button>
    </div>}
    {!kind && <div className="law-choose" role="group" aria-label="Amounts around the cutoff">
      {['1¢ below', 'At cutoff', '1¢ above'].map((name, i) => <button type="button" key={name}
        onClick={() => setDelta(i - 1)} aria-pressed={delta === i - 1}>{name}</button>)}
    </div>}
    <p aria-live="polite">{named ? 'Listed by name' : 'Included in the total. No name required.'}</p>
    <small>{note} <SiteLink to={lawLink('371_93', supplier ? 'sch1:7' : 'sch1:6', {
      lawTab: 'sections', payKind: kind, payCents: delta || null
    })}>
      {rule}
    </SiteLink></small>
  </div>
}

export function StoryFor({ law, pair, choose, plate, choosePlate, section, area, chooseArea, district, chooseDistrict, params, change }) {
  const kind = !section || section === 'sch1:6' ? payKind(params.get('payKind')) : null
  const category = section === 'sch1:7' ? 'supplier' : kind || 'employee'
  switch (law.key) {
    case '293_2001': return <HealthStory pair={pair} choose={choose} />
    case '262_2023': return <ParcelStory selected={area} choose={chooseArea} />
    case '213_99': return section === 'body:3'
      ? <Story label="School District 93" title="Which areas does the francophone board serve?"
        summary="The Conseil scolaire francophone serves all seven wards. The regulation groups 59 school districts into those wards to elect trustees."
        art={<div className="law-stack">
          <SiteLink to={storyLink('213_99')}>Explore the seven wards</SiteLink>
          <SiteLink to={lawLink('96412', 'body:166.12')}>Francophone school district boundaries</SiteLink>
          <SiteLink to={{ view: 'school-districts', district: 'school-district-93' }}>School District 93</SiteLink>
        </div>} />
      : <SchoolWards current={district} choose={chooseDistrict} />
    case '96318': return <RoadStory plate={plate} select={choosePlate} />
    case '96436': return <ParkStory selectedPlate={plate} choosePlate={choosePlate} />
    case '14_2004': return <Story label="Forests" title="Why leave trees standing?"
      summary="Living and dead trees can both shelter wildlife. For each logging area, called a cutblock, the usual rule is to keep habitat equal to at least 3.5% of its area. Across all cutblocks finished under the agreement from April to March, the minimum is 7%."
      art={<SiteLink className="law-poster" to={{ view: 'posters', poster: 'wildlife-trees' }}><img src={poster} alt="Wildlife Trees" />View the poster</SiteLink>}>
      <SiteLink to={lawLink('137_2014', 'body:4')}>Forest districts</SiteLink>
      <SiteLink to={lawLink('02069', 'body:136')}>Forest Practices Board</SiteLink>
      <External href={maps + 'misc?tab=boundaries&source=nrAdmin&level=nrDistrict'}>Current natural resource districts</External>
    </Story>
    case '96380': return <Story label="Provincial symbols" title="The flowering dogwood"
      summary={'A ' + formatDate('1963') + ' BC Ferries brochure shows a dogwood on a green flag. BC’s floral emblem also appeared on a proposed licence plate that never went into use.'}
      art={<div className="law-stack">
        <SiteLink to={{ view: 'gallery', logos: 'bc-ferries', mark: 'bcf-1963-flag' }}>Dogwood ferry flag</SiteLink>
        <SiteLink to={{ view: 'plates', plate: 'prototype-dogwood' }}>Dogwood plate prototype</SiteLink>
        <SiteLink to={{ view: 'plates', plate: 'parks-kermode' }}>Spirit bear plate</SiteLink>
      </div>}>
      <SiteLink to={lawLink('96380', 'body:6.1')}>BC’s provincial mammal</SiteLink>
    </Story>
    case '371_93': return <Story label="Public spending" title="When is a name required?"
      summary={examples[category].summary}
      detail={category === 'board' && 'In the year ending March 2026, the First Peoples’ Cultural Council listed a director with $593 in expenses and no pay.'}
      art={<PayExample category={category} params={params} change={change} />}>
      <SiteLink to={{ view: 'salaries' }}>Public sector pay</SiteLink>
      <SiteLink to={{ view: 'salaries', browse: 'council' }}>Council pay</SiteLink>
      {category === 'board' &&
        <SiteLink to={organizationPage('first-peoples-cultural-council')}>First Peoples’ Cultural Council · Board pay</SiteLink>}
      {category === 'elected' &&
        <SiteLink to={{ view: 'salaries', employer: 'city-of-prince-george', 'employer-year': 2025, show: 'people',
          'employer-category': 'elected-officials' }}>Prince George council payments · {formatDate('2025')}</SiteLink>}
      <SiteLink to={lawLink('96140', 'body:2')}>Financial Information Act</SiteLink>
    </Story>
    case 'vanch': return <Story label="Vancouver · Vacant buildings bylaw" title="Who handles vacant buildings?"
      summary="The City Building Inspector must first certify in writing that a vacant property is a fire hazard, is structurally unsafe or poses a health risk. The inspector can then order the owner to demolish, remove or alter all or part of the building."
      detail="The owner can ask council to reconsider by writing to the City Clerk within 14 days of receipt. Section 7.10 sets the receipt date. This option excludes emergency orders under section 8.1."
      art={<div className="law-stack">
        <External href="https://bylaws.vancouver.ca/14606c.PDF#page=7">Bylaw 14606 · Reconsideration</External>
        <SiteLink to={lawLink('vanch', 'body:220.')}>City Clerk</SiteLink>
        <SiteLink to={lawLink('vanch', 'body:305.', { lawTab: 'sections' })}>City Building Inspector</SiteLink>
      </div>}>
      <External href={maps + 'misc?tab=boundaries&source=bcMunicipality&level=municipality'}>Open the map</External>
      <SiteLink to={{ view: 'salaries', browse: 'council', 'council-municipality': 'Vancouver' }}>Vancouver council pay</SiteLink>
    </Story>
    case '96066': return <Story label="Provincial government" title="Which minister is responsible?"
      summary="On 2026-11-20, BC divided responsibility for its laws among 19 portfolios, including the Premier’s. Ministers can share responsibility for the same Act."
      art={<div className="law-stack">{['FOR', 'HLTH', 'ENV'].map(code => {
        const p = portfolios.find(p => p.code === code)
        return <SiteLink key={code} to={portfolioLink(code)}>{p.title} · {assignments.filter(a => a.portfolio === p).length} assignments</SiteLink>
      })}</div>}>
      <SiteLink to={{ view: 'laws', lawScope: 'ministries' }}>All 19 portfolios</SiteLink>
    </Story>
    default: return <HistoryStory law={law} params={params} change={change} />
  }
}

import { useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { prepareMap } from './mapGeometry.js'
import { JsonFile } from './LawParts.jsx'
import { schoolNumber, topicChoice, topicNames, topicText } from './discover.js'
import { lawLink } from './links.js'
import { pointsPage } from './drivingPoints.js'
import { placesPage } from './places.js'
import { byKey, normalize, schoolWards } from './laws.js'
import { electoralDistricts } from './electoralDistricts.js'
import transit from '../../artwork/bc-transit/bc-transit-loop-colour-flat.svg?url'
import forest from '../../artwork/internal/forest-service-green-gold/bc-forest-service.svg?url'
import flag from '../../artwork/bc-ferries/legacy-geometric-flag.svg?url'
import { ARMS } from '../assets/crestMark.js'
import poster from '../posters/wildlife-trees/thumbnail.jpg'
import parks from './art/parks.webp'
import road from './art/road.webp'
import road1921 from '../../vendor/plateforge/public/bc-font-comparisons/die-grouping/previews/1921-tab.webp'
import road1922 from '../../vendor/plateforge/public/bc-font-comparisons/die-grouping/previews/1922-tab.webp'
import cove from './art/cove.webp'
import peaks from './art/mountains.webp'

const council = (import.meta.env?.BASE_URL || '/') + 'identity-collected/innovate-bc/innovate-bc-2024-colour.svg'
const mapFile = (import.meta.env?.BASE_URL || '/') + 'health-geography/boundaries/authorities-2001.geojson'

// Keep the titles short enough to scan on a phone. The keys open the same
// records as an ordinary title search, with the appropriate section selected.
export const shelves = [
  ['Roads and neighbourhoods', [
    ['96436', 'BC Parks plates', 'Where does the money from a plate go?', parks, 'plate'],
    ['96318', 'Driving on the right', 'When did BC switch sides?', road, 'plate'],
    ['262_2023', 'Transit and housing', 'How does lot size affect housing near transit?', transit, 'mark'],
    ['vanch', 'Vancouver bylaws', 'Who handles vacant buildings?', null, 'city']
  ]],
  ['Land and public services', [
    ['293_2001', 'Health regions', 'Which authority took over from a local board?', null, 'health'],
    ['14_2004', 'Wildlife trees', 'What must be left standing after logging?', poster, 'poster'],
    ['137_2014', 'Forest districts', 'Which region includes Prince George?', forest, 'forest'],
    ['213_99', 'School wards', 'Which districts share a francophone school ward?', null, 'school']
  ]],
  ['Government and public life', [
    ['96380', 'Provincial emblems', 'Which flower is on this ferry flag design?', flag, 'flag'],
    ['371_93', 'Public pay', 'When is someone listed by name?', null, 'pay'],
    ['96415', 'Changing names', 'What was the Innovate BC Act called before?', council, 'mark'],
    ['96066', 'Ministries and laws', 'Which ministry looks after each Act?', null, 'arms']
  ]]
]
export const topics = shelves.flatMap(([, cards]) => cards)

function HealthAreas({ geo }) {
  const areas = useMemo(() => {
    const { features, path } = prepareMap(geo, 210, 155)
    return features.map(f => path(f))
  }, [geo])
  return <svg viewBox="0 0 210 155" className="topic-map" aria-hidden="true">
    {areas.map((d, i) => <path key={i} d={d} />)}
  </svg>
}

function City() {
  return <svg viewBox="0 0 196 122" className="topic-building" aria-hidden="true">
    <g stroke="currentColor" fill="var(--surface)" strokeWidth="2.2">
      <path d="M4 111H192M13 111V67H183V111M35 111V52H161V111M56 111V38H140V111M79 89V24H117V89M86 24V18H110V24" />
      <path d="M98 18V2H113V10H98" fill="currentColor" />
      <circle cx="98" cy="38" r="9"/><path d="M98 31V38H103M74 111V90H122V111" />
    </g>
    <g fill="currentColor">
      {[19, 27, 42, 50, 62, 70, 122, 130, 142, 150, 165, 173].map(x =>
        <rect key={x} x={x} y={x < 35 || x > 159 ? 74 : x < 55 || x > 139 ? 59 : 46}
          width="4.3" height={x < 35 || x > 159 ? 31 : x < 55 || x > 139 ? 46 : 59} />)}
      {[86, 96, 106].map(x => <rect key={x} x={x} y="55" width="4" height="27" />)}
      {[81, 94, 107].map(x => <rect key={x} x={x} y="96" width="8" height="15" />)}
    </g>
  </svg>
}

function TopicImage({ asset, style, target }) {
  if (target.plate === '1921-tab') return <img src={road1921} alt="" />
  if (target.plate === '1922-tab') return <img src={road1922} alt="" />
  if (target.plate === 'parks-porteau') return <img src={cove} alt="" />
  if (target.plate === 'parks-purcell') return <img src={peaks} alt="" />
  if (asset) return <img src={asset} loading="lazy" alt="" />
  if (style === 'arms') return <svg viewBox={'0 0 ' + ARMS.width + ' ' + ARMS.height} fill="currentColor" aria-hidden="true">
    {ARMS.shapes.map(({ d }, i) => <path key={i} d={d} />)}
  </svg>
  if (style === 'city') return <City />
  if (style === 'health') return <JsonFile url={mapFile} label="map" render={geo => <HealthAreas geo={geo} />} />
  if (style === 'school') {
    if (target.section === 'body:3') return <div className="topic-school"><b>SD 93</b><span>Francophone</span></div>
    const [n, , , , name] = schoolWards.find(([n]) => n === (target.lawDistrict || '57'))
    return <div className="topic-school"><b>SD {n}</b><span>{name}</span></div>
  }
  const supplier = target.section === 'sch1:7'
  const amount = ((supplier ? 2500000 : 7500000) + (target.payCents ?? 1)) / 100
  const [label, value] = target.payKind === 'elected' ? ['Elected officials', 'Listed by name']
    : target.payKind === 'board' ? ['Board members', 'Listed by name']
    : [supplier ? 'Supplier payments' : 'Annual pay', '$' + amount.toLocaleString('en-CA', { minimumFractionDigits: 2 })]
  return <div className="topic-amount"><span>{label}</span><b>{value}</b><i /></div>
}

export function matchingTopics(query) {
  const terms = normalize(query).split(' ').filter(Boolean)
  return shelves.map(([group, cards]) => [group, cards.filter(([key, title, text]) => {
    if (schoolNumber(query)) return key === '213_99' && topicChoice(key, query)
    const law = byKey.get(key)
    const words = normalize([group, title, text, law.title, law.feature?.keywords, law.printed, topicNames(key)].join(' '))
    return topicChoice(key, query) || terms.every(term => words.includes(term))
  })]).filter(([, cards]) => cards.length)
}

export function DistrictResult({ target }) {
  const district = electoralDistricts.find(([id]) => id === target.districtCode)
  return <section className="law-shelf">
    <div className="law-between">
      <h2>{district ? district[1] : 'Electoral districts'}</h2>
      <SiteLink to={target}>{district ? 'View district ' + district[0] : 'Find an electoral district'} →</SiteLink>
    </div>
  </section>
}

export function Topics({ groups, query }) {
  return groups.map(([group, cards]) => <section className="law-shelf" key={group}>
    <div className="law-shelf__head">
      <h2>{group}</h2>
      {group === 'Roads and neighbourhoods' && !query && <SiteLink to={pointsPage()}>Find driving points →</SiteLink>}
      {group === 'Land and public services' && !query && <SiteLink to={placesPage()}>Explore by place →</SiteLink>}
      {group === 'Government and public life' && !query && <SiteLink to={lawLink('23015')}>Find an electoral district →</SiteLink>}
    </div>
    <div className="law-shelf__grid">
      {cards.map(([key, title, text, asset, style]) => {
        const target = topicChoice(key, query) || lawLink(key)
        return <SiteLink to={target} className="law-topic" key={key}>
          <div className={'law-topic__art topic-' + style} aria-hidden="true">
            <TopicImage asset={asset} style={style} target={target} />
          </div>
          <div className="law-topic__info"><h3>{title}</h3><p>{topicText(target, text)}</p></div>
        </SiteLink>
      })}
    </div>
  </section>)
}

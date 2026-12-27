// The pictures on the story cards. It needs none of the laws, so the front page can draw it.
import { useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { prepareMap } from './mapGeometry.js'
import { JsonFile } from './LawParts.jsx'
import { storyOf } from './lawStories.js'
import wards from './francophoneWards.json' with { type: 'json' }
import transit from '../../artwork/bc-transit/bc-transit-loop-colour-flat.svg?url'
import forest from '../../artwork/internal/forest-service-green-gold/bc-forest-service.svg?url'
import flag from '../../artwork/bc-ferries/legacy-geometric-flag.svg?url'
import { ARMS } from '../assets/crestMark.js'
import poster from '../posters/wildlife-trees/thumbnail.jpg'
import parks from './art/parks.webp'
import road from './art/road.webp'
import road1921 from './art/1921-tab.webp'
import road1922 from './art/1922-tab.webp'
import cove from './art/cove.webp'
import peaks from './art/mountains.webp'

const council = (import.meta.env?.BASE_URL || '/') + 'identity-collected/innovate-bc/innovate-bc-2024-colour.svg'
const mapFile = (import.meta.env?.BASE_URL || '/') + 'health-geography/boundaries/authorities-2001.geojson'

/** What each card shows: a picture, or a drawing this file makes (`style`). */
const ART = {
  96436: [parks, 'plate'], 96318: [road, 'plate'], '262_2023': [transit, 'mark'], vanch: [null, 'city'],
  '293_2001': [null, 'health'], '14_2004': [poster, 'poster'], '137_2014': [forest, 'forest'], '213_99': [null, 'school'],
  96380: [flag, 'flag'], '371_93': [null, 'pay'], 96415: [council, 'mark'], 96066: [null, 'arms']
}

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

export function TopicImage({ asset, style, target }) {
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
    const [n, , , , name] = wards.find(([n]) => n === (target.lawDistrict || '57'))
    return <div className="topic-school"><b>SD {n}</b><span>{name}</span></div>
  }
  const supplier = target.section === 'sch1:7'
  const amount = ((supplier ? 2500000 : 7500000) + (target.payCents ?? 1)) / 100
  const [label, value] = target.payKind === 'elected' ? ['Elected officials', 'Listed by name']
    : target.payKind === 'board' ? ['Board members', 'Listed by name']
    : [supplier ? 'Supplier payments' : 'Annual pay', '$' + amount.toLocaleString('en-CA', { minimumFractionDigits: 2 })]
  return <div className="topic-amount"><span>{label}</span><b>{value}</b><i /></div>
}

/** One shelf of story cards, by the law of each. `aim` says what a card opens, `about` what it says. */
export const StoryShelf = ({ title, keys, more, aim, about, level: Level = 'h2' }) => <div className="law-story-shelf">
  <div className="law-shelf__head"><Level>{title}</Level>{more}</div>
  <div className="law-shelf__grid">{keys.map((key) => {
    const { title: name, question } = storyOf(key)
    const [asset, style] = ART[key]
    const target = aim(key)
    return <SiteLink to={target} className="law-topic" key={key}>
      <div className={'law-topic__art topic-' + style} aria-hidden="true"><TopicImage asset={asset} style={style} target={target} /></div>
      <div className="law-topic__info">{Level === 'h2' ? <h3>{name}</h3> : <h4>{name}</h4>}<p>{about ? about(target, question) : question}</p></div>
    </SiteLink>
  })}</div>
</div>

import { formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { External } from './LawParts.jsx'
import { lawLink, maps, roadPlates } from './links.js'

const roadDates = [
  [formatDate('1920-07-15'), 'District 2 switches to the right',
    'Drivers in Prince George switched to the right with the rest of District 2. In District 1, including Vancouver Island, drivers still kept left.'],
  [formatDate('1921-12-03'), 'District 1 prepares to switch',
    'Drivers still followed different rules. A change to the law set the switch in District 1 for six in the morning on New Year’s Day.'],
  [formatDate('1922-01-01'), 'Both districts keep right',
    'At 6 a.m. drivers in District 1 changed sides. From then on, drivers across BC kept right.']
]

function Car({ across, down }) {
  return <g transform={'translate(' + across + ' ' + (down ? 44 : 100) + ') rotate(' + (down ? 180 : 0) + ')'}>
    <rect x="-14" y="-22" width="28" height="44" rx="5" fill="var(--ink)" />
    <g fill="var(--surface)">
      <rect x="-10" y="-11" width="20" height="6" rx="1" />
      <rect x="-10" y="9" width="20" height="4" rx="1" />
      <circle cx="-9" cy="-18" r="2" />
      <circle cx="9" cy="-18" r="2" />
    </g>
  </g>
}

function Road({ n, left = false }) {
  const across = left ? 35 : 93
  return <div>
    <span className="law-eyebrow">District {n}</span>
    <svg viewBox="0 0 128 144" aria-hidden="true">
      <rect width="128" height="144" fill="var(--surface)" />
      <path d="M7 0V144 M121 0V144" stroke="var(--ink)" strokeWidth="2" opacity=".4" />
      <path d="M64 0V144" stroke="var(--ink)" strokeWidth="2" strokeDasharray="9 6" opacity=".55" />
      <Car across={across} />
      <Car across={128 - across} down />
      {[0, 180].map(angle => <path key={angle}
        transform={'rotate(' + angle + ' 64 72) translate(' + across + ' 29)'}
        stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"
        d="M0 20V-6M-8 2L0-6L8 2" />)}
    </svg>
    <b>Keep {left ? 'left' : 'right'}</b>
  </div>
}

export default function RoadStory({ plate, select }) {
  const i = Math.max(0, roadPlates.indexOf(plate))
  const [date, title, note] = roadDates[i]
  return <section>
    <div className="law-hero">
      <div className="law-hero__words">
        <span className="law-eyebrow">Driving in BC</span>
        <h2>When did BC switch sides?</h2>
        <p>{note}</p>
        <div className="law-row">
          <External href={maps + 'projects/bc-rule-of-road'}>Open the map</External>
          <SiteLink to={{ view: 'plates', plate: roadPlates[i] }}>{formatDate(1920 + i)} licence plate</SiteLink>
        </div>
      </div>
      <div className="law-art law-road">
        <div className="law-traffic" aria-live="polite" aria-atomic="true">
          <Road n={1} left={i !== 2} /><Road n={2} />
          <span>{date} · {title}</span>
        </div>
        <div className="law-choose" role="group" aria-label="Compare driving rules by year">
          {roadPlates.map((id, n) => <button key={id} type="button" aria-pressed={n === i} onClick={() => select(id)}>{formatDate(1920 + n)}</button>)}
        </div>
      </div>
    </div>
    <div className="law-timeline">
      <div><span className="law-tag">{roadDates[0][0]}</span>
        <SiteLink to={{ view: 'posters', poster: 'rule-of-road-1920' }}>District 2 poster</SiteLink>
        <p>District 2 switched to the right. District 1 still kept left.</p></div>
      <div><span className="law-tag">{roadDates[1][0]}</span>
        <SiteLink to={{ view: 'posters', poster: 'rule-of-road-1921' }}>District 1 poster</SiteLink>
        <p>The province set the date for the rest of BC to switch.</p></div>
      <div><span className="law-tag">{roadDates[2][0]}</span>
        <SiteLink to={lawLink('96318', 'body:150', { plate: roadPlates[i], lawTab: 'sections' })}>Today’s driving rule</SiteLink>
        <p>Drivers across BC kept right. The modern Motor Vehicle Act also covers <SiteLink to={lawLink('96318', 'body:12', { plate: roadPlates[i] })}>licence plates</SiteLink>.</p></div>
    </div>
  </section>
}

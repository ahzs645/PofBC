import { formatDate } from '../site/dates.js'
import { Select } from '../site/ui/Select.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { byKey } from './laws.js'
import { lawLink, governmentLink } from './links.js'
import { storyLink, storyOf } from './lawStories.js'
import { electoralDistricts } from './electoralDistricts.js'

const names = [
  ['96415tca', '1996', 'Science Council Act', 'science-council-of-bc', 2001],
  ['96415tcb', '2003', 'Innovation and Science Council Act', 'science-council-of-bc', 2003],
  ['96415a', '2006', 'British Columbia Innovation Council Act', 'bc-innovation-council', 2004],
  ['96415', '2018', 'Innovate BC Act', 'innovate-bc', 2018]
]
const statutes = [
  ['96108', '1996', '75 districts'],
  ['99031rep', '1999', '79 districts'],
  ['08014', '2008', '85 districts'],
  ['15039', '2015', '87 districts'],
  ['23015', '2023', '93 districts']
]

function DistrictFinder({ params, change }) {
  const selected = params.get('districtCode')
  const code = electoralDistricts.some(([id]) => id === selected) ? selected : ''
  const setCode = value => change({ districtCode: value || null })
  const district = electoralDistricts.find(([id]) => id === code)
  return <div className="law-district-finder">
    <label htmlFor="law-electoral-district">Find an electoral district</label>
    <Select id="law-electoral-district" value={code} onChange={setCode} searchable
      placeholder="Search by name or code" display={district?.[1]}>
      {electoralDistricts.map(([id, name]) => <option key={id} value={id}>{name} · {id}</option>)}
    </Select>
    <output htmlFor="law-electoral-district">{district && <><strong>{district[1]}</strong> · District code {code}</>}</output>
  </div>
}

export default function HistoryStory({ law, params, change }) {
  const council = names.some(r => r[0] === law.key)
  const rows = council ? names : statutes
  const index = rows.findIndex(r => r[0] === law.key)
  if (index < 0) return null
  const current = rows[index]
  const when = index > 0 && byKey.get(rows[index - 1][0])?.status?.date
  const person = council ? current[3] : 'chief-electoral-officer'
  const year = council ? current[4] : Number(current[1])
  return <div className="law-hero law-history-story">
    <div className="law-hero__words">
      <span className="law-eyebrow">{council ? 'Science and technology' : 'Electoral Districts Act'}</span>
      <h2>{council ? 'From Science Council to Innovate BC' : 'From 75 to 93 electoral districts'}</h2>
      <p>{council
        ? 'One Act has had four titles. Choose a year to see when the name changed.'
        : 'Each district elects one member of the Legislative Assembly. Choose a year to see when that Act replaced the one before it.'}</p>
      {law.key === '96415a' && <p>The BC Innovation Council launched in {formatDate('2004-10')}, before the Act took its name.</p>}
      {law.key === '23015' && <DistrictFinder params={params} change={change} />}
      <div className="law-row">
        {['96108', '23015'].includes(law.key) && <SiteLink to={lawLink('96107', 'body:10')}>How boundaries are proposed</SiteLink>}
        {law.key === '99031rep' && <SiteLink to={lawLink('96107', 'body:12')}>How proposals change</SiteLink>}
        <SiteLink to={governmentLink(person, year)}>{council ? 'Council' : 'Chief Electoral Officer'} in {formatDate(year)}</SiteLink>
        <SiteLink to={{ view: 'gallery', subject: council ? person : 'electoral-boundaries-commission' }}>{council ? 'Council logos' : 'Boundaries commission logos'}</SiteLink>
      </div>
    </div>
    <div className="law-art">
      <ol className="law-steps" aria-label={council ? 'Act titles by year' : 'Electoral districts by year of the Act'}>
        {rows.map(([key, year, caption]) => <li key={key}>
          <SiteLink to={storyOf(key) ? storyLink(key) : lawLink(key)} aria-current={key === law.key ? 'step' : undefined}
            aria-label={council ? undefined : 'Electoral Districts Act, ' + formatDate(year) + ', ' + caption}>
            <b>{formatDate(year)}</b><span>{caption}</span>
          </SiteLink>
        </li>)}
      </ol>
      <p className="law-change-date">{when
        ? (council ? 'The title changed on ' : 'This Act replaced the previous law on ') + formatDate(when) + '.'
        : 'The timeline starts with the ' + formatDate('1996') + ' revision.'}</p>
    </div>
  </div>
}

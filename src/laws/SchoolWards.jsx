import { Select } from '../site/ui/Select.jsx'
import { formatDate } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { lawLink } from './links.js'
import { schoolWards } from './laws.js'
import { districtSchedule } from './discover.js'

const sorted = [...schoolWards].sort(([a], [b]) => Number(a) - Number(b))

export default function SchoolWards({ current, choose }) {
  const [id, ward, letter, former, name] = schoolWards.find(([n]) => n === current) || schoolWards.find(([n]) => n === '57')
  const members = schoolWards.filter(row => row[1] === ward)
  return <section>
    <div className="law-hero">
      <div className="law-hero__words">
        <span className="law-eyebrow">Francophone school elections</span>
        <h2>Find your school board ward</h2>
        <p>Eligible members of the Conseil scolaire francophone elect one trustee for the ward where they live. Choose one of 59 school districts to see which others share its ward.</p>
        <div className="law-row">
          <SiteLink to={{ view: 'school-districts', district: 'school-district-93' }}>Francophone school district</SiteLink>
          <SiteLink to={lawLink('96412', 'body:5')}>Language of instruction</SiteLink>
          <SiteLink to={lawLink('96412', 'body:166.14')}>Who can vote?</SiteLink>
          <SiteLink to={lawLink('213_99', 'body:6', { lawDistrict: id, lawTab: 'sections' })}>One trustee per ward</SiteLink>
        </div>
      </div>
      <div className="law-art">
        <div className="law-area">
          <label className="law-eyebrow" htmlFor="law-district">School district</label>
          <Select id="law-district" value={id} onChange={choose}>
            {sorted.map(([n, , , , title]) => <option key={n} value={n}>SD {n} · {title}</option>)}
          </Select>
          <div className="law-ward-card" aria-live="polite" aria-atomic="true">
            <b>{ward}</b>
            <span>{members.length} districts in this ward</span>
            <SiteLink to={districtSchedule(id)}>Find SD {id} in Schedule A · ({letter})</SiteLink>
            {id === '83' && <p>The ward list still calls this district {former}. The board adopted {name} on {formatDate('2024-09-24')}. BC made the name official on {formatDate('2025-12-15')}.</p>}
          </div>
          <SiteLink to={{ view: 'school-districts', district: 'school-district-' + id }}>School district {id}</SiteLink>
        </div>
      </div>
    </div>
    <div className="law-ward law-inner">
      <h4>Districts in {ward}</h4>
      <div className="law-row">{members.map(([n, , , , title]) => <button key={n} type="button" aria-pressed={id === n} onClick={() => choose(n)}>
        SD {n} · {title}
      </button>)}</div>
      <p className="law-note">These wards are for elections. School enrolment areas can differ.
        {id !== '83' && <> <button type="button" onClick={() => choose('83')}>See district 83’s new name</button></>}</p>
    </div>
  </section>
}

import { SiteLink } from '../site/navigation.jsx'
import { External } from './LawParts.jsx'
import { lawLink, maps } from './links.js'
import { parcelCases } from './laws.js'

const area = hundredths => (hundredths / 100).toLocaleString('en-CA', { maximumFractionDigits: 2 })

export function ParcelStory({ selected, choose }) {
  const current = parcelCases.find(row => row.hundredths === selected) || parcelCases.find(row => row.hundredths === 28099)
  const { areaBand, hundredths, transitSizeMet } = current
  return <section>
    <div className="law-hero">
      <div className="law-hero__words">
        <span className="law-eyebrow">Housing</span>
        <h2>How lot size affects zoning</h2>
        <p>Where these rules apply, zoning must allow at least three homes on a lot of 280 m². Just above that size, the minimum rises to four. Choose a lot size to compare.</p>
        <div className="law-row">
          <External href={maps + 'bc-assessment/?sixUnitTransit=1'}>Open the transit map</External>
        </div>
      </div>
      <div className="law-art law-size">
        <div className="law-area" aria-live="polite" aria-atomic="true">
          <span className="law-eyebrow">Lot size</span>
          <strong>{area(hundredths)} m²</strong>
          <div><span>Usual minimum</span><b>{areaBand ? areaBand + ' homes' : 'Exempt'}</b></div>
          <div><span>Six-home transit rule</span><b>{areaBand === null ? 'Exempt' : transitSizeMet ? 'Meets size test' : 'Too small'}</b></div>
          <p>{areaBand === null ? 'Lots over 4,050 m² are exempt from both of these minimums.' :
            'Location, zoning, bus service and exemptions also affect which minimum applies.'}</p>
        </div>
        <div className="law-choose" role="group" aria-label="Lot size in square metres">
          {parcelCases.map(row => <button key={row.hundredths} type="button" aria-pressed={row === current}
            onClick={() => choose(row.hundredths)}>{area(row.hundredths)}</button>)}
        </div>
      </div>
    </div>
    <div className="law-timeline">
      <div><span className="law-tag law-area-unit">280 m²</span>
        <SiteLink to={lawLink('262_2023', 'body:2', { area: hundredths, lawTab: 'sections' })}>Minimum number of homes</SiteLink>
        <p>A lot of exactly 280 m² still falls under the three-home rule.</p></div>
      <div><span className="law-tag law-area-unit">281 m²</span>
        <SiteLink to={lawLink('r15001', 'body:481.3')}>Local Government Act</SiteLink>
        <p>From 281 m², zoning may need to allow six homes if any part of the lot is within 400 m of a qualifying bus stop.</p></div>
      <div><span className="law-tag law-area-unit">4,050 m²</span>
        <SiteLink to={lawLink('r15001', 'body:481.4')}>Exemptions</SiteLink>
        <p>The large-lot exemption starts just above 4,050 m².</p></div>
    </div>
  </section>
}

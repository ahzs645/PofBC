import { datesInText } from '../site/dates.js'
import { lazy, Suspense } from 'react'
import { ExternalLink } from '../site/SourceList.jsx'
import { Select } from '../site/ui/Select.jsx'
import { SiteLink } from '../site/navigation.jsx'
import { areaById, areaLabel, areasForRecord, SERVICE_AREAS } from './serviceAreas.js'
import { POLICE_BOUNDARY_REFERENCE } from './catalogue.js'

const PoliceAtlas = lazy(() => import('./PoliceAtlas.jsx'))
const municipalities = SERVICE_AREAS.filter((area) => area.layer === 'municipalities')
const reserves = SERVICE_AREAS.filter((area) => area.layer === 'reserves')
const linked = municipalities.filter((area) => area.record).length
const reserveLaw = 'https://free.bcpublications.ca/civix/document/id/complete/statreg/389_99'

export function PoliceMap({ areaId, onSelect }) {
  const selected = areaById.get(areaId)
  const record = selected?.record
  const tribal = selected?.layer === 'reserves' || areaId === 'reserves'
  const layer = tribal ? 'reserves' : 'municipalities'
  const options = tribal ? reserves : municipalities
  const others = record && !tribal ? areasForRecord(record.id).filter((area) => area !== selected) : []
  const source = tribal ? 'indian-reserves-and-band-names-administrative-boundaries' : 'municipalities-legally-defined-administrative-areas-of-bc'
  const select = (id) => onSelect(id || (tribal ? 'reserves' : ''))
  return <section className="police-map police__browse" aria-label="Service map">
    <div className="panel directory-tools">
      <label className="police__filter"><span id="police-layer">Map layer</span>
        <Select aria-labelledby="police-layer" value={layer} onChange={(value) => onSelect(value === 'reserves' ? 'reserves' : '')}>
          <option value="municipalities">Municipalities</option>
          <option value="reserves">Stl’atl’imx reserve schedule</option>
        </Select>
      </label>
      <label className="police__search"><span id="police-place">{tribal ? 'Reserve name or number' : 'Municipality'}</span>
        <Select aria-labelledby="police-place" value={selected?.id ?? ''} onChange={select}>
          <option value="">{tribal ? 'All scheduled reserves' : 'All municipalities'} ({options.length})</option>
          {options.map((area) => <option key={area.id} value={area.id}>{areaLabel(area)}</option>)}
        </Select>
      </label>
    </div>
    <p className="police-map__scope">{tribal
      ? 'These outlines show reserves listed in the Stl’atl’imx regulation. They do not represent traditional territory.'
      : 'Municipal boundaries show where a local government or police service documents a connection. These outlines do not define police jurisdiction or show all rural and overlapping services.'}</p>
    <div className="police-map__layout">
      <div>
        <Suspense fallback={<p role="status">Loading map…</p>}>
          <PoliceAtlas key={layer} layer={layer} selectedId={selected?.id} onSelect={select} />
        </Suspense>
        <div className="police-map__legend hm">
          {tribal ? <span><i className="hm-c5" />Scheduled reserve</span> : <>
            <span><i className="hm-c0" />Municipal police</span>
            <span><i className="hm-c2" />RCMP</span>
            <span><i className="hm-c4" />Unconfirmed</span>
          </>}
          <span><i className="police-map__active" />Selected</span>
        </div>
      </div>
      <aside className="police-map__panel" aria-live="polite">
        <p className="police__eyebrow">{tribal ? 'Stl’atl’imx reserve schedule' : 'Municipal policing'}</p>
        <h3>{selected ? areaLabel(selected) : tribal ? 'Designated reserves' : 'Find a local service'}</h3>
        {selected ? <>
          {selected.communities && <p>Listed under {selected.communities.map((c) => c.currentName).join(' and ')} in the service schedule.</p>}
          {record ? <>
            <SiteLink className="police-map__service" to={{ view: 'police', police: record.id }}>{record.name} →</SiteLink>
            <p>{datesInText(record.jurisdictionSummary)}</p>
            {selected.evidence && <p>Listed as “{selected.evidence}” in the service record.</p>}
            {selected.source && <p>{datesInText(selected.source.note)}{' '}<ExternalLink href={selected.source.url}>Municipal source</ExternalLink></p>}
            {record.website && <ExternalLink href={record.website}>Official website</ExternalLink>}
            {others.length > 0 && <div className="police-map__others">Other municipalities served
              {others.map((area) => <button key={area.id} className="police__text-button" onClick={() => select(area.id)}>{area.name}</button>)}
            </div>}
          </> : <p>No service link has been confirmed for this municipality. An office name alone does not establish coverage.</p>}
        </> : <>
          {areaId && areaId !== 'reserves' && <p role="status">Unknown area. Choose another place.</p>}
          <p>Choose a place from the list or select a dot to zoom to its boundary. Each dot marks an area. Police stations are not shown.</p>
          <p>{tribal
            ? `The regulation lists 79 references across 10 communities. Shared entries appear once on this map of ${reserves.length} reserves.`
            : `${linked} of ${municipalities.length} municipalities have a documented service link. The remaining ${municipalities.length - linked} are marked unconfirmed.`}</p>
          {tribal && <SiteLink to={{ view: 'police', police: 'stlatlimx-tribal-police' }}>Read the service record →</SiteLink>}
        </>}
        <div className="police-map__sources">
          <p>Administrative outlines retrieved 15 December 2026 and simplified for display.</p>
          <ExternalLink href={`https://catalogue.data.gov.bc.ca/dataset/${source}`}>{tribal ? 'Natural Resources Canada' : 'Province of British Columbia'}</ExternalLink>
          <ExternalLink href={tribal ? 'https://open.canada.ca/en/open-government-licence-canada' : 'https://www2.gov.bc.ca/gov/content?id=A519A56BC2BF44E4A008B33FCF527F61'}>Open Government Licence</ExternalLink>
          {tribal ? <ExternalLink href={reserveLaw}>Service regulation</ExternalLink> : <>
            <ExternalLink href={POLICE_BOUNDARY_REFERENCE.viewerUrl}>Provincial police boundary map</ExternalLink>
            <p>The separate provincial layer has older service assignments and access-only terms. See the boundary notes below.</p>
          </>}
        </div>
      </aside>
    </div>
  </section>
}

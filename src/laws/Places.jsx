import { useMemo } from 'react'
import { SiteLink } from '../site/navigation.jsx'
import { prepareMap } from './mapGeometry.js'
import { CopyLaw, External, JsonFile } from './LawParts.jsx'
import { byKey, siteName } from './laws.js'
import { displayTitle } from './directory.js'
import { markers, placeById, placeHere, places, placesPage } from './places.js'
import { mapsPage } from './treatyMaps.js'
import { TreatyMaps } from './TreatyMaps.jsx'

const mapFile = (import.meta.env?.BASE_URL || '/') + 'health-geography/boundaries/authorities-2001.geojson'

export function PlaceLinks({ place }) {
  return <div className="law-row">
    {place.topic && <SiteLink to={place.topic}>{place.story}</SiteLink>}
    <SiteLink to={place.object.to}>{place.object.label}</SiteLink>
    <External href={place.url}>{place.action}</External>
    {place.warning && <span className="law-note">{place.warning}</span>}
  </div>
}

export function PlaceResult({ place }) {
  return <div className="law-block">
    <h3><SiteLink to={placesPage(place.id)}>{place.title}</SiteLink></h3>
    <p>{place.question}</p>
  </div>
}

export function PlaceMention({ law, site, via }) {
  const place = placeHere(law.key, site)
  if (!place) return null
  const back = via === 'place-' + place.id
  return <div className="law-row law-place-link">
    <SiteLink to={placesPage(place.id)}>{back ? '← Back to ' : 'Explore '}{place.title}</SiteLink>
    {!back && <span className="law-note">{place.question}</span>}
  </div>
}

function MapView({ geo, labels }) {
  const { projection, d } = useMemo(() => {
    const { features, projection, path } = prepareMap(geo, 420, 370)
    return { projection, d: path({ type: 'FeatureCollection', features }) }
  }, [geo])
  return <svg className="law-place-map" viewBox="0 0 462 374" role="img"
    aria-label={'British Columbia showing ' + labels.map(([label]) => label).join(' and ')}>
    <path d={d} />
    {labels.map(([name, lon, lat]) => {
      const [x, y] = projection([lon, lat])
      return <g key={name} transform={'translate(' + x + ',' + y + ')'}>
        <circle r="6" />
        <text x="13" y="5">{name}</text>
      </g>
    })}
  </svg>
}

function SectionRow({ label, to }) {
  const law = byKey.get(to.law)
  return <li>
    <SiteLink to={to}>{label}</SiteLink>
    <span className="law-note">{displayTitle(law)} · {siteName(to.section, law)}</span>
  </li>
}

export function Places({ id, showMaps }) {
  const place = showMaps ? null : placeById(id) || places[0]
  const labels = place && markers[place.id]
  return <>
    <nav className="law-toolbar law-nav" aria-label="Explore by place">
      <SiteLink to={{ view: 'laws', lawScope: 'look' }}>← Look up</SiteLink>
      <span className="law-tag">Explore by place</span>
      <CopyLaw />
    </nav>
    <section className="law-document law-place" aria-labelledby="law-place-heading">
      <nav className="law-place-tabs" aria-label="Choose a place">
        {places.map(item => <SiteLink key={item.id} to={placesPage(item.id)}
          aria-current={item.id === place?.id ? 'page' : undefined}>{item.label}</SiteLink>)}
        <SiteLink to={mapsPage()} aria-current={showMaps ? 'page' : undefined}>Treaty maps</SiteLink>
      </nav>
      {showMaps ? <TreatyMaps /> : <PlaceStory place={place} labels={labels} />}
    </section>
    {labels && <footer className="law-notice">Contains information licensed under the Open Government Licence – British Columbia.</footer>}
  </>
}

function PlaceStory({ place, labels }) {
  return <>
    <div className="law-place-story">
      <div className="law-heading">
        <span className="law-tag">{place.title}</span>
        <h2 id="law-place-heading">{place.question}</h2>
        <p>{place.answer}</p>
        <dl className="law-place-compare">
          {place.comparison.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
        </dl>
        {place.note && <p className="law-note">{place.note}</p>}
      </div>
      {labels && <figure>
        <JsonFile url={mapFile} label="the map of British Columbia" render={geo => <MapView geo={geo} labels={labels} />} />
        {place.caption && <figcaption className="law-note">{place.caption}</figcaption>}
      </figure>}
    </div>
    <div className="law-place-reading">
      <div>
        <h3>Read the law</h3>
        <ul className="law-list">{place.sections.map(row => <SectionRow key={row.label} {...row} />)}</ul>
      </div>
      <div>
        <h3>Explore further</h3>
        <PlaceLinks place={place} />
      </div>
    </div>
  </>
}

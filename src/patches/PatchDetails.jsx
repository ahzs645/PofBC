// What the patch and badge viewers both show beside a design: where it was seen, and its history.

import { datesInText } from '../site/dates.js'
import { SiteLink } from '../site/navigation.jsx'
import { historyOf } from './patchHistory.js'
import { CERTAINTY, postersForPatch } from '../posters/connections.js'

/** The images a design was seen in: one per source (S27-O01 and S27-O03 are both source S27). */
export const photosOf = (patch) => {
  const photos = new Map()
  for (const { id, sourceUrl } of patch.sightings ?? []) {
    const photo = id.replace(/-O\d+$/, '')
    if (!photos.has(photo)) photos.set(photo, { photo, sourceUrl, ids: [] })
    photos.get(photo).ids.push(id)
  }
  return [...photos.values()]
}

/** Cited historical context, a Forest Oval's own history, dated specimens and related badge photographs. */
export function PatchHistory({ patch }) {
  const { notes, logo, specimens, relatedSpecimens } = historyOf(patch)
  // The printed pieces tied to this patch, read back from the posters' connection registry.
  const printed = postersForPatch(patch.id)
  if (!notes.length && !logo && !printed.length && !specimens.length && !relatedSpecimens.length) return null
  return (
    <section className="patch__history" aria-label="History">
      <h3>History</h3>
      {notes.length > 0 && (
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              <span className="patch__era">{note.era}</span> {note.text}{' '}
              {note.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && ' · '}
                  <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                </span>
              ))}
            </li>
          ))}
        </ul>
      )}
      {notes.length > 0 && (
        <p className="patch__source">
          These sources date institutional events or documented uses of wording. They do not establish when this {patch.collection === 'badges' ? 'badge' : 'patch'} was adopted, made or issued.
        </p>
      )}
      {specimens.length > 0 && (
        <>
          <ul>
            {specimens.map((specimen) => (
              <li key={specimen.id}>
                <span className="patch__era">{specimen.era}</span> {datesInText(specimen.text)}{' '}
                <a href={specimen.source.url} target="_blank" rel="noreferrer">{specimen.source.title}</a>
              </li>
            ))}
          </ul>
          <p className="patch__source">
            A listing’s year dates that specimen, not the design: no record of when the {patch.collection === 'badges' ? 'badge' : 'patch'} was adopted or issued is cited.
          </p>
        </>
      )}
      {relatedSpecimens.length > 0 && (
        <>
          <h3>Related photographed badges</h3>
          <p className="patch__source">These are related badge families; an exact die, artwork or specimen match has not been established.</p>
          <ul>
            {relatedSpecimens.map((specimen) => (
              <li key={specimen.id}>
                <span className="patch__era">{specimen.era}</span> {datesInText(specimen.text)}{' '}
                <a href={specimen.source.url} target="_blank" rel="noreferrer">{specimen.source.title}</a>
              </li>
            ))}
          </ul>
        </>
      )}
      {logo && (
        <p className="patch__source">
          {logo.evidence}. <SiteLink to={{ view: 'internal', internal: 'forests', 'internal-logo': logo.id }}>{logo.name} in Departmental Logos</SiteLink> has
          its dated research.
        </p>
      )}
      {printed.length > 0 && (
        <>
          <h3>In print</h3>
          <ul>
            {printed.map((entry) => (
              <li key={entry.poster + entry.rel}>
                <span className="patch__era">{CERTAINTY[entry.certainty]}</span> <SiteLink to={entry.to}>{entry.title}</SiteLink>, in Posters: {entry.rel.toLowerCase()}.
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

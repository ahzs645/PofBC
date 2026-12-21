// Documentary sources and qualified relationships; these links do not create artwork entries.

import { datesInText } from '../site/dates.js'
import { FOREST_ARCHIVE, archiveSourcesForLogo } from './forestArchive.js'
import { FOREST_LOGOS } from './forestLogos.js'
import { forestPlace } from './internalPlaces.js'
import { SiteLink } from '../site/navigation.jsx'
import { Disclosure } from '../site/Disclosure.jsx'

const GROUPS = [
  { kind: 'publication', title: 'Publications' },
  { kind: 'sign', title: 'Signs and station photographs' },
  { kind: 'badge', title: 'Badges and identification tags' }
]

const JURISDICTIONS = {
  provincial: 'British Columbia forestry',
  federal: 'Federal / Dominion of Canada',
  unconfirmed: 'Issuing organization unconfirmed'
}

/** A source catalogue, or the subset associated with one mark. */
export function ForestArchiveSources({ logoId = null }) {
  const entries = logoId
    ? archiveSourcesForLogo(logoId)
    : FOREST_ARCHIVE.map((record) => ({ record }))
  if (!entries.length) return null
  const headingId = logoId ? 'forest-mark-archive-title' : 'forest-archive-title'
  return (
    <section className="panel gallery__about" aria-labelledby={headingId}>
      <h2 id={headingId}>{logoId ? 'Related archive photographs' : 'Forestry archive sources'}</h2>
      <p>
        Photographs and publication scans from the BC Forest Service Centenary Society.
        Each date below identifies what the source establishes. Related ovals and badge families
        can differ in their lettering, layout and manufacture.
      </p>
      {GROUPS.map(({ kind, title }) => {
        const group = entries.filter(({ record }) => record.kind === kind)
        if (!group.length) return null
        return (
          <Disclosure key={kind} summary={`${title} · ${group.length} ${group.length === 1 ? 'source' : 'sources'}`}>
            <ul className="gallery__history-records">
              {group.map(({ record, note }) => (
                <li key={record.id}>
                  <h3>{record.title}</h3>
                  <p className="gallery__note">
                    Gallery item {record.id} · {JURISDICTIONS[record.jurisdiction]} · Credit: {datesInText(record.credit)}
                  </p>
                  <p><strong>{record.dateEvidence.label}.</strong> {datesInText(record.dateEvidence.note)}</p>
                  {note && <p>{note}</p>}
                  <p>
                    <a href={record.source.url} target="_blank" rel="noreferrer">Source record and caption</a>
                    {' · '}
                    <a href={record.source.imageUrl} target="_blank" rel="noreferrer">Source image</a>
                  </p>
                  <Disclosure summary="Source notes and relationships">
                    <p className="gallery__note">
                      Gallery date field: {record.rawDisplayedDate ?? 'not supplied'}.
                      {' '}The record does not define this field as an upload or manufacture date.
                    </p>
                    <ul>
                      {record.notes.map((line) => <li key={line}>{line}</li>)}
                      {(record.supportingSources ?? []).map((source) => (
                        <li key={source.url}>
                          Supporting source: <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a>
                        </li>
                      ))}
                      {record.maker && <li>Maker: {record.maker}.</li>}
                      {record.material && <li>Material: {record.material}.</li>}
                      {record.photographer && <li>Photographer: {record.photographer}.</li>}
                      {record.specimenInscription && <li>Specimen inscription: {record.specimenInscription}.</li>}
                      {record.relatedLogos.filter((link) => link.id !== logoId).map((link) => (
                        <li key={link.id}>
                          <SiteLink to={forestPlace(link.id)}>
                            {FOREST_LOGOS.find((logo) => logo.id === link.id)?.name ?? link.id}
                          </SiteLink>
                          {': '}{datesInText(link.note)}
                        </li>
                      ))}
                      {record.relatedPatches.map((link) => (
                        <li key={link.id}>
                          <SiteLink to={{ view: 'badges', patch: link.id }}>Related badge {link.id}</SiteLink>
                          {': '}{datesInText(link.note)}
                        </li>
                      ))}
                    </ul>
                  </Disclosure>
                </li>
              ))}
            </ul>
          </Disclosure>
        )
      })}
    </section>
  )
}

import historic from '../../artwork/survey-markers/historic-manifest.json' with { type: 'json' }
import modern from '../../artwork/survey-markers/modern-manifest.json' with { type: 'json' }
import { organizationsForMarker } from './organizations.js'

const union = (parts, fallback) => {
  if (!parts.length) return fallback
  const x = Math.min(...parts.map(({ bounds }) => bounds[0]))
  const y = Math.min(...parts.map(({ bounds }) => bounds[1]))
  return {
    x, y,
    w: Math.max(...parts.map(({ bounds: [left, , width] }) => left + width)) - x,
    h: Math.max(...parts.map(({ bounds: [, top, , height] }) => top + height)) - y
  }
}

export const geometryForMarker = (marker) => {
  const older = historic.specimens.find(({ prefix }) => prefix === marker.prefix)
  if (older) return older.parts.map((part) => ({ ...part, svgId: part.id }))
  return modern.artworks.find(({ id }) => id === marker.id)?.variants.material.parts ?? []
}

const uniqueSources = (sources) => [...new Map(sources.map((source) => [source.href ?? source.label, source])).values()]

const extraDownloads = (marker) => {
  if (marker.kind === 'Legal survey' && marker.series === 'modern-legal') return [
    { label: 'Lettering and crown only · SVG', file: 'survey-markers/bc-survey-modern-circular-legal-identity-reconstruction.svg' },
    { label: 'Compact legal crown · SVG', file: 'survey-markers/bc-survey-modern-legal-loop-crown-reconstruction.svg' }
  ]
  if (marker.id === 'control-round-2001') return [
    { label: 'Lettering and crown only · SVG', file: 'survey-markers/bc-survey-circular-provincial-control-identity-reconstruction.svg' },
    { label: 'Angular control crown · SVG', file: 'survey-markers/bc-survey-round-control-angular-crown-reconstruction.svg' }
  ]
  if (marker.id === 'control-square') return [
    { label: 'Lettering and crown only · SVG', file: 'survey-markers/bc-survey-rounded-square-provincial-control-identity-reconstruction.svg' },
    { label: 'Linear control crown · SVG', file: 'survey-markers/bc-survey-square-control-linear-crown-reconstruction.svg' }
  ]
  return []
}

/** The existing object viewer supplies zoom, keyboard navigation, a tour and vector export. */
export const markerModule = (marker) => {
  const geometry = geometryForMarker(marker)
  const matching = (pattern) => geometry.filter(({ svgId }) => pattern.test(svgId))
  const organizations = organizationsForMarker(marker.id)
  const sources = uniqueSources([...marker.sources, ...organizations.flatMap((organization) => organization.sources)])
  const part = (label, panel, groups = [], hint) => ({
    label, hint, box: union(groups, marker.view), pad: .08,
    ...(groups.length ? { layer: groups.map(({ svgId }) => `#${svgId}`).join(', '), hit: 'shape' } : {}),
    panel
  })

  const parts = {
    overview: part('Whole marker', {
      eyebrow: 'British Columbia · photographic reconstruction',
      heading: marker.title,
      lede: marker.blurb,
      blocks: [
        { facts: [
          ['Function', marker.kind],
          ['Date evidence', marker.when],
          ['Artwork', 'Vector reconstruction; lettering is outlined and crown details are interpreted'],
          ['Physical construction', 'Face shown; the anchor and dimensions are not established by this drawing']
        ] },
        { note: marker.note },
        { h: 'Download this reconstruction' },
        { downloads: [
          { label: 'Bronze interpretation · SVG', file: marker.file },
          { label: 'Monochrome · SVG', file: marker.monoFile }
        ] },
        { h: 'Related organizations' },
        { links: organizations },
        { sources: marker.sources }
      ]
    }),
    crown: part('Crown', {
      eyebrow: 'Manufactured face · reconstructed detail',
      heading: 'The crown on this face',
      lede: 'Its outline follows the photographed cap. The ornament and stroke weights are reconstructed, with uncertainty retained in the source notes.',
      blocks: [
        { facts: [['Date', 'The specimen date does not establish when this crown drawing was introduced.']] },
        ...(extraDownloads(marker).length ? [{ downloads: extraDownloads(marker).filter(({ label }) => label.includes('crown ·')) }] : []),
        { note: marker.note },
        { sources: marker.sources }
      ]
    }, matching(/-crown$/), 'the face’s particular crown'),
    inscription: part('Name and function', {
      eyebrow: 'Manufactured face · inscription',
      heading: marker.inscription,
      lede: marker.kind === 'Control survey'
        ? 'Control Survey identifies a geodetic-control tablet used to connect measurements to a survey network.'
        : marker.kind === 'Legal survey'
          ? 'Legal Survey identifies the land-boundary survey system. The face wording alone does not identify a particular parcel or installation.'
          : 'Survey Branch names the provincial survey administration recorded on this historical face.',
      blocks: [
        { facts: [['Lettering', 'Outlined type, fitted to the reference; the original die typeface has not been identified.']] },
        ...(extraDownloads(marker).length ? [{ downloads: extraDownloads(marker).filter(({ label }) => label.startsWith('Lettering')) }] : []),
        { links: organizations },
        { sources: marker.sources }
      ]
    }, matching(/-(outer-name|outer-service)$/), 'what the marker calls itself'),
    ...(marker.warning ? {
      warning: part('Removal warning', {
        eyebrow: 'Historical inscription',
        heading: marker.warning,
        lede: 'The warning is transcribed as part of this historical face. Its wording is evidence of the object’s design, not a statement of today’s penalty.',
        blocks: [{ sources: marker.sources }]
      }, matching(/-penalty-ring$/), 'the inner ring')
    } : {}),
    ...(marker.stamps ? {
      stamps: part('Dates and field stamps', {
        eyebrow: 'Specimen markings',
        heading: 'Read the individual stamps',
        lede: marker.stamps,
        blocks: [
          { facts: [['Date evidence', marker.when], ['Interpretation', 'No isolated stamp is used here to identify an installer, parcel or elevation.']] },
          { note: marker.note },
          { sources: marker.sources }
        ]
      }, matching(/-(year|date|centre-stamp|lower-stamp|position-mark|center|boundary-lines|stamp-.+)$/), 'the specimen, not the design’s adoption')
    } : {}),
    organizations: part('Organizations', {
      eyebrow: 'Administration and custodianship',
      heading: 'Who this marker relates to',
      lede: 'The links distinguish the historical survey authority from the present administrator or records custodian. They do not identify who manufactured or installed this particular object.',
      blocks: [
        { links: organizations },
        ...organizations.map(({ label, note }) => ({ facts: [[label, note]] })),
        { sources: uniqueSources(organizations.flatMap((organization) => organization.sources)) }
      ]
    }),
    evidence: part('Sources and reconstruction', {
      eyebrow: 'Evidence and limits',
      heading: 'How this face was remade',
      lede: marker.note,
      blocks: [
        { facts: [
          ['Source', 'The linked photograph or product reference; original factory vectors have not been verified'],
          ['Geometry', 'Native SVG paths and shapes, with all lettering outlined'],
          ['Colours', 'A flat bronze interpretation and a monochrome drawing'],
          ['Dimensions', 'A normalized drawing; the export page is a convenient scale, not a measurement'],
          ['Rebuilt', '6 December 2026']
        ] },
        { note: 'Photography, wear and perspective limit fidelity. Separate crown and lettering downloads are reconstruction components, not verified official logo artwork.' },
        { sources }
      ]
    })
  }
  return {
    parts, order: Object.keys(parts),
    regions: Object.keys(parts).filter((id) => parts[id].layer),
    spotlight: { keep: matching(/-body$/).map(({ svgId }) => svgId) }
  }
}

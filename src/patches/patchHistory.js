// Historical context selected by a patch's wording: institutional events and dated printed uses.
// Those events do not establish the adoption, manufacture or issue of the displayed object.
// A dated publication establishes use by that date, not when its wording first appeared.
//
// Forest Oval cards and patches carrying the evergreen emblem link to PofBC's Departmental Logos
// (Departmental Logos → Forests), which keep their research there. Sharing an emblem does not date
// either cloth specimen or combine separate patch records.

import { FOREST_LOGOS } from '../internal/forestLogos.js'
import { ROOT_AND_BRANCH_1922, relatedArchiveBadges } from '../internal/forestArchive.js'

export const FOREST_SERVICE_TIMELINE = {
  title: 'BC Forest Service timeline (BC Forest Service Centenary Society, compiled by John Parminter)',
  url: 'https://bcfs100.for.gov.bc.ca/bscripts/timeline.asp'
}

const FOREST_SERVICE = /Forest\s*\/?\s*Service/i

/** Context notes, tried in order; a patch gets every one its label matches. */
const NOTES = [
  {
    id: 'lands-department',
    test: (label) => /Lands Department/i.test(label),
    era: 'Branch established 1912 · wording seen May 1922',
    text: 'The Forest Branch was established in February 1912. The May 1922 Root and Branch masthead already carries both Lands Department and Forest Service wording. These are institutional and publication dates; they do not date this object.',
    sources: [FOREST_SERVICE_TIMELINE, ROOT_AND_BRANCH_1922]
  },
  {
    id: 'forest-service-parks',
    test: (label) => FOREST_SERVICE.test(label) && /Parks/i.test(label),
    era: 'Parks administration · 1939, 1948 and 1957',
    text: 'The Forest Branch took on provincial parks in 1939 and the Forest Service formed a Parks and Recreation Division in 1948; parks moved to the Department of Recreation and Conservation in 1957.'
  },
  {
    id: 'recreation-conservation',
    test: (label) => /Recreation and Conservation/i.test(label),
    era: 'Parks transferred in 1957',
    text: 'Parks administration moved from the Forest Service to the Department of Recreation and Conservation in 1957.'
  },
  {
    id: 'department-of-forests',
    test: (label) => /Department of Forests/i.test(label),
    era: 'Administrative changes · 1945, 1976 and 1979',
    text: 'Forests became a department under the Minister of Lands and Forests in 1945, and a Department of Forests of its own in 1976; the Ministry of Forests Act came into force on 1 January 1979.'
  },
  {
    id: 'ministry-of-forests',
    test: (label) => /Ministry of Forests(?!,| and Lands)/i.test(label),
    era: '1976 reorganization · 1979 legislation',
    text: 'A Department of Forests was separated from the Department of Lands in 1976; its Act became the Ministry of Forests Act, in force from 1 January 1979.'
  },
  {
    id: 'forest-service',
    test: (label) => FOREST_SERVICE.test(label) && !/Lands Department|Parks/i.test(label),
    era: 'Wording seen by May 1922',
    text: 'Forest Service appears on the May 1922 cover of Root and Branch. This dates a printed use of the wording; it does not establish when the wording began or when this object was adopted, made or issued.',
    sources: [ROOT_AND_BRANCH_1922]
  },
  {
    id: 'airtanker',
    test: (label) => /Air\s*tanker/i.test(label),
    era: 'Airtanker conversions recorded in 1958',
    text: 'The timeline records Stearman conversions in 1958 and Avenger conversions around the same time. This operational event does not establish the introduction of the Airtanker Operations wording on this object.'
  },
  {
    id: 'wildfire',
    test: (label) => /Wildfire/i.test(label),
    era: 'Wildfire Act introduced in 2003',
    text: 'The Wildfire Act was introduced in November 2003. This timeline does not establish when the Wildfire Management or Wildfire Service names were introduced.'
  }
]

/** Forest Oval cards (Patcher's consolidated variant groups) and the Departmental Logos entry each one is. */
const FOREST_OVAL_LOGOS = {
  'forest-service-oval': 'forest-service',
  'forests-oval': 'forests',
  'long-ministry-oval': 'long-ministry',
  'forest-service-green-gold': 'forest-service-green-gold'
}

/** Separate cloth specimens carrying the evergreen emblem, with their own frames and captions. */
const FOREST_EMBLEM_PATCH_LOGOS = {
  'S45-O01': 'forest-service-emblem',
  'S48-O01': 'forest-service-emblem'
}

/**
 * Specimens that carry a year: a listing or caption that dates one photographed patch. A year
 * without a cited record of adoption or issue dates that specimen, never the design.
 */
const SPECIMENS = {
  'S56-O57': [{
    id: 'ubc-patrol-1999-listing',
    era: 'Listed as 1999',
    text: 'A photograph of this patch was supplied with the title “University of British Columbia patch - 1999”, a seller’s listing name. The drawing is measured from it.',
    source: {
      title: 'The photograph, in Patcher',
      url: 'https://github.com/ahzs645/patcher/blob/main/library/supplied/ubc-patrol-shield/source/reference-1999.webp'
    }
  }]
}

/**
 * A patch's context: cited wording and institutional notes, the related Departmental Logos entry,
 * dated specimens and related photographed badges. A family link adds no exact-artwork or
 * specimen-date claim and is separate from the patch's sightings, merges and variants.
 */
export function historyOf(patch) {
  const notes = NOTES.filter((note) => note.test(patch.label)).map(({ id, era, text, sources = [FOREST_SERVICE_TIMELINE] }) => ({ id, era, text, sources }))
  const logoId = FOREST_EMBLEM_PATCH_LOGOS[patch.id] ?? (patch.group ? FOREST_OVAL_LOGOS[patch.group] : undefined)
  const logo = logoId ? FOREST_LOGOS.find((entry) => entry.id === logoId) ?? null : null
  const relatedSpecimens = relatedArchiveBadges(patch.id).map(({ record, relation, note }) => ({
    id: `bcfs-${record.id}`,
    galleryId: record.id,
    relation,
    era: record.dateEvidence.label,
    text: `${record.dateEvidence.note} ${note}`,
    source: record.source
  }))
  return { notes, logo: logo && { id: logo.id, name: logo.name, evidence: logo.evidence }, specimens: SPECIMENS[patch.id] ?? [], relatedSpecimens }
}

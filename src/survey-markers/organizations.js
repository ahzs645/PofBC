// Organizational responsibility for the survey system, kept separate from a marker's maker.
// A specimen's stamped year is not the adoption date of its face design. Historical links open
// that specimen's year; the LTSA related-body record describes its present responsibilities.

const source = (label, href) => Object.freeze({ label, href })

const sources = {
  history: source('LTSA — History of the Surveyor General', 'https://ltsa.ca/professionals/surveyor-general/history-of-the-surveyor-general/'),
  landsAndForests: source('Department of Lands and Forests Act, RSBC 1960, chapter 106, sections 2–5', 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/733129471'),
  surveys1963: source('Mines and Petroleum Resources Report, 1963 — Topographic Mapping and Air Photography, page A71', 'https://cmscontent.nrs.gov.bc.ca/geoscience/publicationcatalogue/AnnualReport/BCGS_AR1963.pdf#page=71'),
  posts1975: source('Surveyor General, Circular Letter 253 — Survey Post Charges, 10 January 1975', 'https://ltsa.ca/wp-content/uploads/2020/10/CL-253_INACT.pdf'),
  office1999: source('Surveyor General, Circular Letter 405 — departmental letterhead, 24 June 1999', 'https://ltsa.ca/wp-content/uploads/2020/10/CL-405_Signed.pdf'),
  ministry2001: source('Surveyor General, Circular Letter 407 — Change in Ministry, 6 June 2001', 'https://ltsa.ca/wp-content/uploads/2020/10/CL-407_INACT.pdf'),
  ltsa2005: source('Surveyor General, Circular Letter 423 — LTSA operations from 20 January 2005', 'https://ltsa.ca/wp-content/uploads/2020/10/CL-423_Signed.pdf'),
  surveyorGeneral: source('LTSA — Surveyor General responsibilities', 'https://ltsa.ca/professionals/surveyor-general/'),
  controlRecords: source('LTSA — Integrated Survey Area Program and GeoBC control-monument records', 'https://ltsa.ca/professionals/surveyor-general/integrated-survey-area-program/')
}

const governmentPlace = (node, year) => Object.freeze({ view: 'government', mode: 'graph', node, year })
const organization = (record) => Object.freeze({ ...record, sources: Object.freeze(record.sources) })

const landsAndForests = (year, surveyProgram) => organization({
  label: `${surveyProgram} · Department of Lands and Forests`,
  note: `Historical authority for the ${year} specimen. The Department of Lands and Forests had been established in 1945–46, and the Surveyor General also directed mapping. This identifies the provincial survey administration, not the individual installer or manufacturer.`,
  to: governmentPlace('department-of-lands-and-forests-1945', year),
  sources: [sources.history, sources.landsAndForests]
})

const landsForestsAndWater = (year) => organization({
  label: 'Surveyor General · Surveys and Mapping Branch · Department of Lands, Forests and Water Resources',
  note: `Historical authority for the ${year} specimen. The branch's Legal Surveys Division operated under the Surveyor General. The 1963 annual report records that organization; the 1975 survey-post circular records the same branch and department supplying posts through Government Agents' Offices.`,
  to: governmentPlace('department-of-lands-forests-and-water-resources-1962', year),
  sources: [sources.surveys1963, sources.posts1975]
})

const ltsa = organization({
  label: 'Surveyor General, LTSA — present legal-survey administrator',
  note: 'The Office of the Surveyor General joined the Land Title and Survey Authority on 20 January 2005. This connects older legal-survey specimens to the present administrator of the system; it does not attribute their original issue or manufacture to LTSA.',
  to: Object.freeze({ view: 'government', mode: 'related', node: 'land-title-and-survey-authority' }),
  sources: [sources.ltsa2005, sources.surveyorGeneral]
})

const geoBC = organization({
  label: 'GeoBC — present control-network records custodian',
  note: 'GeoBC operates GeoNetBC, the source for control-monument sketches, coordinates and revision history. This is a records and program connection; an individual cap may have been installed by a predecessor office or another participating survey organization.',
  href: 'https://www2.gov.bc.ca/gov/content/data/about-data-management/geobc',
  sources: [sources.controlRecords]
})

// Keep this mapping independent of catalogue.js so either the view or an organization panel can
// use it without an import cycle. The keys are the catalogue's documented specimen/design IDs.
const organizationsByMarker = new Map([
  ['branch-1948', [landsAndForests(1948, 'Survey Branch')]],
  ['legal-1951', [landsAndForests(1951, 'Surveyor General'), ltsa]],
  ['legal-1963', [landsForestsAndWater(1963), ltsa]],
  ['legal-1971', [landsForestsAndWater(1971), ltsa]],
  ['legal-2000-srw', [organization({
    label: 'Office of the Surveyor General · Crown Land Registry Services · Ministry of Environment, Lands and Parks',
    note: 'Historical authority for the 2000 specimen. The June 1999 letterhead records this reporting chain. Circular Letter 407 announces its transfer to the Ministry of Sustainable Resource Management in June 2001. LTSA did not begin operations until 2005.',
    to: governmentPlace('ministry-of-environment-lands-and-parks-1991', 2000),
    sources: [sources.office1999, sources.ministry2001, sources.ltsa2005]
  }), ltsa]],
  ['legal-2016-blue-river', [organization({
    ...ltsa,
    note: 'The 2016 specimen falls within the period in which the Surveyor General operated within LTSA. This identifies the responsible legal-survey administration, not the marker’s manufacturer or the surveyor who placed it.'
  })]],
  ['legal-modern-solid', [organization({
    ...ltsa,
    note: 'This undated legal-survey design is connected by function to the survey system administered by the Surveyor General at LTSA. The office joined LTSA on 20 January 2005; the specimen is not assigned an installation year or an original department from its appearance.'
  })]],
  ['control-round-2001', [organization({
    ...geoBC,
    note: 'The 92H0888 identifier and separate 2001 stamp have not been reconciled with a station record. The connection is to GeoBC’s present control-network records; no historical issuing department or installation year is inferred from the extra stamp.'
  })]],
  ['control-square', [organization({
    ...geoBC,
    note: 'This undated control-survey design is connected by function to the provincial control network whose records GeoBC maintains through GeoNetBC. Its original installation year and issuing office have not been established.'
  })]]
].map(([id, organizations]) => [id, Object.freeze(organizations)]))

const noOrganizations = Object.freeze([])

/** Historical authority and present administrative/custodian links for a marker ID. */
export const organizationsForMarker = (markerId) => organizationsByMarker.get(markerId) ?? noOrganizations

/** Marker IDs linked to an existing government or related-body node, in catalogue order. */
export const markersForOrganization = (nodeId) => nodeId
  ? [...organizationsByMarker].filter(([, organizations]) => organizations.some(({ to }) => to?.node === nodeId)).map(([id]) => id)
  : []

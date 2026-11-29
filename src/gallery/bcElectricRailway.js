// The legal Railway Company and the provincially owned Electric Company are distinct.
// Publication dates below are sightings; none establishes a logo's adoption date.
export const BCER_ID = 'bc-electric-railway-company'
export const BCE_IDENTITY_ID = 'bc-electric-historical-identity'

const REPORT_URL = 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637392.pdf'
const GUIDE_URL = 'https://openmovportal.ca/argus/final/ViewRecord.aspx?record=bab37f44-9635-44c2-9b22-377cd30783b7&template=Object'
const ARTWORK_PATH = 'identity-collected/bc-electric-historical-identity'

export const BCE_LOGO_SOURCES = [
  {
    title: 'BC Power Corporation annual report 1951, report dated 27 March 1952',
    url: REPORT_URL,
    note: 'The cover shows the thunderbird and script oval. Printed page 2 identifies the utility group, including the Railway Company; printed page 13 dates the report. This establishes group use, not an exclusive Railway logo or an adoption date.'
  },
  {
    title: 'Museum of Vancouver: B.C. Electric Guide to Greater Vancouver, 18 October 1957',
    url: GUIDE_URL,
    note: 'H2015.37.136. The dated guide shows the red thunderbird/BCE initials oval on a 5 Robson bus and documents BCER routes. The full museum image preserves the context of the small emblem.'
  }
]

export const BCER_SOURCES = [
  {
    title: 'New Westminster Archives: reduced BCER fare poster, 12 September 1898',
    url: 'https://archives.newwestcity.ca/permalink/41813/',
    note: 'Pamphlet Collection, item 766, record 41813. One handbill, 23 cm.'
  },
  {
    title: 'TransLink: the formation of the British Columbia Electric Railway Company in 1897',
    url: 'https://buzzer.translink.ca/2009/03/a-short-history-of-interurbans-in-the-lower-mainland/',
    note: 'Documents private investment and management from London. The later takeover summary is not used for exact legal dates.'
  },
  {
    title: 'British Columbia Electric Company Limited Act, 1960',
    url: 'https://www.bclaws.gov.bc.ca/civix/document/id/lc/psl/60065_01',
    note: 'The preamble distinguishes the English-incorporated Railway Company from the provincially incorporated Electric Company.'
  },
  {
    title: 'Order in Council 2789/1960: proposed transfer of the Railway Company undertaking',
    url: 'https://www.bclaws.gov.bc.ca/civix/document/id/oic/arc_oic/2789_1960',
    note: 'Approved 6 December 1960, following the Public Utilities Commission order of 1 December. This is approval of a proposed transfer, not proof of its completion date.'
  },
  {
    title: 'BC Hydro annual report 1964/65: the Railway Company as a wholly owned subsidiary',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632604.pdf#page=26',
    note: 'Printed page 24, financial statements at 31 March 1965, Note 5. Names British Columbia Electric Railway Company Limited as the wholly owned subsidiary of British Columbia Electric Company Limited.'
  },
  {
    title: 'BC Transit: public acquisition and the later transit organizations',
    url: 'https://www.bctransit.com/about/history/',
    note: 'Official operational history connects the 1961 provincial acquisition, Hydro operation from 1962 and the later public-transit organizations.'
  }
]

export const BCER_HANDBILL = {
  id: 'bcer-reduced-fare-handbill-1898',
  label: 'Vancouver–Westminster reduced-fare handbill',
  file: 'identity-collected/bc-electric-railway-company/bcer-reduced-fare-handbill-1898.jpg',
  format: 'jpg',
  date: '1898-09-12',
  dateLabel: '12 September 1898',
  period: 'Private-company period',
  issuer: 'B. C. Electric Railway Co.',
  credit: 'New Westminster Archives · Pamphlet Collection · item 766 · record 41813',
  sourceUrl: 'https://archives.newwestcity.ca/permalink/41813/',
  imageUrl: 'https://archives.newwestcity.ca/Photos//IHP9000/IHP9857-0766.jpg',
  note: 'Announces reduced tramway fares after the New Westminster fire: 25 cents one way and 50 cents return. The company name is typeset within this notice; the handbill does not establish a standardized corporate logo or Crown-period use.',
  fidelityNote: 'The archive JPEG is preserved without alteration and is byte-for-byte identical to the supplied image. No tracing, cleanup, recolouring or enlargement was applied.',
  width: 365,
  height: 550,
  bytes: 81931,
  sha256: '3d3257573fb67aa3a2344fd96f3a8042a354a97fd1c5f2db1c49f16d6b5d19f9',
  observedDate: '2026-11-29'
}

export const BCER_GUIDE = {
  id: 'bcer-transit-guide-1957',
  label: 'B.C. Electric Guide to Greater Vancouver',
  file: `${ARTWORK_PATH}/bce-guide-1957.jpg`,
  format: 'jpg',
  date: '1957-10-18',
  dateLabel: '18 October 1957 · second edition',
  period: 'Private-company period',
  issuer: 'B.C. Electric',
  credit: 'Museum of Vancouver · H2015.37.136 · Evergreen Press Limited · donor Lyanne Smith',
  sourceUrl: GUIDE_URL,
  note: 'The guide documents BCER routes and shows a red thunderbird above an oval reading “BCE” on the bus. This is evidence of the shared B.C. Electric transit identity in 1957; it does not establish a Crown-period logo or the design’s adoption date.',
  fidelityNote: 'The museum’s 345 × 400 JPEG is preserved as published. The emblem itself is only 57 × 75 pixels, so the full guide remains the principal specimen.',
  width: 345,
  height: 400,
  bytes: 35489,
  sha256: 'e1ed0601a6012d69a2ea7797c9c391505e1f3fdc3b48fe03c42431d97ea4e8b6',
  observedDate: '2026-11-29'
}

export const BCE_SCRIPT_LOGO = {
  id: 'bce-thunderbird-script-report-1952',
  label: 'Thunderbird with B.C. Electric script oval',
  file: `${ARTWORK_PATH}/bce-thunderbird-script-report-1952.png`,
  format: 'png',
  isVector: false,
  reconstruction: false,
  publisher: 'British Columbia Power Corporation, Limited · McGill University Library scan',
  sourcePage: REPORT_URL,
  sourceUrl: `${REPORT_URL}#page=1`,
  sourceLocator: 'Front cover; group attribution on printed p. 2 (PDF p. 4); report date on printed p. 13 (PDF p. 15)',
  specimenDate: '1952-03-27',
  sourceDate: '1952-03-27',
  observedDate: '2026-11-29',
  evidenceType: 'company-publication-raster-crop',
  notes: 'Shared B.C. Electric group mark on the cover of the private company group’s Annual Report 1951. The president’s report is dated 27 March 1952; 1951 is the reporting year, and neither date establishes the logo’s adoption or exact publication day. The report describes the Electric Company and its Railway subsidiary together; it does not establish exclusive ownership of this mark by the Railway Company or use after the provincial acquisition.',
  dateNote: '27 March 1952 is the date on the president’s report, not an established publication day or logo adoption date. The title’s 1951 is the reporting year.',
  fidelityNote: 'Unretouched 380 × 430 pixel crop from the original 1714 × 2461 embedded cover JPEG, rectangle [100, 1850, 480, 2280]. Paper, background, scan streaks and the library stamp are retained. The PDF cover contains one raster image and no native vector drawings; no matching source vector was found.',
  extraction: { method: 'Lossless pixel crop of the PDF’s embedded cover JPEG; no tracing, cleanup, recolouring or resampling.' },
  previewWidth: 380,
  previewHeight: 430,
  bytes: 195808,
  sha256: '33972adb1ff13d1f5ff124e608fd08ee5a01a68543b4f94838718438e7b7dcf1',
  downloads: [{ file: `${ARTWORK_PATH}/bc-power-report-1951-cover.jpg`, label: 'Download full source cover JPG' }],
  rights: { status: 'unresolved', note: 'Company-issued artwork digitized by McGill University Library. No blanket reuse licence established; the repository’s code licence does not license this source artwork.' }
}

export const BCE_INITIALS_LOGO = {
  id: 'bce-thunderbird-initials-guide-1957',
  label: 'Thunderbird with BCE initials · transit guide',
  file: BCER_GUIDE.file,
  format: 'jpg',
  isVector: false,
  reconstruction: false,
  publisher: 'B.C. Electric · Evergreen Press Limited · Museum of Vancouver',
  sourcePage: GUIDE_URL,
  sourceLocator: 'H2015.37.136; cover photograph of a 5 Robson bus',
  specimenDate: '1957-10-18',
  sourceDate: '1957-10-18',
  observedDate: '2026-11-29',
  evidenceType: 'museum-dated-artifact-image',
  notes: 'Red thunderbird with a “BCE” initials oval on a bus in the B.C. Electric Guide to Greater Vancouver. The museum identifies the mark and BCER routes. This layout differs from the script oval in the annual report; the complete guide preserves its dated transit context.',
  dateNote: 'The guide is printed “October 18th, 2nd Edition of 1957”. This dates the specimen, not the mark’s adoption.',
  fidelityNote: 'Original 345 × 400 museum JPEG, unchanged. The logo itself occupies only 57 × 75 pixels; the optional detail download is a native-resolution crop, not a clean master or a reconstruction. No matching source vector was found.',
  previewWidth: BCER_GUIDE.width,
  previewHeight: BCER_GUIDE.height,
  bytes: BCER_GUIDE.bytes,
  sha256: BCER_GUIDE.sha256,
  downloads: [{ file: `${ARTWORK_PATH}/bce-thunderbird-initials-guide-1957.png`, label: 'Download 57 × 75 detail PNG' }],
  rights: { status: 'unresolved', note: 'Museum of Vancouver credits Evergreen Press Limited, copyright 1957, and warns of third-party rights. No general open licence is stated. Source image held with attribution for historical research.' }
}

export const BCER_SUBJECT = {
  id: BCER_ID,
  label: 'BC Electric Railway',
  name: 'British Columbia Electric Railway Company Limited',
  kind: 'historical-company',
  family: 'hydro',
  graphNode: 'bc-electric-railway-company-crown',
  graphYear: 1965,
  aliases: ['BCER', 'B.C.E.R.', 'BC Electric Railway', 'B. C. Electric Railway Co.', 'British Columbia Electric Railway Company', 'B.C. Electric Railway Company Limited'],
  collectionIds: [],
  salaryEmployers: [],
  priority: 2,
  scope: 'core',
  sources: [...BCER_SOURCES, ...BCE_LOGO_SOURCES],
  artifacts: [BCER_HANDBILL, BCER_GUIDE],
  identityStatus: 'shared-identity',
  nextAction: 'Find a contemporary original for the circular emblem signed 1915, a clean source vector and Crown-period artwork; verify the Railway Company’s own legal end independently of its parent’s amalgamation.',
  note: 'Founded as a private company in 1897. The Railway Company was legally distinct from British Columbia Electric Company Limited; its undertaking was approved for transfer to that company in December 1960. BC Hydro’s financial notes at 31 March 1965 identify the Railway Company as the Electric Company’s wholly owned subsidiary. The organization link opens that documented public-ownership period; earlier artifacts retain their private-period dates.',
  relations: [
    { subject: BCE_IDENTITY_ID, type: 'shares-identity-with', label: 'Shared B.C. Electric transit identity · documented 1957' },
    { subject: 'bc-electric-company-crown', type: 'owned-by', label: 'Wholly owned by · documented 31 March 1965' },
    { subject: 'bc-hydro', type: 'related-to', label: 'Later utility and transit operations' },
    { subject: 'bc-transit', type: 'related-to', label: 'Later public-transit lineage' }
  ]
}

export const BCER_BODY = {
  id: BCER_ID,
  name: 'British Columbia Electric Railway Company Limited',
  shortName: 'BC Electric Railway',
  kind: 'historical-company',
  graphNode: 'bc-electric-railway-company-crown',
  from: 1897,
  to: null,
  current: false,
  yearsLabel: 'Private origins in 1897 · Crown subsidiary documented in 1965',
  status: 'source-found',
  observedDate: '2026-11-29',
  notes: BCER_SUBJECT.note,
  assets: []
}

// A shared visual identity is not another legal corporation. Keeping its specimens here avoids
// assigning a private group mark exclusively to the Railway or to the later Crown parent.
export const BCE_IDENTITY_SUBJECT = {
  id: BCE_IDENTITY_ID,
  label: 'BC Electric · historical identity',
  name: 'BC Electric shared utility and transit identity',
  kind: 'service-brand',
  family: 'hydro',
  graphNode: null,
  aliases: ['B.C. Electric', 'BCE thunderbird', 'BC Electric logo', 'BC Electric historical logo', 'BCER shared logo', 'BC Electric Railway shared logo'],
  collectionIds: [`collected-${BCE_IDENTITY_ID}`],
  salaryEmployers: [],
  priority: 2,
  scope: 'core',
  sources: BCE_LOGO_SOURCES,
  nextAction: 'Find cleaner contemporary masters, verify any original vector and establish an adoption date from a dated decision or announcement. Crown-period use remains unverified.',
  note: 'Shared utility and transit artwork documented before the 1961 provincial acquisition: a script-oval thunderbird in the group’s report dated 1952 and a distinct initials-oval design on a 1957 BCER transit guide. These are dated specimens, not adoption records. This visual collection is not a separate legal corporation and does not fill the Crown-period Electric Company’s artwork gap.',
  relations: [{ subject: 'bc-electric-company-crown', type: 'related-to', label: 'Pre-acquisition group identity · Crown-period use unverified' }]
}

export const BCE_IDENTITY_BODY = {
  id: BCE_IDENTITY_ID,
  name: BCE_IDENTITY_SUBJECT.name,
  shortName: BCE_IDENTITY_SUBJECT.label,
  kind: 'service-brand',
  graphNode: null,
  from: null,
  to: null,
  current: false,
  yearsLabel: 'Private-era specimens · 1952 and 1957',
  status: 'collected',
  observedDate: '2026-11-29',
  notes: BCE_IDENTITY_SUBJECT.note,
  cover: BCE_SCRIPT_LOGO.id,
  assets: [BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO]
}

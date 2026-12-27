// The legal Railway Company and the provincially owned Electric Company are distinct.
// Publication dates below are sightings; none establishes a logo's adoption date.
export const BCER_ID = 'bc-electric-railway-company'
export const BCE_IDENTITY_ID = 'bc-electric-historical-identity'

const REPORT_URL = 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637392.pdf'
const GUIDE_URL = 'https://openmovportal.ca/argus/final/ViewRecord.aspx?record=bab37f44-9635-44c2-9b22-377cd30783b7&template=Object'
const ARTWORK_PATH = 'identity-collected/bc-electric-historical-identity'

export const BCE_LOGO_SOURCES = [
  {
    title: 'BC Power Corporation annual report 1958, report dated 23 February 1959',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637385.pdf',
    note: 'The back cover supplies a small flat specimen of the right-facing initials layout. Printed p. 12 dates the president’s report. This differs from the left-facing transit insignia.'
  },
  {
    title: 'BC Power Corporation annual report 1945, report dated 21 March 1946',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/B/British_Columbia_Power_Corporation_1945.pdf',
    note: 'The officers and directors page (PDF p. 3) has a separate embedded JPEG of the blue services emblem. PDF p. 13 dates the president’s report. The emblem’s Estb. 1897 lettering is not an adoption date.'
  },
  {
    title: 'BC Power Corporation annual report 1954, report dated 24 March 1955',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637389.pdf',
    note: 'The back cover supplies a cleaner original script-oval thunderbird specimen. Printed p. 2 distinguishes voting-share control from wholly owned subsidiaries; printed p. 12 dates the president’s report.'
  },
  {
    title: 'Vancouver Public Library: B.C. Electric bus with new insignia, 1 March 1954',
    url: 'https://localhistory.vpl.ca/link/photos14428',
    note: 'Artray Collection, Harry Nygard, accession 82465. A dated photograph shows the left-facing thunderbird and BCE initials oval. The catalogue title does not establish an exact adoption day.'
  },
  {
    title: 'Museum of Vancouver: BC Electric transit token B, used in the 1960s',
    url: 'https://openmovportal.ca/argus/final/ViewRecord.aspx?record=233138fa-2875-46c8-a9af-9a8ef8b6727f&template=Object',
    note: 'H2015.37.13. The museum records continued use of BC Electric-labelled tokens under Hydro. The token has a circular name inscription and a large B, not the thunderbird; it is evidence of continued fare-media use, not Crown corporate-mark adoption.'
  },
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
    title: 'BC Power annual report 1960: Railway liquidation and completed asset transfer',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637383.pdf#page=5',
    note: 'Printed p. 3 records voluntary liquidation in December 1960 and the sale of assets to the Electric Company in January 1961. Those are month-precision events; liquidation and transfer do not establish legal dissolution.'
  },
  {
    title: 'BC Hydro annual report 1963/64: Railway as a wholly owned Electric subsidiary',
    url: 'https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/632603.pdf#page=26',
    note: 'Printed p. 24, Note 7, at 31 March 1964. This is an earlier Crown-ownership observation, not an acquisition or incorporation date.'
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
  fidelityNote: 'The museum’s 345 × 400 JPEG is preserved as published. The emblem itself is only 57 × 75 pixels, so the guide keeps its date and setting beside the crop shown in the gallery.',
  width: 345,
  height: 400,
  bytes: 35489,
  sha256: 'e1ed0601a6012d69a2ea7797c9c391505e1f3fdc3b48fe03c42431d97ea4e8b6',
  observedDate: '2026-11-29'
}

export const BCER_SCRIPT_WORDMARK = {
  "id": "bcer-script-wordmark-1915",
  "label": "B.C. Electric script · Railway company advertisement",
  "file": "identity-collected/bc-electric-railway-company/bcer-script-wordmark-1915.png",
  "format": "png",
  "isVector": false,
  "reconstruction": false,
  "publisher": "British Columbia Electric Railway Company, Limited · Victoria Daily Times · University of Victoria Libraries",
  "sourcePage": "https://archive.org/details/victoriadailytimes19151119",
  "sourceUrl": "https://archive.org/download/victoriadailytimes19151119/1915_11_19.pdf#page=2",
  "sourceLocator": "19 November 1915, printed p. 2; signature below the company’s emblem-competition advertisement",
  "specimenDate": "1915-11-19",
  "sourceDate": "1915-11-19",
  "observedDate": "2026-11-29",
  "evidenceType": "company-advertisement-raster-crop",
  "notes": "BC Electric script used in an advertisement explicitly naming British Columbia Electric Railway Company, Limited. This directly documents the Railway Company’s use during its private period, without claiming exclusive trademark ownership. The advertisement invites emblem designs; it does not establish adoption of this wordmark or identify the winner or artist of the separate circular emblem signed 1915.",
  "dateNote": "19 November 1915 is the newspaper publication date. It is a sighting, not a first-use or adoption date.",
  "fidelityNote": "Unretouched 785 × 163 pixel grayscale crop from the original 4112 × 5168 newspaper scan, bounds [2901, 4143, 3686, 4306]. The PDF’s embedded JPEG2000 image was decoded to lossless PNG before cropping. Paper and scan defects remain; no resampling, cleanup, tracing or reconstruction. No matching source vector was verified.",
  "extraction": {
    "method": "Exact pixel crop from the decoded native PDF image, page 2, xref 18; no resampling or content edits."
  },
  "previewWidth": 785,
  "previewHeight": 163,
  "bytes": 62683,
  "sha256": "b6f65edad430fca428015985bf93a744e87aceecc5d3597124febde22d4ef1c6",
  "downloads": [
    {
      "file": "identity-collected/bc-electric-railway-company/bcer-emblem-competition-ad-1915.png",
      "label": "Download full company advertisement PNG"
    }
  ],
  "rights": {
    "status": "unresolved",
    "note": "Company-issued artwork preserved for historical research. No permission to reproduce it here has been sought or documented. The repository’s code licence does not license this source artwork."
  }
}


export const BCE_SERVICES_EMBLEM = {
  "id": "bce-laurel-services-report-1946",
  "label": "B.C. Electric services emblem with laurel wreath",
  "file": "identity-collected/bc-electric-historical-identity/bce-laurel-services-report-1946.jpg",
  "format": "jpg",
  "isVector": false,
  "reconstruction": false,
  "publisher": "British Columbia Power Corporation, Limited · McGill University Library scan",
  "sourcePage": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/B/British_Columbia_Power_Corporation_1945.pdf",
  "sourceUrl": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/B/British_Columbia_Power_Corporation_1945.pdf#page=3",
  "sourceLocator": "Annual Report 1945, officers and directors page (PDF p. 3); president’s report dated 21 March 1946 (PDF p. 13)",
  "specimenDate": "1946-03-21",
  "sourceDate": "1946-03-21",
  "observedDate": "2026-11-29",
  "evidenceType": "company-publication-embedded-raster",
  "notes": "Blue BC Electric emblem combining a tram, transmission tower, lightning and gas flame within a laurel wreath. It is a distinct group/service design in the private group’s Annual Report 1945, whose president’s report is dated 21 March 1946. The lettering “Estb. 1897” refers to the organization’s origins; it does not date the emblem.",
  "dateNote": "21 March 1946 is the date on the president’s report, not an established publication day or logo adoption date. The title’s 1945 is the reporting year.",
  "fidelityNote": "Original 496 × 496 embedded JPEG bytes, extracted unchanged from PDF page 3, image xref 23. This logo is a separate raster image in the PDF; it is not a crop of the rendered page or native vector artwork. No cleanup, recolouring, resampling or reconstruction was applied.",
  "extraction": {
    "method": "Original DCTDecode JPEG bytes extracted from PDF page 3, xref 23; no image edits."
  },
  "previewWidth": 496,
  "previewHeight": 496,
  "bytes": 86280,
  "sha256": "4283e31e5b3512327d232db13d2f936a3f30b0b10fa0a62e195f7024d6438e3c",
  "downloads": [
    {
      "file": "identity-collected/bc-electric-historical-identity/bc-power-report-1945-officers-page.png",
      "label": "Download full source page PNG"
    }
  ],
  "rights": {
    "status": "unresolved",
    "note": "Company-issued artwork preserved for historical research. No permission to reproduce it here has been sought or documented. The repository’s code licence does not license this source artwork."
  }
}


export const BCE_SCRIPT_CLEAN_LOGO = {
  "id": "bce-thunderbird-script-report-1955",
  "designId": "bce-thunderbird-script-report-1952",
  "designLabel": "Thunderbird with B.C. Electric script oval",
  "preferredReconstruction": "bce-thunderbird-script-reconstruction",
  "label": "Thunderbird with B.C. Electric script oval",
  "versionLabel": "1955 report · cleaner specimen",
  "file": "identity-collected/bc-electric-historical-identity/bce-thunderbird-script-report-1955.png",
  "format": "png",
  "isVector": false,
  "reconstruction": false,
  "publisher": "British Columbia Power Corporation, Limited · McGill University Library scan",
  "sourcePage": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637389.pdf",
  "sourceUrl": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637389.pdf#page=32",
  "sourceLocator": "Annual Report 1954, back cover (PDF p. 32); president’s report dated 24 March 1955 on printed p. 12 (PDF p. 14)",
  "specimenDate": "1955-03-24",
  "sourceDate": "1955-03-24",
  "observedDate": "2026-11-29",
  "evidenceType": "company-publication-raster-crop",
  "notes": "Cleaner thunderbird and BC Electric script-oval specimen on the back cover of the private group’s Annual Report 1954. The president’s report is dated 24 March 1955. It represents the same documented design as the retained 1952 cover specimen; the later scan does not establish a redesign or adoption.",
  "dateNote": "24 March 1955 is the date on the president’s report, not an established publication day or logo adoption date. The title’s 1954 is the reporting year.",
  "fidelityNote": "Unretouched 370 × 420 pixel crop from the original 1706 × 2317 embedded back-cover JPEG, bounds [640, 1430, 1010, 1850]. The blue printed rule, paper and scan streaks are retained. The inspected PDF page has no native vector drawings; no tracing, cleanup, recolouring or resampling.",
  "extraction": {
    "method": "Lossless pixel crop of the PDF’s embedded back-cover JPEG, page 32, xref 99; no content edits."
  },
  "previewWidth": 370,
  "previewHeight": 420,
  "bytes": 113769,
  "sha256": "14e560e36f30fa02e1771569b0b3be06391b14b453fb0bdc614253e7fddb1ff9",
  "downloads": [
    {
      "file": "identity-collected/bc-electric-historical-identity/bc-power-report-1954-back-cover.jpg",
      "label": "Download full source back cover JPG"
    }
  ],
  "rights": {
    "status": "unresolved",
    "note": "Company-issued artwork preserved for historical research. No permission to reproduce it here has been sought or documented. The repository’s code licence does not license this source artwork."
  }
}


// A supplied vector study of the cleaner 1955 specimen. It is a reconstruction, not a recovered
// master: it shows the design by default and keeps both scanned specimens as its sources.
export const BCE_SCRIPT_RECONSTRUCTION = {
  id: 'bce-thunderbird-script-reconstruction',
  variantOf: BCE_SCRIPT_CLEAN_LOGO.id,
  derivedFrom: BCE_SCRIPT_CLEAN_LOGO.id,
  versionLabel: 'Vector reconstruction · from the 1955 specimen',
  label: 'Thunderbird with B.C. Electric script oval',
  file: `${ARTWORK_PATH}/bce-thunderbird-script-reconstruction.svg`,
  format: 'svg',
  isVector: true,
  containsRaster: false,
  reconstruction: true,
  supplied: true,
  provenance: 'reconstructed',
  reconstructionDate: '2026-11-29',
  publisher: 'Supplied B.C. Electric reconstruction study',
  sourceFile: BCE_SCRIPT_CLEAN_LOGO.file,
  sourcePage: BCE_SCRIPT_CLEAN_LOGO.sourcePage,
  sourceUrl: BCE_SCRIPT_CLEAN_LOGO.sourceUrl,
  sourceLocator: `Redrawn from a 604 × 613 pixel screenshot of the same specimen: ${BCE_SCRIPT_CLEAN_LOGO.sourceLocator}`,
  specimenDate: BCE_SCRIPT_CLEAN_LOGO.specimenDate,
  sourceDate: BCE_SCRIPT_CLEAN_LOGO.sourceDate,
  observedDate: '2026-11-29',
  evidenceType: 'vector-reconstruction',
  sourceGround: 'light',
  notes: 'The thunderbird and script oval redrawn as one black compound path, with the bird’s face details, the crown posts and the B.C. Electric script cut out of it, so the ground shows through. It reconstructs the 1955 specimen; the paper, the blue printed rule and the scan streaks are left out.',
  dateNote: BCE_SCRIPT_CLEAN_LOGO.dateNote,
  fidelityNote: 'Hand-built cubic Bézier geometry and custom letter outlines fitted to the screenshot in its own coordinates, with no tracing, font or registration transform. Silhouette overlap with the specimen: bird 95.5%, oval 99.3%, lettering 94.8%, whole emblem 97.3%. The small E, l and e joins are a little fuller and smoother than the scan, and fine brush-edge detail cannot be established from a softened print. The original typeface and master artwork are not identified.',
  bytes: 10924,
  sha256: 'b75f26b3077e0b5a19e3a6f0ddb14167cff7de064cdbd83bc4b2520d8dfcfaca',
  downloads: [{ file: `${ARTWORK_PATH}/bce-thunderbird-script-reconstruction-printed.svg`, label: 'Download reconstruction as printed, on its paper with the blue rule (SVG)' }],
  rights: { status: 'unresolved', note: 'A reconstruction of company-issued artwork, made for historical research. No permission to reproduce the design has been sought or documented. The repository’s code licence does not license the design.' }
}

export const BCE_SCRIPT_LOGO = {
  id: 'bce-thunderbird-script-report-1952',
  variantOf: 'bce-thunderbird-script-report-1955',
  versionLabel: '1952 report · earlier specimen',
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
  notes: 'Shared BC Electric group mark on the cover of the private company group’s Annual Report 1951. The president’s report is dated 27 March 1952; 1951 is the reporting year, and neither date establishes the logo’s adoption or exact publication day. The report describes the Electric Company and its Railway subsidiary together; it does not establish exclusive ownership of this mark by the Railway Company or use after the provincial acquisition.',
  dateNote: '27 March 1952 is the date on the president’s report, not an established publication day or logo adoption date. The title’s 1951 is the reporting year.',
  fidelityNote: 'Unretouched 380 × 430 pixel crop from the original 1714 × 2461 embedded cover JPEG, rectangle [100, 1850, 480, 2280]. Paper, background, scan streaks and the library stamp are retained. The PDF cover contains one raster image and no native vector drawings; no matching source vector was found.',
  extraction: { method: 'Lossless pixel crop of the PDF’s embedded cover JPEG; no tracing, cleanup, recolouring or resampling.' },
  previewWidth: 380,
  previewHeight: 430,
  bytes: 195808,
  sha256: '33972adb1ff13d1f5ff124e608fd08ee5a01a68543b4f94838718438e7b7dcf1',
  downloads: [{ file: `${ARTWORK_PATH}/bc-power-report-1951-cover.jpg`, label: 'Download full source cover JPG' }],
  rights: { status: 'unresolved', note: 'Company-issued artwork digitized by McGill University Library. No permission to reproduce it here has been sought or documented. No blanket reuse licence established; the repository’s code licence does not license this source artwork.' }
}

export const BCE_INITIALS_LOGO = {
  id: 'bce-thunderbird-initials-guide-1957',
  label: 'Left-facing thunderbird with BCE initials · transit guide',
  file: `${ARTWORK_PATH}/bce-thunderbird-initials-guide-1957.png`,
  format: 'png',
  isVector: false,
  reconstruction: false,
  publisher: 'B.C. Electric · Evergreen Press Limited · Museum of Vancouver',
  sourcePage: GUIDE_URL,
  sourceLocator: 'H2015.37.136; cover photograph of a 5 Robson bus',
  specimenDate: '1957-10-18',
  sourceDate: '1957-10-18',
  observedDate: '2026-11-29',
  evidenceType: 'museum-dated-artifact-raster-crop',
  alsoSeen: [{ date: '1954-03-01', label: 'Vancouver Public Library, Artray 82465: bus with new insignia, 1 March 1954', source: 'https://localhistory.vpl.ca/link/photos14428' }],
  notes: 'Red thunderbird with a “BCE” initials oval on a bus in the BC Electric Guide to Greater Vancouver. The museum identifies the mark and BCER routes. This layout differs from the script oval in the annual report; the complete guide preserves its dated transit context.',
  dateNote: 'The guide is printed “October 18th, 2nd Edition of 1957”. This dates the specimen, not the mark’s adoption.',
  fidelityNote: 'Native-resolution 57 × 75 pixel crop of the emblem on the bus, from the museum’s 345 × 400 JPEG. The separate preliminary drawing uses the three initials from the right-facing version. Their exact outlines are unclear here. The full guide cover is available to download. No matching source vector was found.',
  previewWidth: 57,
  previewHeight: 75,
  bytes: 9253,
  sha256: '8e2302b7f0617d174aee535ff5476de859a2c2999358ebbb693107e3fbffdc5c',
  downloads: [{ file: BCER_GUIDE.file, label: 'Download full guide cover JPG' }],
  rights: { status: 'unresolved', note: 'Museum of Vancouver credits Evergreen Press Limited, copyright 1957, and warns of third-party rights. No permission to reproduce it here has been sought or documented. No general open licence is stated. Source image held with attribution for historical research.' }
}

export const BCE_RIGHT_INITIALS_LOGO = {
  "id": "bce-thunderbird-right-initials-report-1959",
  "label": "Right-facing thunderbird with BCE initials",
  "file": "identity-collected/bc-electric-historical-identity/bce-thunderbird-right-initials-report-1959.png",
  "format": "png",
  "isVector": false,
  "reconstruction": false,
  "publisher": "British Columbia Power Corporation, Limited · McGill University Library scan",
  "sourcePage": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637385.pdf",
  "sourceUrl": "https://digital.library.mcgill.ca/images/hrcorpreports/pdfs/6/637385.pdf#page=32",
  "sourceLocator": "Annual Report 1958, back cover (PDF p. 32); president’s report dated 23 February 1959 on printed p. 12 (PDF p. 14)",
  "specimenDate": "1959-02-23",
  "sourceDate": "1959-02-23",
  "observedDate": "2026-11-29",
  "evidenceType": "company-publication-raster-crop",
  "notes": "Orange-red right-facing thunderbird above a BCE initials oval on the back cover of the private group’s Annual Report 1958. The president’s report is dated 23 February 1959. This documented layout differs from the left-facing transit insignia seen in 1954 and 1957; neither photograph is replaced or mirrored to match it.",
  "dateNote": "23 February 1959 is the date on the president’s report, not an established publication day or logo adoption date. The title’s 1958 is the reporting year.",
  "fidelityNote": "Unretouched 95 × 109 pixel crop from the original 1660 × 2186 back-cover JPEG, bounds [380, 1678, 475, 1787]. The full source cover is available for context. Native resolution is small; no enlargement, mirroring, cleanup, tracing, recolouring or reconstruction was applied. No matching source vector was verified.",
  "extraction": {
    "method": "Exact pixel crop of the native PDF back-cover JPEG, page 32, xref 99; no content edits."
  },
  "previewWidth": 95,
  "previewHeight": 109,
  "bytes": 12290,
  "sha256": "29da930972ea6b52024b3642dfc68ac29a872fa1130a1b26a2abe90b31e38511",
  "downloads": [
    {
      "file": "identity-collected/bc-electric-historical-identity/bc-power-report-1958-back-cover.jpg",
      "label": "Download full source back cover JPG"
    }
  ],
  "rights": {
    "status": "unresolved",
    "note": "Company-issued artwork digitized by McGill University Library. No permission to reproduce it here has been sought or documented. No blanket reuse licence established; the repository’s code licence does not license this source artwork."
  }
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
  collectionIds: [`collected-${BCER_ID}`],
  salaryEmployers: [],
  priority: 2,
  scope: 'core',
  sources: [...BCER_SOURCES, { title: 'Victoria Daily Times: BCER emblem competition advertisement, 19 November 1915', url: BCER_SCRIPT_WORDMARK.sourcePage, note: 'Printed page 2 explicitly names the Railway Company and bears the standalone script wordmark. Publication sighting, not adoption.' }, ...BCE_LOGO_SOURCES],
  artifacts: [BCER_HANDBILL, BCER_GUIDE],
  nextAction: 'Find the original publication and artist of the circular emblem signed 1915, a clean source vector and distinctive Crown-period artwork; verify the Railway Company’s legal end independently of its asset transfer and its parent’s amalgamation.',
  note: 'Founded as a private company in 1897. The Railway Company was legally distinct from British Columbia Electric Company Limited. It entered voluntary liquidation in December 1960 and sold its assets to the Electric Company in January 1961; neither event establishes legal dissolution. BC Hydro’s financial notes at 31 March 1964 and 31 March 1965 identify the Railway as the Electric Company’s wholly owned subsidiary. The organization link opens the documented 1965 public-ownership observation. Its directly attributed script wordmark and earlier artifacts retain their private-period dates.',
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
  yearsLabel: 'Private origins in 1897 · Crown subsidiary observed in 1964 and 1965',
  status: 'collected',
  observedDate: '2026-11-29',
  notes: BCER_SUBJECT.note,
  cover: BCER_SCRIPT_WORDMARK.id,
  assets: [BCER_SCRIPT_WORDMARK]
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
  nextAction: 'Verify an original vector, adoption records and distinctive Crown-period corporate artwork. The museum records continued use of BC Electric-labelled tokens under Hydro; those tokens do not establish adoption of a Crown corporate mark.',
  note: 'Shared utility and transit artwork documented before the 1961 provincial acquisition: a services emblem in a report dated 1946, the script-oval thunderbird in reports dated 1952 and 1955, a left-facing initials layout on buses photographed in 1954 and on a 1957 guide, and a right-facing initials layout in a report dated 1959. These are dated specimens, not adoption records. This visual collection is not a separate legal corporation and does not fill the Crown-period Electric Company’s artwork gap.',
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
  yearsLabel: 'Private-era specimens · 1946–1959',
  status: 'collected',
  observedDate: '2026-11-29',
  notes: BCE_IDENTITY_SUBJECT.note,
  cover: BCE_SCRIPT_LOGO.id,
  assets: [BCE_SERVICES_EMBLEM, BCE_SCRIPT_CLEAN_LOGO, BCE_SCRIPT_RECONSTRUCTION, BCE_SCRIPT_LOGO, BCE_INITIALS_LOGO, BCE_RIGHT_INITIALS_LOGO]
}

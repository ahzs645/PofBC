// B.C. monument faces reconstructed from identified photographs. A specimen's stamped year is
// evidence for that object, never an adoption date for its crown or lettering. Construction type
// (rock post, concrete post, rebar, etc.) is deliberately independent of the face design.

export const SURVEY_SOURCES = {
  flora: {
    label: 'Maya Daurio / UBC Library Research Commons — Flora Peak survey monument',
    href: 'https://ubc-library-rc.github.io/map-projections/content/datum.html'
  },
  supplied1951: { label: 'Photograph supplied for this collection: 1951 Legal Survey cap; location and photographer unrecorded' },
  chuwhels: {
    label: 'Andy Martin — Chuwhels Mountain, photograph dated 30 July 2022, Peakbagger',
    href: 'https://www.peakbagger.com/peak.aspx?pid=30333'
  },
  grandForks: {
    label: 'ScroogieII — Legal Survey marker 272, Grand Forks, Waymarking',
    href: 'https://www.waymarking.com/waymarks/WM12KA5_British_Columbia_Legal_Survey_Marker_272_Grand_Forks_BC'
  },
  supplied2000: { label: 'Photograph supplied for this collection: 2000 SRW Legal Survey cap; location and photographer unrecorded' },
  blueRiver: {
    label: 'ScroogieII — Legal Survey marker 878, Blue River, Waymarking',
    href: 'https://www.waymarking.com/waymarks/wm12K6A_British_Columbia_Legal_Survey_Marker_878_Blue_River_BC'
  },
  manufacturer: {
    label: 'Harrington Industries — survey caps and marker plates, product photographs',
    href: 'https://harringtonindustries.com/survey.php'
  },
  roundControl: {
    label: 'waferboard — British Columbia Control Survey marker, 1 September 2011, CC BY 2.0',
    href: 'https://commons.wikimedia.org/wiki/File:British_Columbia_Control_Survey_marker.jpg'
  },
  piccolo: {
    label: 'Tareef Dedhar — Piccolo Summit, photograph from 2 July 2023',
    href: 'https://tareef.tech/blog/piccolo-summit/'
  },
  coquitlam: {
    label: 'Yosef — Coquitlam Control Survey point 94H-1603, photographed 2025',
    href: 'https://www.streetsigns.co.il/signDetails.asp?lng=1&s=8495'
  },
  propertyCorners: {
    label: 'Association of BC Land Surveyors — How to find your property corners (illustrated brochure)',
    href: 'https://vancouver.ca/files/cov/survey-property-corner.pdf'
  },
  history: {
    label: 'W. A. Taylor — Crown Lands: A History of Survey Systems (1975), pp. 43–46',
    href: 'https://ltsa.ca/wp-content/uploads/2020/10/Crown-Lands-A-History-of-Survey-Systems-1.pdf'
  },
  type4: {
    label: 'Surveyor General — Circular Letter 276, New Type 4 Survey Monuments, 13 June 1977',
    href: 'https://ltsa.ca/wp-content/uploads/2020/10/CL-276_INACT.pdf'
  },
  srw: { label: 'LTSA — Pending number abbreviations (SRW: statutory right of way)', href: 'https://help.ltsa.ca/pending-number-abbreviations' },
  controlNumbers: {
    label: 'GeoBC / MASCOT — descriptions and tablet markings',
    href: 'https://a100.gov.bc.ca/pub/mascotw/public/desc_form.html'
  }
}

const historical = (stem) => ({
  file: `survey-markers/${stem}-bronze.svg`,
  monoFile: `survey-markers/${stem}-mono.svg`
})
const modern = (stem) => ({
  file: `survey-markers/${stem}-reconstruction.svg`,
  monoFile: `survey-markers/${stem}-reconstruction-monochrome.svg`
})

const records = [
  {
    id: 'branch-1948', series: 'survey-branch', family: 'branch-rounded-crown',
    title: 'Survey Branch · Flora Peak, 1948', year: 1948,
    blurb: 'A rounded crown and an imprisonment warning around the Survey Branch name.',
    when: 'Stamped 1948', kind: 'Survey Branch',
    inscription: 'BRITISH COLUMBIA / SURVEY BRANCH',
    warning: 'IMPRISONMENT FOR REMOVAL 7 YEARS',
    stamps: '1948, a central number read as 543, and 272 at the foot. These are visual transcriptions, not matched survey records.',
    prefix: 'flora-1948',
    ...historical('bc-survey-branch-flora-1948'),
    sources: [SURVEY_SOURCES.flora],
    note: 'The rounded crown and curved name are reconstructed from a photographed, weathered cap. The photograph dates the specimen; the first use of this face is not established.'
  },
  {
    id: 'legal-1951', series: 'historic-legal', family: 'legal-elaborate-crown',
    title: 'Legal Survey · elaborate crown, 1951', year: 1951,
    blurb: 'The elaborate raised crown and warning ring in the supplied photograph.',
    when: 'Stamped 1951', kind: 'Legal survey',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    warning: 'PENALTY FOR REMOVAL 7 YEARS',
    stamps: '1951 and 2301. The obscured number at the foot is omitted.',
    prefix: 'legal-1951',
    ...historical('bc-legal-survey-1951'),
    sources: [SURVEY_SOURCES.supplied1951],
    note: 'The photograph is oblique, with needles and shadows obscuring the lower edge. Letter shapes and crown details are interpretations; the unreadable lower number is not completed.'
  },
  {
    id: 'legal-1963', series: 'historic-legal', family: 'legal-angular-crown',
    title: 'Legal Survey · angular crown, 1963', year: 1963,
    blurb: 'A simpler angular crown, recorded on Chuwhels Mountain.',
    when: 'Stamped 1963', kind: 'Legal survey', variantLabel: 'Chuwhels Mountain · 1963',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    warning: 'PENALTY FOR REMOVAL 7 YEARS',
    stamps: '1963, 1 and 407. The numbers are transcribed without assigning their administrative meaning.',
    prefix: 'angular-1963',
    ...historical('bc-legal-survey-angular-1963'),
    sources: [SURVEY_SOURCES.chuwhels],
    note: 'The angular crown is a documented face variation. Its first use and any relationship to a change of monarch have not been established.'
  },
  {
    id: 'legal-1971', series: 'historic-legal', family: 'legal-angular-crown',
    title: 'Legal Survey · Grand Forks, 1971', year: 1971,
    blurb: 'The angular-crown family with the Grand Forks specimen’s survey stamps.',
    when: 'Stamped 1971', kind: 'Legal survey', variantOf: 'legal-1963', variantLabel: 'Grand Forks · 1971',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    warning: 'PENALTY FOR REMOVAL 7 YEARS',
    stamps: '1971; 534, L 1, R and 272 are field markings on this specimen.',
    prefix: 'angular-1971',
    ...historical('bc-legal-survey-angular-1971'),
    sources: [SURVEY_SOURCES.grandForks],
    note: 'This is a second dated specimen of the angular-crown family, rather than evidence that the face design was introduced in 1971.'
  },
  {
    id: 'legal-2000-srw', series: 'modern-legal', family: 'legal-modern-open',
    title: 'Legal Survey · SRW, 2000', year: 2000,
    blurb: 'Fine incised lettering, a compact crown and the exposed centre of the supplied cap.',
    when: 'Stamped 2000', kind: 'Legal survey', variantLabel: 'Supplied SRW specimen · 2000',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    stamps: '2000, SRW and the faint number read as 586. SRW means statutory right of way.',
    ...modern('bc-legal-survey-modern-2000-srw'),
    sources: [SURVEY_SOURCES.supplied2000, SURVEY_SOURCES.srw],
    note: 'The exposed centre is drawn as seen. The photograph does not establish the buried anchoring system, dimensions or manufacturer. The number 586 is a photographic reading, not a matched survey record.'
  },
  {
    id: 'legal-2016-blue-river', series: 'modern-legal', family: 'legal-modern-open',
    title: 'Legal Survey · Blue River, 2016', year: 2016,
    blurb: 'The open-centre family with the Blue River specimen’s year and field markings.',
    when: 'Stamped 2016', kind: 'Legal survey', variantOf: 'legal-2000-srw', variantLabel: 'Blue River · 2016',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    stamps: '2016, 1, BLK B, 3279, R and 878, with the visible direction strokes.',
    ...modern('bc-legal-survey-modern-2016-blue-river'),
    sources: [SURVEY_SOURCES.blueRiver],
    note: 'The field stamps belong to this photographed specimen. The drawing normalizes the face and interprets faint strokes; it does not identify a parcel or establish a boundary from those numbers.'
  },
  {
    id: 'legal-modern-solid', series: 'modern-legal', family: 'legal-modern-solid',
    title: 'Legal Survey · solid face',
    blurb: 'A modern solid-face product form, with the manufactured lettering and crown.',
    when: 'Undated product reference', kind: 'Legal survey',
    inscription: 'BRITISH COLUMBIA / LEGAL SURVEY',
    stamps: 'The incomplete factory prefix 20 is visible in the product reference. It is not a complete year.',
    ...modern('bc-legal-survey-modern-solid'),
    sources: [SURVEY_SOURCES.manufacturer],
    note: 'Reconstructed from a small product photograph. The crown treatment uses the clearer modern specimen as an approximation; correspondence to the product’s exact die is unverified, and the partly obscured lower face is inferred. Harrington is the product-reference source, not an identified maker of the other specimens.'
  },
  {
    id: 'control-round-2001', series: 'control-survey', family: 'control-round',
    title: 'Control Survey · round tablet',
    blurb: 'The round provincial control tablet, bearing 92H0888 and a separate 2001 stamp.',
    when: 'Separate 2001 stamp; photographed 2011', kind: 'Control survey',
    inscription: 'BRITISH COLUMBIA / CONTROL SURVEY',
    stamps: '92H0888 and 2001 are transcribed separately. In the usual yyHxxxx tablet format, 92 points to 1992; the additional 2001 stamp remains unexplained without the station record.',
    ...modern('bc-control-survey-round-2001-92h0888'),
    sources: [SURVEY_SOURCES.roundControl, SURVEY_SOURCES.controlNumbers],
    note: 'A control-network tablet, with a different function from a parcel boundary cap. The identifier normally suggests 1992, but its separate 2001 stamp is unresolved. No installation year or original issuing office is assigned without matching the station record; neither number is treated as an elevation.'
  },
  {
    id: 'control-square', series: 'control-survey', family: 'control-square',
    title: 'Control Survey · rounded square',
    blurb: 'BC CONTROL SURVEY beneath an open crown, on a compact rounded-square tablet.',
    when: 'Undated product reference', kind: 'Control survey',
    inscription: 'BC CONTROL SURVEY',
    ...modern('bc-control-survey-square'),
    sources: [SURVEY_SOURCES.manufacturer, SURVEY_SOURCES.coquitlam, SURVEY_SOURCES.piccolo],
    note: 'The base face is approximated from product imagery. Field photographs document numbered examples at Coquitlam and Piccolo Summit; their identifiers are not invented on the undated base face.'
  }
]

export const SURVEY_MARKERS = records.map((record) => ({
  format: 'Survey cap · reconstruction', made: 'vector', exportFormat: 'svg', reconstruction: true,
  evidenceType: 'photographic-vector-reconstruction',
  view: { x: 0, y: 0, w: 1000, h: 1000 }, page: { w: 10, h: 10 },
  ...record
}))
export const MARKERS = Object.fromEntries(SURVEY_MARKERS.map((marker) => [marker.id, marker]))

export const SURVEY_SERIES = [
  { id: 'survey-branch', title: 'Survey Branch', kind: 'Early provincial face', markers: ['branch-1948'] },
  { id: 'historic-legal', title: 'Legal Survey · warning-ring faces', kind: 'Elaborate and angular crowns', markers: ['legal-1951', 'legal-1963', 'legal-1971'] },
  { id: 'modern-legal', title: 'Legal Survey · incised faces', kind: 'Open-centre and solid forms', markers: ['legal-2000-srw', 'legal-2016-blue-river', 'legal-modern-solid'] },
  { id: 'control-survey', title: 'Control Survey', kind: 'Round and rounded-square tablets', markers: ['control-round-2001', 'control-square'] }
]

// The research inventory also records forms for which no sufficiently readable face is held.
// These are explicit leads, not invented facsimiles or blank SVG downloads.
export const SURVEY_OPEN_LEADS = [
  { title: 'Aluminium cap and bar, 1968–1986', note: 'The ABCLS brochure documents this hardware family. A readable, attributable face reference is still needed for a faithful vector.', source: SURVEY_SOURCES.propertyCorners },
  { title: 'Wood posts, stone mounds, iron bars, lead plugs and rock marks', note: 'Documented monument constructions. They do not each imply another circular cap design.', source: SURVEY_SOURCES.history },
  { title: 'Concrete, rock and reinforcing-steel installations', note: 'Different anchoring systems may carry similar cap artwork. The 1977 Type 4 circular establishes a construction change, not the adoption of a face.', source: SURVEY_SOURCES.type4 },
  { title: 'Witness, locator and boundary plates', note: 'Rectangular signs are related objects. A complete set of legible face references is needed before reconstructing their layouts.', source: SURVEY_SOURCES.manufacturer }
]

export const markerAssetUrl = (file) => `${import.meta.env?.BASE_URL ?? '/'}${file}`

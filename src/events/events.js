import { objects } from '../gallery/designObjects.js'
import { expo86 } from './expo86.js'
import { bc150 } from './bc150.js'
import { royalTours } from './royalTours.js'
import { winterGames2010 } from './winterGames2010.js'
import { BC150_PLACE, BC_CENTENARY_PLACE, CONFEDERATION_CENTENNIAL_PLACE, FOREST_SERVICE_CENTENARY_PLACE, ROYAL_TOURS_PLACE } from './eventPlaces.js'

const centenarySvg = new URL('./bc-forest-service-centenary-1912-2012.svg', import.meta.url).href
const centenaryPdf = new URL('./bc-forest-service-centenary-1912-2012.pdf', import.meta.url).href

const forestAct = {
  title: 'Forest Act, 1912',
  url: 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstats/1129898297',
  locator: 'S.B.C. 1912, c. 17, s. 4(1)',
  note: 'Establishes the Forest Branch within the Department of Lands.'
}
const celebration = {
  title: 'B.C. Forest Service celebrates 100 years of excellence',
  url: 'https://news.gov.bc.ca/releases/2012FOR0018-000198',
  locator: 'Provincial news release, 27 February 2012',
  note: 'Dates the centenary and describes the provincial celebrations and the Forest Service’s work.'
}
const societyArchive = {
  title: 'BC Forest Service Centenary Society archive',
  url: 'https://bcfs100.for.gov.bc.ca/bscripts/links.asp',
  locator: 'Centenary Celebration Video',
  note: 'Records the celebration at the Parliament Buildings in Victoria.'
}
const materials = {
  title: 'BC Forest Service Centenary Society promotional materials',
  url: 'https://bcfs100.for.gov.bc.ca/bscripts/materials.asp',
  locator: 'BCFS100 Oval downloads',
  note: 'The Society published the ribboned mark in colour and monochrome.'
}
const newsletter = {
  title: 'The Pen, Spring 2011',
  url: 'https://bcgrea.ca/wp-content/uploads/2020/12/The_Pen-Spring-11.pdf#page=11',
  locator: 'B.C. Government Retired Employees’ Association, p. 11',
  note: 'Shows the centenary emblem in print ahead of the anniversary.'
}
const ovalPaths = {
  title: 'Forest Oval source drawing',
  url: 'https://github.com/ahzs645/forestoval/blob/44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2/bc-ministry-primitives-v5/data/references/tree-source.svg',
  locator: 'tree-source.svg',
  note: 'The supplied reconstruction preserves its oval lettering and tree outlines.'
}
const lookouts = {
  title: 'Wildfire history preserved through lookout restorations',
  url: 'https://news.gov.bc.ca/releases/2012FOR0178-001437',
  locator: 'Provincial news release, 26 September 2012',
  note: 'Announces restorations near Terrace, Houston, Enderby, Kaslo and Boston Bar.'
}

const colonyAct = {
  title: 'An Act to provide for the Government of British Columbia',
  url: 'https://www.legislation.gov.uk/ukpga/Vict/21-22/99/enacted',
  locator: '21 & 22 Victoria, c. 99, 2 August 1858',
  note: 'The British Parliament set out the territory and government of the mainland colony.'
}
const centennialAct = {
  title: 'Centennial Celebration Act, S.B.C. 1956, c. 56',
  url: 'https://www.bclaws.gov.bc.ca/civix/document/id/hstats/hstatspsl/869902928',
  locator: 'Assented to 2 March 1956; ss. 2, 10(k), 17 and 19',
  note: 'Created the British Columbia Centennial Committee, gave it sole custody and use of an emblem and let the Province proclaim a centenary holiday.'
}
const womensInstitute = {
  title: 'Adventures in Cooking (1958), British Columbia Women’s Institutes (bookseller’s listing)',
  url: 'https://www.antiqbook.com/boox/nort/613h2072.shtml',
  note: 'The acknowledgments page, kept with the BC Women’s Institute record, thanks the B.C. Centennial Committee first.'
}
const centenaryPrints = {
  title: 'B.C. Centenary print samples and reconstruction notes',
  url: 'https://github.com/ahzs645/PofBC/tree/main/artwork/events/bc-centenary-1958',
  note: 'Three undated print samples supplied to the collection show the emblem in black, gold and colour.'
}

const stamp = objects.find(({ event }) => event === CONFEDERATION_CENTENNIAL_PLACE.event)
const confederation = {
  title: 'UNBC Archives · Tourism special events',
  url: 'https://libguides.unbc.ca/archives/tourism/events',
  note: 'The 1971 celebrations marked a century since British Columbia joined Canada.'
}
const medal = {
  title: 'Langley Centennial Museum · British Columbia Centennial ’71 pioneer medal',
  url: 'https://collections.tol.ca/museum/ViewRecord.aspx?record=19762d52-8242-43f6-ac99-bef5bae7be3d&template=Object',
  locator: 'Object 1998.011.016'
}

/** What an event was, for the list's filter. Every event has one as its `type`. */
export const EVENT_TYPES = [
  { id: 'anniversary', label: 'Anniversaries' },
  { id: 'fair', label: 'World’s fairs' },
  { id: 'games', label: 'Games' },
  { id: 'royal', label: 'Royal visits' }
]

export const EVENTS = [
  royalTours,
  {
    id: FOREST_SERVICE_CENTENARY_PLACE.event,
    place: FOREST_SERVICE_CENTENARY_PLACE,
    type: 'anniversary',
    title: 'BC Forest Service Centenary',
    date: '27 February 2012',
    dateTime: '2012-02-27',
    location: 'Victoria, British Columbia',
    teaser: 'The Forest Service marked a century of work with its tree oval and a green anniversary ribbon.',
    summary: 'The Forest Service marked 100 years at the Parliament Buildings in Victoria. Its anniversary emblem paired the familiar tree oval with a green ribbon carrying the years 1912 and 2012.',
    artwork: {
      svg: centenarySvg,
      pdf: centenaryPdf,
      filename: 'bc-forest-service-centenary-1912-2012',
      width: 362,
      height: 392,
      alt: 'Forest Service tree oval with mountains and a green ribbon reading 1912, 100 years, 2012.',
      caption: 'Vector reconstruction supplied for this collection. It reuses the oval lettering and tree paths from Forest Oval and reconstructs the anniversary ribbon and numerals from published references.',
      published: { title: 'View the Society’s published colour emblem', url: 'https://bcfs100.for.gov.bc.ca/docs/display/BCFS-100th-logo_rgb.jpg' }
    },
    timeline: [
      {
        key: 'foundation', date: '27 February 1912', dateTime: '1912-02-27',
        title: 'The Forest Branch is established',
        description: 'The Forest Act created a Forest Branch within the Department of Lands. The Province dates the Forest Service’s work managing and protecting forests and rangelands to this day.',
        references: [forestAct, celebration]
      },
      {
        key: 'artwork-in-print', date: 'Spring 2011', quiet: true, dateNote: 'Emblem seen in print',
        title: 'The centenary emblem appears before the anniversary',
        description: 'The Pen printed the oval and ribbon alongside a notice about the Centenary Society. The two years on the ribbon mark the institution’s hundred years.',
        references: [newsletter]
      },
      {
        key: 'celebration', date: '27 February 2012', dateTime: '2012-02-27',
        title: 'The centenary is marked at the Legislature',
        description: 'The Victoria celebration marked the anniversary day. The Province announced events across British Columbia during 2012, and the Centenary Society gathered stories, photographs and historical material.',
        references: [celebration, societyArchive]
      },
      {
        key: 'lookouts', date: '26 September 2012', dateTime: '2012-09-26',
        title: 'Former wildfire lookouts become part of the centenary',
        description: 'The Province announced restorations near five communities to preserve wildfire history and give visitors access to former lookout sites.',
        references: [lookouts]
      }
    ],
    related: [
      {
        title: 'Forest Service tree oval', section: 'Departmental Logos',
        to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service' }
      },
      {
        title: 'The oval’s centenary chapter', section: 'Departmental Logos · Story',
        to: { view: 'internal', internal: 'forests', mode: 'story', chapter: 'centenary' }
      },
      {
        title: 'BC Forest Service in 2012', section: 'Government',
        to: { view: 'government', year: 2012, node: 'sub-bc-forest-service' }
      },
      {
        title: 'Forest fire lookout sign', section: 'Signs',
        to: { view: 'signs', sign: 'lookout', part: 'wordmark' }
      }
    ],
    sources: [forestAct, newsletter, celebration, societyArchive, materials, ovalPaths, lookouts]
  },
  winterGames2010,
  bc150,
  expo86,
  {
    id: CONFEDERATION_CENTENNIAL_PLACE.event,
    place: CONFEDERATION_CENTENNIAL_PLACE,
    type: 'anniversary',
    title: 'B.C. Confederation Centennial',
    date: '1971',
    dateTime: '1971',
    location: 'British Columbia',
    teaser: 'Paper streamers inspired a seven-cent stamp celebrating a century since B.C. joined Canada.',
    summary: 'British Columbia joined Canada in 1871. A century later, a postage stamp and a commemorative medal marked the anniversary.',
    artwork: {
      svg: (import.meta.env?.BASE_URL ?? '/') + stamp.art,
      filename: 'bc-centennial-stamp-1971',
      width: 820, height: 500,
      alt: 'The seven-cent stamp for British Columbia’s Confederation centennial.',
      object: { ...stamp, note: 'Vector reconstruction of Edward R. C. Bethune’s design. Compare it with the original stamp in Canada Modern’s photograph.' }
    },
    context: 'Two designs for the centennial',
    timeline: [
      { key: 'stamp', date: '1971', dateTime: '1971', title: 'Streamers on a postage stamp',
        description: 'The coloured stripes on the 41 × 25 mm stamp recall the paper streamers on bicycles in the parades Bethune watched as a child.',
        references: [stamp.source, confederation] },
      { key: 'medal', date: '1971', dateTime: '1971', title: 'A dogwood and three Cs',
        description: 'A centennial medal in the Langley collection pairs a dogwood with three Cs. A later illustration of the centennial flag shows the same motif.',
        references: [medal, { title: 'Centennial flags', url: 'https://www.crwflags.com/fotw/flags/ca_bc100.html' }] }
    ],
    related: [
      { title: '1971 centennial flag', section: 'Flags', to: { view: 'flags', flag: 'bc-confederation-centennial-1971' } },
      { title: 'Royal tours', section: 'Events', to: ROYAL_TOURS_PLACE },
      { title: 'BC150', section: 'Events', to: BC150_PLACE },
      { title: 'B.C. Centenary of 1958', section: 'Events', to: BC_CENTENARY_PLACE }
    ],
    sources: [stamp.source, confederation, medal]
  },
  {
    id: BC_CENTENARY_PLACE.event,
    place: BC_CENTENARY_PLACE,
    type: 'anniversary',
    title: 'B.C. Centenary',
    date: '1958',
    dateTime: '1958',
    location: 'British Columbia',
    teaser: 'Two firs frame the provincial shield on the emblem for the centenary of the mainland colony.',
    summary: 'The centenary marked 100 years since the creation of the mainland colony of British Columbia. On the anniversary emblem, the dates 1858 and 1958 interrupt the branches of two firs framing the provincial shield.',
    artwork: {
      svg: new URL('../../artwork/events/bc-centenary-1958/bc-centenary-1958-black.svg', import.meta.url).href,
      pdf: new URL('../../artwork/events/bc-centenary-1958/bc-centenary-1958-black.pdf', import.meta.url).href,
      filename: 'bc-centenary-1958-black',
      monochrome: true,
      width: 346,
      height: 407,
      alt: 'B.C. above the shield, with two firs, the dates 1858 and 1958, a harbour and the word CENTENARY.',
      caption: 'Vector reconstruction of the black print. The small buildings and shoreline are approximate.',
      gallery: { view: 'gallery', mark: BC_CENTENARY_PLACE.event }
    },
    platesNote: 'The province’s plates for 1958 read 1858 CENTENARY 1958 below the number.',
    timeline: [
      {
        key: 'colony', date: '2 August 1858', dateTime: '1858-08-02',
        title: 'The mainland colony',
        description: 'The British Parliament’s act for the government of British Columbia received royal assent. Vancouver Island was a separate colony at the time.',
        references: [colonyAct]
      },
      {
        key: 'committee', date: '2 March 1956', dateTime: '1956-03-02',
        title: 'A committee in law, and its emblem',
        description: 'The Centennial Celebration Act created the British Columbia Centennial Committee to organize the celebration. It could select an emblem and have sole custody and use of it; anyone using the emblem without its written authorization could be fined up to fifty dollars.',
        references: [centennialAct]
      },
      {
        key: 'emblem', date: '1958', dateTime: '1958',
        title: 'One anniversary, several emblems',
        description: 'The black print spells out CENTENARY below the harbour. The gold print puts waves in its place. A colour version on an Evergreen Press piece omits the lettering and dates.',
        references: [centenaryPrints]
      },
      {
        key: 'cookbook', date: '1958', dateTime: '1958',
        title: 'The Women’s Institutes’ centennial project',
        description: 'Adventures in Cooking, a cookbook of recipes from institutes across the province, printed by the Evergreen Press. Its acknowledgments thank the B.C. Centennial Committee, the Department of Agriculture and the Travel Bureau’s photographers.',
        references: [womensInstitute]
      }
    ],
    related: [
      { title: 'Black, gold and colour versions', section: 'Logos', to: { view: 'gallery', mark: BC_CENTENARY_PLACE.event } },
      { title: 'BC Women’s Institute and its centennial cookbook', section: 'Government · Related organizations', to: { view: 'government', mode: 'related', node: 'bc-womens-institute' } },
      { title: 'Legislative Assembly, 1956', section: 'Government', to: { view: 'government', node: 'legislative-assembly', year: 1956 } },
      { title: 'B.C. Confederation Centennial', section: 'Events', to: CONFEDERATION_CENTENNIAL_PLACE },
      { title: 'BC150', section: 'Events', to: BC150_PLACE },
      { title: 'BC Forest Service Centenary', section: 'Events', to: FOREST_SERVICE_CENTENARY_PLACE }
    ],
    sources: [colonyAct, centennialAct, centenaryPrints, womensInstitute]
  }
]

const fold = (text) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const LABELS = Object.fromEntries(EVENT_TYPES.map(({ id, label }) => [id, label]))
const searchable = new Map(EVENTS.map((event) => [event.id, fold([
  event.title, event.date, event.location, event.teaser, event.summary, LABELS[event.type],
  ...event.timeline.flatMap(({ title, description }) => [title, description]), ...event.related.filter(({ section }) => section !== 'Events').map(({ title }) => title)
].join(' '))]))

/** The events of a type that hold every word of a search. An empty search or type asks for all. */
export const matchingEvents = (query = '', type = '') => {
  const words = fold(query).split(/\s+/).filter(Boolean)
  return EVENTS.filter((event) => (!type || event.type === type) && words.every((word) => searchable.get(event.id).includes(word)))
}

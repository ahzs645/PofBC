import { FOREST_SERVICE_CENTENARY_PLACE } from './eventPlaces.js'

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

export const EVENTS = [
  {
    id: FOREST_SERVICE_CENTENARY_PLACE.event,
    place: FOREST_SERVICE_CENTENARY_PLACE,
    title: 'BC Forest Service Centenary',
    date: '27 February 2012',
    dateTime: '2012-02-27',
    location: 'Victoria, British Columbia',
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
  }
]

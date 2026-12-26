import joins from './verified-joins.json' with { type: 'json' }
import { lawLink } from './links.js'

// Only a checked document identity belongs here. In particular the two
// Gaming Control Acts and the mixed Regulations Act entry stay separate.
export const { amrToLean, courtToLean, instrumentToLean } = joins
export const treatyActs = {
  '99002': ['gingolx', 'gitlaxtaamiks', 'gitwinksihlkw', 'laxgaltsap', 'nisgaa-lisims'],
  '07043': ['huu-ay-aht', 'kyuquot-checleseht', 'toquaht', 'uchucklesaht', 'ucluelet'],
  '07039': ['tsawwassen'],
  '13002': ['tlaamin']
}
export const treatyAct = id => Object.keys(treatyActs).find(key => treatyActs[key].includes(id))

export const relatedPlaces = [
  ['04044', '25', 'BC 21 · Transportation Financing Authority', { view: 'initiatives', initiative: 'bc-21' }],
  ['96380', '1', 'Provincial arms · Grant of arms', { view: 'arms', holder: 'british-columbia' }],
  ['96412', '65', 'School districts · Boards of education', { view: 'school-districts' }],
  ['96367', '38', 'Police · Powers of municipal constables', { view: 'police' }],
  ['98030', '2', 'Transit Police · Change of name', { view: 'police', 'police-mode': 'history', 'police-event': 'transit-police-statutory-rename-2007' }],
  ['389_99', '1', 'Tribal police · Service area regulation', { view: 'police', 'police-mode': 'history', 'police-event': 'stlat-service-area-regulation-1999' }],
  ['389_99', '2', 'Stl’atl’imx Tribal Police', { view: 'police', police: 'stlatlimx-tribal-police' }],
  ['230_2022', '1', 'Organized Crime Agency of BC · Complaints', { view: 'police', police: 'police-organized-crime-agency-bc' }]
]
export function recordFor(view, id) {
  const match = relatedPlaces.find(([, , , place]) => place.view === view &&
    (place.initiative ?? place.holder ?? place.police ?? place['police-event']) === id)
  if (match) return { label: match[2] + ' · s. ' + match[1], to: lawLink(match[0], 'body:' + match[1]) }
}

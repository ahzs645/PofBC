// Each series supplies the records in shelf order. The cards are derived from the same
// records used by the viewer, without loading SVGs or three.js.
import { ENVIRONMENT_YOUTH_TEAM_PINS } from './environment-youth-team/pins.js'
import { EXPO_PINS } from './expo-86/pins.js'
import { FOREST_BRANCH_PINS } from './forest-branch/pins.js'
import { FOREST_SERVICE_PINS } from './forest-service/pins.js'
import { INTERIOR_UNIVERSITY_PINS } from './interior-university/pins.js'
import { NOVELTY_PINS } from './novelty/pins.js'
import { faceView, formatOf } from './construction.js'

const series = [
  { id: 'forest-service', title: 'British Columbia Forest Service', kind: 'Commemorative buttons', records: FOREST_SERVICE_PINS },
  { id: 'expo-86', title: 'Expo 86', kind: 'Vancouver souvenirs', records: EXPO_PINS },
  { id: 'environment-youth-team', title: 'BC E-Team', kind: 'Environmental youth program', records: ENVIRONMENT_YOUTH_TEAM_PINS },
  { id: 'interior-university', title: 'Interior University Society', kind: 'Campaign pins and buttons', records: INTERIOR_UNIVERSITY_PINS },
  { id: 'novelty', title: 'Novelty and souvenir buttons', kind: 'Pin-back buttons', records: NOVELTY_PINS },
  { id: 'forest-branch', title: 'British Columbia Forest Branch', kind: 'Fire-prevention giveaways', records: FOREST_BRANCH_PINS }
]

export const PIN_SERIES = series.map(({ records, ...info }) => ({ ...info, pins: Object.keys(records) }))
export const PIN_RECORDS = Object.assign({}, ...series.map(({ records }) => records))
export const pinIds = () => PIN_SERIES.flatMap(({ pins }) => pins)

// The export page is a convenient size in inches, independent of the specimen dimensions.
export const PINS = Object.fromEntries(PIN_SERIES.flatMap(({ id: series, pins }) => pins.map((id) => {
  const { title, blurb, when = 'Undated', construction } = PIN_RECORDS[id]
  const view = faceView(construction)
  const page = { w: view.w / 100, h: view.h / 100 }
  return [id, { id, series, title, blurb, format: formatOf(construction), when, made: 'vector', view, page }]
})))

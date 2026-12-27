// The current Acts, their areas and the ministries that run them: all the first screen needs.
// Everything else is fetched by the page that shows it (lawPages.js).
import index from './lawIndex.generated.json' with { type: 'json' }

export const { dates, counts } = index
export const portfolios = index.portfolios.map(([code, title, node]) => ({ code, title, node }))
export const acts = index.acts.map(([key, title, area, sections, year, chapter, regs, named, marks, offices], i) =>
  ({ i, key, title, area, sections, year, chapter, regs, named, marks, offices }))
export const areas = index.areas.map(([id, name, about], i) => ({ i, id, name, about, acts: acts.filter((act) => act.area === i) }))
const byKey = new Map(acts.map((act) => [act.key, act]))
export const actByKey = (key) => byKey.get(key) ?? null
export const areaById = (id) => areas.find((area) => area.id === id) ?? null
export const portfolioByCode = (code) => portfolios.find((portfolio) => portfolio.code === code) ?? null

export const number = (value) => value.toLocaleString('en-CA')
export const count = (value, one, more = one + 's') => number(value) + ' ' + (value === 1 ? one : more)
export const chapterOf = ({ year, chapter }) => year ? year + ', chapter ' + chapter : 'Act'

const under = (area) => ({ view: 'laws', lawArea: area })
export const areaLink = (area, extra) => ({ ...under(area.id), ...extra })
export const situationLink = (id, place) => ({ view: 'laws', lawFor: id, lawIn: place && place !== 'most' ? place : null })

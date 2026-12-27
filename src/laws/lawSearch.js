// Search in everyday words over what the light pages hold: titles of the current Acts and
// regulations, the Acts' section headings, and the situations. Quick to answer and quick to load;
// places, forms, organizations and the full wording are found by the reader's own search
// (OtherMatches.jsx, fullText.js).
import { SITUATIONS } from './lawSituations.js'

/** Small words that say nothing about the subject. */
const SKIP = new Set(('a an the of to in on for and or my your i can do does is are be me it with from at by how what who when where ' +
  'which if we you our their his her its about into get got someone somebody have has had will would should could am was were not no they them day days ' +
  'this that there need want much many long please act acts law laws regulation regulations bc british columbia').split(' '))
/** Everyday words for what a law calls something else. A phrase has to be met whole; `|` separates choices. */
const ALSO = {
  condo: 'strata', condos: 'strata', airbnb: 'short-term rental', vrbo: 'short-term rental', divorce: 'family law|spouse|separation', divorced: 'family law|spouse|separation',
  weed: 'cannabis', marijuana: 'cannabis', pot: 'cannabis', alcohol: 'liquor', beer: 'liquor', booze: 'liquor', bar: 'liquor',
  car: 'motor vehicle', cars: 'motor vehicle', truck: 'motor vehicle', driving: 'driver', boss: 'employer', fired: 'employment standards|termination|dismissal', layoff: 'termination',
  icbc: 'insurance vehicle', foi: 'freedom information', uber: 'passenger transportation', taxi: 'passenger transportation', kid: 'child', kids: 'child',
  raise: 'increase', raised: 'increase', wcb: 'workers compensation', worksafe: 'workers compensation', worksafebc: 'workers compensation',
  evicted: 'end tenancy', eviction: 'end tenancy', evict: 'end tenancy', doctor: 'health profession|medicare|medical', msp: 'medicare',
  cop: 'police', cops: 'police', taxes: 'tax', custody: 'family law|guardian', salary: 'wages', pay: 'wages', paycheque: 'wages', sick: 'illness', 
  welfare: 'employment assistance|income assistance', dead: 'death', died: 'death', inheritance: 'estate|succession', funeral: 'interment', wedding: 'marriage', married: 'marriage',
  dog: 'animal', dogs: 'animal', cat: 'animal', garbage: 'waste', pollution: 'waste', riding: 'electoral district', lawyer: 'legal profession', sue: 'claim',
  reno: 'building', renovation: 'building', house: 'home', apartment: 'residential tenancy', roommate: 'tenant', rental: 'rent'
}

const fold = (text) => text.normalize('NFKD').replace(/[\u0300-\u036f’']/g, '').toLowerCase()
/** "tenant", "tenants" and "tenancy" meet at one stem, as do "increase" and "increases". */
export const stem = (word) => {
  if (/\d/.test(word)) return word
  let short = word.replace(/(ancies|ancy|ants|ant)$/, 'an').replace(/ies$/, 'y')
  short = short.replace(/(ings|ing|ed|es|s)$/, (end) => short.length - end.length > 2 && !/ss$/.test(short) ? '' : end)
  return short.length > 3 ? short.replace(/e$/, '') : short.length > 1 ? short : word
}
export const wordsOf = (text) => fold(text).match(/[a-z0-9]+(?:\.\d+)*/g) ?? []
const stems = (text) => new Set(wordsOf(text).map(stem))

const regulationNumber = /^(?:b\.?\s*c\.?\s*)?(?:reg(?:ulation)?\.?\s*)?(\d+[a-z]?)\s*[/_]\s*(\d{2,4})$/i

export function buildIndex({ acts, headings, regs }) {
  const often = new Map()
  const rows = acts.map((act, i) => {
    const title = stems(act.title)
    const heads = (headings?.[i] ?? []).map(([, heading]) => stems(heading))
    const all = new Map()
    for (const head of heads) for (const word of head) all.set(word, (all.get(word) ?? 0) + 1)
    for (const word of new Set([...title, ...all.keys()])) often.set(word, (often.get(word) ?? 0) + 1)
    return { title, heads, all }
  })
  return { acts, headings, regs, often, rows, regRows: (regs ?? []).map(([, title]) => stems(title)), situations: SITUATIONS.map((item) => stems(item.title + ' ' + item.words)) }
}

const NOTHING = { acts: [], sections: [], regs: [], situations: [] }

/** `acts` are indexes into the Acts, `sections` [Act, row], `regs` indexes into the regulations. Best first. */
export function searchLaws(index, query) {
  const reg = regulationNumber.exec(query.trim())
  if (reg) {
    const printed = (reg[1] + '/' + reg[2]).toLowerCase()
    return { ...NOTHING, regs: (index.regs ?? []).flatMap(([, , number], i) => number.toLowerCase() === printed ? [i] : []) }
  }
  const said = wordsOf(query)
  const kept = said.filter((word) => !SKIP.has(word))
  const asked = (kept.length ? kept : said).map((word) => [[stem(word)], ...(ALSO[word] ?? '').split('|').filter(Boolean).map((phrase) => wordsOf(phrase).map(stem))])
  if (!asked.length) return NOTHING
  const last = asked.at(-1)
  // The last word may still be being typed.
  const typing = !/\s$/.test(query) && last[0][0].length > 2
  const rare = (word) => Math.log(1 + index.acts.length / (1 + (index.often.get(word) ?? 0)))
  /** How much a title or heading says about one of the words asked, or 0. A word still being typed counts for less. */
  const met = (held, group) => {
    const said = group.filter((phrase) => phrase.every((word) => held.has(word))).map((phrase) => phrase.reduce((sum, word) => sum + rare(word), 0) / phrase.length)
    if (said.length) return Math.max(...said)
    if (typing && group === last) for (const word of held.keys()) if (word.startsWith(group[0][0])) return rare(word) / 2
    return 0
  }
  const acts = [], sections = []
  index.rows.forEach(({ title, all }, i) => {
    let found = 0, inTitle = 0, score = 0
    for (const group of asked) {
      const a = met(title, group), b = met(all, group)
      if (!a && !b) continue
      found++
      if (a) { inTitle++; score += a * 6 }
      if (b) score += b * Math.min(4, Math.log2(1 + Math.max(...group.map((phrase) => all.get(phrase[0]) ?? 0))))
    }
    if (!found) return
    const whole = inTitle === asked.length && [...title].filter((word) => word !== 'act').length <= inTitle
    acts.push([score * (found / asked.length) ** 2 * (whole ? 1.8 : 1), i, found])
  })
  const most = Math.max(1, ...acts.map(([score]) => score))
  for (const [score, i] of acts) {
    const { title, heads } = index.rows[i]
    heads.forEach((head, row) => {
      let points = 0, own = 0, shared = 0
      for (const group of asked) {
        const here = met(head, group), above = here ? 0 : met(title, group)
        if (here) { points += here * 3; own++ } else if (above) { points += above * 1.5; shared++ }
      }
      // A section counts for more in an Act that is itself about what was asked.
      if (own) sections.push([points * ((own + shared) / asked.length) ** 2 / Math.sqrt(3 + head.size) * (0.5 + score / most), i, row, own + shared])
    })
  }
  const enough = Math.max(1, Math.ceil(asked.length * 0.6))
  const best = (rows) => rows.filter((row) => row.at(-1) >= enough).sort((a, b) => b[0] - a[0] || a[1] - b[1])
  const all = (held) => asked.every((group) => met(held, group))
  return {
    acts: best(acts).map(([, i]) => i),
    sections: best(sections).slice(0, 60).map(([, i, row]) => [i, row]),
    regs: index.regRows.flatMap((held, i) => all(held) ? [i] : []),
    situations: index.situations.map((held, i) => [asked.filter((group) => met(held, group)).length, i])
      .filter(([found]) => found > asked.length / 2).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 3).map(([, i]) => SITUATIONS[i].id)
  }
}

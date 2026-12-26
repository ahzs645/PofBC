import areas from './forestAreas.json' with { type: 'json' }
import { electoralDistricts } from './electoralDistricts.js'
import { normalize, parcelCases, reviewedActs, schoolWards } from './laws.js'
import { fundPlates, healthPair, lawLink, regions, roadPlates } from './links.js'

// Keep the choice made by a visitor who searched by place, plate or year.
// Match a specific name or code, never two words from different districts.
const choices = new Map()
function add(key, names, params, section) {
  if (!choices.has(key)) choices.set(key, [])
  const labels = [...new Set(names.filter(Boolean).map(normalize))]
  choices.get(key).push({ labels, params, section, words: labels.join(' ') })
}

add('213_99', ['SD93', 'SD 93', 'District 93', 'School District 93', 'Conseil scolaire francophone', 'Francophone school district'],
  { lawTab: 'sections' }, 'body:3')

// Use the printed spelling here even when today's district name has changed.
export function districtSchedule(id) {
  const record = schoolWards.find(([n]) => n === id)
  if (!record) return null
  return lawLink('213_99', 'sch1:', {
    lawTab: 'sections', lawDistrict: id, lawSection: id + ' (' + record[3] + ')', lawMatch: 'text'
  })
}

export function healthSchedule(pair, boundaries = false) {
  const { region, member } = pair
  return lawLink('293_2001', boundaries ? 'sch2:' : 'sch1:', {
    lawTab: 'sections', body: member.id, lawMatch: 'text',
    lawSection: boundaries ? region.name + ' Health Authority' : member.name
  })
}
for (const [n, , , oldName, name] of schoolWards) {
  add('213_99', ['SD ' + n, 'SD' + n, 'School District ' + n, 'School District No ' + n,
    name, oldName, name + ' School District', 'SD ' + n + ' ' + name, 'SD' + n + ' ' + name,
    'School District ' + n + ' ' + name], { lawDistrict: n }, 'body:5')
}
// A district and a ward can share a name. Prefer the named district. The
// ward page then lists the other districts electing the same trustee.
for (const ward of new Set(schoolWards.map(row => row[1]))) {
  const members = schoolWards.filter(row => row[1] === ward)
  const [n] = members.find(row => row[4] === ward) || members[0]
  const alias = members.some(row => row[4] === ward) ? [] : [ward]
  add('213_99', [...alias, ward + ' ward'], { lawDistrict: n }, 'body:5')
}
for (const [code, name, section] of areas) {
  const place = name.replace(/ Forest (District|Region)$/, '').replace(/ Timber Sales Business Area$/, ' timber sales')
  add('137_2014', [code, name, place], { forest: code }, 'body:' + section.split('(')[0])
}
for (const { name, id, members } of regions) {
  const labels = [name, name + ' Health', name + ' Health Authority']
  if (id === 'island-health') labels.push('Island Health')
  add('293_2001', labels, { body: id })
  for (const member of members) {
    const place = member.name.replace(/ (Regional Health Board|Community Health Council|Health Council)$/, '')
    add('293_2001', [member.name, place], { body: member.id })
  }
}
add('23015', ['electoral district', 'electoral districts', 'Electoral Districts Act',
  'riding', 'ridings', 'provincial riding', 'provincial ridings', 'find an electoral district'], {})
for (const [districtCode, name] of electoralDistricts) add('23015', [name, districtCode, name + ' riding'], { districtCode })
const plateNames = name => [name, name + ' plate', name + ' licence plate', name + ' license plate']
for (const [i, names] of [['Kermode bear', 'Kermode'], ['Purcell Mountains', 'Purcell'], ['Porteau Cove', 'Porteau']].entries()) {
  add('96436', names.flatMap(plateNames), { plate: fundPlates[i] })
}
for (const plate of roadPlates) add('96318', plateNames(plate.slice(0, 4)), { plate })
for (const { hundredths } of parcelCases) {
  const value = String(hundredths / 100)
  add('262_2023', [value, value + ' m²', value + ' square metres'], { area: hundredths })
}
add('371_93', ['supplier', 'suppliers', 'supplier payments', '25000', '25,000'], {}, 'sch1:7')
add('371_93', ['employee pay', '75000', '75,000'], {}, 'sch1:6')
add('371_93', ['board member', 'board members', 'board pay', 'board remuneration', 'board member pay',
  'director pay', 'directors’ pay'], { payKind: 'board' }, 'sch1:6')
add('371_93', ['elected official', 'elected officials', 'council pay', 'councillor pay', 'mayor and council',
  'council payments', 'council remuneration'], { payKind: 'elected' }, 'sch1:6')
add('vanch', ['14606', 'bylaw 14606', 'by-law 14606', 'Vancouver bylaw 14606', 'vacant buildings'], {}, 'body:305.')

export const familyOrder = lawLink('169_2009', 'body:1-1', {
  lawTab: 'sections', lawSection: 'FHRMIRA order', lawMatch: 'text'
})
export const familyApplication = lawLink('169_2009', 'body:7-1', {
  lawTab: 'sections', lawSection: '7-1(3)(b.1)'
})
const homes = reviewedActs['F-1.2']
add(familyOrder.law, ['FHRMIRA', 'FHRMIRA order', 'FHRMIRA orders', 'Family homes on reserves',
  'F-1.2', homes.english_title, homes.french_title], familyOrder, familyOrder.section)

export const topicNames = key => (choices.get(key) || []).map(choice => choice.words).join(' ')

export const schoolNumber = query => /^(?:sd|(?:school )?district)(?: no)?\s*(\d+)$/.exec(normalize(query))?.[1]

export function topicChoice(key, query) {
  const options = choices.get(key)
  const term = normalize(query.replace(/(\d),(?=\d{3}\b)/g, '$1'))
  if (!options || !term) return null
  if (key === '371_93') {
    const amount = /^\$?\s*(24999\.99|25000(?:\.0[01])?|74999\.99|75000(?:\.0[01])?)$/.exec(query.trim().replace(/(\d),(?=\d{3}\b)/g, '$1'))
    if (amount) {
      const cents = Math.round(Number(amount[1]) * 100)
      const supplier = cents < 3000000
      return lawLink(key, supplier ? 'sch1:7' : 'sch1:6', { payCents: cents - (supplier ? 2500000 : 7500000) })
    }
  }
  if (key === '213_99' && schoolNumber(query)) {
    const lawDistrict = schoolNumber(query)
    if (lawDistrict === '93') return lawLink(key, 'body:3', { lawTab: 'sections' })
    return schoolWards.some(([n]) => n === lawDistrict) ? lawLink(key, 'body:5', { lawDistrict }) : null
  }
  const exact = options.filter(row => row.labels.includes(term))
  const matches = exact.length ? exact : options.filter(row =>
    term.length >= 4 && !/\d/.test(term) && row.labels.some(name => name.startsWith(term)))
  if (matches.length !== 1) return null
  const [{ params, section }] = matches
  return lawLink(key, section, params)
}

export function topicText(target, fallback) {
  if (target.law === '213_99' && target.section === 'body:3') return 'SD 93 covers all seven francophone school wards.'
  if (target.plate === '1921-tab') return 'Why were drivers still keeping left in parts of BC in 1921?'
  if (target.plate === '1922-tab') return 'What changed on New Year’s Day in 1922?'
  if (target.section === 'sch1:7') return 'When is a supplier listed by name?'
  if (target.payKind === 'elected') return 'Does an elected official’s pay affect the listing?'
  if (target.payKind === 'board') return 'Does the $75,000 cutoff apply to board members?'
  if (target.area) return 'Which size rules apply to a ' + (target.area / 100).toLocaleString('en-CA') + ' m² lot?'
  if (target.forest) {
    const [, name, , region] = areas.find(row => row[0] === target.forest)
    if (region) return 'The ' + name + ' is in the ' + areas.find(row => row[0] === region)[1] + '.'
    if (target.forest.startsWith('R')) return 'Which districts make up the ' + name + '?'
    return 'Explore the ' + name + '.'
  }
  if (target.lawDistrict) {
    const [id, ward] = schoolWards.find(row => row[0] === target.lawDistrict)
    return 'SD ' + id + ' is in the ' + ward + ' ward.'
  }
  if (target.body) {
    const { member, region } = healthPair(target.body)
    if (target.body === region.id) return 'Which ' + region.members.length + ' organizations joined ' + region.name + ' Health Authority?'
    return 'The ' + member.name + ' joined ' + region.name + ' Health Authority.'
  }
  return fallback
}

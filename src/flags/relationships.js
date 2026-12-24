import { eventsFor } from '../events/eventLinks.js'

// These are browsing groups, not alternate sources for the same flag. The first
// design is the cover. Order does not imply an adoption or retirement date.
export const families = [
  { title: 'Lieutenant Governor of British Columbia', designs: [
    ['cha-456-flag-1', 'Flag of office'],
    ['lg-historical-flag-1906-1982', '1906–1982'],
    ['lg-historical-flag-1871-1906', '1871–1906']
  ] },
  { title: 'Creston', designs: [
    ['cha-1321-flag-2', 'Quartered flag'],
    ['cha-1321-flag-3', 'Swan and blossoms']
  ] },
  { title: 'Fernie', designs: [
    ['cha-345-flag-2', 'Mountain banner'],
    ['cha-345-flag-3', 'Gold flag with elk']
  ] },
  { title: 'Abbotsford', designs: [
    ['cha-576-flag-2', 'City of Abbotsford'],
    ['cha-1655-flag-2', 'District of Abbotsford']
  ] },
  { title: 'Lions Bay', designs: [
    ['commons-lions-bay', 'Lion, gull and waves'],
    ['cha-1202-flag-2', 'Mountain banner']
  ] },
  { title: 'West Vancouver', designs: [
    ['cha-1508-flag-1', 'Blue flag with arms'],
    ['cha-1507-flag-2', 'Banner of arms']
  ] },
  { title: 'Franco-Columbian community', designs: [
    ['commons-flag-of-the-franco-colombiens', 'Community flag'],
    ['ffcb-franco-columbian-pride', 'Pride flag']
  ] },
  { title: 'BC Ferries', designs: [
    ['bc-ferries-geometric-dogwood', 'Geometric dogwood'],
    ['bc-ferries-1963-dogwood-interpretation', '1963 dogwood']
  ] },
  { title: 'NAVA annual meetings', designs: [
    ['commons-flag-of-the-33rd-nava-annual-meeting', 'Victoria · 1999'],
    ['commons-flag-of-the-18th-nava-annual-meeting-vancouver-bc-1984', 'Vancouver · 1984']
  ] },
  { title: 'Spirit of BC', designs: [
    ['spirit-of-bc-campaign-flag', 'Campaign flag'],
    ['spirit-of-bc-community-committees-flag', 'Community Committees']
  ] }
]

const byDesign = new Map(families.flatMap((family) => family.designs.map(([id]) => [id, family])))
export const familyOf = (id) => byDesign.get(id)
const cardTitles = {
  'cha-456-flag-1': 'Lieutenant Governor of British Columbia',
  'commons-flag-of-the-colony-of-british-columbia': 'Colony of British Columbia',
  'commons-flag-of-the-governor-of-british-columbia-1870-1871': 'Governor of British Columbia',
  'commons-powell-river-flag-5653240331': 'Powell River'
}
export const shortTitle = (flag) => cardTitles[flag.id] ?? flag.title.replace(/^Flag of (the )?(Corporation of the )?/, '')

// Group *after* filtering, so e.g. searching for Pride opens the Pride design.
export const groupFlags = (flags) => {
  const matches = new Map(flags.map((flag) => [flag.id, flag]))
  const groups = new Map()
  for (const flag of flags) {
    const family = familyOf(flag.id)
    const key = family?.designs[0][0] ?? flag.id
    if (groups.has(key)) continue
    const designs = family?.designs.filter(([id]) => matches.has(id))
    const cover = designs ? matches.get(designs[0][0]) : flag
    groups.set(key, { key, cover, family: designs?.length > 1 ? family : null })
  }
  return [...groups.values()]
}

// Independent flags sharing a civic design, a provincial shield or a documented
// historical connection. Keep them separate from the design switcher.
const pairs = [
  ['commons-flag-of-the-colony-of-british-columbia', 'commons-flag-of-the-governor-of-british-columbia-1870-1871'],
  ['commons-flag-of-the-governor-of-british-columbia-1870-1871', 'lg-historical-flag-1871-1906'],
  ['cha-456-flag-1', 'cha-1406-flag-2'],
  ['commons-flag-of-delta-british-columbia', 'cha-2322-flag-1'],
  ['commons-flag-of-surrey-canada', 'cha-3366-flag-2'],
  ['commons-flag-of-victoria-canada', 'cha-2052-flag-2'],
  ['cha-1507-flag-2', 'cha-2275-flag-1'],
  ['cha-1508-flag-1', 'cha-2275-flag-1'],
  ['commons-flag-of-vancouver', 'commons-flag-of-the-18th-nava-annual-meeting-vancouver-bc-1984'],
  ['bc-confederation-centennial-1971', 'bc150-anniversary-flag']
]
export const connectedDesigns = (id) => pairs.flatMap(([a, b]) => id === a ? [b] : id === b ? [a] : [])

// A logo collection identifies the subject. Only specific, checked matches
// link to an individual mark. In particular the current Quesnel logo differs
// from the Goldpan City artwork used on the pin and flag.
const identities = {
  'cha-1321-flag-2': ['collected-municipality-creston'],
  'cha-1321-flag-3': ['collected-municipality-creston'],
  'commons-flag-of-delta-british-columbia': ['collected-municipality-delta'],
  'commons-duncan-flag-2012': ['collected-municipality-duncan'],
  'cha-345-flag-3': ['collected-municipality-fernie'],
  'cha-345-flag-2': ['collected-municipality-fernie'],
  'cha-576-flag-2': ['collected-municipality-abbotsford'],
  'cha-756-flag-2': ['collected-municipality-armstrong'],
  'cha-612-flag-2': ['collected-municipality-castlegar'],
  'cha-1370-flag-2': ['collected-municipality-dawson-creek'],
  'cha-925-flag-2': ['collected-municipality-kimberley'],
  'cha-474-flag-2': ['collected-municipality-langford'],
  'cha-1606-flag-2': ['collected-municipality-new-westminster'],
  'cha-2023-flag-2': ['collected-municipality-parksville'],
  'cha-158-flag-2': ['collected-municipality-penticton'],
  'cha-1312-flag-2': ['collected-municipality-pitt-meadows'],
  'cha-1644-flag-2': ['collected-municipality-port-coquitlam'],
  'cha-587-flag-2': ['collected-municipality-prince-george'],
  'cha-1501-flag-2': ['collected-municipality-white-rock'],
  'cha-447-flag-2': ['collected-municipality-merritt'],
  'cha-662-flag-2': ['collected-municipality-rossland'],
  'cha-1844-flag-2': ['collected-municipality-north-cowichan'],
  'cha-1655-flag-2': ['collected-municipality-abbotsford'],
  'cha-1502-flag-2': ['collected-municipality-burnaby'],
  'cha-1690-flag-2': ['collected-municipality-chilliwack'],
  'cha-1458-flag-2': ['collected-municipality-coquitlam'],
  'cha-822-flag-2': ['collected-municipality-maple-ridge'],
  'cha-1564-flag-2': ['collected-municipality-mission'],
  'cha-1449-flag-2': ['collected-municipality-north-vancouver-district'],
  'cha-621-flag-2': ['collected-municipality-sechelt'],
  'cha-36-flag-2': ['collected-municipality-sooke'],
  'cha-2277-flag-2': ['collected-municipality-taylor'],
  'cha-1558-flag-2': ['collected-municipality-tumbler-ridge'],
  'cha-1353-flag-2': ['collected-municipality-lake-cowichan'],
  'cha-523-flag-2': ['collected-municipality-oliver'],
  'cha-686-flag-1': ['collected-municipality-sidney'],
  'cha-748-flag-2': ['collected-municipality-langley-township'],
  'cha-499-flag-2': ['collected-municipality-belcarra'],
  'cha-1707-flag-2': ['collected-municipality-midway'],
  'cha-675-flag-2': ['collected-municipality-port-alice'],
  'cha-1541-flag-2': ['collected-municipality-sayward'],
  'commons-flag-of-gibsons-british-columbia': ['collected-municipality-gibsons'],
  'commons-flag-of-hudson-s-hope-british-columbia': ['collected-municipality-hudson-s-hope', 'source-recovered-municipal-hudson-s-hope-website-logo'],
  'commons-flag-of-kamloops-canada': ['collected-municipality-kamloops'],
  'commons-flag-of-kent-canada': ['collected-municipality-kent'],
  'commons-langley-british-columbia-flag': ['collected-municipality-langley-city'],
  'cha-1202-flag-2': ['collected-municipality-lions-bay'],
  'commons-lions-bay': ['collected-municipality-lions-bay'],
  'commons-flag-of-nanaimo-canada': ['collected-municipality-nanaimo'],
  'commons-port-clements-flag': ['collected-municipality-port-clements'],
  'commons-powell-river-flag-5653240331': ['collected-municipality-powell-river'],
  'commons-flag-of-prince-rupert-british-columbia': ['collected-municipality-prince-rupert', {
    'municipal-prince-rupert-community-assessment-2024': 'City logo with red arch',
    'source-municipal-prince-rupert-website-logo': 'City wordmark'
  }],
  'commons-quesnel-flag': ['collected-municipality-quesnel'],
  'commons-flag-of-surrey-canada': ['collected-municipality-surrey'],
  'commons-flag-of-vancouver': ['collected-municipality-vancouver'],
  'commons-flag-of-vernon-british-columbia': ['collected-municipality-vernon'],
  'commons-flag-of-victoria-canada': ['collected-municipality-victoria'],
  'cha-1507-flag-2': ['collected-municipality-west-vancouver'],
  'cha-1508-flag-1': ['collected-municipality-west-vancouver'],
  'commons-flag-of-whistler': ['collected-municipality-whistler'],
  'commons-ca-bc-fg': ['collected-regional-district-fraser-fort-george'],
  'commons-ca-bckst': ['collected-regional-district-kitimat-stikine'],
  'commons-flag-of-the-metro-vancouver-regional-district': ['collected-metro-vancouver'],
  'cha-1338-flag-2': ['collected-kwantlen-polytechnic-university'],
  'cha-2499-flag-2': ['collected-langara-college'],
  'cha-610-flag-2': ['collected-bcit'],
  'cha-616-flag-2': ['collected-college-of-new-caledonia'],
  'cha-357-flag-2': ['collected-sub-conservation-officer-service'],
  'cha-1397-flag-2': ['collected-emily-carr-university'],
  'cha-94-flag-2': ['collected-justice-institute'],
  'cha-1394-flag-1': ['collected-nelson-police', 'nelson-police-website-crest'],
  'cha-350-flag-1': ['collected-port-moody-police', 'port-moody-police-colour-crest'],
  'cha-3642-flag-2': ['collected-saanich-police', 'saanich-police-crest-2024-native'],
  'cha-1363-flag-2': ['collected-metro-vancouver-transit-police'],
  'cha-3366-flag-2': ['collected-surrey-police'],
  'cha-1739-flag-2': ['collected-university-of-northern-bc'],
  'cha-2903-flag-2': ['collected-university-of-the-fraser-valley'],
  'cha-2052-flag-2': ['collected-victoria-police', 'victoria-police-wordmark'],
  'cha-2275-flag-1': ['collected-west-vancouver-police', 'west-vancouver-police-website-crest'],
  'cha-449-flag-2': ['collected-thompson-rivers-university'],
  'cha-3027-flag-2': ['collected-vancouver-island-university'],
  'cha-1393-flag-2': ['collected-simon-fraser-university'],
  'bc-ferries-1963-dogwood-interpretation': ['bc-ferries', 'bcf-1963-flag'],
  'bc-ferries-geometric-dogwood': ['bc-ferries', 'bcf-dogwood-flag'],
  'bc150-anniversary-flag': ['bc-mark', 'bc-150-years'],
  'commons-flag-of-harrison-hot-springs': ['collected-municipality-harrison-hot-springs']
}

export const collectionLinks = (flag) => {
  const [logos, mark] = identities[flag.id] ?? []
  const links = (flag.related ?? []).filter(({ url }) =>
    !(logos && url.startsWith('?view=gallery&')) && !url.startsWith('?view=flags&flag='))
  if (logos) {
    const marks = typeof mark === 'object' ? Object.entries(mark) : [[mark, mark ? 'Logo artwork' : 'Logo collection']]
    links.unshift(...marks.map(([id, label]) => ({
      label, url: `?view=gallery&logos=${logos}${id ? '&mark=' + id : ''}`
    })))
  }
  const arms = links.find((link) => link.url.startsWith('?view=arms&'))
  const police = arms && new URLSearchParams(arms.url.slice(1)).get('holder')
  links.push(...eventsFor('flags', flag.id).map(({ title, to }) => ({ label: `Event: ${title}`, url: `?${new URLSearchParams(to)}` })))
  if (police?.endsWith('-police')) links.push({ label: 'Police directory', url: `?view=police&police=${police}` })
  return links
}

// Each entry describes a shared subject, not a claim that all the objects
// reproduce the same mark or date from the same campaign. Read both ways.
const gallery = (label, logos, ids, mark, otherMarks = []) => ({
  label, ids, to: { view: 'gallery', logos, ...(mark && { mark }) }, otherMarks
})
const town = (name, slug, ids) => gallery(name + ' municipal identity', 'collected-municipality-' + slug, ids)
const group = (org, label, ids) => ({ label, ids, to: { view: 'patches', org } })
const smile = ['super-green', 'super-reverse', 'super-blue', 'special-red', 'special-blue']
const sunshine = ['fun', 'good-time', 'mor-dem']
const autumn = ['fall-love', 'fall-friends']
const flagRecord = (flag, label, ids) => ({ label, ids, to: { view: 'flags', flag } })
const flag = ['bc-initials', 'bc-full', 'bc-high', 'parks', 'coquihalla', 'food', 'board-8']

export const objectLinks = [
  gallery('BC Parks emblem', 'bc-parks', ['parks'], 'bc-parks'),
  group('bc-parks', 'BC Parks patches', ['parks']),
  { label: 'Proposed park symbols', to: { view: 'signs', sign: 'proposed-park-symbols' }, ids: ['parks'] },
  gallery('BC Ferries dogwood', 'bc-ferries', ['ferries'], 'bcf-dogwood-lockup', ['bcf-dogwood-flag', 'bcf-1963-flag']),
  group('bc-ferries', 'BC Ferries patches', ['ferries']),
  { label: 'Super, Natural ferry poster', to: { view: 'posters', poster: 'super-natural-ferries' }, ids: ['ferries', 'all'] },
  gallery('BC Lottery Corporation identity', 'bclc', ['lottery', 'falklands'], 'bclc-legacy', ['bclc-legacy-symbol']),
  flagRecord('cha-1406-flag-2', 'Provincial flag', flag),
  flagRecord('cha-1406-flag-2', 'Provincial flag paired with this pin on the display', ['board-9']),
  flagRecord('commons-quesnel-flag', 'Quesnel · Goldpan City flag', ['quesnel']),
  flagRecord('cha-2209-flag-2', 'BC Sheriff Service flag', ['deputy']),
  flagRecord('cha-1606-flag-2', 'New Westminster flag', ['board-3']),
  flagRecord('commons-flag-of-prince-rupert-british-columbia', 'Prince Rupert flag', ['prince-rupert']),
  flagRecord('commons-flag-of-vancouver', 'Vancouver flag', ['vpd-city', 'board-7']),
  flagRecord('bc-ferries-1963-dogwood-interpretation', 'BC Ferries · 1963 dogwood', ['ferries']),
  flagRecord('commons-flag-of-kamloops-canada', 'Kamloops arms flag', ['kami']),
  flagRecord('cha-2322-flag-1', 'Delta Police flag', ['delta', 'board-6']),
  flagRecord('cha-1394-flag-1', 'Nelson Police flag', ['board-4']),
  flagRecord('cha-350-flag-1', 'Port Moody Police flag', ['board-1']),
  flagRecord('cha-3642-flag-2', 'Saanich Police flag', ['board-11']),
  flagRecord('cha-3366-flag-2', 'Surrey Police flag', ['surrey']),
  flagRecord('cha-2052-flag-2', 'Victoria Police flag', ['board-10']),
  flagRecord('cha-2275-flag-1', 'West Vancouver Police flag', ['west-van', 'board-5']),
  flagRecord('bc-ferries-geometric-dogwood', 'BC Ferries house flag', ['ferries']),
  flagRecord('spirit-of-bc-campaign-flag', 'Spirit of BC campaign flag', ['spirit']),
  flagRecord('spirit-of-bc-community-committees-flag', 'Community Committees flag', ['spirit']),
  { label: '2010 Legacies Now', ids: ['spirit'], to: { view: 'initiatives', initiative: 'tourism', record: '2010-legacies-now' } },
  gallery('Tourism BC and Destination BC identities', 'tourism-bc-destination-bc', [...smile, ...sunshine, ...autumn, 'all', 'beautiful']),
  { label: 'Super, Natural welcome sign', to: { view: 'signs', sign: 'super-natural' }, ids: [...smile, 'all', 'gap', 'gap-arrival'] },
  { label: 'Welcome to B.C. button', to: { view: 'pins', pin: 'welcome-bc-pattison' }, ids: [...sunshine, 'all'] },
  { label: 'Expo 86 button', to: { view: 'pins', pin: 'expo-86-button' }, ids: ['games-opening', 'games-closing'] },
  group('highways-and-motor-vehicles', 'Highways and Motor Vehicles patches', ['coquihalla']),
  ...['S56-O04', 'S56-O05'].map((patch) => ({
    label: 'Deputy Sheriff drawing ' + patch, ids: ['deputy'], to: { view: 'patches', patch }
  })),
  town('Mackenzie', 'mackenzie', ['williston', 'mackenzie']),
  town('Quesnel', 'quesnel', ['quesnel']),
  town('Kamloops', 'kamloops', ['kami']),
  town('Vancouver', 'vancouver', ['stanley', 'games-opening', 'games-closing']),
  town('Abbotsford', 'abbotsford', ['abbotsford', 'school-34', 'matsqui-enamel', 'matsqui-cloth', 'matsqui-badge', 'board-2', 'centennial']),
  town('Courtenay', 'courtenay', ['courtenay']),
  town('Prince Rupert', 'prince-rupert', ['prince-rupert']),
  town('Delta', 'delta', ['delta', 'board-6']),
  gallery('Abbotsford school district identity', 'collected-school-district-34', ['school-34']),
  gallery('Vancouver Police identity', 'collected-vancouver-police', ['vpd', 'vpd-arms', 'vpd-city', 'board-7']),
  gallery('Abbotsford Police identity', 'collected-abbotsford-police', ['abbotsford']),
  gallery('Surrey Police Service identity', 'collected-surrey-police', ['surrey']),
  gallery('West Vancouver Police identity', 'collected-west-vancouver-police', ['west-van', 'board-5']),
  ...Object.entries({
    1: 'Port Moody', 3: 'New Westminster', 4: 'Nelson', 10: 'Victoria', 11: 'Saanich',
    12: 'Esquimalt', 13: 'Central Saanich', 14: 'Oak Bay'
  }).map(([n, name]) => town(name, name.toLowerCase().replaceAll(' ', '-'), ['board-' + n]))
]

export const linksFor = (id) => objectLinks.filter(link => link.ids.includes(id))
export function objectsFor(place) {
  const matches = objectLinks.filter(({ to, otherMarks }) => {
    if (place.piece) return place.piece === (to.pin ?? to.poster ?? to.sign)
    if (place.view !== to.view) return false
    if (to.view === 'gallery') return place.logos === to.logos &&
      (!place.mark || !to.mark || place.mark === to.mark || otherMarks.includes(place.mark))
    if (to.view === 'patches') return to.patch ? to.patch === place.patch : to.org === place.org
    return to.flag && to.flag === place.flag
  })
  return [...new Set(matches.flatMap(link => link.ids))]
}

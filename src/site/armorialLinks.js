// Link the two records without importing either view's full catalogue into
// the other. Only a "shared" link says that the drawing uses the same paths.
const link = (holder, specimen, logos, mark, title, description, shared = false) => ({
  arms: { view: 'arms', holder, specimen }, gallery: { view: 'gallery', logos, mark }, title, description, shared
})
const province = (specimen, logos, mark, title, description, shared) =>
  link('british-columbia', specimen, logos, mark, title, description, shared)
const municipal = (holder, id, title, description, shared, mark) => {
  const place = holder.replace(/^(city|village|district|town)-of-/, '')
  return link(holder, 'cha-' + id + '-arms-1', 'collected-municipality-' + place,
    mark ?? 'source-recovered-municipal-' + place + '-website-logo', title, description, shared)
}
const badge = (holder, specimen, mark, title, description, shared) =>
  link(holder, specimen, 'collected-' + holder, mark, title, description, shared)

export const armorialLinks = [
  link('district-of-north-vancouver', 'cha-1460-arms-1', 'collected-municipality-north-vancouver-district',
    'municipal-north-vancouver-district-fire-badge-arms', 'Fire and Rescue · arms with the revised collars',
    'District of North Vancouver · revised supporters in the register'),
  link('township-of-esquimalt', 'cha-3275-arms-1', 'collected-municipality-esquimalt',
    'municipal-esquimalt-fire-badge-arms', 'Fire Rescue Services · trident and shield without the motto',
    'Esquimalt · registered arms with the motto'),
  link('city-of-kamloops', 'cha-1605-arms-1', 'collected-municipality-kamloops',
    'municipal-kamloops-fire-badge-arms', 'Fire Rescue · winged wheel with helmet and mantling',
    'Kamloops · registered arms without the helmet'),
  province('reconstruction-colour-ornate', 'collected-bc-energy-commission', 'energy-commission-seal',
    'Energy Commission seal', 'No. 33 · ornate provincial arms, adapted to one ink inside the seal', true),
  province('reconstruction-hatched-line', 'collected-liquor-control-board', 'source-recovered-followup-liquor-control-board-letterhead-1941',
    'Liquor Control Board letterhead', 'No. 37 · hatched provincial arms with the straight forked scroll', true),
  province('stylized-coat-of-arms', 'bc-mark', 'source-recovered-followup-office-of-the-premier-letterhead-1991',
    'Office of the Premier letterhead', 'No. 38 · the bordered provincial crest', true),
  province('full-1987-period-report', 'collected-bc-ambulance-service', 'source-recovered-bc-ambulance-service',
    'Ambulance Service badge', 'Nos. 22 and 24 · colour arms with the dogwood compartment', true),
  province('guide-monochrome', 'collected-bc-utilities-commission', 'bcuc-1997-seal-black',
    'Utilities Commission seal', 'No. 29 · compare the one-colour provincial arms'),
  province('guide-monochrome', 'health-program-signatures', 'bchealthcare-2003',
    'BCHealthCare', 'No. 29 · compare the one-colour provincial arms'),
  province('guide-monochrome', 'health-program-signatures', 'bcpharmacare-2003',
    'BCPharmaCare', 'No. 29 · compare the one-colour provincial arms'),
  municipal('district-of-taylor', 2277, 'Taylor · landscape oval', 'Taylor · the registered arms have a different shield and motto'),
  municipal('district-of-tumbler-ridge', 1558, 'Tumbler Ridge · TR monogram', 'Tumbler Ridge · the district publishes the monogram alongside its arms'),
  municipal('town-of-lake-cowichan', 1353, 'Lake Cowichan website', 'Lake Cowichan · the register drawing and three-part motto', true),
  municipal('district-of-port-edward', 1104, 'Port Edward website', 'Port Edward · the arms beside the district name', true),
  municipal('city-of-armstrong', 756, 'Armstrong website', 'Armstrong · compare the pheasant and the green and gold shield'),
  municipal('village-of-kaslo', 1663, 'Kaslo website', 'Kaslo · blue arms fitted to the website’s white oval', true),
  municipal('village-of-sayward', 1541, 'Sayward website', 'Sayward · the arms beside the village name', true),
  municipal('city-of-duncan', 507, 'Duncan annual report', 'Duncan · compare the registered arms with the report illustration',
    false, 'municipal-duncan-coat-of-arms-colour'),
  municipal('village-of-midway', 1707, 'Midway letterhead', 'Midway · arms fitted to the wider village letterhead',
    true, 'midway-coat-of-arms-2014-letterhead'),
  badge('port-moody-police', 'institution-port-moody-police-official', 'port-moody-police-colour-crest',
    'Port Moody Police crest', 'Port Moody Police · the department’s colour crest', true),
  badge('saanich-police', 'institution-saanich-police-lockup-official', 'saanich-police-horizontal',
    'Saanich Police signature', 'Saanich Police · the horizontal signature', true),
  badge('saanich-police', 'cha-3642-badge-3', 'saanich-police-crest-2024-native',
    'Saanich Police crest', 'Saanich Police · the separate badge with a lower scroll'),
  badge('vancouver-police', 'institution-vancouver-police-badge-monochrome-source', 'vancouver-police-badge-monochrome-native',
    'Vancouver Police monochrome crest', 'Vancouver Police · the monochrome source vector'),
  link('vancouver-police', 'vancouver-police-colour-guide', 'collected-municipality-vancouver', 'vancouver-police-department-2018',
    'Vancouver Police colour signature', 'Vancouver Police · the colour badge from the City’s guide', true),
  badge('metro-vancouver-transit-police', 'cha-412-badge-3', 'metro-vancouver-transit-police-shield',
    'Transit Police shoulder patch', 'Transit Police · compare the central badge'),
  badge('metro-vancouver-transit-police', 'cha-412-badge-3', 'source-expanded-metro-vancouver-transit-police-community-report-2025-reversed',
    'Transit Police reverse signature', 'Transit Police · compare the central badge'),
  badge('west-vancouver-police', 'cha-2275-badge-2', 'west-vancouver-police-website-crest',
    'West Vancouver Police crest', 'West Vancouver Police · the registered badge'),
  badge('surrey-police', 'cha-3366-badge-3', 'surrey-police-reverse-signature',
    'Surrey Police signature', 'Surrey Police · the registered badge'),
  badge('nelson-police', 'cha-1394-badge-2', 'nelson-police-website-crest',
    'Nelson Police crest', 'Nelson Police · the registered badge'),
  badge('central-saanich-police', 'cha-1303-badge-2', 'central-saanich-police-colour-crest',
    'Central Saanich Police crest', 'Central Saanich Police · compare the shield and surrounding lettering'),
  badge('new-westminster-police', 'cha-3046-badge-1', 'new-westminster-police-official-crest-vector',
    'New Westminster Police crest', 'New Westminster Police · the registered badge'),
  link('conservation-officer-service', 'cha-357-badge-3', 'collected-sub-conservation-officer-service', 'cos-badge-native',
    'Conservation Officer Service badge', 'Conservation Officer Service · the shield inside the badge, flag and arms', true),
  link('justice-institute-of-bc', 'cha-94-badge-3', 'collected-justice-institute', 'jibc-griffin-2010',
    'Justice Institute griffin', 'Justice Institute · the registered badge'),
  ...['standard', 'narrow', 'promo'].map(layout =>
    link('university-of-british-columbia', 'commons-ubc-shield', 'collected-ubc-okanagan-campus',
      'recovered-ubc-logo-2018-ok-campus-' + layout + '-blue282rgb', 'UBC Okanagan · ' + layout, 'UBC · compare the book, waves and sun on the shield'))
]
export const galleryLinksForArms = id => armorialLinks.filter(link => link.arms.specimen === id)
export const armsLinkForMark = id => armorialLinks.find(link => link.gallery.mark === id)

// These published examples have gallery records but no separate armorial
// record here. Linking them from the index does not imply a grant of arms.
const examples = (title, items) => ({
  title,
  links: items.map(([name, collection, mark]) => ({
    name, to: { view: 'gallery', logos: 'collected-' + collection, mark }
  }))
})

export const armorialExamples = [
  examples('Civic arms, crests and seals', [
    ['Chase', 'municipality-chase', 'municipal-chase-annual-report-2024-civic-seal'],
    ['Chetwynd', 'municipality-chetwynd', 'source-recovered-municipal-chetwynd-website-logo'],
    ['Coldstream', 'municipality-coldstream', 'source-recovered-municipal-coldstream-website-logo'],
    ['Cumberland', 'municipality-cumberland', 'municipal-cumberland-official-community-plan-2014-colour-crest'],
    ['Fort St. John', 'municipality-fort-st-john', 'municipal-fort-st-john-fire-badge-arms'],
    ['Gibsons', 'municipality-gibsons', 'municipal-gibsons-annual-report-salmon-seal'],
    ['Grand Forks', 'municipality-grand-forks', 'municipal-grand-forks-brand-book-shield'],
    ['Metchosin', 'municipality-metchosin', 'source-recovered-municipal-metchosin-website-logo'],
    ['Port Hardy', 'municipality-port-hardy', 'district-of-port-hardy-crest'],
    ['Williams Lake', 'municipality-williams-lake', 'municipal-williams-lake-annual-report-2011-coat-of-arms'],
  ]),
  examples('Regional districts', [
    ['Bulkley-Nechako', 'regional-district-bulkley-nechako', 'bulkley-nechako-seal-2015'],
    ['Central Okanagan', 'regional-district-central-okanagan', 'rd-central-okanagan-earlier-seal'],
    ['Mount Waddington', 'regional-district-mount-waddington', 'rd-mount-waddington-website'],
    ['North Okanagan', 'regional-district-north-okanagan', 'rd-north-okanagan-round-crest'],
  ]),
  examples('Royal arms and service badges', [
    ['Court of Appeal', 'court-of-appeal', 'source-recovered-followup-court-of-appeal-frequently-cited-authorities-2018'],
    ['Supreme Court', 'supreme-court', 'source-recovered-followup-supreme-court-forms-of-address-2020'],
    ['Victoria Fire Department', 'municipality-victoria', 'municipal-victoria-fire-badge-arms'],
    ['BC Geological Survey', 'sub-british-columbia-geological-survey', 'bcgs-survey-seal'],
    ['Health Officers Council', 'health-officers-council-bc', 'hocbc-crowned-emblem-2017'],
    ['Public Health Service', 'bc-public-health-service', 'bc-public-health-service-green-badge'],
    ['Oak Bay Police', 'oak-bay-police', 'oak-bay-police-website-crest'],
    ['Combined Forces Special Enforcement Unit', 'police-cfseu-bc', 'police-cfseu-bc-white-badge'],
  ]),
  examples('School districts', [
    ['Revelstoke', 'school-district-19', 'sd19-round-badge'],
    ['Fort Nelson', 'school-district-81', 'sd81-crest-from-plan'],
    ['Stikine', 'school-district-87', 'school-district-87-stikine-number-sign'],
    ['Golden', 'former-school-district-18-golden', 'sd18-golden-1991'],
    ['Kamloops', 'former-school-district-24-kamloops', 'sd24-kamloops-1991'],
    ['Nechako', 'former-school-district-56-nechako', 'sd56-nechako-1991'],
  ]),
]
const indexed = new Set(armorialExamples.flatMap(section => section.links.map(link => link.to.mark)))
export const indexedInArms = id => indexed.has(id)

// The posters, by series.
//
// A series is a run of printed pieces that belong together: one issuer, one look, one purpose. Each
// poster names its series; each series lists its posters in the order they are shown. Adding a
// poster is three steps: its drawing and its parts in a folder of its own (see forest-service/ for
// the data-only kind, coastal-forest/ for one with panels of its own), an entry here, and a loader
// in LOADERS (PostersView.jsx). A new series is one more entry in SERIES.
//
// Nothing here imports a drawing, so the catalogue can be read and tested without a browser.

import { bearAwareDecalView, bearAwareId, bearAwareTitle, bearAwareWindowId, bearAwareWindowMeta } from '../initiatives/bearAwareArtwork.js'

export const SERIES = [
  { id: bearAwareId, title: bearAwareTitle, kind: 'Wildlife education · 1997', posters: [bearAwareWindowId] },
  {
    id: 'public-works', title: 'Department of Public Works',
    kind: 'Rule of the Road · Public notices',
    posters: ['rule-of-road-1920', 'rule-of-road-1921']
  },
  {
    id: 'environment',
    title: 'Ministry of Environment',
    kind: 'Habitat posters',
    posters: ['coastal-forest']
  },
  {
    id: 'forest-service',
    title: 'British Columbia Forest Service',
    kind: 'Public notices, campaign posters, signs and advertising',
    posters: ['fire-notice', 'paul-bunyan', 'hold-that-match', 'reward-living-forest', 'enjoy-protect-forests', 'prevent-forest-fires', 'matches-not-for-children', 'fire-kills', 'firefinger', 'use-your-ashtray', 'coons-age', 'bc-campers-code', 'put-er-there-pal']
  },
  {
    id: 'fire-prevention',
    title: 'B. C. Forest Service badges and decals',
    kind: 'Fire prevention',
    posters: ['dont-drop-it', 'dont-gamble-with-fire', 'be-careful']
  },
  {
    id: 'forest-practices',
    title: 'Ministry of Forests',
    kind: 'Forest Practices Branch',
    posters: ['wildlife-trees']
  },
  {
    id: 'noxious-weeds',
    title: 'Noxious Weeds',
    kind: 'Ministry of Forests campaign',
    posters: ['shattering-the-environment', 'explosion-in-slow-motion']
  },
  {
    id: 'health', title: 'Ministry of Health', kind: 'Public health advertising',
    posters: ['new-carecard']
  },
  {
    id: 'tourism',
    title: 'Super, Natural British Columbia',
    kind: 'Tourism advertising',
    posters: ['super-natural-spring', 'super-natural-ferries', 'super-natural-lake']
  },
  {
    id: 'aviation-publications', title: 'British Columbia Aviation Council',
    kind: 'Aviation publications · Map covers', posters: ['air-facilities-map-1977']
  },
  {
    id: 'provincial-symbols',
    title: 'Provincial symbols',
    kind: 'The coat of arms, part by part',
    posters: ['coat-of-arms-1895', 'coat-of-arms-1906', 'coat-of-arms']
  },
  {
    id: 'expo-86',
    title: 'Expo 86',
    kind: 'Art posters and a pavilion film poster',
    posters: ['expo-86-davidson', 'expo-86-fiorucci', 'our-british-columbia']
  }
]

/**
 * Every poster's catalogue card. `view` is the drawing's own viewBox; `page` is the export page in
 * inches. `when` is the short answer to when it was printed, worded no more firmly than the
 * evidence in its panels: a date read off a file or a mark says so. `made` is what the drawing is
 * made of — 'vector', or 'mixed' where it keeps photographs — and words its exports. A drawing too
 * large to fetch on spec says `prefetch: false`, and is loaded only when opened.
 *
 * `issuer`, `subject` and `format` are what the shelf filters by (FACETS, below), in a few broad
 * words each. `blurb` describes the card for screen readers. A long headline can have a
 * shorter `viewerTitle` for the toolbar while it is already on the drawing.
 */
export const POSTERS = {
  'rule-of-road-1920': {
    id: 'rule-of-road-1920', series: 'public-works', issuer: 'Department of Public Works',
    subject: 'Road traffic', format: 'Public notice', made: 'vector',
    title: 'Rule of the Road · 1920', when: 'Dated 10 June 1920 · effective 15 July 1920',
    blurb: 'Traffic District No. 1 keeps left; Traffic District No. 2 keeps right, from 15 July 1920.',
    view: { x: 0, y: 0, w: 1438, h: 1473 },
    // Working export dimensions in the supplied scan’s proportions; original paper size unknown.
    page: { w: 14.38, h: 14.73 }, prefetch: false
  },
  'rule-of-road-1921': {
    id: 'rule-of-road-1921', series: 'public-works', issuer: 'Department of Public Works',
    subject: 'Road traffic', format: 'Public notice', made: 'vector',
    title: 'Rule of the Road · 1921', when: 'Dated 1 December 1921 · effective 1 January 1922',
    blurb: 'Keep to the right from six o’clock on Sunday morning, 1 January 1922.',
    view: { x: 0, y: 0, w: 1043, h: 1176 },
    // Working export dimensions in the supplied scan’s proportions; original paper size unknown.
    page: { w: 10.43, h: 11.76 }, prefetch: false
  },
  [bearAwareWindowId]: {
    ...bearAwareWindowMeta, id: bearAwareWindowId, series: bearAwareId,
    view: bearAwareDecalView, page: { w: 7.2, h: 7.84 }, format: 'Window decal',
    issuer: bearAwareTitle, subject: 'Bear awareness',
    blurb: 'Revelstoke residents and businesses could earn this sign by completing a Bear Aware checklist.'
  },
  'super-natural-spring': {
    id: 'super-natural-spring', series: 'tourism', issuer: 'Province of British Columbia',
    viewerTitle: 'Spring orcas',
    subject: 'Coastal travel', format: 'Magazine ad', made: 'mixed',
    title: 'So many of our visitors return in Spring.', when: '1984, from the creators’ published account',
    blurb: 'Returning orcas introduce a spring invitation to British Columbia.',
    view: { x: 0, y: 0, w: 1462, h: 1021 },
    // The uploaded reference is a crop; this is a working export size, not the original page size.
    page: { w: 14.62, h: 10.21 },
    prefetch: false
  },
  'super-natural-ferries': {
    id: 'super-natural-ferries', series: 'tourism', issuer: 'Province of British Columbia',
    viewerTitle: 'Gulf Islands ferry',
    subject: 'Coastal travel', format: 'Magazine ad', made: 'mixed',
    title: 'Our good ferries take you to some very enchanted islands.',
    when: 'Publication date unestablished · campaign awarded in 1985',
    blurb: 'An evening ferry crossing turns the Gulf Islands into an enchanted destination.',
    view: { x: 0, y: 0, w: 1656, h: 1041 },
    // Working export dimensions in the reference’s proportions, not a measurement of the print.
    page: { w: 16.56, h: 10.41 },
    prefetch: false
  },
  'super-natural-lake': {
    id: 'super-natural-lake', series: 'tourism', issuer: 'Province of British Columbia',
    viewerTitle: 'Mountain lake',
    subject: 'Mountain travel', format: 'Magazine ad', made: 'mixed',
    title: 'Take away our great hotels, fine restaurants, markets and sparkling nightlife and what’s left?',
    when: 'Publication date unestablished · campaign awarded in 1985',
    blurb: 'A quiet mountain lake answers a question about leaving the city’s attractions behind.',
    view: { x: 0, y: 0, w: 1112, h: 1081 },
    // Working export dimensions in the reference’s proportions, not a measurement of the print.
    page: { w: 11.12, h: 10.81 },
    prefetch: false
  },
  'air-facilities-map-1977': {
    id: 'air-facilities-map-1977', series: 'aviation-publications', issuer: 'British Columbia Aviation Council',
    subject: 'Aviation and tourism', format: 'Map cover', made: 'mixed',
    title: 'Air Facilities Map', when: '1977/78 edition · published in 1977',
    blurb: 'A reconstructed map cover pairs an alpine flight scene with the early stacked Super, Natural wordmark.',
    view: { x: 0, y: 0, w: 1000, h: 1500 }, page: { w: 10, h: 15 }, prefetch: false
  },
  'new-carecard': {
    id: 'new-carecard', series: 'health', issuer: 'Ministry of Health',
    subject: 'Health care', format: 'Newspaper ad', made: 'mixed',
    title: 'BC’s New CareCard.', when: '2 August 1989, Gulf Islands Driftwood',
    blurb: 'The Standard and Gold CareCards introduced to British Columbians.',
    view: { x: 0, y: 0, w: 891, h: 1215 }, page: { w: 11, h: 15 }
  },
  'coastal-forest': {
    id: 'coastal-forest',
    issuer: 'Ministry of Environment',
    subject: 'Forests and habitat',
    format: 'Poster',
    blurb: 'One forest as timber, habitat, a place to be and the source of fish-bearing water.',
    series: 'environment',
    title: 'Coastal Forest',
    when: '1979–86 or 1988–91, from its wording',
    made: 'mixed',
    view: { x: 0, y: 0, w: 2400, h: 3600 },
    page: { w: 24, h: 36 }
  },
  'fire-notice': {
    id: 'fire-notice', series: 'forest-service', issuer: 'BC Forest Service',
    subject: 'Fire prevention', format: 'Public notice', made: 'vector',
    title: 'FIRE NOTICE!', when: 'Undated',
    blurb: 'A call to fight forest fires, with hourly wages and deductions for meals.',
    view: { x: 0, y: 0, w: 1000, h: 1400 },
    // The source says approximately 12 × 17 in. Export follows that width and the rectified aspect.
    page: { w: 12, h: 16.8 }, prefetch: false
  },
  'paul-bunyan': {
    id: 'paul-bunyan', series: 'forest-service', issuer: 'BC Forest Service',
    subject: 'Fire prevention', format: 'Public notice', made: 'vector',
    title: 'Paul Bunyan Should Have Written This', when: '8 August 1946, The Summerland Review',
    blurb: 'A legendary lumberman introduces an appeal to protect timber, jobs and housing supplies.',
    view: { x: 0, y: 0, w: 1000, h: 1810 },
    // Working export dimensions follow the rectified clipping; the original print size is unknown.
    page: { w: 10, h: 18.1 }, prefetch: false
  },
  'hold-that-match': {
    id: 'hold-that-match', series: 'forest-service', issuer: 'BC Forest Service',
    subject: 'Fire prevention', format: 'Public notice', made: 'vector',
    title: 'Hold That Match!', when: '22 August 1946, The Summerland Review',
    blurb: 'One carelessly discarded match puts timber, livelihoods and human lives at risk.',
    view: { x: 0, y: 0, w: 1000, h: 1830 },
    // Working export dimensions follow the rectified clipping; the original print size is unknown.
    page: { w: 10, h: 18.3 }, prefetch: false
  },
  'reward-living-forest': {
    id: 'reward-living-forest',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'Follow the campfire rules, and the reward is the forest itself.',
    series: 'forest-service',
    title: 'REWARD: A Living Forest',
    when: 'Undated',
    made: 'vector',
    view: { x: 80, y: 67, w: 930, h: 1308 },
    page: { w: 11.69, h: 16.45 }
  },
  'enjoy-protect-forests': {
    id: 'enjoy-protect-forests',
    issuer: 'BC Forest Service',
    subject: 'Forests and habitat',
    format: 'Sign',
    blurb: 'An invitation first: enjoy the forest, and look after it.',
    series: 'forest-service',
    title: 'Enjoy & Protect our Forests',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1122, h: 1402 },
    page: { w: 11.22, h: 14.02 }
  },
  'prevent-forest-fires': {
    id: 'prevent-forest-fires',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'A forest burning to the ground, and the cost counted in timber and in wages.',
    series: 'forest-service',
    title: 'Prevent Forest Fires: Fire Destroys Timber and Payrolls',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1440 },
    // The package's 250 × 360 mm, an export size rather than a measurement of the print.
    page: { w: 9.843, h: 14.173 },
    // 1.6 MB: 7,821 paths of woodcut trees, flames and timber.
    prefetch: false
  },
  'matches-not-for-children': {
    id: 'matches-not-for-children',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'A gallows built of matches, and a match figure hanging from it: a warning to keep matches from children.',
    series: 'forest-service',
    title: 'Matches Are Not for Children!!',
    when: 'About 1966–67, from its centenary captions',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1400 },
    // 10 × 14 in, an export size in the drawing's 5:7, not a measurement of the print.
    page: { w: 10, h: 14 },
    // 4.2 MB, nearly all of it the paint's 740,000 outline points.
    prefetch: false
  },
  'fire-kills': {
    id: 'fire-kills',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'Flames sweep across the sheet under FIRE KILLS, with a quieter BE CAREFUL at the foot.',
    series: 'forest-service',
    title: 'Fire Kills: Be Careful',
    when: 'Undated',
    made: 'vector',
    // The drawing keeps the photograph's pixel grid, so the reference lays over it exactly.
    view: { x: 193, y: 48, w: 520, h: 520 },
    // 300 mm square, the package's export size; the artwork was not measured.
    page: { w: 11.811, h: 11.811 }
  },
  firefinger: {
    id: 'firefinger',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'A red hand holds a cigarette with one finger pointing straight at a flame.',
    series: 'forest-service',
    title: 'Don’t Be a Firefinger',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 575, h: 850 },
    page: { w: 11.5, h: 17 }
  },
  'bc-campers-code': {
    id: 'bc-campers-code',
    series: 'forest-service',
    title: 'The Camper’s Code',
    when: 'Undated',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'Five campsite rules for campers and picnickers.',
    made: 'vector',
    view: { x: 14, y: 15, w: 1040, h: 1444 },
    page: { w: 1040 / 96, h: 1444 / 96 },
    background: '#027baa',
    prefetch: false
  },
  'put-er-there-pal': {
    id: 'put-er-there-pal',
    series: 'forest-service',
    title: 'Put ’Er There, Pal',
    when: 'Undated',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Poster',
    blurb: 'A fire-prevention poster asking drivers to use their ashtrays.',
    made: 'vector',
    view: { x: 0, y: 0, w: 1071, h: 1469 },
    page: { w: 1071 / 96, h: 1469 / 96 },
    background: '#242522',
    prefetch: false
  },
  'dont-drop-it': {
    id: 'dont-drop-it',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Badge',
    blurb: 'Three words and a lit cigarette: one cause of fire, named.',
    series: 'fire-prevention',
    title: 'DON’T DROP IT!',
    when: 'Undated',
    made: 'vector',
    view: { x: 0, y: 0, w: 1254, h: 1254 },
    page: { w: 12, h: 12 }
  },
  'dont-gamble-with-fire': {
    id: 'dont-gamble-with-fire',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Decal',
    blurb: 'Carelessness as a bet, with the dice already in the air.',
    series: 'fire-prevention',
    title: 'Don’t gamble with FIRE',
    when: '1960, from the Protection Bulletin',
    made: 'vector',
    view: { x: 0, y: 0, w: 1233, h: 1233 },
    page: { w: 12, h: 12 }
  },
  'use-your-ashtray': {
    id: 'use-your-ashtray',
    issuer: 'Fish and Game Branch',
    subject: 'Fire prevention',
    format: 'Printed notice',
    blurb: 'A reminder to motorists printed in the notes panel of the provincial game regulations.',
    series: 'forest-service',
    title: 'Keep B.C. Green— Use Your Ashtray.',
    when: '1961–62 game regulations',
    made: 'vector',
    view: { x: 0, y: 0, w: 754, h: 227 },
    page: { w: 2.5133, h: 0.7567 }
  },
  'coons-age': {
    id: 'coons-age',
    issuer: 'BC Forest Service',
    subject: 'Forests and habitat',
    format: 'Newspaper ad',
    blurb: 'A young raccoon, and a promise that managed forests will outlast it.',
    series: 'forest-service',
    title: 'A Coon’s Age',
    when: '2 December 1971, Gulf Islands Driftwood',
    made: 'mixed',
    view: { x: 0, y: 0, w: 565, h: 1044 },
    page: { w: 3.937, h: 7.275 }
  },
  'be-careful': {
    id: 'be-careful',
    issuer: 'BC Forest Service',
    subject: 'Fire prevention',
    format: 'Decal',
    blurb: 'B and C as the province and as Be Careful, over a forest turning to flame.',
    series: 'fire-prevention',
    title: 'Be Careful: Prevent Forest Fires',
    when: '1960, from the Protection Bulletin',
    made: 'vector',
    view: { x: -45, y: -40, w: 1330, h: 980 },
    page: { w: 1330 / 96, h: 980 / 96 }
  },
  'wildlife-trees': {
    id: 'wildlife-trees',
    issuer: 'Ministry of Forests',
    subject: 'Forests and habitat',
    format: 'Poster',
    blurb: 'Which dead and dying trees to leave standing, and the animals that need them.',
    series: 'forest-practices',
    title: 'Wildlife Trees',
    when: 'Undated · the artist’s mark suggests 2001',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 2997.159090909091 },
    page: { w: 11.44, h: 34.288 },
    prefetch: false
  },
  'shattering-the-environment': {
    id: 'shattering-the-environment',
    issuer: 'Ministry of Forests',
    subject: 'Invasive plants',
    format: 'Poster',
    blurb: 'Giant weeds in a cracked valley: invasion as a broken landscape.',
    series: 'noxious-weeds',
    title: 'Shattering the Environment',
    when: 'Undated · PDF made March 2000',
    made: 'mixed',
    view: { x: 0, y: 0, w: 2592, h: 1944 },
    page: { w: 36, h: 27 }
  },
  'explosion-in-slow-motion': {
    id: 'explosion-in-slow-motion',
    issuer: 'Ministry of Forests',
    subject: 'Invasive plants',
    format: 'Poster',
    blurb: 'Ten weeds as specimens, and how each one spreads.',
    series: 'noxious-weeds',
    title: 'Explosion in Slow Motion',
    when: 'Undated · PDF made March 2000',
    made: 'mixed',
    view: { x: 0, y: 0, w: 1584, h: 2592 },
    page: { w: 22, h: 36 }
  },
  'expo-86-davidson': {
    id: 'expo-86-davidson',
    issuer: 'Expo 86 Corporation',
    subject: 'Expo 86',
    format: 'Poster',
    blurb: 'Robert Davidson’s formline design for the 1986 World Exposition.',
    series: 'expo-86',
    title: 'Expo 86: Robert Davidson',
    when: 'Artwork signed 1985; for the fair of 1986',
    made: 'vector',
    view: { x: 0, y: 0, w: 1200, h: 1600 },
    page: { w: 23.62, h: 31.5 }
  },
  'expo-86-fiorucci': {
    id: 'expo-86-fiorucci',
    issuer: 'Expo 86 Corporation',
    subject: 'Expo 86',
    format: 'Poster',
    blurb: 'Vittorio Fiorucci’s four bright shapes, each with a row of windows, for the 1986 World Exposition.',
    series: 'expo-86',
    title: 'Expo 86: Vittorio Fiorucci',
    when: 'Undated · for the fair of 1986',
    made: 'vector',
    view: { x: 0, y: 0, w: 1100, h: 1593.700787402 },
    // A dealer’s 635 × 920 mm for a matching copy, not a measurement of this one.
    page: { w: 25, h: 36.22 }
  },
  'coat-of-arms-1895': {
    id: 'coat-of-arms-1895',
    issuer: 'Province of British Columbia',
    subject: 'Provincial symbols',
    format: 'Coat of arms',
    blurb: 'The Province’s first arms, with the Union Flag under the sun and waves, read part by part.',
    series: 'provincial-symbols',
    title: 'The Beanlands Arms, 1895',
    when: 'Adopted 19 July 1895 · redrawn 2026 from an undated drawing',
    made: 'vector',
    view: { x: 0, y: 0, w: 1470, h: 1070 },
    // An export size in the drawing's proportion; the arms have no printed size.
    page: { w: 14.7, h: 10.7 },
    // 1.3 MB of engraved linework.
    prefetch: false
  },
  'coat-of-arms-1906': {
    id: 'coat-of-arms-1906',
    issuer: 'Province of British Columbia',
    subject: 'Provincial symbols',
    format: 'Coat of arms',
    blurb: 'The shield granted in 1906 under the old crest and supporters, read part by part.',
    series: 'provincial-symbols',
    title: 'The Arms, 1906 to 1987',
    when: 'Shield granted 31 March 1906, in use until 1987 · redrawn 2026',
    made: 'vector',
    view: { x: 0, y: 0, w: 1261, h: 1247 },
    page: { w: 12.61, h: 12.47 }
  },
  'coat-of-arms': {
    id: 'coat-of-arms',
    issuer: 'Province of British Columbia',
    subject: 'Provincial symbols',
    format: 'Coat of arms',
    blurb: 'The Province’s arms read part by part, as the Legislative Assembly’s fact sheet explains them.',
    series: 'provincial-symbols',
    title: 'The Coat of Arms of British Columbia',
    when: 'Shield 1906, crest and supporters 1987 · drawn 2015',
    made: 'vector',
    view: { x: 0, y: 0, w: 715, h: 800 },
    // An export size in the drawing's proportion; the arms have no printed size.
    page: { w: 7.15, h: 8 }
  },
  'our-british-columbia': {
    id: 'our-british-columbia',
    issuer: 'British Columbia Pavilion',
    subject: 'Expo 86',
    format: 'Poster',
    blurb: 'The province’s name in a sunburst of flag colours: the British Columbia Pavilion’s film at Expo 86.',
    series: 'expo-86',
    title: 'Our British Columbia',
    when: '1986, from its copyright line',
    made: 'vector',
    view: { x: 0, y: 0, w: 1000, h: 1450 },
    // 10 × 14.5 in, an export size in the photograph’s working proportion; the sheet was not measured.
    page: { w: 10, h: 14.5 }
  }
}

/** What the shelf can be filtered by: a card's field, and what to call it. */
export const FACETS = [
  { key: 'issuer', label: 'Issuer' },
  { key: 'subject', label: 'Subject' },
  { key: 'format', label: 'Format' }
]

export const posterIds = () => SERIES.flatMap((series) => series.posters)
/** The posters on the shelf, in reading order: every series but the unlisted ones, less unlisted posters. */
export const listedPosterIds = () => SERIES.filter((series) => !series.unlisted).flatMap((series) => series.posters).filter((id) => !POSTERS[id].unlisted)
export const seriesOf = (posterId) => SERIES.find((series) => series.posters.includes(posterId)) ?? null

/**
 * The posters either side of one in reading order, across series. An unlisted series is read on its
 * own, its posters stepping among themselves; a poster unlisted alone has no neighbours.
 */
export const neighbours = (posterId) => {
  const own = seriesOf(posterId)
  const ids = own?.unlisted && !POSTERS[posterId].unlisted ? own.posters : listedPosterIds()
  const i = ids.indexOf(posterId)
  return { previous: i > 0 ? ids[i - 1] : null, next: i >= 0 && i < ids.length - 1 ? ids[i + 1] : null }
}

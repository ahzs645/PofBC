// History comments distinguish a pictured badge, related uses and an adoption date.
// Forest Oval provides the artwork; PofBC's existing research provides the dated context.
import { FOREST_SERVICE_CENTENARY_PLACE } from '../events/eventPlaces.js'

const forestOval = {
  title: 'Forest Oval reference collection',
  url: 'https://projects.ahmadjalil.com/forestoval/'
}

const forestServiceTimeline = {
  title: 'BC Forest Service Centenary Society · BC Forest Service timeline',
  url: 'https://bcfs100.for.gov.bc.ca/bscripts/timeline.asp'
}

const forestaff1981 = {
  title: 'Forestaff, vol. 1, no. 1, October 1981 · oval return and permitted uses, pp. 1–2',
  url: 'https://www.for.gov.bc.ca/hfd/library/FS_Newsletters/Forestaff_Vol1_1_October_1981.pdf#page=1'
}
const ovalTradition2011 = {
  title: 'BC Forest Service Oval Tradition, 2011 · dated specimens and unresolved origins, pp. 1–8',
  url: 'https://bcfs100.for.gov.bc.ca/docs/pdf/6/406.pdf'
}
const newSymbol1969 = {
  title: 'Forest Service annual report, 1969 · new symbol adopted during 1969, printed p. 12 (PDF p. 9)',
  url: 'https://www.for.gov.bc.ca/hfd/pubs/docs/mr/annual/ar_1966-80/annual_1969.pdf#page=9'
}
const signs1977 = {
  title: 'Ministry of Forests annual report, 1977 · Visual Identity Program sign redesign, p. Q11 (PDF p. 10)',
  url: 'https://www.for.gov.bc.ca/hfd/pubs/docs/mr/annual/ar_1966-80/annual_1977.pdf#page=10'
}

// Photographs in the BC Forestry Patch Atlas (the source of the Patches view), by its photo ids.
const atlasPhoto = (id, title, file) => ({
  title: `BC Forestry Patch Atlas, photo ${id}: ${title}`,
  url: `https://drive.google.com/file/d/${file}/view`
})

// The posters that carry a design, as places in the Posters view: each opens at the design.
const onPoster = (poster, title, note, part = 'emblem') => ({ title, note, to: { view: 'posters', poster, part } })
// A reconstructed sign that PofBC draws with this oval (`drawnOnSigns`, kept apart from `seenOn`). Its photograph shows a Forest Service oval
// there but does not identify which, so it is not evidence of this design's use.
const onSign = (sign, title, note, part) => ({ title, note: `${note} · drawn with this oval; the photograph does not identify the design`, to: { view: 'signs', sign, part } })

export const FOREST_LOGOS = [
  {
    id: 'forest-service-lands-department',
    kind: 'drawing',
    artwork: 'forest-service-lands-department.svg',
    padding: '2%',
    name: 'Forest Service, Lands Department',
    description: 'An engraved seal: a lone conifer through the lettering, with boughs and cones on either side.',
    evidence: 'Seal family seen in May 1922 · introduction date unverified',
    comments: [
      '“BRITISH COLUMBIA” arcs over a white oval and “LANDS DEPARTMENT” under it, with “FOREST SERVICE” across the middle. A single conifer stands up through the lettering on a narrow trunk with spreading roots, and engraved boughs and cones spread out on both sides of the oval.',
      'The May 1922 cover of Root and Branch shows this seal family with both “FOREST SERVICE” and “LANDS DEPARTMENT”. The service name therefore appears on the seal well before 1945; administrative renaming dates cannot by themselves date a design.',
      'The 2011 centenary history reproduces a related oval on a 1921 Forest Surveys and Working Plans publication, the May 1922 cover and a changed arrangement of the words in 1933. These are dated specimens, not a single verified adoption date or proof that every later rendering is identical.',
      'Forestaff credited the oval to R. E. Benedict in October 1981, identifying the tree as Douglas fir on the authority of a memorandum. The 2011 history instead says the first version’s designer is unknown. Benedict’s 1912–1914 service dates do not establish a design date; the attribution remains unresolved.',
      'The artwork is a vector reconstruction from a supplied image: the engraving rebuilt as measured, variable-width strokes, the trunk, roots and 43 letters as separately fitted outlines, and the oval as a measured ellipse. The letters are reconstructed shapes, not an identified typeface. The site shows a lighter copy of the master, its coordinates rounded to a tenth of a unit.',
      'The BC Forestry Patch Atlas photographs the seal four times, on a card, a Fire Emergency Ration notice and printed matter, as its pine-bough seal (S10-O01). It is a printed seal, not a patch, so the Patches view leaves it out and it is kept here, as a logo.'
    ],
    sources: [
      forestServiceTimeline,
      { title: 'Root and Branch, vol. 1, no. 1, May 1922 · cover', url: 'https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21445' },
      ovalTradition2011,
      forestaff1981,
      atlasPhoto('S08', 'Lands Department badge, card and campfire decal', '15JI44htPICcRkrgZc4gI2Mt3X3la3wQ0'),
      atlasPhoto('S10', 'pine-bough Lands Department / Forest Service seal', '1B5Vn00JKHVSN6sVozNnuriihbWPNv6nT'),
      atlasPhoto('S23', 'Fire Emergency Ration notice', '1xrjjiufOriYvletlkS_aZhNQVg1VFPJP'),
      atlasPhoto('S24', 'signs, manuals and insignia', '1-QVWbIQg6MrkZRVLNYN1qmXptWJfsTMt')
    ],
    seenOn: [
      { title: 'England Expects: Prevent Forest Fires', note: 'Card, undated · the seal over the lettering, its boughs spread to the card’s width', to: { view: 'cards', card: 'england-expects', part: 'emblem' } }
    ]
  },
  {
    id: 'forest-service-emblem',
    kind: 'drawing',
    artwork: 'forest-service-emblem.svg',
    padding: '12%',
    name: 'Forest Service evergreen emblem',
    description: 'A dark evergreen over a white map of the province, on a rounded green badge.',
    evidence: 'New symbol adopted during 1969 · superseded under the 1977 program',
    comments: [
      'The tree-and-map symbol replaced an older oval in official use. The reconstruction shows the mainland and its three largest islands in white, with a geometric evergreen standing over the mainland’s eastern edge, on a badge whose sides bow gently outward.',
      'The 1969 annual report explicitly records adoption of a new symbol during that year and credits its creation to the Information Division. It also describes a ranger-station sign prototype expected early in 1970, with replacements as time and money permitted. The adoption year is documented; an exact day and a date when all older signs disappeared are not.',
      'The 1977 report records sign redesign under the provincial Visual Identity Program, with full-scale production expected in 1978. Forestaff’s October 1981 account says that the tree symbol had replaced the oval in 1969 and was in turn replaced by the 1977 program. Its “burnt Alberta pine tree” description is a nickname, not the official name or a botanical identification.',
      'In the emblem’s last years the Forest Service sat within the Department of Lands, Forests and Water Resources (1962–1975). The Department of Forests was separated from it in 1976, and the Ministry of Forests Act came into force on 1 January 1979.',
      'The artwork is a vector reconstruction from a supplied image: seven shapes (the badge, the mainland, three islands, the crown and the trunk) with flat colours chosen from the image, not verified ink specifications. The same drawing is used on two Forest Service posters in the Posters view, and in one ink on a 1971 newspaper advertisement there.',
      'The black-and-white print reconstructions use one fourfold-symmetric superellipse frame (exponent 3.25, constant stroke), a province-and-tree silhouette with an unpainted evergreen cutout, and two detached coastal island marks. Both prints show only two identifiable detached island components; the earlier coloured reconstruction has three. A separately labelled three-island variation is offered for comparing these distinct renderings, not as proof of a missing historical detail.',
      'An undated newspaper clipping headed “Identity crisis for Socreds?” compares a Social Credit League provincial-profile emblem to the B.C. Forest Service symbol without its tree. This is historical evidence of a visual comparison, not proof of shared artwork, authorization, or the Forest Service logo’s introduction date.'
    ],
    article: {
      title: 'Identity crisis for Socreds?',
      excerpt: 'reminiscent of the B.C. Forest Service logo without the tree',
      context: 'The report describes a new stylized provincial-profile design among several competing symbols for the B.C. Social Credit League. Grace McCarthy is quoted explaining that the profile indicates a B.C. party rather than a national affiliation.',
      citation: 'Undated newspaper clipping supplied for this collection. Publication, issue date, page, and byline not yet identified.',
      qualification: 'Evidence for a contemporary visual comparison only. The paper does not establish who designed either symbol, a transfer of artwork, or a Forest Service adoption date.'
    },
    // How closely the print reconstructions match, said with the sources rather than in the history.
    measurements: ['The revised two-island geometry gives about 92.4% and 90.8% full-image pixel intersection-over-union against the two prints after size registration; those scores remain sensitive to scans and are not evidence of official construction.'],
    sources: [newSymbol1969, signs1977, forestaff1981, ovalTradition2011, forestServiceTimeline],
    publications: [
      { title: 'Protect Your Summer Home', note: 'Forest Service heading with two islands and an open tree',
        to: { view: 'internal', internal: 'forests', 'internal-logo': 'bcfs-evergreen-emblem-government-lockup' } },
      { title: 'A Career in the British Columbia Forest Service', note: 'The 1973 print has a screened map with three islands',
        to: { view: 'internal', internal: 'forests', 'internal-logo': 'bcfs-evergreen-emblem-1973' } },
    ],
    seenOn: [
      onPoster('reward-living-forest', 'REWARD: A Living Forest', 'Campfire poster · bottom right, beside the service’s name'),
      onPoster('enjoy-protect-forests', 'Enjoy & Protect our Forests', 'Sign · bottom right, beside the service’s name'),
      onPoster('coons-age', 'A Coon’s Age', 'Newspaper advertisement, 1971 · in one ink, beside the service’s name')
    ]
  },
  {
    id: 'forests',
    name: 'Forests',
    description: 'The wildlife oval with the short Forests name.',
    evidence: 'Adoption date unverified',
    comments: [
      '“BRITISH COLUMBIA” and “FORESTS” surround the wildlife scene: an eagle, trees, a deer, mountains and a fish over water. The long ministry-name oval uses the same scene.',
      'Forest Oval retains a supplied vector reference and a raster specimen for this design. Those references establish its appearance; they do not establish when it was introduced or retired.'
    ],
    sources: [forestOval]
  },
  {
    id: 'long-ministry',
    name: 'Long ministry name',
    description: 'Forests, Lands and Natural Resource Operations.',
    evidence: 'Seen on the 2017/18 plan and a plan dated 20 April 2021',
    comments: [
      'This version keeps the wildlife scene and wraps “Forests, Lands and Natural Resource Operations” around the lower oval. The ministry held that name from 2011 to 2017; its naming period does not establish the badge’s adoption date.',
      'The long-name wildlife oval appears beside BCTS on the 2017/18–2019/20 business-plan cover and again on the 2021/22–2023/24 plan, dated 20 April 2021 on page 2. The 2017 cover’s separate government signature includes “and Rural Development”, while the oval retains the earlier wording. These are dated sightings, not an adoption date or a continuous lifespan inferred from the plan periods.',
      'A version with a Wildfire Service ribbon is also documented in June 2021. It is a related treatment, not evidence that every standalone oval or service variant changed together.',
      'The Forest Oval reconstruction of this standalone version was fitted to a small raster reference.'
    ],
    sources: [
      {
        title: 'BC Archives ministry history diagram',
        url: 'https://bcarchives.ca/wp-content/uploads/sites/2/2026/01/BC-Government-Ministry-History-Diagram.pdf'
      },
      {
        title: 'BCTS business plan 2017/18–2019/20 · cover, including the separate Rural Development signature',
        url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bp-201718-201920.pdf#page=1'
      },
      {
        title: 'BCTS business plan 2021/22–2023/24 · cover; dated 20 April 2021 on page 2',
        url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bcts-business-plan_2021-22-to-2023-24.pdf#page=1'
      },
      {
        title: 'Wildfire Service ribbon version · June 2021',
        url: 'https://www.e-know.ca/regions/east-kootenay/wildfire-reported-southwest-of-canal-flats/attachment/bc-wildfire-service-logo/'
      },
      forestOval
    ]
  },
  {
    id: 'forest-service',
    publications: [
      { title: 'Nadina Forest District Burn Management Plan', note: 'The 2002 cover prints the one-ink oval with diamonds',
        to: { view: 'internal', internal: 'forests', 'internal-logo': 'bcfs-tree-oval-2002' } },
    ],
    name: 'Forest Service',
    description: 'The tree oval with diamond separators.',
    evidence: 'Exact version’s adoption date unverified',
    comments: [
      '“FOREST SERVICE” and “BRITISH COLUMBIA” frame a single conifer and mountain landscape. Diamond separators and heavier lettering distinguish this design from the two wildlife ovals.',
      'The oval family predates the 1969 tree-and-map emblem. Forestaff reports official withdrawal in 1969, continued unofficial use and renewed approval by October 1981, restricted at that time to internal Ministry use and employees’ personal use. That policy history does not date the introduction of this exact reconstruction or its lettering.',
      'Forest Oval retains a supplied vector reference for this tree oval. PofBC’s BCTS research also records a related round Forest Service tree badge on archived sites from 2005 to 2017. That related badge does not establish the introduction or retirement of this exact oval.',
      'It is printed, in one green beside the Ministry of Forests’ arms signature, on the Forest Practices Branch’s Wildlife Trees poster, whose artist’s mark reads “d.g.01”. If that is a year, the oval was in use in about 2001; it is an inference, and it does not date when the oval was introduced.'
    ],
    seenOn: [
      onPoster('wildlife-trees', 'Wildlife Trees', 'Forest Practices Branch poster, undated (its artist’s mark suggests 2001) · bottom right, beside the ministry’s signature', 'oval')
    ],
    drawnOnSigns: [
      onSign('queen-charlotte-2008', 'Queen Charlotte Forest District', 'Fire danger sign, published April 2008 · on the district board', 'emblem'),
      onSign('bcfs-flame', 'Flame header, McKinley Landing', 'Fire danger sign, published 2017 · beside BC Forest Service', 'service')
    ],
    drawnOnPins: [
      {
        title: 'Managing For The Future: 75 years',
        note: '1912–1987 anniversary button · this shared vector is reused in the modern reconstruction; its lettering and separators differ from the photographed print',
        to: { view: 'pins', pin: 'forest-service-75-years-1987', part: 'emblem' }
      }
    ],
    events: [
      { title: 'BC Forest Service Centenary', note: 'The anniversary emblem pairs the tree oval with a ribbon marking 1912–2012.', to: FOREST_SERVICE_CENTENARY_PLACE }
    ],
    sources: [
      forestOval,
      forestaff1981,
      ovalTradition2011,
      {
        title: 'BC Timber Sales website · 12 May 2005',
        url: 'https://web.archive.org/web/20050512075023/http://www.for.gov.bc.ca/bcts/'
      },
      {
        title: 'BC Timber Sales website · 23 November 2017',
        url: 'https://web.archive.org/web/20171123201642/https://www.for.gov.bc.ca/bcts/'
      }
    ]
  },
  {
    id: 'forest-service-yellow-sky',
    kind: 'drawing',
    artwork: 'forest-service-yellow-sky.svg',
    name: 'Forest Service, yellow-sky oval',
    drawnOnSigns: [
      onSign('archival-five-class', 'Forest Fire Hazard Rating / Ranger Station', 'Fire danger sign, undated BC Archives and 1960s Deer Lake photographs · on the station board, in the board’s one green ink', 'emblem')
    ],
    description: 'A lone conifer before mountains and a lake under a yellow sky, ringed by FOREST SERVICE and BRITISH COLUMBIA.',
    evidence: 'Seen in two photographs · adoption date unverified',
    comments: [
      '“FOREST SERVICE” arcs over the top and “BRITISH COLUMBIA” under the bottom, with a dot on each side between them. Inside, a slender conifer with wind-shaped upper boughs rises from a lakeshore in front of snow-capped mountains and a band of distant forest, against a flat yellow sky.',
      'Two photographs show it printed in two colourways: a green ring around a strong yellow sky, and a cream ring around a paler one. It shares its wording and lone conifer with the Forest Service tree oval, but has dots where that oval has diamonds, and a different tree. When either was in use, and how the two ovals relate, is not established.',
      'The artwork shown is a refined vector redraw that follows a generated restoration image of the emblem, not a photograph: cleaner lettering, borders and tree, but its tree shape, olive ring and lower scene are the generated image’s.'
    ],
    sources: []
  },
  {
    id: 'forest-service-one-ink-oval',
    kind: 'drawing',
    artwork: 'forest-service-one-ink-oval.svg',
    padding: '6%',
    name: 'Forest Service, one-ink oval seal',
    description: 'A dark oval ringed by FOREST SERVICE and BRITISH COLUMBIA in serif capitals, around a lone conifer, mountains and water.',
    evidence: 'Printed on a poster with 1966 and 1967 centenary captions · adoption date unverified',
    comments: [
      '“FOREST SERVICE” arcs over the top and “BRITISH COLUMBIA” under the bottom of a broad dark band, in open serif capitals. Inside a keyline, a full, even conifer stands over a low line of mountains and three bands of water, and the foot of the oval is solid ink.',
      'It is printed in one ink at the foot of the fire-prevention poster MATCHES ARE NOT FOR CHILDREN!!, whose captions name the centenaries of 1966 and 1967. That places this printing around those years; it does not date the seal’s introduction or retirement.',
      'It shares its wording and its lone conifer with the yellow-sky oval and the tree oval, but not their construction: no dots or diamonds between the words, serif rather than sans-serif lettering, and a symmetrical tree. How the designs relate is not established.',
      'The artwork is the seal from the poster’s vector reconstruction, drawn from one photograph: analytic ellipse rings, a hand-drawn tree and landscape, and lettering from URW Bookman Demi outlines fitted to the photographed letter positions. That typeface is a stand-in, not an identification. The lettering, rings and sky are open, as printed, so the poster’s paint shows through them.'
    ],
    seenOn: [
      onPoster('matches-not-for-children', 'Matches Are Not for Children!!', 'Fire-prevention poster F. P. 19, about 1966–67 · bottom right, beside the headline', 'seal'),
      onPoster('firefinger', 'Don’t Be a Firefinger', 'The reconstruction uses this oval in place of the seal at the bottom right of the scan.', 'seal')
    ],
    sources: []
  },
  {
    id: 'forest-service-green-gold',
    kind: 'drawing',
    artwork: 'forest-service-green-gold.svg',
    name: 'Forest Service, green and gold',
    description: 'A dark green oval with gold rules around a lone evergreen, mountains and a lake.',
    evidence: 'Adoption date unverified',
    comments: [
      '“FOREST SERVICE” arcs over the top and “BRITISH COLUMBIA” under the bottom of a dark green oval with two gold rules. Inside the inner rim a single evergreen stands in front of snow-capped mountains, a band of distant forest and a lake, under a blue sky crossed by white cloud bands.',
      'It shares its wording and its lone conifer with the Forest Service tree oval, but not its construction: no diamond separators, gold rules in place of a plain ring, and a full-colour landscape. How the two designs relate, and which came first, is not established.',
      'The artwork is an independent vector reconstruction from a supplied image: concentric ellipses, 28 custom outlined letters and hand-drawn landscape paths, with no tracing. The colours are flat approximations of the image, not verified institutional colours, and the small landscape details are interpreted.'
    ],
    sources: []
  }
]

// Colourways are display treatments, not additional dated logo eras.
const oneInk = (foreground, background) => ({
  ink: foreground, paper: background, text: foreground, sky: background,
  water: background, wildlife: foreground, distant: background,
  earth: foreground, tree: foreground, word: foreground,
  descriptor: foreground, strip: foreground, stripText: background
})

// The supplied drawings' colourways, as maps from the drawing's own colours to new ones. The
// evergreen emblem's alternatives are the greens it is printed in on the photographed posters,
// sampled from those photographs, so they are approximate. The green-and-gold oval's are generated,
// after the treatments the tree oval is offered in.
const DRAWING_VARIANTS = {
  'forest-service-lands-department.svg': [
    { id: 'colour', name: 'As engraved', recolour: {}, note: 'Black ink on a white oval, as in the supplied image. Outside the oval the paper shows through.' },
    { id: 'green', name: 'Forest green', recolour: { '#000000': '#00381E' }, note: 'The ink in the green-and-gold oval’s badge green. A generated recolour.' },
    { id: 'reversed', name: 'White on green', recolour: { '#000000': '#FFFFFF', '#FFFFFF': '#00381E' }, background: '#00381E', note: 'The engraving in white, its oval filled with the same green. A generated recolour.' }
  ],
  'forest-service-emblem.svg': [
    { id: 'colour', name: 'Full colour', recolour: {}, note: 'The reconstruction’s flat colours, chosen from the supplied emblem image.' },
    { id: 'reward-lime', name: 'Lime, as on REWARD', recolour: { '#278F38': '#8CBE0C' }, note: 'The badge green sampled from the photograph of the REWARD poster. Approximate: print and photograph both shift colour.' },
    { id: 'sign-green', name: 'Bright green, as on the sign', recolour: { '#278F38': '#2DB43C' }, note: 'The badge green sampled from the photograph of Enjoy & Protect our Forests. Approximate, as above.' },
    { id: 'lettered', name: 'With its name around it', artwork: 'forest-service-emblem-lettered.svg', recolour: {}, padding: '4%', background: '#EFEDE8', note: 'The name around the badge, as on a glass printed with the emblem. Letters placed from a photograph of it; its typeface is unidentified, so a Helvetica-like face stands in.' },
    { id: 'archival-one-ink', study: true, name: 'Archival print study · two detached islands', artwork: 'forest-service-emblem-one-ink.svg', recolour: {}, note: 'Updated manually constructed monochrome geometry: standardized squircle, fuller lower coast, corrected evergreen slope and trunk opening. Both supplied black-and-white prints show two separate island components. This reconstruction is not an official vector master.' },
    { id: 'three-islands-separated', study: true, name: 'Three detached islands · colour-master comparison', artwork: 'forest-service-emblem-three-islands-separated.svg', recolour: {}, note: 'Optional interpretation carrying forward the three separate island shapes in the earlier coloured PofBC master. The third central island is not discernible in the two monochrome reference prints. No island is connected to another.' },
    { id: 'three-islands-green', study: true, name: 'Three detached islands · forest-green study', artwork: 'forest-service-emblem-three-islands-green.svg', recolour: {}, note: 'Generated forest-green colouring of the three-detached-island geometry. Neither the additional middle island nor this green ink is documented by the supplied black-and-white prints.' },
    { id: 'reverse', study: true, name: 'Reversed · white on black', artwork: 'forest-service-emblem-reverse.svg', recolour: {}, note: 'One-ink separated-island drawing reversed for use on a dark ground. Newly generated treatment.' },
  ],
  'forest-service-yellow-sky.svg': [
    { id: 'colour', name: 'Olive and cream', recolour: {}, note: 'The refined redraw as drawn: an olive band with a cream trim around a golden sky. It follows a generated restoration image, so these colours are that image’s, not the emblem’s.' },
    { id: 'green', name: 'Green, as in the first photograph', recolour: { '#CECF8F': '#12763A', '#E6DFC9': '#12763A', '#F2DF83': '#F4DD04' }, note: 'The refined drawing recoloured to the first photograph’s green ring and strong yellow sky. A generated recolour; colours approximated from a small photograph.' },
  ],
  'forest-service-one-ink-oval.svg': [
    { id: 'colour', name: 'One ink, as printed', recolour: {}, note: 'The seal in the poster’s dark ink. Its lettering, rings and sky are open: here the card shows through, on the poster the paint.' },
    { id: 'on-paint', name: 'On the poster’s yellow', recolour: {}, background: '#F2C209', note: 'Over the yellow ground of the poster’s reconstruction, as it sits in the paint. The yellow is fitted to a photograph, not a specified ink.' },
    { id: 'green', name: 'Forest green', recolour: { '#1D2424': '#00381E' }, note: 'The ink in the green-and-gold oval’s badge green. A generated recolour.' },
    { id: 'reversed', name: 'White on green', recolour: { '#1D2424': '#FFFFFF' }, background: '#00381E', note: 'The seal in white on the same green. A generated recolour.' }
  ],
  'forest-service-green-gold.svg': [
    { id: 'colour', name: 'Full colour', recolour: {}, note: 'The reconstruction’s flat colours: badge green, gold, and the landscape’s greens, blue and grey.' },
    { id: 'black-gold', name: 'Black & gold', recolour: { '#00381E': '#000000' }, note: 'The oval and its keylines in black, the gold and the landscape kept. A generated recolour after the tree oval’s black-and-gold treatment.' },
    { id: 'black', name: 'Black & white', recolour: { '#00381E': '#000000', '#080C0A': '#000000', '#E6C786': '#FFFFFF', '#005737': '#FFFFFF', '#0FB4E0': '#FFFFFF', '#8D8F8D': '#FFFFFF' }, note: 'One ink: the oval and every outline in black, the lettering and the landscape left white. A generated recolour.' }
  ]
}
const drawingVariants = (logo) => {
  const variants = DRAWING_VARIANTS[logo.artwork].map((variant) => ({ ...variant, artwork: variant.artwork ?? logo.artwork, padding: variant.padding ?? logo.padding }))
  return {
    colours: variants.filter((variant) => !variant.study),
    studies: variants.filter((variant) => variant.study),
    related: []
  }
}

// The tree oval as the service's cloth patches sew it: one set of options in one set of threads, so an
// edition is only its wording. The Patches view's own drawings are captured from these.
const SEWN = { banner: 'rocker', scene: 'lakeshore', marks: 'dots', edge: 10 }
const sewn = (paper) => ({ ink: '#1f5a40', text: '#1f5a40', paper })
const SEWN_EDITIONS = [
  {
    id: 'fire-control-patch', patch: 'FO-fire-control', name: 'Fire Control · cloth patch', recipe: 'wildfire-management', options: SEWN, colours: sewn('#ece7d8'),
    content: { service: 'FIRE CONTROL' }, roles: { 'service-condensed': { face: 'kabel-black', capScale: 1.25, trackingEm: 0.11 } },
    note: 'The tree oval in the threads of the Fire Control patch, with a round-shouldered banner and a lakeshore scene. Colours are approximate.'
  },
  {
    id: 'wildfire-management-patch', patch: 'FO-wildfire-management', name: 'Wildfire Management · cloth patch', recipe: 'wildfire-management', options: SEWN, colours: sewn('#ffffff'),
    note: 'The same sewn oval with the Wildfire Management banner, on white. Colours are approximate.'
  }
]

export const variantsFor = (logo) => logo.kind === 'drawing' ? drawingVariants(logo) : ({
  colours: [
    { id: 'colour', name: 'Full colour', recipe: logo.id, note: 'The reconstruction’s own colours, as the Forest Oval editor draws this design.' },
    { id: 'black', name: 'Black & white', recipe: logo.id, theme: 'mono', note: 'One ink: black on white, as the Forest Oval editor draws this design in a single colour.' },
    { id: 'green', name: 'Forest green', recipe: logo.id, theme: 'mono', colours: oneInk('#008450', '#ffffff'), note: 'A generated green recolour of the single-colour design.' },
    { id: 'reversed', name: 'White on green', recipe: logo.id, theme: 'mono', colours: oneInk('#ffffff', '#008450'), background: '#008450', note: 'A generated reversed recolour of the single-colour design.' },
    ...(logo.id === 'forest-service' ? [
      { id: 'black-gold', name: 'Black & gold', recipe: logo.id, theme: 'mono', colours: oneInk('#FFCA05', '#000000'), background: '#000000', note: 'Gold lettering and landscape on black. A generated recolour; an adoption date for this treatment is unverified.' },
      { id: 'navy-gold', name: 'Navy & gold', recipe: logo.id, theme: 'mono', colours: oneInk('#FFCA05', '#002950'), background: '#002950', note: 'The Airtanker package’s navy and gold applied to the standalone oval. A generated colourway.' }
    ] : [])
  ],
  related: logo.id === 'forest-service' ? [
    { id: 'wildfire-management', name: 'Wildfire Management', recipe: 'wildfire-management', note: 'Upper service ribbon. Forest Oval labels this as a photographic approximation.' },
    ...SEWN_EDITIONS,
    { id: 'airtanker-package', name: 'Airtanker Operations · shared crest', recipe: 'airtanker', composition: 'airtanker-package', note: 'The Airtanker package’s wings and band with the shared tree oval and mountain lines. A reference-based reconstruction; its adoption date is unverified.', source: { title: 'Airtanker reconstruction notes', url: 'https://github.com/ahzs645/forestoval/tree/44ec88fc53cd2e4eb45e1f15ab094a98582a0fc2/airtanker-operations' } }
  ] : [
    { id: 'wildfire', name: 'Wildfire Service', recipe: logo.id === 'forests' ? 'forests-wildfire' : 'long-wildfire', note: 'The same oval family with the Wildfire Service ribbon.' }
  ]
})

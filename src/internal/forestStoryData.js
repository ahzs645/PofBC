// Dates describe the evidence or an explicitly reported change, not the adoption of
// a particular reconstructed artwork. See docs/forest-service-identity-story.md.
import { FOREST_SERVICE_CENTENARY_PLACE } from '../events/eventPlaces.js'

const earlyMasthead = new URL('./forest-history/root-and-branch-1922-masthead.webp', import.meta.url).href
const rangerSign = new URL('./forest-history/forest-service-1959-ranger-sign.webp', import.meta.url).href
const treeSymbolReference = new URL('./forest-history/forest-service-1969-symbol-reference.webp', import.meta.url).href
const provincialReport = new URL('./forest-history/forest-service-1977-report-vip.webp', import.meta.url).href
const comebackMasthead = new URL('./forest-history/forestaff-1981-masthead.webp', import.meta.url).href
const publicReportOval = new URL('./forest-history/forest-service-2009-report-oval.webp', import.meta.url).href
const centenaryOval = new URL('./forest-history/forest-service-2012-centenary.webp', import.meta.url).href
const wildlifePlanCover = new URL('./forest-history/forest-service-2017-bcts-cover.webp', import.meta.url).href

export const FOREST_STORY = {
  title: 'The oval that never quite left',
  kicker: 'A Forest Service identity story',
  intro: 'An early tree seal became a familiar working emblem, lost its official role in 1969, and returned with limits by October 1981. Follow the official changes alongside the staff tradition that kept the oval in use.'
}

export const FOREST_STORY_SOURCES = [
  {
    id: 'foundation-2012',
    title: 'B.C. Forest Service celebrates 100 years of excellence',
    url: 'https://news.gov.bc.ca/releases/2012FOR0018-000198',
    locator: 'B.C. government news release, 27 February 2012',
    note: 'Dates the institution to 27 February 1912 and its centenary to 2012. Neither date establishes the adoption of an oval design.'
  },
  {
    id: 'oval-history-2011',
    title: 'The BC Forest Service Oval — Doug Adderley and Rick Wells',
    url: 'https://bcfs100.for.gov.bc.ca/docs/pdf/6/406.pdf',
    locator: 'Centenary theme paper, posted 18 December 2011; pp. 1–8',
    note: 'Retrospective illustrated history. Pages 2–3 distinguish a proposed First World War origin from dated 1921, May 1922 and 1933 examples. Its uncertainty about the first designer differs from Forestaff’s 1981 attribution.'
  },
  {
    id: 'root-branch-1922',
    title: 'Root and Branch, volume 1, number 1',
    url: 'https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21445',
    locator: 'May 1922, cover / PDF page 1',
    note: 'The original cover visibly combines the Lands Department oval, central Forest Service lettering, tree and boughs. It establishes a dated printed use, not a first-use or adoption date.'
  },
  {
    id: 'annual-1959',
    title: 'Report of the Forest Service, 1959',
    url: 'https://www.for.gov.bc.ca/hfd/pubs/docs/mr/annual/ar_1949-65/annual_1959.pdf#page=37',
    locator: 'Printed p. 38 / PDF page 37, “Signs and Exhibits”',
    note: 'Photographs the oval on a ranger-station sign below a fire-hazard display and records sixty fire-hazard signs erected during the reporting year.'
  },
  {
    id: 'annual-1969',
    title: 'Report of the Forest Service, 1969',
    url: 'https://www.for.gov.bc.ca/hfd/pubs/docs/mr/annual/ar_1966-80/annual_1969.pdf#page=9',
    locator: 'Printed pp. 12, 27–28 / PDF pages 9, 28–29',
    note: 'Directly records adoption of the tree-and-province symbol during 1969, credits the Information Division with its creation, and forecasts a ranger-station sign prototype for early 1970. No individual designer or adoption day is given.'
  },
  {
    id: 'annual-1977',
    title: 'Report of the Forest Service, 1977',
    url: 'https://www.for.gov.bc.ca/hfd/pubs/docs/mr/annual/ar_1966-80/annual_1977.pdf#page=10',
    locator: 'Printed p. Q 11 / PDF page 10; title page / PDF page 1, printed in 1978',
    note: 'Records redesign of Forest Service signs for the provincial Visual Identity Program. Full-scale manufacture was expected as early as the following year; this is a plan, not proof of universal replacement in 1978.'
  },
  {
    id: 'forestaff-1981',
    title: 'Forestaff: “Forest Service Oval Makes Comeback” / “Oval Okay”',
    url: 'https://www.for.gov.bc.ca/hfd/library/FS_Newsletters/Forestaff_Vol1_1_October_1981.pdf',
    locator: 'Volume 1, number 1, October 1981, pp. 1–2; masthead on p. 1',
    note: 'Contemporary account of renewed approval, internal and employee-use limits, continuing unofficial use, and R. E. Benedict attribution. The issue month bounds the decision; no exact decision day is printed.'
  },
  {
    id: 'annual-2009',
    title: 'Ministry of Forests and Range: 2008/09 Annual Service Plan Report',
    url: 'https://www.bcbudget.gov.bc.ca/Annual_Reports/2008_2009/for/for.pdf#page=11',
    locator: 'P. 11; minister’s statement dated 22 July 2009 on p. 4',
    note: 'A directly verified colour oval appears beside the ministry’s public account of its purpose. This proves use in the 2009 publication, not a new adoption date or the date of any policy change.'
  },
  {
    id: 'centenary-materials',
    title: 'BC Forest Service Centenary Society: promotional materials',
    url: 'https://bcfs100.for.gov.bc.ca/bscripts/materials.asp',
    locator: 'Official BCFS100 oval downloads and centenary materials',
    note: 'Publishes the anniversary oval in colour and monochrome, with the commemorated span 1912–2012. That span belongs to the institution’s centenary, not the lifetime of this drawing.'
  },
  {
    id: 'bcts-plan-2017',
    title: 'BC Timber Sales business plan, 2017/18–2019/20',
    url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bp-201718-201920.pdf',
    locator: 'Cover / PDF page 1',
    note: 'The cover pairs BCTS with the wildlife oval bearing the long ministry name. The adjacent provincial ministry signature includes Rural Development, while the oval’s own lettering does not. The plan period supplies context, not an adoption date.'
  },
  {
    id: 'bcts-plan-2021',
    title: 'BC Timber Sales business plan, 2021/22–2023/24',
    url: 'https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/forestry/bc-timber-sales/business-plans-performance-reports/bcts-business-plan_2021-22-to-2023-24.pdf',
    locator: 'Cover / PDF page 1; dated footer on contents page / PDF page 2',
    note: 'The document’s footer dates it to 20 April 2021. Its cover carries the long-name wildlife oval without Rural Development in the oval lettering. This is a dated use of the design family, not an adoption or retirement record.'
  }
]

export const FOREST_STORY_CHAPTERS = [
  {
    id: 'roots',
    dateLabel: '1912–1933',
    title: 'A service finds its own mark',
    summary: 'The institution began in 1912. The oval’s first appearance is a separate question.',
    paragraphs: [
      'British Columbia dates the Forest Service’s creation to 27 February 1912. An early receipt reproduced in the centenary history uses Forest Branch lettering and the provincial arms; it does not establish an oval launch.',
      'The 2011 history proposes a First World War origin, then illustrates a 1921 publication, a May 1922 newsletter and a 1933 rearrangement of the oval’s wording. The original May 1922 cover independently confirms the early seal in print.',
      'Forestaff credited R. E. Benedict in 1981; the later centenary paper left the first designer unresolved. Keep that disagreement visible. The reconstructed Lands Department seal shown here represents this early family, rather than a verified 1912 master.'
    ],
    status: {
      official: 'Forest Branch within the Department of Lands',
      staff: 'Early oval documented in the staff newsletter by May 1922'
    },
    logoIds: ['forest-service-lands-department'],
    media: {
      src: earlyMasthead,
      alt: 'The May 1922 Root and Branch masthead with a tree and the Lands Department oval between illustrated boughs.',
      caption: 'Original May 1922 newsletter masthead. Its printed date establishes this use of the early seal.',
      sourceId: 'root-branch-1922'
    },
    sourceIds: ['foundation-2012', 'oval-history-2011', 'root-branch-1922', 'forestaff-1981'],
    relatedLinks: [
      { label: 'Explore the Lands Department seal', to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-lands-department' } },
      { label: 'See the England Expects card', to: { view: 'cards', card: 'england-expects', part: 'emblem' } }
    ]
  },
  {
    id: 'working-symbol',
    dateLabel: 'By 1959',
    title: 'An emblem people met at work',
    summary: 'The oval became part of signs, clothing, printed material and the memory of the service.',
    paragraphs: [
      'The 1959 annual report gives a particularly clear dated example: the oval sits on a ranger-station sign beneath a fire-hazard display. The accompanying account records sixty new fire-hazard signs erected at ranger stations that year.',
      'This is an observed use of the oval family. It does not date the introduction of every tree drawing, border, typeface or colour combination now in the collection.',
      'The one-ink poster seal, yellow-sky oval and green-and-gold reconstruction remain separate specimens. Their differences can be compared without turning them into an unsupported sequence of official replacements.'
    ],
    status: {
      official: 'Oval visible on a ranger-station sign in the 1959 report',
      staff: 'A familiar service emblem before its later withdrawal'
    },
    logoIds: ['forest-service', 'forest-service-one-ink-oval', 'forest-service-green-gold', 'forest-service-yellow-sky'],
    media: {
      src: rangerSign,
      alt: 'A ranger-station sign with the Forest Service oval beneath a forest fire hazard rating display.',
      caption: 'Photographed in the 1959 annual report, printed page 38. This is evidence of the oval in public sign use.',
      sourceId: 'annual-1959'
    },
    sourceIds: ['annual-1959', 'forestaff-1981'],
    relatedLinks: [
      { label: 'Compare the forestry artwork', to: { view: 'internal', internal: 'forests' } },
      { label: 'See Matches Are Not for Children', to: { view: 'posters', poster: 'matches-not-for-children', part: 'seal' } }
    ]
  },
  {
    id: 'new-symbol',
    dateLabel: '1969–early 1970s',
    title: 'A new tree takes the official role',
    summary: 'The geometric tree and provincial outline replaced the oval officially in 1969.',
    paragraphs: [
      'The 1969 annual report records adoption of a new symbol combining a single tree and the outline of British Columbia. It credits the Information Division with creating the symbol, without naming an individual designer.',
      'Rollout took time. The same report expected a new ranger-station sign prototype early in 1970, with other signs to follow as resources allowed. A policy change therefore need not match the day an older sign disappeared.',
      'Forestaff later confirmed the oval’s official withdrawal in 1969 while describing its continued popularity on staff possessions and awards. The two designs belong to overlapping histories of official identification and personal attachment.'
    ],
    status: {
      official: 'Tree-and-province symbol adopted during 1969',
      staff: 'Oval continues unofficially, as reported in October 1981'
    },
    logoIds: ['forest-service-emblem', 'forest-service'],
    media: {
      src: treeSymbolReference,
      alt: 'The geometric evergreen and white provincial outline on a green rounded badge, reproduced in the 2011 centenary history.',
      caption: 'Historical symbol reproduced in the 2011 centenary paper, figure 18. The separate 1969 annual report establishes its adoption year; this reproduction is not itself a 1969 publication.',
      sourceId: 'oval-history-2011'
    },
    sourceIds: ['annual-1969', 'forestaff-1981', 'oval-history-2011'],
    relatedLinks: [
      { label: 'See the tree emblem on a 1971 advertisement', to: { view: 'posters', poster: 'coons-age', part: 'emblem' } },
      { label: 'See the REWARD poster', to: { view: 'posters', poster: 'reward-living-forest', part: 'emblem' } }
    ]
  },
  {
    id: 'provincial-system',
    dateLabel: '1977–1978',
    title: 'Forestry joins a provincial identity system',
    summary: 'The next change put the ministry within a common provincial visual program.',
    paragraphs: [
      'The 1977 annual report records a complete redesign of Forest Service signs for the provincial Visual Identity Program. Production was expected to begin as early as 1978; the report does not say every old sign had already been replaced.',
      'The 1981 newsletter identifies the 1977 program as the replacement for the geometric tree. Its own provincial ministry signature shows the coat-of-arms identity that accompanied the revived oval.',
      'This stage explains why a ministry signature and a service emblem could appear together. They could perform different roles under the same rules.'
    ],
    status: {
      official: 'Provincial Visual Identity Program; sign redesign recorded in 1977',
      staff: 'Oval’s unofficial use persists, according to the 1981 account'
    },
    logoIds: [],
    media: {
      src: provincialReport,
      alt: 'Title page of the report for the year ended 1977, with the provincial coat-of-arms badge and a 1978 printing imprint.',
      caption: 'The report for the year ended 1977, printed in 1978, carries the provincial coat-of-arms badge. Its text records the sign redesign under the Visual Identity Program.',
      sourceId: 'annual-1977'
    },
    sourceIds: ['annual-1977', 'forestaff-1981', 'oval-history-2011']
  },
  {
    id: 'comeback',
    dateLabel: 'By October 1981',
    title: 'The oval comes back, with a defined role',
    summary: 'Mike Apsey renewed its approval while keeping it within the provincial program.',
    paragraphs: [
      'The first issue of Forestaff announces the oval’s return and places it in the masthead. Deputy minister Mike Apsey linked the decision to staff morale and his own association of the oval with being a forest ranger.',
      'Page 2 supplies the essential qualification: approval was for internal ministry purposes and employees’ personal use, including awards, certificates, trophies, crests, decals, jewellery and clothing. It remained subject to provincial visual-identity guidelines.',
      'The article also reports that the tree is a Douglas fir, citing a memorandum attributed to Benedict. The memorandum itself has not been located here. October 1981 dates the published announcement; the exact approval day remains unverified.'
    ],
    status: {
      official: 'Oval approved within the provincial program for internal ministry use',
      staff: 'Personal employee use explicitly permitted'
    },
    logoIds: ['forest-service'],
    media: {
      src: comebackMasthead,
      alt: 'Forestaff’s October 1981 masthead carrying the returned Forest Service oval.',
      caption: 'The oval appears in the first Forestaff masthead, October 1981. The accompanying article announces its renewed, limited approval.',
      sourceId: 'forestaff-1981'
    },
    sourceIds: ['forestaff-1981']
  },
  {
    id: 'public-use',
    dateLabel: 'Seen in 2009',
    title: 'A later public appearance',
    summary: 'A public ministry report shows that the oval’s use subsequently extended beyond the 1981 examples.',
    paragraphs: [
      'The Ministry of Forests and Range’s 2008/09 Annual Service Plan Report places a colour tree oval beside its statement of purpose. The report was issued in 2009; its minister’s statement is dated 22 July.',
      'This is a dated example of public use, not evidence of a fresh logo adoption. It also does not establish when or how the restrictions described in 1981 changed.',
      'The story therefore resumes with what the document shows, leaving the intervening policy history open. The gallery’s tree oval is a related reference; the archival report is the evidence for this particular appearance.'
    ],
    status: {
      official: 'Colour oval in a public ministry report by 2009',
      staff: 'No new employee-use policy established by this source'
    },
    logoIds: ['forest-service'],
    media: {
      src: publicReportOval,
      alt: 'Colour tree oval in the 2008/09 ministry report above a statement about service since 1912.',
      caption: 'Colour oval in the 2009 publication, page 11. The reference to 1912 describes the service’s history, not this drawing’s adoption.',
      sourceId: 'annual-2009'
    },
    sourceIds: ['annual-2009'],
    relatedLinks: [
      { label: 'See the related Wildlife Trees poster', to: { view: 'posters', poster: 'wildlife-trees', part: 'oval' } }
    ]
  },
  {
    id: 'centenary',
    dateLabel: '2012',
    title: 'One hundred years, more than one oval',
    summary: 'The centenary made the oval an explicit carrier of institutional memory.',
    paragraphs: [
      'The Forest Service marked its centenary on 27 February 2012. Its centenary materials include a dedicated oval carrying 1912–2012. Those years commemorate the service; they do not date the beginning and end of an unchanged logo.',
      'A centenary mark is a commemorative version, not necessarily a replacement for an everyday emblem. Its dedicated downloads make that role explicit.',
      'The oval carried the memory of an institution across changing official signatures. The next chapter follows a different wildlife scene through later dated ministry publications.'
    ],
    status: {
      official: 'Centenary-specific artwork published for the 1912–2012 anniversary',
      staff: 'A service tradition carried into the centenary'
    },
    logoIds: ['forest-service'],
    media: {
      src: centenaryOval,
      alt: 'Official Forest Service centenary oval with the dates 1912–2012.',
      caption: 'Published centenary artwork. The dates mark one hundred years of the service, rather than a century-long lifespan for the same drawing.',
      sourceId: 'centenary-materials'
    },
    sourceIds: ['foundation-2012', 'centenary-materials', 'oval-history-2011'],
    relatedLinks: [
      { label: 'Explore the BC Forest Service Centenary event', to: FOREST_SERVICE_CENTENARY_PLACE },
      { label: 'Explore all forestry emblems', to: { view: 'internal', internal: 'forests' } }
    ]
  },
  {
    id: 'new-names',
    dateLabel: 'Seen in 2017/18 and 2021',
    title: 'New names, a continuing oval family',
    summary: 'Later publications supply dates for the wildlife oval without establishing its first adoption.',
    paragraphs: [
      'The BC Timber Sales plan for 2017/18–2019/20 places the wildlife-scene oval on its cover. The oval reads Forests, Lands and Natural Resource Operations; the neighbouring provincial ministry signature adds Rural Development.',
      'The plan for 2021/22–2023/24 carries the same long-name oval family. A footer on its contents page dates that document to 20 April 2021. This later use shows why a change in a ministry’s name cannot automatically be treated as the end of a badge.',
      'The shorter Forests oval remains separately recorded, with its adoption date unresolved. These sightings do not establish which wildlife drawing came first, who drew it, or whether it replaced every single-tree oval. Original design files and dated identity instructions remain the next leads.'
    ],
    status: {
      official: 'Long-name wildlife oval on BCTS business-plan covers',
      staff: 'No employee-use rules established by these publications'
    },
    logoIds: ['long-ministry', 'forests'],
    media: {
      src: wildlifePlanCover,
      alt: 'A BC Timber Sales business-plan cover with the long-name wildlife oval beside the BCTS mark.',
      caption: 'Cover of the 2017/18–2019/20 business plan. The oval and the adjacent provincial signature use different forms of the ministry name.',
      sourceId: 'bcts-plan-2017'
    },
    sourceIds: ['bcts-plan-2017', 'bcts-plan-2021'],
    relatedLinks: [
      { label: 'Explore the long-name wildlife oval', to: { view: 'internal', internal: 'forests', 'internal-logo': 'long-ministry' } },
      { label: 'Compare the shorter Forests oval', to: { view: 'internal', internal: 'forests', 'internal-logo': 'forests' } }
    ]
  }
]

export const FOREST_STORY_MILESTONES = [
  {
    id: 'service-1912', year: 1912, dateLabel: '27 February 1912',
    title: 'The Forest Service is established',
    detail: 'The centenary announcement dates the institution’s creation to this day. It does not date the first oval.',
    precision: 'exact-date', chapterId: 'roots',
    official: 'Forest Branch within the Department of Lands', staff: 'Oval not established by this event',
    sourceIds: ['foundation-2012']
  },
  {
    id: 'wartime-origin', year: 1914, dateLabel: 'Possibly 1914–1918',
    title: 'An early oval on a wartime pamphlet',
    detail: 'The 2011 history proposes a First World War origin using an undated Union Jack folding pamphlet. This is an estimate, not an adoption record.',
    precision: 'estimated', chapterId: 'roots',
    official: 'First adoption date unresolved', staff: 'Early emblem pictured in a later history',
    sourceIds: ['oval-history-2011']
  },
  {
    id: 'publication-1921', year: 1921, dateLabel: '1921',
    title: 'A dated publication example is identified',
    detail: 'The centenary paper reproduces an oval from a 1921 Forest Surveys and Working Plans publication. The original publication has not yet been independently checked here.',
    precision: 'dated-sighting', chapterId: 'roots',
    official: 'Early Lands Department wording', staff: 'No new policy established',
    sourceIds: ['oval-history-2011']
  },
  {
    id: 'newsletter-1922', year: 1922, dateLabel: 'May 1922',
    title: 'The oval enters Root and Branch’s masthead',
    detail: 'The original first issue confirms the Lands Department seal with Forest Service lettering across the tree.',
    precision: 'dated-sighting', chapterId: 'roots',
    official: 'Early printed seal', staff: 'Visible on the staff newsletter',
    sourceIds: ['root-branch-1922']
  },
  {
    id: 'wording-1933', year: 1933, dateLabel: '1933',
    title: 'The familiar wording arrangement appears',
    detail: 'The 2011 history identifies a 1933 publication with Forest Service above and British Columbia below. It is the paper’s earliest cited example of that arrangement.',
    precision: 'dated-sighting', chapterId: 'roots',
    official: 'Modern wording arrangement in a cited specimen', staff: 'No exact redesign day established',
    sourceIds: ['oval-history-2011']
  },
  {
    id: 'ranger-sign-1959', year: 1959, dateLabel: '1959 reporting year',
    title: 'The oval identifies a ranger station',
    detail: 'The annual report photographs the oval beneath a fire-hazard display and records sixty new fire-hazard signs at ranger stations.',
    precision: 'dated-sighting', chapterId: 'working-symbol',
    official: 'Oval in public-facing sign use', staff: 'A familiar service symbol',
    sourceIds: ['annual-1959']
  },
  {
    id: 'new-symbol-1969', year: 1969, dateLabel: 'During 1969',
    title: 'The tree-and-province symbol is adopted',
    detail: 'The contemporary annual report records the year and a gradual sign rollout. Forestaff later dates the oval’s official withdrawal to the same year.',
    precision: 'documented-year', chapterId: 'new-symbol',
    official: 'Tree-and-province replaces the oval officially', staff: 'Oval survives unofficially, as reported in 1981',
    sourceIds: ['annual-1969', 'forestaff-1981']
  },
  {
    id: 'provincial-program-1977', year: 1977, dateLabel: '1977; manufacture planned for 1978',
    title: 'Signs are redesigned for the provincial program',
    detail: 'The report confirms redesign during 1977 and forecasts production as early as 1978. It does not establish a single replacement date for all signs.',
    precision: 'documented-year', chapterId: 'provincial-system',
    official: 'Provincial Visual Identity Program', staff: 'Unofficial oval use continues in the 1981 account',
    sourceIds: ['annual-1977', 'forestaff-1981']
  },
  {
    id: 'comeback-1981', year: 1981, dateLabel: 'By October 1981',
    title: 'The oval is approved again, with limits',
    detail: 'Forestaff reports renewed approval for internal ministry purposes and personal employee use under the provincial guidelines. The decision day is not given.',
    precision: 'reported-by', chapterId: 'comeback',
    official: 'Internal ministry use approved within the provincial program', staff: 'Personal use by employees permitted',
    sourceIds: ['forestaff-1981']
  },
  {
    id: 'report-2009', year: 2009, dateLabel: '2009 publication',
    title: 'The colour oval appears in a public report',
    detail: 'Page 11 of the 2008/09 service-plan report provides a directly verified later use. The publication does not explain the intervening policy change.',
    precision: 'dated-sighting', chapterId: 'public-use',
    official: 'Public ministry report carries the oval', staff: 'Employee-use rules not established by this publication',
    sourceIds: ['annual-2009']
  },
  {
    id: 'centenary-2012', year: 2012, dateLabel: '27 February 2012',
    title: 'The service marks its centenary',
    detail: 'Official anniversary materials supply a 1912–2012 oval. The dated event commemorates the institution, not an unchanged century-old artwork.',
    precision: 'exact-date', chapterId: 'centenary',
    official: 'Centenary artwork and celebration', staff: 'Institutional memory expressed through the oval',
    sourceIds: ['foundation-2012', 'centenary-materials']
  },
  {
    id: 'wildlife-plan-2017', year: 2017, dateLabel: '2017/18–2019/20 plan',
    title: 'The long-name wildlife oval appears on a BCTS plan',
    detail: 'The cover carries an oval without Rural Development in its lettering beside a provincial ministry signature that includes those words. The plan period does not establish the oval’s adoption.',
    precision: 'dated-sighting', chapterId: 'new-names',
    official: 'Long-name wildlife oval on a public plan', staff: 'Employee-use rules not established by this publication',
    sourceIds: ['bcts-plan-2017']
  },
  {
    id: 'wildlife-plan-2021', year: 2021, dateLabel: '20 April 2021',
    title: 'A later plan confirms continued wildlife-oval use',
    detail: 'The 2021/22–2023/24 plan repeats the long-name wildlife oval family. Its contents-page footer provides the document date, not a new adoption date.',
    precision: 'dated-sighting', chapterId: 'new-names',
    official: 'Long-name wildlife oval remains in a public plan', staff: 'Employee-use rules not established by this publication',
    sourceIds: ['bcts-plan-2021']
  }
]

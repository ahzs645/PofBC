// The fire-danger rating signs: thirteen boards from the 1960s to 2025, rebuilt by the B.C. Fire
// Danger 3D collection (artwork/signs/fire-danger). The collection's Deer Lake board is not a sign of
// its own here: it and the BC Archives photograph show the same ranger-station board (merged.js). Data only, in the posters' format (see
// src/posters/forest-service/posters.js): a string block is a paragraph; { h }, { facts }, { note },
// { palette }, { links } and { sources } are what they say.
//
// Each sign's drawing and its parts come from scripts/build-fire-danger-signs.mjs: a part is every
// element the build named with `data-part`, and its box was measured there (records.json). The
// marker is drawn once for each rating, and the sign's `variations` show one: the Rating in the top
// bar, which the 3D view (SignModel.jsx) follows.
//
// The dates are the evidence's: when a photograph was published, a proof drawn or a file exported.
// None of them records when a sign was made or put up.

import RECORDS from './records.json' with { type: 'json' }
import { CONFIG_BY_ID, MECHANISMS, installationSpec } from './installations.js'

export { MERGED_INTO } from './merged.js'

export const FIRE_DANGER_IDS = [
  'archival-five-class', 'surrey-1962', 'queen-charlotte-2008', 'lantzville-2010',
  'metro-vancouver-2016', 'bcfs-flame', 'bcfs-smokey', 'lake-cowichan-2019', 'migration-2022',
  'firesmart-dial-2022', 'kamloops-2023', 'golden-ears-2024', 'vernon-2025'
]

const FIRE_DAY_LINK = {
  label: 'TO-DAY IS A FIRE DAY, 1938',
  note: 'Signs · the Forest Service’s extreme-danger notice at Powell River, the oldest sign in the collection',
  to: { view: 'signs', sign: 'fire-day' }
}
const CLOSURE_LINK = {
  label: 'FOREST CLOSURE, Zone 3, 1960',
  note: 'Signs · an earlier Forest Service closure board, from the Protection Bulletin',
  to: { view: 'signs', sign: 'forest-closure' }
}
// The Forest Service ovals of Departmental Logos that the signs carry.
const ovalLink = (logo, label, note) => ({ label, note: `Departmental Logos · Forests: ${note}`, to: { view: 'internal', internal: 'forests', 'internal-logo': logo } })
const TREE_OVAL_LINK = ovalLink('forest-service', 'The Forest Service tree oval', 'the oval drawn here, its colourways and history')
const YELLOW_SKY_LINK = ovalLink('forest-service-yellow-sky', 'The Forest Service yellow-sky oval', 'the oval drawn here, its two photographed colourways and history')
const CONFIDENCE = {
  'photo-reconstruction': 'Reconstructed from a photograph',
  'proof-reconstruction': 'Reconstructed from a production proof'
}

// What each sign's parts are. `label` names the hotspot; `heading` and `lede` open its panel;
// `story` (a sentence or two) is what the part says in story mode.
const SIGNS_TEXT = {
  'surrey-1962': {
    short: 'Surrey Hall 13',
    lede: 'A municipal hazard board in five compartments, over a fire hall’s board with a Smokey Bear message and the burning-permit season.',
    story: 'In September 1962 a Surrey fire brigade’s display set a five-compartment hazard board above its hall’s board.',
    parts: {
      heading: { label: 'Heading', heading: 'SURREY FIRE HAZARD RATING', lede: 'The municipality’s name opens the heading: a local board, not the Forest Service’s.' },
      scale: { label: 'Five compartments', heading: 'Nil, Low, Moderate, High and one unread', lede: 'The first four labels are legible in the scan. The fifth likely read EXTREME, but the scan does not show it, so it is left blank here.', story: 'The fifth compartment cannot be read in the scan, so it is left blank rather than guessed.' },
      hall: { label: 'Fire hall', heading: 'SURREY FIRE DEPARTMENT, HALL NUMBER 13', lede: 'The hall’s board, with a circle where the municipal crest was. The crest’s detail is not legible and is not drawn.' },
      message: { label: 'Prevention message', heading: 'ONLY YOU CAN PREVENT FIRES', lede: 'Smokey Bear’s slogan in its 1960s wording, before “forest fires” became “wildfires”.' },
      permits: { label: 'Burning permits', heading: 'BURNING PERMITS REQUIRED, MAY 1 to OCT. 31', lede: 'The season when a permit was needed to burn.' }
    }
  },
  'archival-five-class': {
    short: 'Ranger station, five classes',
    lede: 'A Forest Service rating board in five colour classes, NIL to EXTREME, with an orange pointer, over a ranger station’s name board. Two photographs show it: one in colour from BC Archives, one in greyscale at Deer Lake in the 1960s.',
    story: 'The Forest Service stood the day’s hazard over its ranger stations’ names: a board photographed in colour by BC Archives and, with a different scale, at Deer Lake in the 1960s.',
    parts: {
      heading: { label: 'Heading', heading: 'FOREST FIRE HAZARD RATING', lede: 'Hazard, not danger: the word the Forest Service boards of the 1960s use. Set in the Deer Lake board’s condensed lettering, outlined.' },
      scale: { label: 'Five classes', heading: 'NIL to EXTREME', lede: 'The BC Archives board’s classes and colours. At Deer Lake the same board reads LOW, MODERATE, AVERAGE, HIGH and EXTREME: no NIL, and AVERAGE between MODERATE and HIGH. How either scale relates to today’s classes is not established.', story: 'Five classes beginning at NIL. At Deer Lake the same board began at LOW and had AVERAGE in the middle.' },
      station: { label: 'Station board', heading: 'RANGER STATION', lede: 'A framed board under the rating, its letters raised and shadowed. Drawn as the Deer Lake board, coloured as the BC Archives one: dark green on a pale green ground.' },
      emblem: { label: 'Forest Service oval', heading: 'The yellow-sky oval', lede: 'The Forest Service’s yellow-sky oval from Departmental Logos, recoloured as the BC Archives photograph shows the station board’s oval: one green ink, the board’s, on its pale ground, with no yellow sky or olive ring. Its rings, lettering, tree and foreground are the ink; sky, band, snow and lake take the ground. The oval is placed and sized to the photographed one, which is a little squatter; the logo’s proportions are kept. The photographs are too small to confirm the design, and the drawing follows a generated restoration image of the emblem, not these photographs.', links: [YELLOW_SKY_LINK] }
    }
  },
  'queen-charlotte-2008': {
    short: 'Queen Charlotte Forest District',
    lede: 'A four-box Forest Fire Danger topper over a wooden district board, published in April 2008 by the Council of the Haida Nation’s newsletter.',
    story: 'In April 2008 Haida Laas printed a district’s rating board; the newsletter also records the district’s renaming on 26 March 2008 to Haida Gwaii Forest District.',
    parts: {
      heading: { label: 'Heading', heading: 'Forest Fire Danger', lede: 'The topper’s heading, over four boxes.' },
      scale: { label: 'Four classes', heading: 'Low to Extreme', lede: 'The photograph is greyscale, so the boxes are drawn in greys: their colours are not known.' },
      district: { label: 'District board', heading: 'Queen Charlotte Forest District', lede: 'A wooden board under the topper. The newsletter documents the change of the district’s name to Haida Gwaii Forest District on 26 March 2008.', story: 'The district board carries the name the district was just giving up.' },
      emblem: { label: 'Forest Service oval', heading: 'The tree oval', lede: 'The Forest Service tree oval of Departmental Logos, outlined from its Kabel Black lettering, light on the board’s dark paint around a light field, as photographed, and placed and sized to the photographed oval. A reconstruction, not an original insignia master.', links: [TREE_OVAL_LINK] },
      supports: { label: 'Posts', heading: 'Round timber posts', lede: 'Two round posts carry both boards. In the 3D view they are modelled; on the drawing they show where the boards sit.' }
    }
  },
  'lantzville-2010': {
    short: 'Lantzville noticeboard',
    lede: 'A roofed noticeboard: four fire-danger blocks, a fire-ban notice, a smoke-detector line and the district’s water restrictions, each with its own display.',
    story: 'Lantzville’s board, published in a 2010 wildfire protection plan, puts fire danger, a fire ban and water restrictions on one face.',
    parts: {
      department: { label: 'Fire department', heading: 'Lantzville Fire Department', lede: 'The board is the volunteer fire department’s.' },
      heading: { label: 'Heading', heading: 'Forest Fire Danger', lede: 'Set opposite the department’s name, over the four blocks.' },
      scale: { label: 'Four blocks', heading: 'Low to Extreme', lede: 'Each block has a seat for the marker at its foot. The dark LOW label is hard to read in the photograph.' },
      ban: { label: 'Fire ban', heading: 'Fire Ban In Effect', lede: 'A separate message, OUTDOOR BURNING IS PROHIBITED beneath it. Fire danger does not itself impose a ban; this panel is set on its own.', story: 'The ban is its own panel: a high rating does not by itself ban fires.' },
      smoke: { label: 'Smoke detectors', heading: 'Smoke Detectors Save Lives', lede: 'A standing reminder from the fire department.' },
      water: { label: 'Water restrictions', heading: 'District of Lantzville Water Restrictions', lede: 'Four stages with a water-drop marker of their own, moved independently of the fire rating. The drawing shows stage 3; the 3D view can set any stage.', story: 'A second marker, a water drop, shows the district’s restriction stage.' }
    }
  },
  'metro-vancouver-2016': {
    short: 'Lower Seymour Conservation Reserve',
    lede: 'Five instruction columns over a continuous colour bar, with a pointer at Moderate. Metro Vancouver’s July 2016 newsletter documents it at Lower Seymour Conservation Reserve.',
    story: 'At Lower Seymour, Metro Vancouver’s board said what each class meant for visitors.',
    parts: {
      reserve: { label: 'Reserve', heading: 'LOWER SEYMOUR CONSERVATION RESERVE', lede: 'The regional agency’s band and the reserve’s name. Its symbol and metrovancouver wordmark are Metro Vancouver’s 2011 horizontal signature, from the artwork extracted from its brand book (page 22), the wordmark reversed to white on the band as photographed; the tagline is left off, as on the sign.' },
      heading: { label: 'Heading', heading: 'Fire Danger Rating', lede: 'The heading over five columns.' },
      scale: { label: 'Instructions', heading: 'What each class meant', lede: 'No Restrictions, No Restrictions, No Restrictions, Stay on Path / No Smoking, Possible Closures: the local wording of the time, not current provincial rules.', story: 'Each column says what the class means on the trails, in the reserve’s own words of 2016.' },
      bar: { label: 'Colour bar', heading: 'A gradient, not boxes', lede: 'The colours run continuously from blue to red under the columns, with a tick at each class.' }
    }
  },
  'bcfs-flame': {
    short: 'Flame header',
    lede: 'A red reporting header with a yellow flame over a separate four-box Forest Fire Danger board, photographed at McKinley Landing.',
    story: 'A Forest Service sign at McKinley Landing, in a 2017 Kelowna wildfire protection plan, puts reporting first and the rating second.',
    parts: {
      flame: { label: 'Flame', heading: 'The yellow flame', lede: 'Constructed by hand as a visual approximation of the pictured flame.' },
      report: { label: 'Reporting line', heading: 'Observe, Record, Report Wildfires', lede: 'The number to call, 1-800-663-5555, set large.' },
      service: { label: 'BC Forest Service', heading: 'BC Forest Service', lede: 'The Forest Service tree oval of Departmental Logos, outlined from its Kabel Black lettering and printed in the header’s one dark ink. A reconstruction, not an original master.', links: [TREE_OVAL_LINK] },
      heading: { label: 'Heading', heading: 'Forest Fire Danger', lede: 'The rating board is a separate board below the header.' },
      scale: { label: 'Four classes', heading: 'Low to Extreme', lede: 'Four boxes, so this sign cannot show a separate Very Low.' }
    }
  },
  'bcfs-smokey': {
    short: 'Smokey Bear header',
    lede: 'Smokey Bear and his message above a four-box rating strip, published in a 2017 thesis as a British Columbia sign.',
    story: 'A Forest Service sign beside a trail: Smokey over the rating, on dark posts with a low rail.',
    parts: {
      mascot: { label: 'Smokey Bear', heading: 'Smokey', lede: 'The drawing on the sign: Smokey with a raised paw and a shovel, signed and dated ’93 at its foot. Drawn here from a vector reconstruction of that line drawing, in one dark ink and cropped at the board’s edge as on the sign; its tree, plants and signature fall outside the board or are not on it. The photograph shows the trousers painted blue, so a flat blue sampled from it is laid under the trousers’ line work, up to the belt.' },
      message: { label: 'Message', heading: 'Only YOU Can PREVENT WILDFIRES', lede: 'The slogan as it has read since 2001, “wildfires” for “forest fires”.' },
      service: { label: 'BC Forest Service', heading: 'BC Forest Service', lede: 'BC, without points, as the photograph reads it: the line’s own letters with the points taken out, set to the photographed line’s ends and cap height. The oval reuses an interpretation of a 1960 Forest Service emblem.' },
      report: { label: 'Reporting', heading: 'Report wildfires', lede: '1-800-663-5555, and *5555 from a cell phone.' },
      heading: { label: 'Heading', heading: 'Forest Fire Danger', lede: 'Over four boxes.' },
      scale: { label: 'Four classes', heading: 'Low to Extreme', lede: 'Each box has a stud for the marker beneath its word.' }
    }
  },
  'lake-cowichan-2019': {
    short: 'Lake Cowichan proof',
    lede: 'A proposed 4 × 8 ft sign for the Lake Cowichan Fire Department, in a production proof dated 24 September 2019: five boxes beginning VERY LOW, with an exchangeable arrow.',
    story: 'A sign maker’s 2019 proof for Lake Cowichan starts its scale at VERY LOW: five classes, not four.',
    parts: {
      logos: { label: 'Three marks', heading: 'The fire department, FireSmart and prevention', lede: 'Simplified constructions: the low-resolution proof is not enough to certify their fine artwork.' },
      heading: { label: 'Heading', heading: 'FOREST FIRE DANGER RATING', lede: 'Across the top of a board 8 ft wide.' },
      message: { label: 'Campfire line', heading: 'Fully Extinguish Your Campfire!', lede: 'The one instruction the board gives in its own line.' },
      report: { label: 'Reporting', heading: 'To report a forest fire', lede: 'Call 911 or *5555 on a cell phone, or 1-800-663-5555.' },
      scale: { label: 'Five classes', heading: 'VERY LOW to EXTREME', lede: 'Five boxes, each with a peg beneath it for the arrow.' }
    }
  },
  'migration-2022': {
    short: 'Port Renfrew, Migration Design',
    lede: 'An independent community sign by Migration Design, photographed at Port Renfrew. Its main face and pointer are the designer’s own print-master paths; its campfire-ban board is a separate sign.',
    story: 'Migration Design drew this sign for communities and shared it free; at Port Renfrew it stands under a yellow campfire-ban board.',
    parts: {
      emblem: { label: 'Tree and flame', heading: 'A tree and a flame', lede: 'From the original vector artwork.' },
      heading: { label: 'Heading', heading: 'FIRE DANGER', lede: 'Over a heavy rule.' },
      report: { label: 'Reporting', heading: 'REPORT WILDFIRES CALL', lede: '*5555 (cell) or 1.800.663.5555.' },
      scale: { label: 'Four classes', heading: 'Low to Extreme', lede: 'Square cells on a black band. The pointer is bolted through the band, with a nylon-insert nut behind.', story: 'The pointer is a separate cut plate, bolted on at the drilled hole under its class.' }
    }
  },
  'firesmart-dial-2022': {
    short: 'FireSmart dial',
    lede: 'A white placard with a four-sector semicircle and a white pointer on an axle, from FireSmart BC’s 2022 explanation of the rating sign.',
    story: 'FireSmart BC explained the rating sign with a dial: one pointer, four sectors.',
    parts: {
      heading: { label: 'Heading', heading: 'Wildfire Danger Rating', lede: 'Wildfire, not forest fire.' },
      scale: { label: 'Four sectors', heading: 'Low to Extreme', lede: 'Constructed annular sectors; the colours are estimates from a shaded outdoor photograph.' }
    }
  },
  'kamloops-2023': {
    short: 'Kamloops Fire Centre',
    lede: 'A large red reporting message, WILDFIRE DANGER RATING and four cells with a marker that slides in a guide, photographed at the Kamloops Fire Centre for a July 2023 news story.',
    story: 'At the Kamloops Fire Centre the marker runs in a horizontal guide under the cells.',
    parts: {
      report: { label: 'Reporting', heading: 'Report wildfires to *5555', lede: 'Or 1 800 663-5555: the reporting line comes first, in red.' },
      heading: { label: 'Heading', heading: 'WILDFIRE DANGER RATING', lede: 'Upper case, over four cells.' },
      scale: { label: 'Four classes', heading: 'LOW to EXTREME', lede: 'Observed photographic shades. Four classes: no separate Very Low.' }
    }
  },
  'golden-ears-2024': {
    short: 'Golden Ears',
    lede: 'A four-box FOREST FIRE DANGER board, photographed at Golden Ears Park on 12 July 2024 with a FIRE CLOSURE / NO CAMPFIRES board hung beneath it on chains.',
    story: 'At Golden Ears in July 2024 the board stood at Extreme, with a closure board hung under it.',
    parts: {
      heading: { label: 'Heading', heading: 'FOREST FIRE DANGER', lede: 'Over four equal boxes.' },
      scale: { label: 'Four classes', heading: 'Low to Extreme', lede: 'The photograph crops most of LOW; its width and lettering are reconstructed from the repeated grid.' }
    },
    closure: 'The FIRE CLOSURE / NO CAMPFIRES board hangs on chains below the rating and does not follow the marker. It is in the 3D view; part of it is outside the photograph, and its lower line is placed by an earlier record. A closure board does not itself say the whole park is closed.'
  },
  'vernon-2025': {
    short: 'Vernon roadside dial',
    lede: 'A municipal roadside sign: a four-sector semicircle with curved labels and a white needle, photographed at Moderate on 5 June 2025.',
    story: 'Vernon’s roadside sign turns a needle on an axle over four sectors.',
    parts: {
      heading: { label: 'Heading', heading: 'FIRE HAZARD RATING', lede: 'Hazard, as the 1960s boards had it.' },
      scale: { label: 'Four sectors', heading: 'Low to Extreme', lede: 'Curved labels around the arc. The numbering Vernon uses is its own and is not the provincial danger class scale.' },
      footer: { label: 'Footer', heading: 'Vernon Fire Rescue and the City of Vernon', lede: 'Their marks and www.vernon.ca. The logos are simplified approximations, not masters.' }
    }
  }
}

const MARKER_TEXT = {
  reposition: (fastener) => `The marker is a separate plate. To change the rating it is released, lifted clear of its seat, moved along the row and reseated; its fastening is ${fastener === 'rear' ? 'behind the board, out of sight' : 'on the face'}. The fastening is a model assumption.`,
  bolted: () => 'The pointer is bolted through a drilled hole under each class, with a washer and a nylon-insert nut behind. The ten hole centres come from the original’s nonprinting drill layer.',
  pivot: () => 'The pointer turns on a central axle between two stops. To change the rating it is unclamped, turned and clamped again. The axle’s hardware is a model assumption.',
  slider: () => 'The marker runs on a captive carriage in a horizontal guide: unclamped, slid and clamped again, never lifted off.'
}

const sourceOf = (record) => ({ label: `${record.issuer}, ${record.dateLabel.toLowerCase().startsWith('published') ? record.dateLabel.toLowerCase() : record.dateLabel}`, href: record.sourceUrl })

/** A sign's completed installation spec, for the 3D view. */
export const fireDangerSpec = (id) => {
  const record = RECORDS[id]
  return installationSpec(CONFIG_BY_ID[id], { labels: record.labels, viewBox: record.viewBox.join(' ') })
}

function signData (id) {
  const record = RECORDS[id]
  const text = SIGNS_TEXT[id]
  const config = CONFIG_BY_ID[id]
  const view = { x: record.viewBox[0], y: record.viewBox[1], w: record.viewBox[2], h: record.viewBox[3] }
  const source = sourceOf(record)
  const levels = record.labels
  const drawn = levels.find(({ id: level }) => level === record.defaultLevel)
  const facts = [
    ['Evidence', record.dateLabel],
    ['Issued by', record.issuer],
    ['Classes', `${levels.length}: ${levels.map(({ label }) => label).join(', ')}`],
    ['Marker', MECHANISMS[config.mechanism]],
    ['Drawn at', drawn.label],
    ['Reconstruction', CONFIDENCE[record.confidence] ?? record.confidence],
    ...(record.alsoSeen ? [['Also photographed', `${record.alsoSeen.title}, ${record.alsoSeen.dateLabel}: ${record.alsoSeen.labels.map(({ label }) => label.toUpperCase()).join(', ')}`]] : [])
  ]
  const overview = {
    label: 'Whole sign',
    box: view,
    pad: 0.05,
    panel: {
      eyebrow: `Fire danger rating sign · ${record.dateLabel}`,
      heading: record.title,
      lede: text.lede,
      blocks: [
        record.summary,
        ...(config.concept ? ['The 3D view stands it on posts as a concept: the source shows the face, not how it was put up.'] : []),
        ...(text.closure ? [text.closure] : []),
        { facts },
        { h: 'What is reconstructed' },
        ...record.limitations,
        { note: `${installationSpec(config, { labels: levels, viewBox: record.viewBox.join(' ') }).scaleNote} Dates are the evidence’s: they say when the sign was seen, not when it was made or put up.` },
        ...(id === 'migration-2022' ? [{ note: '© 2021 Migration Design: shared free; the design is not to be sold. The designer’s editable-version notes and printer specification are kept with the source files.' }] : []),
        { links: [FIRE_DAY_LINK, ...(id === 'golden-ears-2024' ? [CLOSURE_LINK] : [])] },
        { sources: [source, ...(record.alsoSeen ? [sourceOf(record.alsoSeen)] : [])] }
      ]
    },
    story: [text.story]
  }
  const parts = { overview }
  for (const [partId, { box }] of Object.entries(record.parts)) {
    const written = text.parts[partId]
    if (partId === 'marker') {
      parts.marker = {
        label: 'Marker',
        box,
        pad: 0.12,
        layer: '[data-part="marker"]',
        panel: {
          eyebrow: text.short,
          heading: `The marker: ${MECHANISMS[config.mechanism].toLowerCase()}`,
          lede: MARKER_TEXT[config.mechanism](installationSpec(config, { labels: levels, viewBox: record.viewBox.join(' ') }).markerFastener),
          blocks: [
            `Choose a rating in the top bar to move it. The drawing shows it at ${drawn.label}, as the source does; in 3D it moves as the mechanism would.`,
            { sources: [source] }
          ]
        },
        story: ['Change the rating in the top bar: the marker is released, moved to the new class and secured again.']
      }
      continue
    }
    if (!written) throw new Error(`${id}: no words for the part ${partId}`)
    parts[partId] = {
      label: written.label,
      box,
      pad: 0.08,
      layer: `[data-part="${partId}"]`,
      panel: {
        eyebrow: text.short,
        heading: written.heading,
        lede: written.lede,
        blocks: [
          ...(partId === 'scale' ? [{ palette: levels.map(({ label, color }) => ({ name: label, value: color })) }] : []),
          ...(written.links ? [{ links: written.links }] : []),
          { sources: [source] }
        ]
      },
      ...(written.story ? { story: [written.story] } : partId === 'scale' ? { story: [`${levels.length} classes: ${levels.map(({ label }) => label).join(', ')}.`] } : {})
    }
  }
  const order = ['overview', ...Object.keys(record.parts)]
  return {
    id,
    order,
    regions: order.filter((part) => part !== 'overview'),
    parts,
    spotlight: { keep: record.keep },
    variations: {
      label: 'Rating',
      toolbar: true,
      defaultId: record.defaultLevel,
      options: levels.map(({ id: level, label }) => ({
        id: level,
        label: level === record.defaultLevel ? `${label} (as found)` : label,
        show: `[data-at="${level}"]`
      }))
    }
  }
}

export const FIRE_DANGER_SIGNS = Object.fromEntries(FIRE_DANGER_IDS.map((id) => [id, signData(id)]))

/** The catalogue's entries: the evidence's date as `when`, and the drawing's frame. */
export const FIRE_DANGER_CARDS = Object.fromEntries(FIRE_DANGER_IDS.map((id) => {
  const record = RECORDS[id]
  const [x, y, w, h] = record.viewBox
  return [id, { id, series: 'fire-danger', title: record.title, short: SIGNS_TEXT[id].short, when: record.dateLabel, view: { x, y, w, h }, page: { w: w / 100, h: h / 100 } }]
}))

/** What the reference overlay says about its registration. */
export const fireDangerReferenceCaption = (id) => RECORDS[id].overlayNote

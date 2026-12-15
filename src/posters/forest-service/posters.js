// The Forest Service posters and badges: their parts, where each sits in its drawing, and what the
// panel says about it. Data only — the drawings are attached in ./index.js — so the boxes can be
// checked without a browser.
//
// Boxes are in each drawing's own units, measured from its named layers. A part with `hit: 'shape'`
// is found by the ink of its `layer` rather than by its box, for badges whose parts overlap. With
// `hit: 'letters'` it is lettering, found by its ink and the gaps between its letters, so the pointer
// moving along a line does not drop through to the part behind; `gap` widens the edge that closes
// them, for widely spaced capitals (see ../stage/useHotspots.js).
//
// Panels are blocks: a string is a paragraph, and { h }, { facts }, { note }, { palette } and
// { links } are what they say. A link's `to` is a place on the site (see site/navigation.jsx). What a
// piece is connected to (its issuer, marks, related objects) is not in its panels: that is the
// registry, ../connections.js, which the overview lists.
//
// A poster may offer `variations`: named recolourings of the drawing, the first being the drawing as
// it is. Each other one swaps colours ([from, to] pairs) on the stage and in the export, and says
// plainly what it is.

import { ASHTRAY_PANEL } from './ashtray.js'
import { FIRE_NOTICE_PANEL } from './fire-notice.js'
import { FIREFINGER } from './firefinger.js'
import { PAUL_BUNYAN_PANEL, HOLD_THAT_MATCH_PANEL } from './newspaper-notices.js'
import { POSTERS } from '../catalogue.js'
import { withStories } from '../stories.js'

// ── Shared context ──────────────────────────────────────────────────────────────────────────────

const EMBLEM_LINK = {
  label: 'The evergreen emblem',
  note: 'Departmental Logos · Forests: its colourways, history and the other posters it is on',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-emblem' }
}
const EMBLEM_PATCH_LINK = {
  label: 'The same emblem on a cloth patch',
  note: 'Patches · S48-O01: the evergreen emblem as a cloth square',
  to: { view: 'patches', patch: 'S48-O01' }
}
const OVALS_LINK = {
  label: 'The Forest Service’s later marks',
  note: 'Departmental Logos · Forests: the tree oval and the wildlife ovals',
  to: { view: 'internal', internal: 'forests' }
}
const DEPARTMENT_LINK = {
  label: 'Department of Lands, Forests and Water Resources',
  note: 'Government · 1970: the department the Forest Service sat in from 1962 to 1975',
  to: { view: 'government', year: 1970, node: 'department-of-lands-forests-and-water-resources-1962' }
}
const MINISTRY_OF_FORESTS_LINK = {
  label: 'Ministry of Forests',
  note: 'Government · 1979: the ministry the service became part of',
  to: { view: 'government', year: 1979, node: 'ministry-of-forests-1976' }
}
const poster = (id, part, note) => ({
  label: POSTERS[id].title,
  note,
  to: { view: 'posters', poster: id, part }
})

const PROTECTION_BULLETIN = {
  label: 'BC Forest Service, Protection Bulletin No. 3 (1960), p. 5, “New Protection Decals”',
  href: 'https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21448#page=5'
}

const TIMELINE_SOURCE = {
  label: 'BC Forest Service Centenary Society, BC Forest Service timeline',
  href: 'https://bcfs100.for.gov.bc.ca/bscripts/timeline.asp'
}

const box = (id) => POSTERS[id].view

// ── DON’T DROP IT! ──────────────────────────────────────────────────────────────────────────────

export const DONT_DROP_IT = {
  id: 'dont-drop-it',
  spotlight: { keep: ['field', 'borders'] },
  regions: ['lettering', 'cigarette', 'credit'],
  parts: {
    overview: {
      label: 'Whole badge',
      box: box('dont-drop-it'),
      pad: 0.07,
      panel: {
        eyebrow: 'B. C. Forest Service · fire-prevention badge',
        heading: 'Three words and a cigarette',
        lede: 'A roundel of dark forest green with a cream double border. DON’T DROP IT! runs downhill across it, a lit cigarette lies through the words, and the service signs it along the lower rim.',
        blocks: [
          'The badge makes one cause of forest fire its whole message: a cigarette, still burning, dropped. There is no picture of a forest and no fire; the smoke curling off both ends is enough.',
          { facts: [
            ['Issued by', 'B. C. Forest Service, from the credit on the badge'],
            ['Date', 'not established'],
            ['Rebuilt from', 'one supplied photograph'],
            ['Drawing', '1254 × 1254 units, six named layers, all lettering outlined']
          ] },
          { palette: [
            { name: 'Forest green', value: '#003E2D' },
            { name: 'Main cream', value: '#F8E3BB' },
            { name: 'Footer ivory', value: '#F1F0DE' }
          ] },
          { note: 'The colours were chosen from the photograph, not taken from a verified ink specification. Its texture, irregular edge and ash speckle were cleaned up rather than copied.' },
          'The same instruction could be given many ways. Beside the dice of Don’t gamble with FIRE and the bargain of REWARD, this is the bluntest: name the act, and show the object.'
        ]
      }
    },
    lettering: {
      label: 'Lettering',
      hint: 'three words, tilted 21 degrees',
      box: { x: 126, y: 157, w: 936, h: 921 },
      pad: 0.06,
      layer: '#main-lettering',
      hit: 'letters',
      panel: {
        eyebrow: 'The lettering',
        heading: 'DON’T DROP IT!',
        em: 'drawn, not set',
        lede: 'Each word is its own group, turned 21 degrees anticlockwise about its own centre, so the three step down the badge parallel to the cigarette.',
        blocks: [
          'The letters are hand-authored straight and cubic-Bézier paths, fitted to the photograph for proportion and optical alignment rather than traced from it. Their counters (the holes in D, O, R and P) are openings in compound paths, not green patches laid on top, so the field shows through them in any colour.',
          'The exclamation mark is drawn on its own, larger and steeper than the words, as the badge has it.',
          { facts: [
            ['Groups', 'word-dont, word-drop, word-it, exclamation'],
            ['Rotation', '−21° each'],
            ['Fill', '#F8E3BB, even-odd'],
            ['Typeface', 'none: custom display letters']
          ] }
        ]
      }
    },
    cigarette: {
      label: 'Cigarette',
      hint: 'and the smoke from both ends',
      box: { x: 123, y: 115, w: 888, h: 783 },
      pad: 0.06,
      layer: '#cigarette, #smoke',
      hit: 'shape',
      panel: {
        eyebrow: 'The picture',
        heading: 'A cigarette, lit',
        em: 'and smoke from both ends',
        lede: 'The wrapper is a single long band laid diagonally from lower left to upper right, with a cut end at one tip and a burning ash end at the other.',
        blocks: [
          'Two smooth stroked Bézier paths make the upper smoke, looping over DON’T; a filled flourish curls under the D. Both are cream on the green, the only lines on the badge that are not lettering.',
          { facts: [
            ['Layers', 'cigarette (wrapper, cut end, ash end), smoke'],
            ['Upper smoke', 'two stroked paths, 12.6 units wide'],
            ['Simplified', 'the smallest ash flecks, deliberately']
          ] }
        ]
      }
    },
    credit: {
      label: 'Credit',
      hint: '“B. C. Forest Service”, on the rim',
      box: { x: 241, y: 957, w: 564, h: 195 },
      pad: 0.25,
      layer: '#credit',
      panel: {
        eyebrow: 'The credit',
        heading: 'B. C. Forest Service',
        em: 'on a curve',
        lede: 'Seventeen glyphs set one by one along the inside of the lower border, in an ivory slightly cooler than the cream above them.',
        blocks: [
          'The original’s typeface has not been identified. The credit is re-typeset with outlines of Lato Heavy as a close substitute, each letter placed optically on the arc rather than at even spacing.',
          'The badge names the service, not a department: through these decades the Forest Service was a branch of a larger department, and it kept its own name and its own marks.',
          { facts: [
            ['Glyphs', '17, individually positioned'],
            ['Substitute face', 'Lato Heavy (800), outlined'],
            ['Colour', '#F1F0DE']
          ] },
          { h: 'Where the service sat' },
          { links: [DEPARTMENT_LINK, MINISTRY_OF_FORESTS_LINK, OVALS_LINK] },
          { sources: [TIMELINE_SOURCE] }
        ]
      }
    }
  },
  order: ['overview', 'lettering', 'cigarette', 'credit']
}

// ── Don’t gamble with FIRE ──────────────────────────────────────────────────────────────────────

export const DONT_GAMBLE = {
  id: 'dont-gamble-with-fire',
  spotlight: { keep: ['field'] },
  variations: {
    label: 'Colour',
    options: [
      { id: 'green', label: 'Forest green', note: 'The badge’s colour, as drawn: #003E2D.' },
      {
        id: 'as-photographed',
        label: 'As photographed',
        note: 'The blue of the supplied photograph, #01375D: the camera’s colour or sun fading, not a printing of the badge.',
        changed: 'in the photograph’s blue cast',
        swap: [['#003E2D', '#01375D']]
      }
    ]
  },
  regions: ['headline', 'dice', 'fire', 'caption'],
  parts: {
    overview: {
      label: 'Whole decal',
      box: box('dont-gamble-with-fire'),
      pad: 0.07,
      panel: {
        eyebrow: 'B. C. Forest Service · fire-prevention decal',
        heading: 'Don’t gamble with FIRE',
        lede: 'A pair of thrown dice between a rounded “don’t gamble!” and a block “FIRE”, with the service’s name down the left side of the rim.',
        blocks: [
          'The joke is in the type: “don’t gamble!” is soft and lowercase, almost cheerful; “FIRE” is square capitals, and “with” is laid over the dice to tie the two together.',
          { facts: [
            ['Issued by', 'B. C. Forest Service, from the caption'],
            ['Date', '1960. Protection Bulletin No. 3 pictures the design and announces its availability.'],
            ['Rebuilt from', 'one supplied photograph'],
            ['Drawing', '1233 × 1233 units; 43 paths, 10 circles, 12 ellipses']
          ] },
          { palette: [
            { name: 'Forest green', value: '#003E2D' },
            { name: 'Warm cream', value: '#F1D8AC' }
          ] },
          { note: 'Drawn in forest green, the green of DON’T DROP IT!. The one supplied photograph shows the badge a deep blue (#01375D); that is the photograph, not the badge: a colour cast from the camera, or a print faded by the sun. “As photographed” below shows that blue for comparison only.' },
          { sources: [PROTECTION_BULLETIN] }
        ]
      }
    },
    headline: {
      label: 'Headline',
      hint: '“don’t gamble!”',
      box: { x: 236, y: 79, w: 794, h: 378 },
      pad: 0.08,
      layer: '#headline',
      hit: 'letters',
      panel: {
        eyebrow: 'The headline',
        heading: 'don’t gamble!',
        em: 'in a soft, heavy lowercase',
        lede: 'Two lines of rounded display letters, each one drawn as its own shape from straight segments and Bézier curves. No font, and no automatic tracing.',
        blocks: [
          'The exclamation mark leans out to the right past the edge of the line, as on the badge. Each main letter is a separate, editable shape, so spacing can be adjusted letter by letter.',
          { facts: [
            ['Groups', 'word-dont, word-gamble'],
            ['Fill', '#F1D8AC, even-odd'],
            ['Typeface', 'none: custom display letters']
          ] }
        ]
      }
    },
    dice: {
      label: 'Dice',
      hint: 'two dice, faces and pips',
      box: { x: 242, y: 424, w: 670, h: 485 },
      pad: 0.08,
      layer: '#dice',
      hit: 'shape',
      panel: {
        eyebrow: 'The picture',
        heading: 'Two dice',
        em: 'mid-roll',
        lede: 'A rear die and a foreground die, each built from separate face shapes with elliptical pips, so they read as cubes turned in space rather than flat squares.',
        blocks: [
          'The rear die shows one, five and four; the foreground die one, three and two. Every pip is its own circle or ellipse, foreshortened with the face it sits on.',
          { facts: [
            ['Rear die', 'pips 1 / 5 / 4'],
            ['Foreground die', 'pips 1 / 3 / 2'],
            ['Outline', '3.4 units, in the field colour']
          ] }
        ]
      }
    },
    fire: {
      label: 'with FIRE',
      hint: 'the knockout and the block capitals',
      box: { x: 385, y: 719, w: 559, h: 374 },
      pad: 0.1,
      layer: '#word-with, #word-fire',
      hit: 'letters',
      panel: {
        eyebrow: 'The punchline',
        heading: 'with FIRE',
        lede: '“with” sits over the corner of the foreground die, outlined in the field colour so it cuts cleanly across it. “FIRE” closes the badge in heavy square capitals.',
        blocks: [
          'The outline on “with” is painted under its fill, so the letters keep their full width and the die stops short of them on every side.',
          { facts: [
            ['“with”', 'cream with a 3.8-unit knockout stroke'],
            ['“FIRE”', 'four custom outlined capitals']
          ] }
        ]
      }
    },
    caption: {
      label: 'Caption',
      hint: '“B. C. Forest Service”, down the rim',
      box: { x: 80, y: 454, w: 215, h: 580 },
      pad: 0.12,
      layer: '#forest-service-caption',
      panel: {
        eyebrow: 'The caption',
        heading: 'B. C. Forest Service',
        em: 'down the left side',
        lede: 'Where DON’T DROP IT! puts the service along the bottom, this badge runs it down the left of the rim, reading downwards.',
        blocks: [
          'The caption is individually placed, outlined glyphs of DejaVu Sans Bold (a substitute, not an identification of the historical face), with each full stop a separate circle.',
          { facts: [
            ['Glyphs', 'individually rotated along the arc'],
            ['Substitute face', 'DejaVu Sans Bold, outlined']
          ] },
          { h: 'Where the service sat' },
          { links: [DEPARTMENT_LINK, MINISTRY_OF_FORESTS_LINK, OVALS_LINK] },
          { sources: [TIMELINE_SOURCE] }
        ]
      }
    }
  },
  order: ['overview', 'headline', 'dice', 'fire', 'caption']
}

// ── REWARD — A Living Forest ────────────────────────────────────────────────────────────────────

const EMBLEM_PANEL = (others) => ({
  eyebrow: 'The emblem',
  heading: 'The evergreen emblem',
  em: 'undated',
  lede: 'A rounded green badge holding a white silhouette of British Columbia, its three largest islands, and a dark evergreen standing over the mainland’s eastern edge.',
  blocks: [
    'This was the Forest Service’s mark before the oval designs. It is the same drawing on every poster in this series: one vector reconstruction, shared, rather than a fresh copy for each.',
    'It does not yet date the poster. The working assumption is that the oval designs replaced this emblem in about 1973, which would put the poster before then; no source in this collection confirms that date, or says when the emblem was introduced. Until one does, the poster is undated.',
    'The same mark was also made in cloth: the patch collection has it as a square patch, S48-O01. That shows the emblem in use beyond print; it does not show that the patch and the posters were issued together.',
    { facts: [
      ['Badge', '#278F38'],
      ['Map and islands', '#FFFFFF'],
      ['Evergreen', '#00240B'],
      ['Drawing', 'badge, mainland, three islands, crown and trunk']
    ] },
    { h: 'See it as a logo' },
    { links: [EMBLEM_LINK, ...others, EMBLEM_PATCH_LINK, OVALS_LINK] }
  ]
})

export const REWARD = {
  id: 'reward-living-forest',
  spotlight: { keep: ['paper'] },
  regions: ['illustration', 'headline', 'bird', 'bear', 'message', 'service', 'emblem'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: box('reward-living-forest'),
      pad: 0.03,
      panel: {
        eyebrow: 'British Columbia Forest Service · campfire poster',
        heading: 'REWARD',
        em: 'a living forest',
        lede: 'It reads like a wanted poster, and the reward is the forest itself: a bird and a bear under blue boughs, for anyone who observes the campfire regulations.',
        blocks: [
          'The Forest Service turns a rule into something worth protecting. The animals are the argument: they make the benefit of a careful campfire visible, where the fire badges show only the danger.',
          'Navy lettering on warm paper, with the illustration in flat blues, yellows and lime inside an open rectangular frame that the bear’s paw and the boughs break out of.',
          { facts: [
            ['Issued by', 'British Columbia Forest Service'],
            ['Date', 'not established; “before about 1973” is a working hypothesis from the emblem'],
            ['Rebuilt from', 'two supplied photographs of the print'],
            ['Drawing', '348 paths, no images; 297 × 417.7 mm']
          ] },
          { note: 'An interpretive reconstruction: paper damage, uneven light and print noise were left out, and fine feather, bark and face details are simplified. The bird’s tail and the bear’s eyes, mask, nose and muzzle were redrawn against two small photographs of the print (213 × 292 and 308 × 445 pixels); those support the tail’s segmented rhythm and a more compact face, not the exact edge of each feather or the small planes of the nose. The emblem is the shared emblem drawing in its full colours; the photographed print shows it in a lighter lime.' },
          { figure: 'reward-comparison', alt: 'A proof sheet: the bird’s tail and the bear’s face, each shown in two enlarged photographs of the print, in the earlier drawing, in a first revision and in the drawing as it is now', caption: 'The comparison the tail and face were redrawn from. Both photographs are enlarged from very small pictures and aligned by the illustration’s frame, so they settle broad shapes and placement only. The last column is the drawing shown here.' }
        ]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'REWARD ✱ A LIVING FOREST.',
      box: { x: 139, y: 132, w: 815, h: 239 },
      pad: 0.08,
      layer: '#reward-title, #asterisk, #living-forest',
      panel: {
        eyebrow: 'The headline',
        heading: 'REWARD',
        em: '✱ A LIVING FOREST.',
        lede: 'REWARD is custom-drawn, in heavy bracketed capitals; the line under it is a fitted sans, and a six-point asterisk ties the two together like a footnote.',
        blocks: [
          'The asterisk is the poster’s whole argument in one mark: the reward is qualified, and the qualification is the forest.',
          { facts: [
            ['REWARD', 'custom letters, outlined'],
            ['Second line', 'a fitted, slightly emboldened sans substitute'],
            ['Asterisk', 'six points, drawn'],
            ['Ink', 'navy #00264F']
          ] }
        ]
      }
    },
    illustration: {
      label: 'Illustration',
      hint: 'frame, boughs, trunk and ferns',
      box: { x: 200, y: 410, w: 631, h: 596 },
      pad: 0.05,
      layer: '#forest-illustration',
      panel: {
        eyebrow: 'The illustration',
        heading: 'Under the boughs',
        lede: 'An open navy frame holds a single trunk with blue boughs fanning off it, lime ferns along the bottom, and the two animals.',
        blocks: [
          'Everything is flat colour: separate panels for the plumage and foliage, designed bark ribbons clipped to the trunk, and needles clipped to each blade of bough. A few bough facets use partial opacity; there are no gradients.',
          { facts: [
            ['Layers', 'frame, boughs, trunk, bird, bear, foliage, paw'],
            ['Paths', '266 in the illustration alone'],
            ['Method', 'hand-authored Bézier curves; no tracing']
          ] }
        ]
      }
    },
    bird: {
      label: 'Bird',
      hint: 'body, plumage, eye, beak and feet',
      box: { x: 200, y: 410, w: 356, h: 342 },
      pad: 0.08,
      layer: '#bird',
      panel: {
        eyebrow: 'The bird',
        heading: 'A bird on the bough',
        lede: 'Blue, with an orange head, a yellow breast, lime shoulder markings and orange feet, perched on the upper left bough and looking out of the frame.',
        blocks: [
          'Its feathers are separate inlaid panels (tail, wing and shoulder), so each colour is its own shape rather than a stroke over a fill. The eye is geometric: concentric circles.',
          { facts: [
            ['Groups', 'tail feathers, feet, shoulder markings, wing panels, eye'],
            ['Tail', '15 short, capped panels in staggered groups; the count is the drawing’s, not a claim about the print'],
            ['Simplified', 'the finest feather detail']
          ] }
        ]
      }
    },
    bear: {
      label: 'Bear',
      hint: 'head, mask, muzzle and paw',
      box: { x: 532, y: 688, w: 245, h: 318 },
      pad: 0.08,
      layer: '#bear, #bear-foreleg',
      panel: {
        eyebrow: 'The bear',
        heading: 'A bear in the ferns',
        lede: 'A round yellow bear with a brown eye mask, peering out from behind the ferns with one paw over the bottom of the frame.',
        blocks: [
          'The foreleg is a layer of its own, drawn last, so the paw sits in front of the foliage and the frame: the one place the illustration steps out of its box.',
          { facts: [
            ['Layers', 'bear (head, mask, muzzle), foreleg and paw'],
            ['Order', 'paw above the foreground foliage'],
            ['Face', 'eyes, mask, nose and muzzle fitted together to the photographs; the pale spot on the bridge of the nose is the least certain detail']
          ] }
        ]
      }
    },
    message: {
      label: 'Message',
      hint: 'OBSERVE CAMPFIRE REGULATIONS',
      box: { x: 152, y: 1042, w: 786, h: 165 },
      pad: 0.1,
      layer: '#observe-campfire, #regulations',
      panel: {
        eyebrow: 'The message',
        heading: 'OBSERVE CAMPFIRE REGULATIONS',
        lede: 'The instruction the reward is for, in two centred lines of condensed bold capitals.',
        blocks: [
          'The supporting lettering is a fitted, slightly emboldened sans-serif substitute converted to glyph paths; the original typeface has not been identified. A live-text version of the drawing keeps these lines editable in Nimbus Sans Bold.',
          { facts: [
            ['Lines', '2, centred'],
            ['Ink', 'navy #00264F'],
            ['Substitute face', 'Nimbus Sans Bold, outlined']
          ] }
        ]
      }
    },
    service: {
      label: 'Service name',
      hint: 'BRITISH COLUMBIA FOREST SERVICE',
      box: { x: 141, y: 1270, w: 650, h: 36 },
      pad: 0.3,
      layer: '#forest-service-name',
      panel: {
        eyebrow: 'The signature',
        heading: 'British Columbia Forest Service',
        lede: 'The poster is signed by the service, set in full on one line beside its emblem.',
        blocks: [
          'The Forest Service was a branch within a provincial department rather than a ministry of its own: the Department of Lands, Forests and Water Resources from 1962 to 1975, then a Department of Forests. The Ministry of Forests Act came into force on 1 January 1979. Which of those years this poster belongs to is not established.',
          { h: 'Where the service sat' },
          { links: [DEPARTMENT_LINK, MINISTRY_OF_FORESTS_LINK] },
          { sources: [TIMELINE_SOURCE] }
        ]
      }
    },
    emblem: {
      label: 'Emblem',
      hint: 'the evergreen emblem, undated',
      box: { x: 831, y: 1221, w: 112, h: 113 },
      pad: 0.5,
      layer: '#forest-service-emblem',
      panel: EMBLEM_PANEL([poster('enjoy-protect-forests', 'emblem', 'The same emblem on the sign')])
    }
  },
  order: ['overview', 'headline', 'illustration', 'bird', 'bear', 'message', 'service', 'emblem']
}

// ── Enjoy & Protect our Forests ─────────────────────────────────────────────────────────────────

export const ENJOY_PROTECT = {
  id: 'enjoy-protect-forests',
  spotlight: { keep: ['sign-background'] },
  regions: ['tree', 'character', 'headline', 'service', 'emblem'],
  parts: {
    overview: {
      label: 'Whole sign',
      box: box('enjoy-protect-forests'),
      pad: 0.03,
      panel: {
        eyebrow: 'British Columbia Forest Service · sign',
        heading: 'Enjoy & Protect our Forests',
        lede: 'A rounded cream panel in a tan border: a smiling evergreen with its branch around a red-hatted figure, red flowers at their feet, and the service’s name and emblem along the bottom.',
        blocks: [
          'Where REWARD bargains, this one simply asks: two verbs, the friendlier one first. The tree’s branch around the figure’s shoulders makes the invitation literal: enjoy the forest, and look after it. Neither the tree nor the figure is named on the sign, and neither is named here.',
          { facts: [
            ['Issued by', 'British Columbia Forest Service'],
            ['Date', 'not established; “before about 1973” is a working hypothesis from the emblem'],
            ['Rebuilt from', 'one supplied photograph'],
            ['Drawing', '1122 × 1402 units; 78 paths, six named layers']
          ] },
          { note: 'A visual remake: the source texture, irregular edge and shading are replaced by flat colour and smooth curves. The face, the small map and the lettering are reconstructed approximations.' }
        ]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'Enjoy & Protect our Forests',
      box: { x: 105, y: 109, w: 914, h: 87 },
      pad: 0.1,
      layer: '#reconstructed-headline',
      panel: {
        eyebrow: 'The headline',
        heading: 'Enjoy & Protect our Forests',
        lede: 'One line of tight, condensed bold lettering across the top of the panel, in mixed case, unusually soft for a government sign.',
        blocks: [
          'The headline uses custom, reconstructed letter shapes rather than a font. A live-text version sets it in Roboto Condensed Bold as a substitute; that is a stand-in, not an identification of the historical lettering.',
          { facts: [
            ['Letters', 'custom, outlined'],
            ['Live-text stand-in', 'Roboto Condensed Bold']
          ] }
        ]
      }
    },
    tree: {
      label: 'Smiling evergreen',
      hint: 'a tree with a face',
      box: { x: 239, y: 197, w: 701, h: 1023 },
      pad: 0.04,
      layer: '#smiling-tree',
      panel: {
        eyebrow: 'The tree',
        heading: 'A smiling evergreen',
        lede: 'A tall green conifer of stacked, swept-back tiers on a black trunk, with two round eyes and a wide smile set into its crown.',
        blocks: [
          'Its lowest branch reaches down and around the figure’s shoulders. That branch belongs to the figure’s layer, not the tree’s, so it can pass in front of the red shirt.',
          { facts: [
            ['Layers', 'crown, trunk, face'],
            ['Colours', 'flat green on a black trunk']
          ] }
        ]
      }
    },
    character: {
      label: 'Figure and flowers',
      hint: 'the red-hatted figure',
      box: { x: 172, y: 792, w: 606, h: 429 },
      pad: 0.06,
      layer: '#forest-character, #flowers',
      panel: {
        eyebrow: 'The figure',
        heading: 'Arms out, in a red hat',
        lede: 'A cartoon figure in a red hat and shirt, black trousers and cream boots, arms flung wide, beside the tree, with a clump of red flowers between them.',
        blocks: [
          'The cream face, hands and boots are solid shapes, not holes, so the drawing can sit on any background without the panel showing through them.',
          { facts: [
            ['Groups', 'feet, trousers, hands, hat and shirt; flowers'],
            ['Overlap', 'the tree’s branch is drawn in this layer']
          ] }
        ]
      }
    },
    service: {
      label: 'Service name',
      hint: 'BRITISH COLUMBIA FOREST SERVICE',
      box: { x: 140, y: 1275, w: 704, h: 31 },
      pad: 0.3,
      layer: '#service-name',
      panel: {
        eyebrow: 'The signature',
        heading: 'British Columbia Forest Service',
        lede: 'The service’s name along the foot of the panel in plain capitals, lighter than the headline.',
        blocks: [
          'It is outlined substitute lettering (Roboto Condensed Regular in the live-text version). As on REWARD, the name is the service’s, not a department’s.',
          { h: 'Where the service sat' },
          { links: [DEPARTMENT_LINK, MINISTRY_OF_FORESTS_LINK] },
          { sources: [TIMELINE_SOURCE] }
        ]
      }
    },
    emblem: {
      label: 'Emblem',
      hint: 'the evergreen emblem, undated',
      box: { x: 896, y: 1171, w: 130, h: 131 },
      pad: 0.5,
      layer: '#forest-service-emblem',
      panel: EMBLEM_PANEL([poster('reward-living-forest', 'emblem', 'The same emblem on the campfire poster')])
    }
  },
  order: ['overview', 'headline', 'tree', 'character', 'service', 'emblem']
}

// ── Be Careful: Prevent Forest Fires (1960 decal) ─────────────────────────────────────────────

const LANDS_AND_FORESTS_1960_LINK = {
  label: 'Department of Lands and Forests',
  note: 'Government · 1960: the department the Forest Service sat in from 1945 to 1962',
  to: { view: 'government', year: 1960, node: 'department-of-lands-and-forests-1945' }
}
const LOOKOUT_LINK = {
  label: 'LOOKOUT',
  note: 'Signs · the Forest Service’s fire-protection sign',
  to: { view: 'signs', sign: 'lookout' }
}
export const BE_CAREFUL = {
  id: 'be-careful',
  spotlight: { keep: ['bcc-paper-edge', 'bcc-forest-flame-silhouette'] },
  variations: {
    label: 'Artwork edition',
    options: [
      {
        id: 'colour', label: 'Colour reconstruction',
        note: 'The lettering, outline and four colours follow the supplied window decal scan.'
      },
      {
        id: 'bulletin', label: 'Bulletin monochrome',
        changed: 'as illustrated in the 1960 bulletin',
        loadSvg: () => import('./be-careful-bulletin.svg?raw').then(({ default: svg }) => svg),
        note: 'The grey-green and white artwork follows the illustration in the 1960 bulletin.'
      }
    ]
  },
  regions: ['forest', 'initials', 'careful', 'slogan', 'signature'],
  parts: {
    overview: {
      label: 'Whole decal',
      box: box('be-careful'),
      pad: 0.05,
      panel: {
        eyebrow: 'BC Forest Service · fire-prevention decal',
        heading: 'Be Careful',
        em: 'Prevent Forest Fires',
        lede: 'A row of conifers turns into flames, and a large B and C stand for the province and for Be Careful at once.',
        blocks: [
          { facts: [
            ['Issued by', 'BC Forest Service, from the signature'],
            ['Date', '1960: the same design is pictured in Protection Bulletin No. 3 (1960), p. 5'],
            ['Made for', 'vehicle windows and hard hats, as the bulletin describes it'],
            ['Rebuilt from', 'window decal scan 479 and the 1960 bulletin illustration'],
            ['Drawing', 'Editable vector artwork with outlined lettering']
          ] },
          { palette: [
            { name: 'Forest green', value: '#173F2A' },
            { name: 'Vermilion', value: '#CF1A19' },
            { name: 'Cream lettering', value: '#F2DAAB' },
            { name: 'Warm paper edge', value: '#EAC488' }
          ] },
          { figure: 'colour-review', alt: 'Colour scan and before-and-after 50 percent overlays, with enlarged views of the slogan and signature', caption: 'The revised colour artwork follows the scan’s narrower slogan, punctuated signature, green ink boundary and paper edge.' },
          { note: 'The palette reflects this scan’s aged print and capture conditions. The original ink specifications and printed size are unknown.' },
          { sources: [PROTECTION_BULLETIN, { label: 'Window decal 479, supplied colour scan' }, { label: 'Colour overlay measurements', href: 'https://github.com/ahzs645/PofBC/blob/main/artwork/posters/be-careful/colour-overlap-review.md' }] }
        ]
      }
    },
    forest: {
      label: 'Forest and flames',
      hint: 'conifers on the left, fire on the right',
      box: { x: 3, y: 15, w: 1222, h: 876 },
      pad: 0.04,
      layer: '#bcc-forest-flame-silhouette',
      hit: 'shape',
      panel: {
        eyebrow: 'The silhouette',
        heading: 'A forest catching fire',
        lede: 'Dark conifers on the left meet a sweep of red flame that rises and breaks into tongues on the right.',
        blocks: [
          { facts: [
            ['Layers', 'separate forest, flame and paper shapes'],
            ['Left out', 'print grain, scratches and scan-edge defects']
          ] }
        ]
      }
    },
    initials: {
      label: 'B and C',
      hint: 'the two large initials',
      box: { x: 163, y: 265, w: 863, h: 433 },
      pad: 0.06,
      layer: '#bcc-large-initials',
      hit: 'shape',
      panel: {
        eyebrow: 'The initials',
        heading: 'B and C',
        em: 'two readings',
        lede: 'Read alone they are the province; read with the small letters beside them they begin Be Careful.',
        blocks: [
          { facts: [
            ['Layer', 'large B and C, one path each'],
            ['Letterforms', 'custom masters with an Albertus-like, inscriptional build']
          ] },
          { note: 'The scan does not identify a typeface. Albertus is a comparison, not an identification.' }
        ]
      }
    },
    careful: {
      label: 'Be Careful',
      hint: 'the small E and AREFUL',
      box: { x: 544, y: 426, w: 466, h: 109 },
      pad: 0.12,
      layer: '#bcc-be-careful-small-letters',
      hit: 'letters',
      panel: {
        eyebrow: 'The small lettering',
        heading: 'E, AREFUL',
        lede: 'Seven narrow capitals tucked into the initials: an E inside the B’s reach, AREFUL beside the C.',
        blocks: [
          { facts: [
            ['Letters', 'seven, each its own group'],
            ['Style', 'condensed sign lettering, comparable to Alternate Gothic; drawn, not set']
          ] }
        ]
      }
    },
    slogan: {
      label: 'Prevent Forest Fires',
      hint: 'the slogan along the base',
      box: { x: 54, y: 709, w: 1000, h: 115 },
      pad: 0.06,
      layer: '#bcc-prevent-forest-fires',
      hit: 'letters',
      panel: {
        eyebrow: 'The slogan',
        heading: 'PREVENT FOREST FIRES',
        lede: 'Eighteen condensed capitals across the base, with the original’s uneven baseline and its odd R leg kept.',
        blocks: [
          { facts: [
            ['Letters', '18, each its own group'],
            ['Style', 'custom glyph masters, condensed']
          ] }
        ]
      }
    },
    signature: {
      label: 'Signature',
      hint: 'BC Forest Service',
      box: { x: 196, y: 820, w: 746, h: 58 },
      pad: 0.3,
      layer: '#bcc-service-signature',
      hit: 'letters',
      // Small, widely spaced letters: an edge half again their height joins them into one line.
      gap: 1.5,
      panel: {
        eyebrow: 'The signature',
        heading: 'BC Forest Service',
        lede: 'The service signs in small, widely spaced lettering under the slogan.',
        blocks: [
          { note: 'The least certain part of the drawing: at the scan’s resolution these letters are only a few pixels high.' },
          { links: [LANDS_AND_FORESTS_1960_LINK, poster('dont-drop-it', 'credit', 'Another fire-prevention piece signed by the service'), LOOKOUT_LINK] }
        ]
      }
    }
  },
  order: ['overview', 'forest', 'initials', 'careful', 'slogan', 'signature']
}

// ── A Coon’s Age (1971 newspaper advertisement) ─────────────────────────────────────────────────

const LANDS_FORESTS_WATER_1971_LINK = {
  ...DEPARTMENT_LINK,
  note: 'Government · 1971: the department the Forest Service sat in from 1962 to 1975',
  to: { ...DEPARTMENT_LINK.to, year: 1971 }
}
const DRIFTWOOD = {
  label: 'Gulf Islands Driftwood, 2 December 1971, p. 11',
  href: 'https://saltspringarchives.com/driftwood/1971/v12n47Dec2-1971.pdf#page=11'
}

export const COONS_AGE = {
  id: 'coons-age',
  spotlight: { keep: ['coon-paper-border', 'coon-ink-panels'] },
  regions: ['photograph', 'headline', 'signature', 'emblem'],
  parts: {
    overview: {
      label: 'Whole advertisement',
      box: box('coons-age'),
      pad: 0.03,
      panel: {
        eyebrow: 'British Columbia Forest Service · newspaper advertisement',
        heading: 'A coon’s age',
        lede: 'A young raccoon over one line of copy: with proper management, the province’s forests will last a coon’s age.',
        blocks: [
          { facts: [
            ['Issued by', 'British Columbia Forest Service, from the signature'],
            ['Date', '2 December 1971: printed in Gulf Islands Driftwood, p. 11'],
            ['Rebuilt from', 'the newspaper page and a supplied photograph'],
            ['Drawing', '565 × 1044 units: border, two ink panels, outlined lettering, the emblem and one photograph']
          ] },
          { palette: [
            { name: 'Paper', value: '#E9CDAD' },
            { name: 'Ink', value: '#3D372F' }
          ] },
          { note: 'Paper and ink are chosen from the scan, not specified. The photograph is the supplied image, not the archival original, and the printed size is unknown.' },
          { sources: [DRIFTWOOD] }
        ]
      }
    },
    photograph: {
      label: 'Photograph',
      hint: 'a young raccoon',
      box: { x: 60, y: 17, w: 452, h: 658 },
      pad: 0.04,
      layer: '#coon-photograph',
      panel: {
        eyebrow: 'The photograph',
        heading: 'A young raccoon',
        lede: 'The supplied photograph, placed at the newspaper’s proportions and left uncropped and unretouched.',
        blocks: [
          { facts: [
            ['Image', '1040 × 1513 pixels, its halftone texture kept'],
            ['Placed', 'x 60, y 17, 452 wide']
          ] }
        ]
      }
    },
    headline: {
      label: 'Headline',
      hint: 'With proper management…',
      box: { x: 81, y: 719, w: 409, h: 107 },
      pad: 0.08,
      layer: '#coon-headline-1, #coon-headline-2, #coon-headline-3',
      panel: {
        eyebrow: 'The copy',
        heading: 'With proper management',
        em: 'British Columbia’s forests will last a coon’s age.',
        lede: 'Three lines of oblique geometric sans, light on a dark panel, with the original’s line breaks.',
        blocks: [
          { facts: [
            ['Likely original', 'Futura oblique, medium to bold'],
            ['Set here in', 'Jost Italic 600, outlined (a substitute)']
          ] },
          { note: 'Jost is a modern take on Futura; its W, r and spacing differ from the print.' }
        ]
      }
    },
    signature: {
      label: 'Signature',
      hint: 'British Columbia Forest Service',
      box: { x: 214, y: 885, w: 259, h: 65 },
      pad: 0.2,
      layer: '#coon-signature-1, #coon-signature-2',
      panel: {
        eyebrow: 'The signature',
        heading: 'British Columbia Forest Service',
        lede: 'The service signs on two lines beside its emblem, in the headline’s face.',
        blocks: [
          { links: [LANDS_FORESTS_WATER_1971_LINK, MINISTRY_OF_FORESTS_LINK] },
          { sources: [TIMELINE_SOURCE] }
        ]
      }
    },
    emblem: {
      label: 'Emblem',
      hint: 'the evergreen emblem, in newspaper ink',
      box: { x: 92, y: 870, w: 114, h: 114 },
      pad: 1.1,
      layer: '#forest-service-emblem',
      panel: {
        eyebrow: 'The emblem',
        heading: 'The evergreen emblem',
        em: 'in one ink',
        lede: 'The same emblem drawing as REWARD and the sign, painted for newsprint: an outlined mainland and a light tree on a dark badge.',
        blocks: [
          { note: 'The paths are this collection’s emblem, unchanged. The 1971 print’s tree is narrower and its coast a little different.' },
          { links: [
            EMBLEM_LINK,
            poster('reward-living-forest', 'emblem', 'The same emblem in colour, on the campfire poster'),
            poster('enjoy-protect-forests', 'emblem', 'The same emblem on the sign')
          ] }
        ]
      }
    }
  },
  order: ['overview', 'photograph', 'headline', 'signature', 'emblem']
}

// ── Prevent Forest Fires: Fire Destroys Timber and Payrolls ───────────────────────────────────

const MACMILLAN = { label: 'H. R. MacMillan, “The Forest Fire: A National Danger and Its Remedy”, The Canadian Magazine, April 1915, pp. 549–553' }
const PARMINTER = {
  label: 'John Parminter, “Protection as conservation: safeguarding British Columbia’s forests from fire, 1874–1921”, Ministry of Forests, 1981',
  href: 'https://www.for.gov.bc.ca/hfd/library/documents/bib30294.pdf'
}
const CAMPFIRE_OVAL_LINK = {
  label: 'Prevent Forest Fires: Put Your Campfires Out',
  note: 'Pins · the Forest Branch’s yellow oval, with the same three words over the top',
  to: { view: 'pins', pin: 'forest-branch-campfires' }
}
const ENGLAND_EXPECTS_LINK = {
  label: 'England Expects: Prevent Forest Fires',
  note: 'Cards · the same plea as a call to duty',
  to: { view: 'cards', card: 'england-expects' }
}
const FOREST_CLOSURE_LINK = {
  label: 'FOREST CLOSURE, Zone 3',
  note: 'Signs · the Forest Service’s closure sign, its strip reading OPEN or CLOSED',
  to: { view: 'signs', sign: 'forest-closure' }
}

// The lettering stays lit on the ground it is printed on: the flame field behind the script and
// the headline (found by box), and the dark ground under the slogan and credit, a path without an
// id, so it is lit but is not a target when those two are found by their shapes.
const DARK_GROUND = '#pff-burnt-forest > path:first-child'

export const PREVENT_FOREST_FIRES = {
  id: 'prevent-forest-fires',
  spotlight: { keep: ['pff-layer-paper'] },
  regions: ['flames', 'canopy', 'timber', 'script', 'headline', 'slogan', 'credit'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: box('prevent-forest-fires'),
      pad: 0.03,
      panel: {
        eyebrow: 'British Columbia Forest Service · fire-prevention poster',
        heading: 'Prevent Forest Fires',
        em: 'fire destroys timber and payrolls',
        lede: 'Conifers against a yellow sky, an orange field of flame, and burnt trunks and logs under the slogan.',
        blocks: [
          { facts: [
            ['Issued by', 'British Columbia Forest Service, from the credit'],
            ['Date', 'not established'],
            ['Rebuilt from', 'one supplied photograph'],
            ['Drawing', '1000 × 1440 units: 7,821 paths in seven named layers, lettering outlined']
          ] },
          { palette: [
            { name: 'Ink', value: '#242332' },
            { name: 'Yellow', value: '#F5E928' },
            { name: 'Orange', value: '#F77913' },
            { name: 'Ivory', value: '#F5F0D7' },
            { name: 'Wood', value: '#ECD878' }
          ] },
          { note: 'The typefaces, artist, date, printed size and inks are not identified. These are the reconstruction’s working colours, not specified inks.' }
        ]
      }
    },
    canopy: {
      label: 'Canopy',
      hint: 'conifers against the sky',
      box: { x: 0, y: 0, w: 1000, h: 388 },
      pad: 0.03,
      layer: '#pff-layer-canopy',
      panel: {
        eyebrow: 'The canopy',
        heading: 'Burning conifers',
        lede: 'Dark conifers cut like a woodcut, standing against the yellow as the flames climb into them.',
        blocks: [
          { facts: [
            ['Layer', 'conifer canopy: small trees, trunks, boughs, needle fringes and bark cuts'],
            ['Colours', 'ink #242332 on yellow #F5E928']
          ] }
        ]
      }
    },
    flames: {
      label: 'Flames',
      hint: 'the orange field',
      // The flame layer runs to the foot of the sheet; below y 1043 the burnt ground covers it.
      box: { x: 0, y: 137, w: 1000, h: 906 },
      pad: 0.03,
      layer: '#pff-layer-flames',
      panel: {
        eyebrow: 'The fire',
        heading: 'The flame field',
        lede: 'One orange shape with yellow tongues cut into it, rising from the ground into the trees.',
        blocks: [
          { facts: [
            ['Layer', 'flame field and tongues'],
            ['Orange', '#F77913, a working colour']
          ] }
        ]
      }
    },
    timber: {
      label: 'Burnt timber',
      hint: 'snags, stumps and fallen logs',
      box: { x: 0, y: 747, w: 1000, h: 693 },
      pad: 0.03,
      layer: '#pff-layer-foreground',
      panel: {
        eyebrow: 'The foreground',
        heading: 'Burnt timber',
        lede: 'Leaning snags, stumps, fallen logs and roots in dark ink, with pale faces where the wood is exposed.',
        blocks: [
          { facts: [
            ['Layer', 'burnt trunks, logs, roots and woodcut marks'],
            ['Exposed wood', '#ECD878, an interpretive colour']
          ] }
        ]
      }
    },
    script: {
      label: 'Prevent',
      hint: 'the script',
      box: { x: 237, y: 276, w: 580, h: 146 },
      pad: 0.1,
      layer: '#pff-layer-script, #pff-orange-flame-silhouette',
      panel: {
        eyebrow: 'The script',
        heading: 'Prevent',
        lede: 'One word in an ivory brush script, written across the flames.',
        blocks: [
          { facts: [
            ['Lettering', 'a constructed brush script, outlined'],
            ['Colour', 'ivory #F5F0D7']
          ] }
        ]
      }
    },
    headline: {
      label: 'FOREST FIRES',
      hint: 'the headline',
      box: { x: 82, y: 461, w: 854, h: 401 },
      pad: 0.06,
      layer: '#pff-layer-headline, #pff-orange-flame-silhouette',
      panel: {
        eyebrow: 'The headline',
        heading: 'FOREST FIRES',
        lede: 'The largest words on the sheet: heavy dark italic capitals with an ivory keyline.',
        blocks: [
          { facts: [
            ['Lettering', 'constructed capitals, outlined'],
            ['Colours', 'ink #242332, keyline #F5F0D7']
          ] },
          { links: [poster('be-careful', 'slogan', 'Posters · the 1960 decal, PREVENT FOREST FIRES across its base'), CAMPFIRE_OVAL_LINK, ENGLAND_EXPECTS_LINK] }
        ]
      }
    },
    slogan: {
      label: 'Slogan',
      hint: 'Fire destroys timber and payrolls!',
      box: { x: 32, y: 1152, w: 966, h: 208 },
      pad: 0.06,
      layer: `${DARK_GROUND}, #pff-lettering-sparks, #pff-fire-brush-lettering, #pff-destroys, #pff-timber, #pff-and, #pff-payrolls, #pff-yellow-exclamation`,
      hit: 'letters',
      panel: {
        eyebrow: 'The slogan',
        heading: 'FIRE DESTROYS TIMBER AND PAYROLLS!',
        lede: 'FIRE in yellow brush capitals, then the rest in ivory on the dark ground, ending in a yellow exclamation mark.',
        blocks: [
          { facts: [
            ['Lettering', 'constructed, outlined'],
            ['The argument', 'fire as a loss of timber and of wages']
          ] },
          { note: 'The sources below give context for that argument. Neither mentions this poster.' },
          { sources: [MACMILLAN, PARMINTER] }
        ]
      },
      storySources: [MACMILLAN, PARMINTER]
    },
    credit: {
      label: 'Credit',
      hint: 'British Columbia Forest Service',
      box: { x: 37, y: 1388, w: 936, h: 27 },
      pad: 0.3,
      layer: `${DARK_GROUND}, #pff-forest-service-credit`,
      hit: 'letters',
      // Widely spaced capitals: an edge half again as wide as a letter is tall closes the word spaces.
      gap: 1.5,
      panel: {
        eyebrow: 'The credit',
        heading: 'British Columbia Forest Service',
        lede: 'The service’s full name in widely spaced yellow capitals along the foot.',
        blocks: [
          { links: [
            poster('reward-living-forest', 'service', 'Posters · the campfire poster, signed the same way'),
            poster('enjoy-protect-forests', 'service', 'Posters · the sign, signed the same way'),
            poster('coons-age', 'signature', 'Posters · the 1971 advertisement, signed on two lines'),
            LOOKOUT_LINK,
            FOREST_CLOSURE_LINK
          ] }
        ]
      }
    }
  },
  order: ['overview', 'canopy', 'flames', 'timber', 'script', 'headline', 'slogan', 'credit']
}

// ── Matches Are Not for Children!! (F. P. 19) ───────────────────────────────────────────────────

const ONE_INK_OVAL_LINK = {
  label: 'The one-ink oval seal',
  note: 'Departmental Logos · Forests: the seal on its own, with its colourways',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-one-ink-oval' }
}
const YELLOW_SKY_LINK = {
  label: 'The yellow-sky oval',
  note: 'Departmental Logos · Forests: the same words round a lone conifer, with dots between them and a sans-serif face',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service-yellow-sky' }
}
const DEPARTMENT_1967_LINK = {
  label: 'Department of Lands, Forests and Water Resources',
  note: 'Government · 1967: the department the Forest Service sat in during the centennial years',
  to: { view: 'government', year: 1967, node: 'department-of-lands-forests-and-water-resources-1962' }
}

export const MATCHES_NOT_FOR_CHILDREN = {
  id: 'matches-not-for-children',
  // The paint stays bright: whatever is not lit settles back into it.
  spotlight: { keep: ['mnc-painted-background'] },
  regions: ['paint', 'gallows', 'figure', 'centennial', 'headline', 'credit', 'seal', 'marks'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: box('matches-not-for-children'),
      pad: 0.03,
      panel: {
        eyebrow: 'British Columbia Forest Service · fire-prevention poster F. P. 19',
        heading: 'Matches Are Not for Children!!',
        lede: 'A gallows built of matches on broad yellow, orange and red paint, a small figure made of matches hanging from it, and the warning in dark capitals underneath.',
        blocks: [
          { facts: [
            ['Issued by', 'British Columbia Forest Service, from the credit'],
            ['Date', 'about 1966–67: its captions name the centenaries of those two years'],
            ['Code', 'F. P. 19, bottom left'],
            ['Rebuilt from', 'one supplied photograph'],
            ['Drawing', '1000 × 1400 units on an estimated plane, in eight named layers, lettering outlined']
          ] },
          { palette: [
            { name: 'Ink', value: '#1D2424' },
            { name: 'Yellow', value: '#F2C209' },
            { name: 'Orange', value: '#F2520A' },
            { name: 'Red', value: '#E52F0B' },
            { name: 'Paper', value: '#E7F3F2' }
          ] },
          { note: 'The printed size, inks and typefaces are not identified, and the signature is an unconfirmed reading. The colours are fitted to a photograph, not specified inks. The paint here is lightly simplified from the reconstruction master for the web.' }
        ]
      }
    },
    paint: {
      label: 'Paint',
      hint: 'the yellow, orange and red ground',
      box: box('matches-not-for-children'),
      pad: 0.03,
      layer: '#mnc-painted-background',
      panel: {
        eyebrow: 'The ground',
        heading: 'Broad painted fields',
        lede: 'Yellow laid over with long pulls of orange and red, dry at the edges, deepening to a solid red band along the foot.',
        blocks: [
          { facts: [
            ['Layer', 'yellow ground, warm underpainting, orange and red pulls, yellow lifts, lower remnants, brush gestures, grain and the red foot'],
            ['Colours', 'yellow #F2C209, orange #F2520A, red #E52F0B, all fitted to the photograph']
          ] },
          { note: 'The fields are composed by hand to match the photograph, not traced from it, and their fine grain is interpreted. The reconstruction’s own report lists where they still differ from it.' }
        ]
      }
    },
    gallows: {
      label: 'Gallows',
      hint: 'built of matches',
      box: { x: 220, y: 43, w: 683, h: 1192 },
      pad: 0.04,
      layer: '#mnc-upper-reserves-v3, #mnc-right-upright-reserve, [id^="mnc-upper-beam"], [id^="mnc-upper-post"], [id^="mnc-lower-post"], [id^="mnc-diagonal-brace"]',
      hit: 'shape',
      panel: {
        eyebrow: 'The gallows',
        heading: 'A gallows of matches',
        lede: 'Four outlined matches make the frame: one for the beam, two end to end for the post, and one braced across the corner, each with a dark head.',
        blocks: [
          { facts: [
            ['Layer', 'matches drawn as outlined shafts with heads, on a white reserve with a painted edge'],
            ['Paper', '#E7F3F2, the white the paint was kept off']
          ] }
        ]
      }
    },
    figure: {
      label: 'Hanging figure',
      hint: 'a figure made of matches',
      box: { x: 179, y: 76, w: 350, h: 826 },
      pad: 0.04,
      layer: '#mnc-child-reserves-v3, [id^="mnc-child-"], #mnc-thread-and-ties, #mnc-reconstructed-tie-gaps',
      hit: 'shape',
      panel: {
        eyebrow: 'The figure',
        heading: 'A match on a thread',
        lede: 'A small figure made of matches hangs from the beam by a thread: a match head for its head, matches for arms and legs, a head at each hand and foot.',
        blocks: [
          { facts: [
            ['Layer', 'five matches, the thread and its ties, and the white reserve around them'],
            ['The hip', 'a match snapped where the legs meet, with a torn shoulder and splinters']
          ] },
          { note: 'The break at the hip is the reconstruction’s most recently redrawn detail, rebuilt from a blurred photograph; its exact contours are interpreted.' }
        ]
      }
    },
    headline: {
      label: 'MATCHES ARE NOT FOR CHILDREN!!',
      hint: 'the headline',
      box: { x: 55, y: 1043, w: 700, h: 263 },
      pad: 0.06,
      layer: '#mnc-headline',
      hit: 'letters',
      panel: {
        eyebrow: 'The headline',
        heading: 'MATCHES ARE NOT FOR CHILDREN!!',
        lede: 'Two lines of tall, rounded, hand-drawn capitals in dark ink on the paint, ending in two exclamation marks.',
        blocks: [
          { facts: [
            ['Lettering', '28 constructed letter outlines, with variants where the original’s letters differ'],
            ['Colour', 'ink #1D2424']
          ] },
          { links: [
            poster('prevent-forest-fires', 'headline', 'Posters · another Forest Service poster that makes its case in a few large words'),
            poster('be-careful', 'slogan', 'Posters · the 1960 decal, its warning along the base')
          ] }
        ]
      }
    },
    credit: {
      label: 'Credit',
      hint: 'British Columbia Forest Service',
      box: { x: 56, y: 1335, w: 877, h: 24 },
      pad: 0.3,
      layer: '#mnc-footer-custom-lettering',
      hit: 'letters',
      // Widely spaced capitals, with wider spaces between the words: an edge twice their height.
      gap: 2,
      panel: {
        eyebrow: 'The credit',
        heading: 'British Columbia Forest Service',
        lede: 'The service’s full name in widely spaced, squared white capitals across the red foot.',
        blocks: [
          { links: [
            poster('prevent-forest-fires', 'credit', 'Posters · signed the same way, along its foot'),
            poster('reward-living-forest', 'service', 'Posters · the campfire poster, signed in full'),
            LOOKOUT_LINK
          ] }
        ]
      }
    },
    seal: {
      label: 'Oval seal',
      hint: 'Forest Service · British Columbia',
      box: { x: 845, y: 1133, w: 139, h: 169 },
      pad: 0.12,
      layer: '#mnc-forest-service-oval',
      panel: {
        eyebrow: 'The seal',
        heading: 'Forest Service, British Columbia',
        lede: 'A one-ink oval: the two names in serif capitals round a lone conifer over mountains and water, open where the paint shows through.',
        blocks: [
          { facts: [
            ['Lettering', 'URW Bookman Demi outlines fitted to the photographed letters, a stand-in, not an identification'],
            ['Drawing', 'analytic rings, a hand-drawn tree and landscape']
          ] },
          { links: [ONE_INK_OVAL_LINK, YELLOW_SKY_LINK, OVALS_LINK] }
        ]
      }
    },
    centennial: {
      label: 'Centenary captions',
      hint: '1966 and 1967',
      box: { x: 52, y: 11, w: 520, h: 49 },
      pad: 0.1,
      layer: '#mnc-centennial-caption',
      panel: {
        eyebrow: 'The captions',
        heading: '1966 and 1967',
        lede: 'A narrow panel at the top left, beside two lines of small capitals naming two centenaries.',
        blocks: [
          { facts: [
            ['1966', 'Centenary of the union of the colonies of Vancouver Island and British Columbia under the name British Columbia'],
            ['1967', 'Centenary of the Confederation of Canada'],
            ['The panel', 'a leaf built of triangles in a ring, a tall 100, and a six-petalled flower in a disc']
          ] },
          { note: 'The captions are the poster’s only date: they place its printing around 1966 and 1967. The panel’s small details are interpreted from the photograph.' },
          { links: [DEPARTMENT_1967_LINK] }
        ]
      }
    },
    marks: {
      label: 'Code and signature',
      hint: 'F. P. 19 · J. J. ANDRE?',
      box: { x: 20, y: 1376, w: 954, h: 16 },
      boxes: [{ x: 20, y: 1376, w: 61, h: 15 }, { x: 888, y: 1376, w: 86, h: 14 }],
      pad: 0.05,
      layer: '#mnc-publication-marks',
      panel: {
        eyebrow: 'The small print',
        heading: 'F. P. 19',
        lede: 'A publication code in small serif capitals at the bottom left, and a faint signature at the bottom right.',
        blocks: [
          { facts: [
            ['Code', 'F. P. 19, perhaps a fire-prevention series number; its meaning is not confirmed'],
            ['Signature', 'appears to read J. J. ANDRE']
          ] },
          { note: 'The signature is a reading of a few photographed pixels, drawn as strokes; neither the reading nor the attribution is confirmed.' }
        ]
      }
    }
  },
  order: ['overview', 'paint', 'gallows', 'figure', 'headline', 'credit', 'seal', 'centennial', 'marks']
}

// ── Fire Kills: Be Careful ──────────────────────────────────────────────────────────────────────

export const FIRE_KILLS = {
  id: 'fire-kills',
  spotlight: { keep: ['fk-background'] },
  regions: ['flames', 'headline', 'careful', 'credit'],
  parts: {
    overview: {
      label: 'Whole poster',
      box: box('fire-kills'),
      pad: 0.04,
      panel: {
        eyebrow: 'B.C. Forest Service · fire-prevention poster',
        heading: 'Fire Kills',
        em: 'Be Careful',
        lede: 'One great flame fills the square, its tongues streaming off the right edge. FIRE KILLS stands in outlined capitals in the white at the top left, and BE CAREFUL sits in green at the foot.',
        blocks: [
          { facts: [
            ['Issued by', 'B.C. Forest Service, from the credit'],
            ['Date', 'undated'],
            ['Rebuilt from', 'one photograph of the finished artwork, labelled PDP05348, a BC Archives reference'],
            ['The artwork', 'drawn in black on board, with colour notes and swatches in the margin: orange for the flames, green for BE CAREFUL, black for the rest'],
            ['Drawing', '520 × 520 units on the photograph’s own pixel grid, 56 paths in five named layers, lettering outlined']
          ] },
          { palette: [
            { name: 'Flames', value: '#B83E24' },
            { name: 'BE CAREFUL', value: '#57982E' },
            { name: 'Black', value: '#000000' },
            { name: 'Paper', value: '#FFFFFF' }
          ] },
          'A note on the board says the drawing must be returned to the B.C. Forest Service Information Office. The artwork itself is in black; the colours are the ones its margin calls for.',
          { note: 'The orange and green are sampled from the photographed swatches, not specified inks, and the white is a clean-paper reading. The archive record was not consulted, so the date, size, artist and whether the poster was printed are not established. The typefaces are not identified.' }
        ]
      }
    },
    flames: {
      label: 'Flames',
      hint: 'three flame shapes',
      box: box('fire-kills'),
      pad: 0.04,
      layer: '#fk-flames',
      hit: 'shape',
      panel: {
        eyebrow: 'The flames',
        heading: 'One fire, streaming right',
        lede: 'A large flame rises from the lower left and breaks into long tongues off the right edge, with a separate upper tongue and a curl at the lower right. The white cut into it reads as wind through the fire.',
        blocks: [
          { facts: [
            ['Layer', 'three paths of cubic curves; the large flame’s opening is a cut-out'],
            ['Colour', 'orange #B83E24, after the swatch marked FLAMES'],
            ['Fit', '98.42% silhouette overlap with the photograph, flames alone, at its resolution']
          ] },
          { note: 'The overlap is an area measure on a low-resolution photograph: it does not settle the finest curves.' }
        ]
      }
    },
    headline: {
      label: 'FIRE KILLS',
      hint: 'the headline',
      box: { x: 236, y: 85, w: 183, h: 94 },
      pad: 0.08,
      layer: '#fk-title-lettering',
      hit: 'letters',
      panel: {
        eyebrow: 'The headline',
        heading: 'FIRE KILLS',
        lede: 'Two lines of heavy, square-shouldered capitals in black, each letter ringed by a thin white gap and a black keyline.',
        blocks: [
          { facts: [
            ['Lettering', 'nine letters, each constructed in three passes: keyline, white gap and solid fill'],
            ['Colour', 'black, after the margin note BLACK LETTERS']
          ] },
          { note: 'The letters are drawn to the photograph, not set in a known face.' },
          { links: [poster('matches-not-for-children', 'headline', 'Posters · another Forest Service poster that makes its case in a few large words')] }
        ]
      }
    },
    careful: {
      label: 'BE CAREFUL',
      hint: 'in green',
      box: { x: 304, y: 518, w: 218, h: 20 },
      pad: 0.2,
      layer: '#fk-footer-green',
      hit: 'letters',
      gap: 2,
      panel: {
        eyebrow: 'The slogan',
        heading: 'BE CAREFUL',
        lede: 'Widely spaced bold capitals in green, set in the white under the fire.',
        blocks: [
          { facts: [
            ['Lettering', 'outlined Nimbus Sans Bold, fitted letter by letter, with a redrawn R'],
            ['Colour', 'green #57982E, after the swatch marked LETTERS']
          ] },
          { note: 'Nimbus Sans is a stand-in fitted to the photograph, not an identification.' },
          { links: [poster('be-careful', 'careful', 'Posters · the 1960 decal, where B and C also spell Be Careful')] }
        ]
      }
    },
    credit: {
      label: 'Credit',
      hint: 'B.C. Forest Service',
      box: { x: 381, y: 543, w: 143, h: 8 },
      pad: 0.6,
      layer: '#fk-footer-black',
      hit: 'letters',
      gap: 2,
      panel: {
        eyebrow: 'The credit',
        heading: 'B.C. Forest Service',
        lede: 'The service’s name, small and spaced out in black, under the slogan.',
        blocks: [
          { facts: [['Lettering', 'outlined Nimbus Sans Regular, fitted to the photograph and slightly weighted']] },
          { links: [poster('prevent-forest-fires', 'credit', 'Posters · another poster signed by the service')] }
        ]
      }
    }
  },
  order: ['overview', 'flames', 'headline', 'careful', 'credit']
}

// Each with its story (../stories.js) attached to its parts.
export const FOREST_SERVICE_POSTERS = Object.fromEntries([DONT_DROP_IT, DONT_GAMBLE, REWARD, ENJOY_PROTECT, BE_CAREFUL, COONS_AGE, PREVENT_FOREST_FIRES, MATCHES_NOT_FOR_CHILDREN, FIRE_KILLS, FIREFINGER, ASHTRAY_PANEL, FIRE_NOTICE_PANEL, PAUL_BUNYAN_PANEL, HOLD_THAT_MATCH_PANEL]
  .map((poster) => [poster.id, { ...poster, parts: withStories(poster.id, poster.parts) }]))

import { definePin, pinSeries } from '../pinRecord.js'
import { diameterWords, faceView, recessedButton } from '../construction.js'
import { ANNIVERSARY_1987_PIN } from './anniversary1987.js'

const ANNOUNCEMENT = {
  label: 'Forest Service Newsletter, vol. 3, no. 5, May 1993, p. 1: Kamloops will be site for three billionth tree',
  href: 'https://a100.gov.bc.ca/pub/eirs/finishDownloadDocument.do?subdocumentId=21213'
}
const REPORT = {
  label: 'Canadian Silviculture Magazine, Fall 1993, p. 34: Minister plants 3 billionth tree, from a Ministry of Forests press release',
  href: 'https://www.silviculturemagazine.com/sites/default/files/issues/%5Bsite-date-yyyy%5D%5Bsite-date-mm%5D%5Bsite-date-ww%5D%5Bsite-date-dd%5D/CSM%20Fall%201993.pdf#page=34'
}
const MILESTONES = {
  label: 'Province of British Columbia, 21 March 2013: B.C. celebrates Day of Forests with seven-billionth tree',
  href: 'https://news.gov.bc.ca/releases/2013FOR0030-000563'
}
const OVAL_HISTORY = {
  label: 'Doug Adderley and Rick Wells, The BC Forest Service Oval, 2011, pp. 1–8',
  href: 'https://bcfs100.for.gov.bc.ca/docs/pdf/6/406.pdf'
}
const SHARED_OVAL = {
  label: 'PofBC Forest Service oval, monochrome reconstruction with Kabel Black lettering',
  href: 'https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service'
}
const PHOTOGRAPHS = { label: 'Supplied front and reverse photographs, received 6 December 2026; original seller and maker unverified' }

export const THREE_BILLIONTH_TREE_CONSTRUCTION = recessedButton({
  fittingStyle: 'stamped-wire', fittingStatus: 'seen',
  face: { svg: 'three-billionth-tree-1993.svg', background: '#F3EFD9' },
  evidence: [
    'The supplied front photograph shows printed green and dark ink under a glossy domed face.',
    'The reverse photograph shows a rolled rim, a broad metal shoulder, a recessed central well and an upper horizontal wire held by stamped tabs.',
    'No scale, manufacturer stamp or physical measurement is supplied. Diameter, dome, recess depth, thickness and fitting dimensions are illustrative.',
    'The lower emblem reuses the requested PofBC Forest Service vector; its heavier lettering and diamond separators differ from the photographed impression.'
  ],
  note: 'Reconstructed from front and back photographs at an illustrative 57 mm diameter. The recessed centre and upper wire follow the observed construction; their depth, thickness and dimensions are estimates.'
})

const OVAL_LINK = {
  label: 'The shared Forest Service oval',
  note: 'Departmental Logos · Forests: the vector used for the lower emblem',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service' }
}
const OVAL_PRINT = {
  label: 'The tree oval in print', note: 'Nadina Forest District burn plan, 2002',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'bcfs-tree-oval-2002' }
}

export const FOREST_SERVICE_PINS = pinSeries(
  ANNIVERSARY_1987_PIN,
  definePin({
    id: 'three-billionth-tree-1993',
    title: 'The Three Billionth Tree',
    blurb: 'Planted in ’93: a green seedling, brush lettering and the Forest Service oval.',
    when: 'Inscribed 1993',
    construction: THREE_BILLIONTH_TREE_CONSTRUCTION,
    spotlight: { keep: ['tbt-paper'] },
    variations: {
      label: 'Ground',
      options: [
        { id: 'cream', label: 'Cream', note: 'A warm cream ground interpreted from the photograph; no original ink or paper specification is known.' },
        { id: 'white', label: 'White', note: 'A clean white ground for comparison, with the same green and dark ink.', changed: 'with a white ground', swap: [['#F3EFD9', '#FFFFFF']] }
      ]
    },
    parts: {
      overview: {
        label: 'Whole button', pad: 0.04,
        panel: {
          eyebrow: 'British Columbia Forest Service · 1993',
          heading: 'The Three Billionth Tree', em: 'Planted in ’93',
          lede: 'A green seedling and four lines of dark lettering celebrate British Columbia’s three-billion-tree reforestation milestone.',
          blocks: [
            { facts: [
              ['Date on the button', '1993, printed as ’93'],
              ['Milestone ceremony', '4 June 1993, Kamloops'],
              ['Announced venue', 'University College of the Cariboo'],
              ['Status', 'modern vector reconstruction from photographs'],
              ['Size in 3D', diameterWords(THREE_BILLIONTH_TREE_CONSTRUCTION)],
              ['Back in 3D', 'recessed metal centre and upper wire, based on the supplied reverse photograph']
            ] },
            { note: 'The wording connects the button to the 1993 milestone. No located record confirms who made it, how many were produced, or whether this specimen was distributed at the Kamloops ceremony.' },
            { sources: [ANNOUNCEMENT, REPORT, MILESTONES, PHOTOGRAPHS] },
            { links: [OVAL_LINK, OVAL_PRINT] },
            { figure: 'front-photo', alt: 'Original photograph of the cream Three Billionth Tree button', caption: 'The supplied front photograph. Colour, perspective and glare are retained as evidence.' }
          ]
        },
        story: ['On 4 June 1993, Forests Minister Dan Miller planted a ceremonial tree in Kamloops to mark three billion trees planted in British Columbia. On the button, a single green seedling stands for all three billion.'],
        storySources: [REPORT, MILESTONES]
      },
      headline: {
        label: 'The headline', hint: 'four lines of brush capitals',
        box: { x: 352, y: 130, w: 585, h: 355 }, pad: 0.05,
        layer: '#tbt-the, #tbt-three, #tbt-billionth, #tbt-tree', hit: 'shape',
        panel: {
          eyebrow: 'The headline', heading: 'THE THREE BILLIONTH TREE',
          lede: 'Four closely set lines of heavy, sloping capitals, with a distinctive open R and a joined counter in the B.',
          blocks: [
            { facts: [['Artwork', 'Fitted vector outlines from the photographed lettering'], ['Original typeface', 'Not established by a source record']] },
            { note: 'The letters remain outlines so the reconstruction does not depend on an approximate replacement font. Typeface comparisons are documented in the accompanying research notes.' }
          ]
        },
        story: ['THE, THREE, BILLIONTH and TREE form four lines. The reconstructed outlines retain the photographed shapes and spacing.']
      },
      seedling: {
        label: 'The seedling', hint: 'green branch and crossed roots',
        box: { x: 38, y: 112, w: 345, h: 697 }, pad: 0.04,
        layer: '#tbt-seedling', hit: 'shape',
        panel: {
          eyebrow: 'The illustration', heading: 'A green seedling',
          lede: 'Rounded branches run up one side of the lettering, with broad crossing roots below.',
          blocks: [
            { palette: [{ name: 'Green, interpreted', value: '#709B3F' }] },
            { note: 'The contemporary announcement planned a western redcedar; the post-event press-release reprint describes a Douglas fir. The short record leaves the species unresolved, and the stylized drawing is not a botanical identification.' },
            { sources: [ANNOUNCEMENT, REPORT] }
          ]
        },
        story: ['The green seedling carries the planting theme down the left side. The sources disagree about the ceremonial tree’s species, so none is assigned to this stylized illustration.'],
        storySources: [ANNOUNCEMENT, REPORT]
      },
      date: {
        label: 'Planted in ’93', hint: 'the date in green script',
        box: { x: 379, y: 501, w: 591, h: 169 }, pad: 0.06,
        layer: '#tbt-planted', hit: 'shape',
        panel: {
          eyebrow: 'The inscription', heading: 'Planted in ’93',
          lede: 'A flowing green script dates the design to the 1993 milestone.',
          blocks: [
            { facts: [['Date shown', '1993'], ['Lettering', 'Photo-derived outlines; exact historical font remains unverified']] },
            { note: 'A 2013 provincial retrospective places the third-billion milestone in Kamloops in 1993 and the fifth-billion milestone at the Prince George Exhibition grounds in 2002.' },
            { sources: [MILESTONES] }
          ]
        },
        story: ['Planted in ’93 supplies the year. The province’s later milestone history confirms Kamloops in 1993 and records a Prince George celebration for the fifth billion in 2002.'],
        storySources: [MILESTONES]
      },
      emblem: {
        label: 'The Forest Service oval', hint: 'the shared vector',
        box: { x: 389, y: 639, w: 228, h: 289 }, pad: 0.08,
        layer: '#tbt-forest-service',
        panel: {
          eyebrow: 'The lower emblem', heading: 'Forest Service · British Columbia',
          lede: 'The existing PofBC monochrome Forest Service vector supplies the tree, mountain landscape, oval and lettering.',
          blocks: [
            { facts: [['Reused from', 'Departmental Logos · Forests · Forest Service'], ['Current vector lettering', 'Kabel Black, converted to paths for this button'], ['Historical lettering', 'No identified original typeface']] },
            { note: 'This is the requested shared-vector treatment. Its heavier lettering, diamond separators and landscape differ from the thin, dot-separated oval printed on the photographed button; it is not claimed to be the original 1993 master.' },
            { links: [OVAL_LINK] }, { sources: [SHARED_OVAL, OVAL_HISTORY] }
          ]
        },
        story: ['The lower emblem reuses the collection’s Forest Service vector. Its lettering is Kabel Black in the current reconstruction, with diamonds in place of the photograph’s small dots.'],
        storySources: [SHARED_OVAL]
      },
      body: {
        storyCamera: 'back',
        label: 'The button and back', hint: 'recessed centre and upper wire',
        box: faceView(THREE_BILLIONTH_TREE_CONSTRUCTION), pad: 0.04,
        layer: '#tbt-paper',
        panel: {
          eyebrow: 'The object', heading: 'A domed button with a recessed back',
          lede: 'The glossy face rolls over the rim. Behind it, a broad metal shoulder slopes into a recessed centre with an upper horizontal wire.',
          blocks: [
            { facts: [['Visible construction', 'Rolled rim, recessed metal well, stamped tabs and upper wire'], ['Diameter and depth', 'Illustrative, not measured'], ['Maker', 'Unverified']] },
            { note: THREE_BILLIONTH_TREE_CONSTRUCTION.note },
            { figure: 'back-photo', alt: 'Reverse of the button showing the indented central metal back and upper pin', caption: 'The supplied reverse photograph documents the recessed centre and fastening arrangement.' },
            { sources: [PHOTOGRAPHS] }
          ]
        },
        story: ['The reverse shows the indented centre, surrounding metal shoulder and upper wire. The 3D model follows those features at illustrative dimensions.']
      }
    }
  })
)

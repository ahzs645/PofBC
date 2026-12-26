// Historical wording and source-specific dates belong to each notice. The arms are PofBC's hatched
// line reconstruction, a modern redraw, not a claim about the block the notices were printed from.
import { POSTERS } from '../catalogue.js'

export const HATCHED_LINE_ARMS = {
  label: 'PofBC · hatched line reconstruction of the pre-1987 arms (no. 37, a supplied vector reconstruction)',
  href: 'https://github.com/ahzs645/PofBC/blob/1dfae957ee7e8534b9651c85d864b28d94ead59c/research/identity/arms-variants-2026-11-14/reference/reconstruction-hatched-line.svg'
}
const ROAD_1920_CONTEXT = {
  label: 'Lake Country Museum · The Rule of the Road in British Columbia',
  href: 'https://lakecountrymuseum.com/the-rule-of-the-road-in-british-columbia/'
}
const ROAD_1921_NEWSPAPER = {
  label: 'Victoria Daily Times · 23 December 1921, page 20',
  href: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Victoria_Daily_Times_%281921-12-23%29_%28IA_victoriadailytimes19211223%29.pdf#page=20'
}

const armsPanel = {
  eyebrow: 'The provincial arms',
  heading: 'A modern reconstruction of the arms',
  lede: 'A stag and ram support the shield beneath a crowned lion; SPLENDOR SINE OCCASU runs across a forked scroll beneath them.',
  blocks: [
    'This is PofBC’s hatched line reconstruction of the pre-1987 arms: a black-and-white vector redraw of the 1906 shield with hatched Union Flag fields, the lion crest on a tall arched crown, the stag and ram, and the motto on a hatched scroll. Its paths are used unchanged, scaled evenly to the space the arms take on the notice.',
    { note: 'It is a reconstruction drawn in 2026, not the notices’ engraving. Its main reference is an AI-generated picture in the style of the mid-century printed arms, and the slimmer right scroll tail follows an unidentified historical printing. Its use here does not establish how the arms printed in 1920 or 1921 were drawn.' },
    { sources: [HATCHED_LINE_ARMS] }
  ]
}

const headingPanel = {
  eyebrow: 'The issuing department',
  heading: 'DEPARTMENT OF PUBLIC WORKS',
  lede: 'The department signs the notice in capitals immediately beneath the provincial arms.',
  blocks: ['The imprint names J. H. King as Minister of Public Works. These names and titles are transcribed from the supplied notices.']
}

const part = (label, hint, box, layer, panel, extra = {}) => ({
  label, hint, box, layer, panel, story: [panel.lede], pad: 0.06, ...extra
})

const ORDER = ['overview', 'arms', 'department', 'title', 'instructions', 'wording', 'imprint']

export const RULE_OF_ROAD_POSTERS = {
  'rule-of-road-1920': {
    id: 'rule-of-road-1920', order: ORDER, regions: ORDER.slice(1),
    parts: {
      overview: {
        label: 'Whole notice', box: POSTERS['rule-of-road-1920'].view, pad: 0.04,
        story: ['A notice dated 10 June 1920 gives British Columbia’s two traffic districts different rules: keep left in District No. 1 and keep right in District No. 2, from 15 July 1920.'],
        panel: {
          eyebrow: 'Department of Public Works · 1920',
          heading: 'Two traffic districts, two rules',
          lede: 'A notice dated 10 June 1920 directs Traffic District No. 1 to keep left and Traffic District No. 2 to keep right from 15 July 1920.',
          blocks: [
            { facts: [
              ['Source', 'User-supplied 1438 × 1473 pixel scan'],
              ['Printed date', 'June 10th, 1920'],
              ['Effective date', 'July 15, 1920'],
              ['Status', 'Vector reconstruction; original typefaces unverified']
            ] },
            'The wording, line breaks and hierarchy follow the supplied scan. The lettering is rebuilt from font candidates and constructed shapes; the provincial arms are PofBC’s hatched line reconstruction, a modern redraw rather than the notice’s engraving.',
            { note: 'The linked museum article supplies historical context. It is not asserted to be the source of this particular uploaded scan. The working export size preserves the scan’s proportions; the original sheet dimensions are unknown.' },
            { links: [{
              label: 'Which side of the road?',
              note: 'Laws · Compare the two traffic districts, the dated Acts and the plate then in use.',
              to: { view: 'laws', law: '96318', section: 'body:150', plate: '1920' }
            }] },
            { sources: [ROAD_1920_CONTEXT] }
          ]
        }
      },
      arms: part('Provincial arms', 'the stag, ram, shield and motto',
        { x: 597, y: 16, w: 295, h: 257 }, '#coat-of-arms', armsPanel),
      department: part('Department', 'the issuing department beneath the arms',
        { x: 304, y: 312, w: 888, h: 50 }, '#department-heading', headingPanel),
      title: part('Title', 'the tall serif RULE OF THE ROAD heading',
        { x: 88, y: 414, w: 1324, h: 212 }, '#main-title', {
          eyebrow: 'The display lettering', heading: 'RULE OF THE ROAD',
          lede: 'Tall serif capitals fill the width, with OF and THE stacked between RULE and ROAD.',
          blocks: ['The title’s letter shapes and spacing are reconstructed from the notice. A visual resemblance to a type family is not a verified identification of the original foundry face.']
        }, { hit: 'letters' }),
      instructions: part('Traffic instructions', 'which district keeps left and which keeps right',
        { x: 164, y: 800, w: 1185, h: 264 }, '#traffic-instructions', {
          eyebrow: 'The instruction', heading: 'Left in District 1; right in District 2',
          lede: 'The two directions are separately underlined, followed by their shared effective date.',
          blocks: [
            { facts: [
              ['Traffic District No. 1', 'KEEP TO THE LEFT'],
              ['Traffic District No. 2', 'KEEP TO THE RIGHT'],
              ['From', 'on and after July 15, 1920']
            ] },
            'The notice refers readers to the statutory descriptions and Rule of the Road Maps posted in public buildings for the districts’ boundaries.'
          ]
        }, { hit: 'letters' }),
      wording: part('Notice wording', 'the Highway Act reference and the traffic-district description',
        { x: 84, y: 674, w: 1330, h: 554 }, '#body-copy', {
          eyebrow: 'The notice wording', heading: '“Notice is hereby given”',
          lede: 'The opening cites the Highway Act; the lower paragraph points to Section 3 of the Highway Act Amendment Act, 1920.',
          blocks: ['The historical wording is preserved as printed, including its reference to maps posted in public buildings. The notice itself supplies the statute names and section number.']
        }, {
          hit: 'letters',
          boxes: [{ x: 88, y: 674, w: 1326, h: 86 }, { x: 84, y: 1104, w: 1330, h: 124 }]
        }),
      imprint: part('Imprint', 'the order, minister, address and printed date',
        { x: 84, y: 1248, w: 1326, h: 200 }, '#imprint', {
          eyebrow: 'The imprint', heading: 'By Order',
          lede: 'The department’s Victoria address and date sit opposite J. H. King’s ministerial credit.',
          blocks: [
            { facts: [
              ['Department', 'Department of Public Works'],
              ['Address', 'Parliament Buildings, Victoria, B. C.'],
              ['Date', 'June 10th, 1920'],
              ['Minister', 'J. H. KING, Minister of Public Works'],
              ['Printed code', '19-2']
            ] }
          ]
        })
    }
  },
  'rule-of-road-1921': {
    id: 'rule-of-road-1921', order: ORDER, regions: ORDER.slice(1),
    parts: {
      overview: {
        label: 'Whole notice', box: POSTERS['rule-of-road-1921'].view, pad: 0.04,
        story: ['The December 1921 notice puts one instruction in heavy capitals: KEEP TO THE RIGHT. The change is to take effect at six o’clock on the first morning of 1922.'],
        panel: {
          eyebrow: 'Department of Public Works · 1921',
          heading: 'Keep to the right from New Year’s morning',
          lede: 'Dated 1 December 1921, the notice announces the rule from six o’clock on Sunday morning, 1 January 1922.',
          blocks: [
            { facts: [
              ['Source', 'User-supplied 1043 × 1176 pixel scan'],
              ['Printed date', 'December 1, 1921'],
              ['Effective date', '6 a.m., Sunday, January 1, 1922'],
              ['Status', 'Vector reconstruction; original typefaces unverified']
            ] },
            'Heavy sans-serif lettering carries the instruction. The smaller paragraphs preserve the notice’s legal reference and overtaking exception.',
            { note: 'A notice in the Victoria Daily Times of 23 December 1921, page 20, corroborates the announcement. The uploaded scan is the reconstruction reference; its precise original publication has not been established. The arms are a modern reconstruction, not the notice’s engraving.' },
            { links: [{
              label: 'Which side of the road?',
              note: 'Laws · Compare the two traffic districts, the dated Acts and the plate then in use.',
              to: { view: 'laws', law: '96318', section: 'body:150', plate: '1921-tab' }
            }] },
            { sources: [ROAD_1921_NEWSPAPER] }
          ]
        }
      },
      arms: part('Provincial arms', 'the arms above the department name',
        { x: 427, y: 17, w: 198, h: 172 }, '#coat-of-arms', armsPanel),
      department: part('Department', 'the issuing department in compact serif capitals',
        { x: 222, y: 202, w: 599, h: 43 }, '#department-heading', headingPanel),
      title: part('Title', 'the heavy condensed RULE OF THE ROAD heading',
        { x: 18, y: 267, w: 1010, h: 177 }, '#main-title', {
          eyebrow: 'The display lettering', heading: 'RULE OF THE ROAD',
          lede: 'Very heavy condensed letters frame the smaller stacked OF and THE.',
          blocks: ['The large title is built as clean custom glyphs, preserving its distinctive narrow counters and wide vertical strokes. It is not attributed to an exact historical typeface.']
        }, { hit: 'letters' }),
      instructions: part('Traffic instruction', 'the time, date and KEEP TO THE RIGHT',
        { x: 73, y: 627, w: 908, h: 178 }, '#traffic-instructions', {
          eyebrow: 'The instruction', heading: 'KEEP TO THE RIGHT',
          lede: 'The time and date precede the direction in three bold centred lines.',
          blocks: [
            { facts: [
              ['Time', '6 O’CLOCK SUNDAY MORNING'],
              ['Date', 'JANUARY 1st, 1922'],
              ['Direction', 'KEEP TO THE RIGHT']
            ] },
            'The document is dated December 1921, while the change it announces takes effect in January 1922.'
          ]
        }, { hit: 'letters' }),
      wording: part('Notice wording', 'the legal reference, overtaking exception and closing instruction',
        { x: 17, y: 475, w: 1012, h: 526 }, '#body-copy', {
          eyebrow: 'The notice wording', heading: 'An overtaking exception for street cars',
          lede: 'The notice directs vehicles overtaking traffic in the same direction to pass on the left, “except street cars”.',
          blocks: [
            'The opening cites the “Highway Act Amendment Act, 1920 and 1921”. The closing asks people in charge of vehicles on highways within the Province to govern themselves accordingly.'
          ]
        }, {
          hit: 'letters',
          boxes: [{ x: 17, y: 475, w: 1012, h: 133 }, { x: 29, y: 825, w: 1000, h: 176 }]
        }),
      imprint: part('Imprint', 'the order, minister, department address and date',
        { x: 33, y: 1011, w: 1004, h: 143 }, '#imprint', {
          eyebrow: 'The imprint', heading: 'December 1, 1921',
          lede: 'J. H. King signs as Minister of Public Works; the department’s address is Parliament Buildings, Victoria, B.C.',
          blocks: [
            { facts: [
              ['Department', 'Department of Public Works'],
              ['Address', 'Parliament Buildings, Victoria, B.C.'],
              ['Date', 'December 1, 1921'],
              ['Minister', 'J. H. KING, Minister of Public Works']
            ] }
          ]
        })
    }
  }
}

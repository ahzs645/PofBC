// Clean reconstructions of two supplied newspaper clippings. Their dates identify verified
// appearances in The Summerland Review, not the first release or adoption of either design.
import { POSTERS } from '../catalogue.js'

const AUGUST_REVIEW = 'https://static1.squarespace.com/static/5995f4e96b8f5b9ef7c7355f/t/61f9d1c3b53a1a2a3dd0402b/1643762131748/1946%2BAUG.pdf'
export const NEWSPAPER_NOTICE_SOURCES = {
  'paul-bunyan': {
    label: 'Summerland Museum · The Summerland Review, 8 August 1946, printed page 6 (PDF page 12)',
    href: `${AUGUST_REVIEW}#page=12`
  },
  'hold-that-match': {
    label: 'Summerland Museum · The Summerland Review, 22 August 1946, printed page 7 (PDF page 27)',
    href: `${AUGUST_REVIEW}#page=27`
  }
}
export const NEWSPAPER_NOTICE_ARMS_SOURCE = {
  label: 'PofBC · hatched line reconstruction of the pre-1987 arms (no. 37, a supplied vector reconstruction)',
  href: 'https://github.com/ahzs645/PofBC/blob/1dfae957ee7e8534b9651c85d864b28d94ead59c/research/identity/arms-variants-2026-11-14/reference/reconstruction-hatched-line.svg'
}

const OLD_STANDARD_SOURCE = {
  label: 'Old Standard Project Authors · Old Standard TT, the fitted address lettering',
  href: 'https://github.com/google/fonts/tree/main/ofl/oldstandardtt'
}
const BESLEY_SOURCE = {
  label: 'indestructible type* · Besley, the source of the adapted display serif font',
  href: 'https://github.com/indestructible-type/Besley'
}
const URW_SOURCE = {
  label: 'Artifex Software · URW Base 35 fonts, including C059 Bold and Nimbus Roman Bold / Bold Italic',
  href: 'https://github.com/ArtifexSoftware/urw-base35-fonts'
}
const LIBRE_FRANKLIN_SOURCE = {
  label: 'Impallari Type · Libre Franklin, the tiny government-caption substitute',
  href: 'https://github.com/impallari/Libre-Franklin'
}

const crestPart = (id, prefix, box) => ({
  label: 'Heraldic device', hint: 'the government mark above the headline',
  box, pad: 0.12, layer: `#${prefix}-crest`, hit: 'shape',
  panel: {
    eyebrow: 'The government signature', heading: 'A modern reconstruction of the arms',
    lede: 'A small heraldic device places the advertisement under the provincial government’s name.',
    blocks: [
      'The arms are PofBC’s hatched line reconstruction of the pre-1987 arms: a black-and-white vector redraw with a stag and ram supporting the 1906 shield beneath a crowned lion, and SPLENDOR SINE OCCASU on a forked scroll. Its paths are used unchanged, scaled evenly to the space the arms take in the clipping. It is not a recovered vector of this advertisement’s engraved block.',
      'The two-line caption reads THE GOVERNMENT OF / THE PROVINCE OF BRITISH COLUMBIA. The archival scan supports that reading, but damaged individual letters have been reconstructed.',
      'The tiny caption uses fitted Libre Franklin Bold, supplied as PofBC Forest Newspaper Caption. This is a modern substitute for the indistinct original lettering.',
      { note: 'The position follows the clipping; the drawing does not. The reconstruction was drawn in 2026 against an AI-generated picture in the style of the mid-century printed arms, with its right scroll tail following an unidentified historical printing. It neither reproduces nor dates this advertisement’s engraving.' },
      { sources: [NEWSPAPER_NOTICE_SOURCES[id], NEWSPAPER_NOTICE_ARMS_SOURCE, LIBRE_FRANKLIN_SOURCE] }
    ]
  }
})

const issuerPart = (id, prefix, box) => ({
  label: 'Issuer', hint: 'the Forest Service and its department',
  box, pad: 0.08, layer: `#${prefix}-issuer`, hit: 'letters',
  panel: {
    eyebrow: 'The printed credit', heading: 'British Columbia Forest Service',
    lede: 'The notice names the British Columbia Forest Service and the Department of Lands and Forests.',
    blocks: [
      'Two separate lines give the service and its department. Their different type treatments keep the department prominent while preserving the service’s full name.',
      'The service name uses fitted C059 Bold from the URW Base 35 fonts. The department line uses PofBC Forest Display Serif, an adapted Besley Black. Both are openly licensed reconstruction substitutes; neither is identified as the advertisement’s original metal type.',
      { sources: [NEWSPAPER_NOTICE_SOURCES[id], URW_SOURCE, BESLEY_SOURCE] }
    ]
  }
})

const addressPart = (id, prefix, box) => ({
  label: 'Address', hint: 'Parliament Buildings, Victoria, B.C.',
  box, pad: 0.12, layer: `#${prefix}-address`, hit: 'letters',
  panel: {
    eyebrow: 'The last line', heading: 'Parliament Buildings · Victoria, B.C.',
    lede: 'A small line of capitals closes the advertisement with the government’s location.',
    blocks: [
      'The widely spaced address sits beneath the department name. It provides a location without adding an individual signatory, printer’s credit or publication date to the advertisement itself.',
      'The address uses fitted Old Standard TT Bold, supplied as PofBC Forest Newspaper Text. The source’s widths and spacing are set in the drawing.',
      { sources: [NEWSPAPER_NOTICE_SOURCES[id], OLD_STANDARD_SOURCE] }
    ]
  }
})

const PAUL_ORDER = ['overview', 'headline', 'subhead', 'opening', 'timber', 'action', 'precautions', 'issuer', 'address', 'crest', 'frame']
export const PAUL_BUNYAN_PANEL = {
  id: 'paul-bunyan', order: PAUL_ORDER, regions: PAUL_ORDER.slice(1),
  spotlight: { keep: ['pb-paper'] },
  parts: {
    overview: {
      label: 'Whole notice', box: POSTERS['paul-bunyan'].view, pad: 0.04,
      panel: {
        eyebrow: 'British Columbia Forest Service · newspaper notice',
        heading: 'Paul Bunyan Should Have Written This',
        lede: 'The Forest Service borrows the legendary lumberman’s voice to ask readers to protect forests, jobs and the supply of lumber for housing.',
        blocks: [
          { facts: [
            ['Verified publication', 'The Summerland Review, Thursday 8 August 1946'],
            ['Page', 'Printed page 6; page 12 of the museum’s August 1946 PDF'],
            ['Printed issuer', 'British Columbia Forest Service, Department of Lands and Forests'],
            ['Status', 'Clean vector reconstruction of the supplied clipping'],
            ['Original typefaces', 'Not identified'],
            ['Original print size', 'Unknown']
          ] },
          'The reconstruction follows the clipping’s words, line breaks and typographic hierarchy, with a regularized border and clean paper. The source comparison uses the matching museum scan, composed at its native 300 dpi and rectified to this drawing’s page; it retains the newspaper’s uneven printing and damaged letterforms.',
          { note: 'The dated newspaper establishes one appearance of this advertisement. It does not establish when the design was first issued. The small arms are a modern reconstruction, PofBC’s hatched line drawing; the advertisement’s exact engraving remains unverified.' },
          { sources: [NEWSPAPER_NOTICE_SOURCES['paul-bunyan']] }
        ]
      }
    },
    headline: {
      label: 'Headline', hint: 'the large PAUL BUNYAN capitals',
      box: { x: 145, y: 326, w: 694, h: 99 }, pad: 0.08,
      layer: '#pb-headline', hit: 'letters',
      panel: {
        eyebrow: 'Display lettering', heading: 'PAUL BUNYAN',
        lede: 'Heavy capitals give the lumberman’s name the first and largest emphasis.',
        blocks: [
          'The announcement begins with a name rather than an instruction. The tall, dark sans-serif capitals contrast with the smaller serif lettering that follows.',
          { facts: [
            ['Reconstruction font', 'PofBC Forest Newspaper Display'],
            ['Method', 'Manually constructed curves and individually fitted letter positions'],
            ['Character scope', '18 letters and punctuation marks, plus a space, covering the two notice headlines'],
            ['Original face', 'Not identified']
          ] },
          'The partial font contains uppercase A B H L M N P T U Y, lowercase a c d h l o t, and an exclamation mark. Its generic font spacing differs from the individually fitted positions in the SVG; it is not a complete historical type family.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['paul-bunyan']] }
        ]
      }
    },
    subhead: {
      label: 'Subheading', hint: 'Should Have Written This',
      box: { x: 135, y: 475, w: 717, h: 63 }, pad: 0.1,
      layer: '#pb-subhead', hit: 'letters',
      panel: {
        eyebrow: 'The headline’s second line', heading: 'Should Have Written This',
        lede: 'The subheading turns the famous name into the setup for an imagined appeal.',
        blocks: [
          'Narrow, heavy serif letters form a separate line beneath PAUL BUNYAN. This second voice recurs in the central instruction and department name.',
          'PofBC Forest Display Serif is an adapted, renamed Besley Black substitute. Its lowercase height and i dots were adjusted for the condensed setting, and its words are fitted to the source. The bundled font is limited to the characters used in these display lines.',
          { note: 'The original condensed serif face has not been identified. This font recreates the treatment without claiming to recover that historical face.' },
          { sources: [BESLEY_SOURCE] }
        ]
      }
    },
    opening: {
      label: 'Opening paragraph', hint: 'the imagined words of a legendary lumberman',
      box: { x: 139, y: 601, w: 715, h: 148 }, pad: 0.08,
      layer: '#pb-opening', hit: 'letters',
      panel: {
        eyebrow: 'The opening argument', heading: '“Unrestrained language”',
        lede: 'A large initial H leads into the claim that Paul Bunyan would have spoken forcefully about forest fires.',
        blocks: [
          'HAD Paul Bunyan, the legendary figure of wood-lore, written this he would have used unrestrained language in asking the people of British Columbia to guard against forest fires.',
          'The advertisement invokes the character through words alone. There is no lumberman illustration on this sheet.',
          'The body copy uses Nimbus Roman Bold, selected through controlled comparisons with the scan. Every paragraph is one size, measured from the scan’s x-height and ascenders. Each word sits where it was registered on the scan, at close to the font’s natural width. The separate initial H uses C059 Bold within its measured original footprint, and the narrower AD after it keeps its measured width.',
          'These are fitted modern substitutes. The original foundry faces remain unidentified.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['paul-bunyan'], URW_SOURCE] }
        ]
      }
    },
    timber: {
      label: 'Timber and housing', hint: 'employment, products and critical shortage days',
      box: { x: 140, y: 798, w: 719, h: 225 }, pad: 0.06,
      layer: '#pb-timber', hit: 'letters',
      panel: {
        eyebrow: 'The practical argument', heading: 'Timber, employment and housing',
        lede: 'The second paragraph links the loss of trees to future timber yields, workers’ jobs, markets for local products and lumber for housing.',
        blocks: [
          'Forest fires are not only dangerous and costly, but they deprive great areas of future yields of timber—timber which gives employment to thousands of workers, makes vast markets for British Columbia products, and supplies lumber for housing in these critical shortage days.',
          '“These critical shortage days” is the advertisement’s own description. The reconstruction preserves that wording without supplying an unstated statistic or cause.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['paul-bunyan']] }
        ]
      }
    },
    action: {
      label: 'Prevention appeal', hint: 'PREVENT FOREST FIRES',
      box: { x: 174, y: 1054, w: 646, h: 64 }, pad: 0.09,
      layer: '#pb-action', hit: 'letters',
      panel: {
        eyebrow: 'The central instruction', heading: 'PREVENT FOREST FIRES',
        lede: 'Large condensed serif capitals interrupt the body text with the action the advertisement asks for.',
        blocks: [
          'The line comes after the economic argument and before the paragraph about individual precautions. Its larger scale makes it a second entry point for a reader scanning the newspaper.',
          'It uses PofBC Forest Display Serif, the same fitted Besley-based substitute as the subheading and department name.',
          { sources: [BESLEY_SOURCE] }
        ]
      }
    },
    precautions: {
      label: 'Individual precautions', hint: 'camp fires, matches and cigarettes',
      box: { x: 143, y: 1158, w: 715, h: 184 }, pad: 0.07,
      layer: '#pb-precautions', hit: 'letters',
      panel: {
        eyebrow: 'The final paragraph', heading: 'More than sounding the alarm',
        lede: 'The closing paragraph says that warning others when a fire is discovered must be accompanied by care with the everyday sources of ignition.',
        blocks: [
          'It is not enough that each individual give immediate warning when discovering fire in forest lands. Each person should ensure that precautions are observed when making a camp fire, lighting a match, or smoking a cigarette.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['paul-bunyan']] }
        ]
      }
    },
    issuer: issuerPart('paul-bunyan', 'pb', { x: 101, y: 1484, w: 793, h: 155 }),
    address: addressPart('paul-bunyan', 'pb', { x: 166, y: 1680, w: 654, h: 32 }),
    crest: crestPart('paul-bunyan', 'pb', { x: 421, y: 99, w: 158, h: 152 }),
    frame: {
      label: 'Border', hint: 'the repeated short rules around the advertisement',
      box: { x: 8, y: 8, w: 984, h: 1794 }, pad: 0.03,
      layer: '#pb-border', hit: 'shape',
      panel: {
        eyebrow: 'The newspaper frame', heading: 'A border made from short rules',
        lede: 'Repeated dark strokes make a strong perimeter around the advertisement.',
        blocks: [
          'The reconstruction straightens and regularizes the frame. The adjacent newspaper column, scan specks and irregular ink coverage remain in the reference image rather than becoming part of the clean vector.',
          'At each corner, shortened strokes meet along a narrow diagonal gap. These mitred joins follow the construction visible in the source.',
          'The drawing’s dimensions describe a working canvas, not a measured size of the original newspaper advertisement.'
        ]
      }
    }
  }
}

const MATCH_ORDER = ['overview', 'headline', 'warning', 'timber', 'rangers', 'action', 'issuer', 'address', 'crest', 'frame']
export const HOLD_THAT_MATCH_PANEL = {
  id: 'hold-that-match', order: MATCH_ORDER, regions: MATCH_ORDER.slice(1),
  spotlight: { keep: ['hm-paper'] },
  parts: {
    overview: {
      label: 'Whole notice', box: POSTERS['hold-that-match'].view, pad: 0.04,
      panel: {
        eyebrow: 'British Columbia Forest Service · newspaper notice',
        heading: 'Hold That Match!',
        lede: 'A simple act—discarding a lighted match—becomes the starting point for an appeal about timber, personal responsibility and human lives.',
        blocks: [
          { facts: [
            ['Verified publication', 'The Summerland Review, Thursday 22 August 1946'],
            ['Page', 'Printed page 7; page 27 of the museum’s August 1946 PDF'],
            ['Printed issuer', 'British Columbia Forest Service, Department of Lands and Forests'],
            ['Status', 'Clean vector reconstruction of the supplied clipping'],
            ['Original typefaces', 'Not identified'],
            ['Original print size', 'Unknown']
          ] },
          'The reconstruction keeps the headline, three paragraphs, prevention line and government signature in the clipping’s order. The source comparison uses the matching museum scan, composed at its native 300 dpi and rectified to this drawing’s page. That complete archive scan also supplies the bottom border missing from the supplied screenshot.',
          { note: 'The newspaper date establishes this appearance of the advertisement, not its first issue. The arms are a modern reconstruction, PofBC’s hatched line drawing, standing in for an engraving that has not been recovered as a source vector.' },
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match']] }
        ]
      }
    },
    headline: {
      label: 'Headline', hint: 'the large Hold That Match! lettering',
      box: { x: 115, y: 371, w: 778, h: 98 }, pad: 0.08,
      layer: '#hm-headline', hit: 'letters',
      panel: {
        eyebrow: 'Display lettering', heading: 'Hold That Match!',
        lede: 'A mixed-case command in heavy, narrow letters makes the advertisement’s main instruction immediate.',
        blocks: [
          'The broad spaces between the three words and the final exclamation mark keep the heading distinct from the dense serif paragraphs below.',
          { facts: [
            ['Reconstruction font', 'PofBC Forest Newspaper Display'],
            ['Method', 'Manually constructed curves and individually fitted letter positions'],
            ['Character scope', 'The letters used by this heading and PAUL BUNYAN, with an exclamation mark and a space'],
            ['Original face', 'Not identified']
          ] },
          'The accompanying installable font has generic spacing. The SVG places its letters individually to follow this clipping; the font covers the two headlines rather than a complete alphabet.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match']] }
        ]
      }
    },
    warning: {
      label: 'Match warning', hint: 'one lighted match and the loss of timber',
      box: { x: 179, y: 593, w: 656, h: 140 }, pad: 0.08,
      layer: '#hm-opening', hit: 'letters',
      panel: {
        eyebrow: 'The opening paragraph', heading: '“DON’T throw away a lighted match”',
        lede: 'A large initial D introduces the specific action the reader is asked to avoid.',
        blocks: [
          'DON’T throw away a lighted match, when you’re in a forest area. One single match improperly extinguished, can mean the loss of thousands of dollars worth of valuable timber.',
          'The punctuation and phrasing are preserved as historical copy, including the comma after “extinguished”.',
          'Nimbus Roman Bold supplies the body copy. Each paragraph is sized from the scan’s x-height and ascenders, and each word sits at its registered position, close to the font’s natural width. The separate initial D uses C059 Bold within its measured original footprint. Both are fitted modern substitutes; the original typefaces remain unidentified.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match'], URW_SOURCE] }
        ]
      }
    },
    timber: {
      label: 'Business and human lives', hint: 'why prevention is every reader’s business',
      box: { x: 179, y: 790, w: 657, h: 215 }, pad: 0.06,
      layer: '#hm-timber', hit: 'letters',
      panel: {
        eyebrow: 'The second paragraph', heading: '“Your business, and duty”',
        lede: 'The argument expands from the value of timber to the danger to people.',
        blocks: [
          'Timber is one of British Columbia’s biggest industries. Directly, or indirectly, it’s your business too—your business, and duty, to prevent forest fires. Forest fires not only cause material damage—human lives, too, are many times threatened and taken.',
          'The appeal speaks directly to the reader, repeating “your business” before naming prevention as a duty.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match']] }
        ]
      }
    },
    rangers: {
      label: 'Rangers and responsibility', hint: 'one spark can undo a patrol’s work',
      box: { x: 176, y: 1064, w: 656, h: 176 }, pad: 0.07,
      layer: '#hm-rangers', hit: 'letters',
      panel: {
        eyebrow: 'The final paragraph', heading: '“One spark alone can do it”',
        lede: 'The closing paragraph says that patrols depend on people taking care with ignition sources.',
        blocks: [
          'Forest areas are patrolled by watchful Forest Rangers, but their efforts are worthless if your carelessness runs rampant. It doesn’t take much to start a timber stand blazing. One spark alone can do it. So be careful with that match.',
          'The last sentence returns to the object named in the headline, completing the advertisement’s argument.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match']] }
        ]
      }
    },
    action: {
      label: 'Prevention appeal', hint: 'the spaced italic PREVENT FOREST FIRES line',
      box: { x: 260, y: 1314, w: 484, h: 26 }, pad: 0.12,
      layer: '#hm-action', hit: 'letters',
      panel: {
        eyebrow: 'The closing instruction', heading: 'PREVENT FOREST FIRES',
        lede: 'Widely spaced italic capitals condense the three paragraphs into a short closing appeal.',
        blocks: [
          'The line is much smaller than the headline. Its spacing and the white area around it give it emphasis before the government credit at the foot.',
          'The reconstruction uses Nimbus Roman Bold Italic from the URW Base 35 fonts. PREVENT FOREST is spaced widely, while FIRES remains tighter, following the source. The font is a fitted substitute, not an identification of the original face.',
          { sources: [NEWSPAPER_NOTICE_SOURCES['hold-that-match'], URW_SOURCE] }
        ]
      }
    },
    issuer: issuerPart('hold-that-match', 'hm', { x: 97, y: 1490, w: 795, h: 154 }),
    address: addressPart('hold-that-match', 'hm', { x: 169, y: 1686, w: 668, h: 29 }),
    crest: crestPart('hold-that-match', 'hm', { x: 417, y: 121, w: 163, h: 151 }),
    frame: {
      label: 'Border', hint: 'the thin rectangular newspaper frame',
      box: { x: 13, y: 13, w: 974, h: 1804 }, pad: 0.03,
      layer: '#hm-border', hit: 'shape',
      panel: {
        eyebrow: 'The newspaper frame', heading: 'A single thin rule',
        lede: 'A quiet rectangular border separates the advertisement from the surrounding newspaper.',
        blocks: [
          'The clean vector regularizes the frame and removes the neighboring article fragments and scan marks. The matching archive scan supplies its complete bottom edge and remains available for comparison.',
          'The drawing uses working proportions derived from the clipping; its canvas is not a measurement of the original printed advertisement.'
        ]
      }
    }
  }
}

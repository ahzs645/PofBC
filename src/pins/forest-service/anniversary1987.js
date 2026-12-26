import { definePin } from '../pinRecord.js'
import { diameterWords, faceView, recessedButton } from '../construction.js'

const PHOTO_SOURCE = {
  label: 'Supplied front and reverse photographs, received 10 December 2026; original photographs retain their seller watermark'
}
const GUIDE_SOURCE = {
  label: 'Supplied clean image, received 10 December 2026; modern layout guide, not a historical printing master'
}
const OVAL_SOURCE = {
  label: 'PofBC Departmental Logos: the shared Forest Service tree oval',
  href: 'https://projects.ahmadjalil.com/PofBC/?view=internal&internal=forests&internal-logo=forest-service'
}
const SLOGAN_FONT = {
  label: 'P052 Bold · URW Base 35',
  href: 'https://github.com/ArtifexSoftware/urw-base35-fonts/blob/master/fonts/P052-Bold.otf'
}
const RIBBON_FONT = {
  label: 'Lilita One · Juan Montoreano',
  href: 'https://fonts.google.com/specimen/Lilita+One'
}
const OVAL_LINK = {
  label: 'Forest Service oval',
  note: 'The existing vector used for this reconstruction',
  to: { view: 'internal', internal: 'forests', 'internal-logo': 'forest-service' }
}

export const ANNIVERSARY_1987_CONSTRUCTION = recessedButton({
  fittingStyle: 'brooch-pin', fittingColor: '#aa8b42', fittingStatus: 'seen',
  edgeText: { text: 'PJ NOVELTY CO LTD', at: -14, cap: 1.6, color: '#56604f' },
  face: { svg: 'forest-service-75-years-1987.svg', background: '#F3F5ED' },
  evidence: [
    'The supplied front shows a glossy round printed button with an ivory and green design.',
    'The reverse shows a broad silver metal shoulder around a recessed centre, with a brass-coloured horizontal safety pin below the centre.',
    'The two wire legs, left spring and right clasp follow visible features in the photograph; their dimensions are estimates.',
    'The edge carries the maker’s line “PJ NOVELTY CO LTD”, read from the reverse photograph in eBay listing 366850523678.',
    'No scale or physical measurements were supplied. Diameter, dome, depth, metal thickness and fitting dimensions are illustrative.',
    'The print reuses the requested PofBC Forest Service vector. Its heavier lettering and diamond separators differ from the photographed impression.',
    'The artwork follows the front photograph aligned to the rim. The modern guide supplies the colours.'
  ],
  note: 'Visual reconstruction from the front and back photographs. The recessed back and brass-coloured safety pin follow the specimen; the 57 mm diameter and all depths are illustrative.'
})

const view = faceView(ANNIVERSARY_1987_CONSTRUCTION)

export const ANNIVERSARY_1987_PIN = definePin({
  id: 'forest-service-75-years-1987',
  title: 'Managing For The Future',
  blurb: 'The Forest Service’s 75th anniversary: 1912–1987, with a green forest and the shared oval.',
  when: 'Inscribed 1987',
  construction: ANNIVERSARY_1987_CONSTRUCTION,
  spotlight: { keep: ['fs75-paper'] },
  // Hit targets are painted back to front; the reading order stays below with the stories.
  regions: ['body', 'trees', 'emblem', 'anniversary', 'slogan'],
  parts: {
    overview: {
      label: 'Whole button', pad: 0.04,
      panel: {
        eyebrow: 'British Columbia Forest Service · 1912–1987',
        heading: 'Managing For The Future',
        lede: 'A 75th anniversary button with the Forest Service oval, a curved anniversary ribbon and a field of green trees.',
        blocks: [
          { facts: [
            ['Date on the button', '1912 · 75 YEARS · 1987'],
            ['Slogan', '“Managing For The Future”'],
            ['Format', 'Round printed pin-back button'],
            ['Status', 'Vector reconstruction from the photographed button'],
            ['Size in 3D', diameterWords(ANNIVERSARY_1987_CONSTRUCTION)]
          ] },
          { links: [OVAL_LINK] },
          { downloads: [{ label: 'Editable SVG · P052 Bold and Lilita One', file: 'pins/forest-service-75-years-1987-editable.svg' }] },
          { figure: 'front-photo', alt: 'Original photograph of the Forest Service 75 years Managing For The Future button', caption: 'The supplied front photograph, with its glare, perspective and watermark retained.' },
          { note: 'Install the two typefaces below to edit the lettering. The Forest Service oval keeps its Kabel Black outlines.' },
          { sources: [SLOGAN_FONT, RIBBON_FONT, PHOTO_SOURCE, GUIDE_SOURCE, OVAL_SOURCE] }
        ]
      },
      story: ['In 1987 the Forest Service marked 75 years with a message about what came next. The dates fit on a small ribbon, while “Managing For The Future” stretches across a forest of young trees.'],
      storySources: [PHOTO_SOURCE]
    },
    emblem: {
      label: 'Forest Service oval', hint: 'the shared vector',
      box: { x: 160, y: 92, w: 347, h: 412 }, pad: 0.06,
      layer: '#fs75-emblem', hit: 'shape',
      panel: {
        eyebrow: 'The emblem', heading: 'Forest Service · British Columbia',
        lede: 'The tree, mountain landscape, oval and lettering reuse the existing Forest Service artwork from Departmental Logos.',
        blocks: [
          { links: [OVAL_LINK] },
          { note: 'The reconstruction keeps the shared oval’s outlines, with lighter lettering and smaller diamonds. The specimen has small dots and a slightly different landscape.' },
          { sources: [OVAL_SOURCE, PHOTO_SOURCE] }
        ]
      },
      story: ['The emblem reuses the collection’s Forest Service vector. Its diamond separators and heavier lettering remain visible, while the specimen has small dots and lighter letters.'],
      storySources: [OVAL_SOURCE, PHOTO_SOURCE]
    },
    anniversary: {
      label: '75 years', hint: '1912 to 1987',
      box: { x: 131, y: 407, w: 411, h: 155 }, pad: 0.06,
      layer: '#fs75-ribbon', hit: 'shape',
      panel: {
        eyebrow: 'The anniversary', heading: '1912 · 75 YEARS · 1987',
        lede: 'Cream lettering follows a folded green ribbon beneath the oval, with a year on each raised end.',
        blocks: [
          { facts: [['Evidence for the year', 'The printed 1987 inscription'], ['Ribbon lettering', 'Outlined Lilita One, fitted as a modern visual substitute']] },
          { note: 'Each date sits on a folded end. The larger letters follow the curve of the centre band. The original typeface is unknown.' },
          { note: 'The dates identify the anniversary represented by the button. They do not establish when this specimen was manufactured or when the oval design was adopted.' },
          { sources: [PHOTO_SOURCE, RIBBON_FONT] }
        ]
      },
      story: ['The ribbon reads 1912, 75 YEARS and 1987. Its dates identify the anniversary shown on the object.'],
      storySources: [PHOTO_SOURCE]
    },
    slogan: {
      label: 'Managing For The Future', hint: 'two lines of slanted lettering',
      box: { x: 116, y: 505, w: 804, h: 286 }, pad: 0.05,
      layer: '#fs75-slogan', hit: 'shape',
      panel: {
        eyebrow: 'The slogan', heading: '“Managing For The Future”',
        lede: 'Large dark green serif letters slope across the trees in two lines, preserving the quoted wording on the button.',
        blocks: [
          { facts: [['Lettering', 'Outlined P052 Bold with fitted slant, capitals and spacing'], ['Original typeface', 'Unverified']] },
          { note: 'The capital letters sit slightly below the baseline of each word. Both lines are editable in the SVG under About.' },
          { sources: [PHOTO_SOURCE, SLOGAN_FONT] }
        ]
      },
      story: ['“Managing For” sits above “The Future”, in oversized slanted serif lettering. Both lines and their quotation marks are outlined in the vector recreation.'],
      storySources: [PHOTO_SOURCE]
    },
    trees: {
      label: 'The forest pattern', hint: 'small trees becoming a forest',
      box: { x: 540, y: 55, w: 370, h: 470 }, pad: 0.03,
      layer: '#fs75-trees', hit: 'shape',
      panel: {
        eyebrow: 'The background', heading: 'A forest in perspective',
        lede: 'Small pale green conifers at the top become larger and closer together toward the lower edge.',
        blocks: [
          { palette: [
            { name: 'Dark green, clean guide', value: '#1D4727' },
            { name: 'Pale green, clean guide', value: '#A2BFA3' },
            { name: 'Cream, clean guide', value: '#F3F5ED' }
          ] },
          { note: 'One master conifer is reused by ten SVG row patterns. Each row sets its size and offset in the same coordinate frame as the comparison images. The palette is sampled from the clean guide; it does not establish the original printing inks.' },
          { sources: [PHOTO_SOURCE, GUIDE_SOURCE] }
        ]
      },
      story: ['The triangular background trees grow in scale down the button and merge into a pale green field. Their simple geometry is separate from the detailed tree inside the oval.'],
      storySources: [PHOTO_SOURCE]
    },
    body: {
      storyCamera: 'back',
      label: 'Button and pin back', hint: 'rolled rim and brass-coloured pin',
      box: view, pad: 0.04,
      layer: '#fs75-paper',
      panel: {
        eyebrow: 'The object', heading: 'A glossy button with a recessed back',
        lede: 'The printed face rolls over the edge above a silver metal back. A brass-coloured safety pin crosses the lower half of its recessed centre.',
        blocks: [
          { facts: [
            ['Visible construction', 'Domed print, rolled rim and recessed metal back'],
            ['Fastening', 'Two wire legs, a left spring and a right clasp'],
            ['Rim inscription', 'P.J. NOVELTY CO. LTD.; punctuation is faint'],
            ['Physical dimensions', 'Not measured']
          ] },
          { note: ANNIVERSARY_1987_CONSTRUCTION.note },
          { figure: 'back-photo', alt: 'Original reverse photograph showing a recessed silver back and a horizontal brass-coloured safety pin', caption: 'The supplied reverse photograph documents the recessed centre, pin arrangement and maker inscription on the wrap edge.' },
          { sources: [PHOTO_SOURCE] }
        ]
      },
      story: ['The reverse has a broad metal shoulder around a recessed centre and a brass-coloured safety pin below it. The 3D version follows that construction at illustrative dimensions.'],
      storySources: [PHOTO_SOURCE]
    }
  }
})

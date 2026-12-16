import { EXPO_86_PLACE } from '../../events/eventPlaces.js'
import { definePin, pinSeries } from '../pinRecord.js'
import { diameterWords, enamelPin, roundButton } from '../construction.js'
import { objects } from '../../gallery/designObjects.js'
import { dieLine, metal } from './outline.js'

const badge = roundButton({
  diameterMm: 75, diameterStatus: 'measured',
  face: { svg: 'expo-86-button.svg', background: '#c5b98c', view: { w: 750, h: 750 } },
  evidence: [
    'Canada Modern CM165 gives a diameter of 75 mm. The photograph shows a round face with a gold ground and a rolled edge.',
    'The photograph shows the front only. Curvature, material and reverse hardware are estimates.'
  ],
  note: 'The size follows the catalogue. The tin back and wire fastener are illustrative.'
})

const lapel = enamelPin({
  widthMm: 11, sizeStatus: 'measured', fittingColor: metal,
  face: {
    svg: 'expo-86-lapel-pin.svg', background: metal, metal,
    view: { w: 517, h: 658 }, outline: { d: dieLine, x: 0, y: 0 }
  },
  evidence: [
    'Canada Modern CM351 lists 14 × 11 mm. The photograph shows the longer dimension upright.',
    'Blue and white enamel meet thin lines of gold-tone metal. The front photograph does not establish enamel depth, metal composition or fastening.'
  ],
  note: 'The outline follows the photographed pin. The thickness, soft enamel, post and clutch are illustrative.'
})

function expoPin({ id, title, blurb, construction, story, details }) {
  const { art, file, source } = objects.find(item => item.pin === id)
  const credit = { label: source.title, href: source.url }
  const button = construction === badge
  return definePin({
    id, title, blurb, construction, file: art, photo: 'design-history/' + file,
    when: 'From 1982', spotlight: {},
    parts: {
      overview: {
        label: button ? 'Whole button' : 'Whole pin', pad: 0.05,
        panel: {
          eyebrow: 'Vancouver · Expo 86', heading: title, lede: blurb,
          blocks: [
            { facts: [
              ['Designers', 'Ian MacLeod and Frank Mayrs'],
              ['Symbol', '1980, when the fair was still called Transpo 86'],
              ['Object', 'From 1982, according to Canada Modern'],
              ['Exhibition', '2 May to 13 October 1986 in Vancouver'],
              ['Status', 'Vector reconstruction from the catalogue photograph'],
              ['Size in 3D', diameterWords(construction)]
            ] },
            { note: construction.note },
            { figure: 'front-photo', alt: title + ' photographed from the front', caption: source.title + ' · Archive photograph' },
            { sources: [credit] },
            { links: [
              { label: 'Expo 86', note: 'Browse the event collection.', to: { ...EXPO_86_PLACE, section: 'pins' } },
              { label: 'Expo 86 Corporation', note: 'Compare the symbols and wordmarks.', to: { view: 'gallery', logos: 'collected-expo-86-corporation' } },
              { label: 'The Expo 86 poster', note: 'See the mark on a larger scale.', to: { view: 'posters', poster: 'expo-86-davidson' } }
            ] }
          ]
        },
        story: [story], storySources: [credit]
      },
      ...details
    }
  })
}

export const EXPO_PINS = pinSeries(
  expoPin({
    id: 'expo-86-button', title: 'Expo 86 pinback button', construction: badge,
    blurb: 'A blue 86 sits inside a ring of black type on a gold ground.',
    story: 'Vancouver’s world’s fair opened in May 1986, but this button had a job to do before anyone arrived. It advertised the coming exposition and later doubled as a souvenir.',
    details: {
      numerals: {
        label: 'The 86', hint: 'three interlocking circles',
        box: { x: 185, y: 185, w: 390, h: 390 }, pad: 0.07, layer: '#exb-numerals',
        panel: {
          eyebrow: 'The symbol', heading: 'Three circles make two numbers',
          lede: 'Two rings form an eight. A third ring with a diagonal stroke completes the six.',
          blocks: [{ palette: [{ name: 'Blue, approximate', value: '#006c84' }] }]
        },
        story: ['Follow the diagonal down from the upper right. It ends just where all three rings meet.']
      },
      legend: {
        label: 'The inscription', hint: 'the name, year and city',
        box: { x: 27, y: 27, w: 696, h: 696 }, pad: 0.04, layer: '#exb-legend',
        panel: {
          eyebrow: 'Lettering', heading: 'Vancouver Canada',
          lede: 'Two dots separate THE 1986 WORLD EXPOSITION from VANCOUVER CANADA. Small TM letters appear twice.',
          blocks: [{ note: 'The reconstruction fits outlines from TeX Gyre Heros Bold to the two arcs. The original typeface is unconfirmed.' }]
        },
        story: ['The two lines run in opposite directions around the rim. That turn keeps the city and country upright below the symbol.']
      }
    }
  }),
  expoPin({
    id: 'expo-86-lapel-pin', title: 'Expo 86 lapel pin', construction: lapel,
    blurb: 'White enamel, a blue field and a metal rim that follows the curves of the 86.',
    story: 'Staff and volunteers wore the little blue Expo pin on their lapels. Visitors could buy one and wear the same symbol home.',
    details: {
      expo: {
        label: 'EXPO', hint: 'the name in metal',
        box: { x: 78, y: 70, w: 349, h: 110 }, pad: 0.12, layer: '#exp-expo',
        panel: {
          eyebrow: 'The name', heading: 'Four rounded capitals',
          lede: 'The ends of the E and X are rounded. The O echoes the circular strokes of the numbers below.',
          blocks: [{ note: 'The letter outlines follow the enamel pin. Their spacing differs from the printed Expo wordmark.' }]
        },
        story: ['The button spells out the full name of the exposition. On an eleven-millimetre-wide pin, four letters have to do the work.']
      },
      numerals: {
        label: 'The 86', hint: 'white enamel',
        box: { x: 54, y: 190, w: 396, h: 404 }, pad: 0.06, layer: '#exp-numerals',
        panel: {
          eyebrow: 'The symbol', heading: 'A single white field',
          lede: 'The rings merge into one shape. Fine metal lines separate the white enamel from the blue openings.',
          blocks: [{ palette: [{ name: 'White enamel, approximate', value: '#fafaff' }] }]
        },
        story: ['Look closely where the loops cross. Small slivers of metal remain in the narrowest openings.']
      },
      body: {
        label: 'The rim', hint: 'the cut edge',
        box: { x: 0, y: 0, w: 517, h: 658 }, pad: 0.05, layer: '#exp-body',
        panel: {
          eyebrow: 'Construction', heading: 'Cut around the lettering',
          lede: 'The top edge runs almost straight above EXPO. On the right, the diagonal tip of the six pushes the edge out to a point.',
          blocks: [{ palette: [{ name: 'Blue enamel, approximate', value: '#165bbe' }, { name: 'Metal, approximate', value: metal }] }]
        },
        story: ['The metal border follows the face all the way around. The same contour defines the edge of the 3D model.']
      }
    }
  })
)

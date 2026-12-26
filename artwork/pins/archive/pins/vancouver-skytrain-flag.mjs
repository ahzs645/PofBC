import { TRANSIT, transitFlag } from './bc-transit-stacked.mjs'

const CREAM = '#f5edcf'
const NAVY = '#12163a'
const RED = '#9a1420'

export default {
  id: 'vancouver-skytrain-flag',
  title: 'SkyTrain under the flag', place: 'Vancouver',
  topic: 'transit',
  listings: ['407295220713'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 241], mm: 18, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'SkyTrain in bookish letters, over two straight lines like a pair of rails.',
  about: [
    'Vancouver’s SkyTrain is lettered here in a graceful book face, under the waving provincial flag of BC Transit.',
    'Two stripes, navy and red, cross the plate below like a pair of rails. The tail of the y dips through the first of them and the line politely breaks to let it pass.'
  ],
  details: [
    { part: 'Name', label: 'SkyTrain', words: 'Fine serif letters, with the arm of the T sheltering the r.' },
    { part: 'Flag', label: 'The waving flag', words: 'British Columbia’s flag on an upright pole, its sun a plain golden dome.' },
    { part: 'Lines', label: 'Two lines', words: 'A navy stripe over a red one, running from edge to edge.' }
  ],
  links: [{ label: 'SkyTrain identity', to: { view: 'gallery', logos: 'collected-skytrain' } }, TRANSIT],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M15 0H285Q300 0 300 15V226Q300 241 285 241H15Q0 241 0 226V15Q0 0 15 0Z',
  draw(k) {
    const name = (words, x, w) => k.text(words, { x, y: 164.500, h: 44, w, align: 'left', font: 'tinos-400', fill: NAVY })
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Plate', k.p(k.rect(263, 206, 5, 19, 18), CREAM)),
      k.layer('Flag', transitFlag(k, { x: 112.500, y: 40, w: 76, h: 72, upright: true, red: RED, blue: NAVY, sun: '#eda01a', edge: '#fbf6e6', line: '#8d8a94', width: 5 })),
      k.layer('Lines', k.p('M19 171H105Q109 178 113 178H19ZM124 171H282V178H117Q122 176 124 171Z', NAVY), k.p(k.rect(263, 7.500, 0, 19, 182), RED)),
      k.layer('Name', name('Sky', 52, 82), name('Train', 127, 123))
    ]
  }
}

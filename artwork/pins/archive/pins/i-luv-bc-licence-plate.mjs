import { wavingFlag } from './bc-pavilion-brushed-gold.mjs'

const BLUE = '#1650ab'
const WHITE = '#f4f5f4'
const SIGN = 'artwork/signs/super-natural/svg/components/Lettering.svg'

export default {
  id: 'i-luv-bc-licence-plate',
  title: 'I LUV BC licence plate',
  place: 'British Columbia',
  topic: 'public',
  listings: ['137885706831'],
  kind: 'plaque',
  size: [300, 187], mm: 27, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A licence plate small enough for a lapel, with I LUV BC for a number.',
  about: [
    'Here is the vanity plate every tourist wanted. It is white with a blue border and four blue bolt slots, and the little waving flag sits where a plate keeps its emblem.',
    'Super, Natural runs along the top and British Columbia along the bottom, in the narrow lettering of the province’s tourism signs.'
  ],
  details: [
    { part: 'Number', label: 'I LUV BC', words: 'Tall, narrow capitals like the ones stamped on a real plate.' },
    { part: 'Flag', label: 'The flag', words: 'The flag of British Columbia waves in the gap between LUV and BC, and is the only thing here that is not just blue.' },
    { part: 'Slogan', label: 'Super, Natural British Columbia', words: 'The tourism slogan is split between the two edges of the plate.' }
  ],
  links: [
    { label: 'Super, Natural British Columbia', to: { view: 'signs', sign: 'super-natural' } },
    { label: 'Super, Natural British Columbia identity', to: { view: 'gallery', logos: 'collected-destination-brand' } }
  ],
  uses: [SIGN],
  backing: { text: [{ lines: ['MADE IN B.C.'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M16 0H284Q300 0 300 16V171Q300 187 284 187H16Q0 187 0 171V16Q0 0 16 0Z',
  draw(k) {
    const letters = { y: 134.5, h: 82, font: 'oswald-600', fill: BLUE, stroke: BLUE, strokeWidth: 1 }
    const slot = (x, y) => k.rect(29, 12, 6, x - 14.5, y - 6)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Border', k.p(k.rect(276, 163, 14, 12, 12), 'none', BLUE, 2.8), k.p(slot(58, 35) + slot(242, 35) + slot(58, 153) + slot(242, 153), BLUE)),
      k.layer('Number', k.text('I', { x: 34.5, w: 11, ...letters }), k.text('LUV', { x: 105.5, w: 97, ...letters }), k.text('BC', { x: 243, w: 67, ...letters })),
      k.layer('Flag', wavingFlag(k, { x: 155, y: 70, w: 50, h: 42, blue: BLUE, red: '#dc4a3c', sun: '#f3c321' })),
      k.layer('Slogan', k.reuse(SIGN, { crop: [91, 476, 1002, 200], x: 100, y: 27, w: 101, h: 20.5, all: BLUE }), k.reuse(SIGN, { crop: [43, 684, 1114, 182], x: 91, y: 141, w: 123, h: 18.5, all: BLUE }))
    ]
  }
}

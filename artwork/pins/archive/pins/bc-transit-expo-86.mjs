import { TRANSIT, transitFlag } from './bc-transit-stacked.mjs'

const WHITE = '#eef0f0'
const NAVY = '#13195a'
const SKY = '#1f77d2'
const EXPO = 'public/identity-collected/expo-86-corporation/expo86-1986-wordmark-rebuilt.svg'

export default {
  id: 'bc-transit-expo-86',
  title: 'BC Transit at Expo 86', place: 'Vancouver',
  topic: 'transit', when: '1986', maker: 'Sytek, North Vancouver',
  listings: ['820414888577'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: WHITE,
  blurb: 'BC Transit’s name and flag over the round blue letters of Expo 86.',
  about: [
    'Expo 86 in Vancouver took transportation as its theme, so the province’s transit system had every reason to wear a pin for it.',
    'BC Transit’s sober name and waving flag take the top of the square. The fair’s soft blue wordmark bounces along below.'
  ],
  details: [
    { part: 'Flag', label: 'The waving flag', words: 'The provincial flag, with a golden sun between the Union Jack and the waves.' },
    { part: 'Name', label: 'BC Transit', words: 'The name is stacked in navy letters.' },
    { part: 'Expo 86', label: 'EXPO 86', words: 'The fair’s own wordmark, with rounded letters that run into one another.' }
  ],
  uses: [EXPO],
  links: [TRANSIT, { label: 'Expo 86', to: { view: 'events', event: 'expo-86' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', text: [{ lines: ['- SYTEK -', 'N. VAN., B.C., CANADA'], x: 0, y: -0.26, style: 'printed' }] }, backSeen: true,
  cut: 'M20 0H280Q300 0 300 20V280Q300 300 280 300H20Q0 300 0 280V20Q0 0 20 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Plate', k.p(k.rect(273, 273, 10, 13.500, 13.500), WHITE)),
      k.layer('Flag', transitFlag(k, { x: 148, y: 32, w: 109, h: 78, red: '#c8432f', blue: NAVY, sun: '#f2c81c' })),
      k.layer('Name', k.text('BC', { x: 41, y: 112, h: 54, w: 96, align: 'left', font: 'arimo-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.8 }), k.text('Transit', { x: 24, y: 186, h: 54, w: 226, align: 'left', font: 'arimo-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.8 })),
      k.layer('Expo 86', k.reuse(EXPO, { x: 41, y: 216, w: 210, h: 44, all: SKY }))
    ]
  }
}

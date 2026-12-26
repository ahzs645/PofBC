const SAGE = '#c8d0b6'
const BLUE = '#0f69ab'
const BLACK = '#1d1b1a'
const SAND = '#d9bd8e'
const ID = 'expo-86-expo-centre'
const WORDMARK = 'public/identity-collected/expo-86-corporation/expo86-1986-wordmark-rebuilt.svg'

export default {
  id: ID,
  title: 'Expo Centre at sunset', place: 'Vancouver', topic: 'expo-pne',
  listings: ['178533875071'],
  kind: 'round', size: [300, 300], mm: 89, sizeFrom: 'ruler', ground: SAGE, when: '1986', maker: 'H.A.S. Buttons, Vancouver',
  blurb: 'The fair’s geodesic dome under a scribbled orange sky.',
  about: [
    'Expo Centre was the silver ball at the end of False Creek. Here it stands in front of the mountains while the sky burns yellow, orange and pink behind it.',
    'The dome outlived the fair and became Science World.'
  ],
  details: [
    { part: 'Expo Centre', label: 'The dome', words: 'Every triangle of the dome is drawn, along with the drum it sits on and the pointed trusses around the deck.' },
    { part: 'Sunset', label: 'The sunset', words: 'Three bands of colour meet in ragged marker strokes above a line of mountains.' },
    { part: 'Expo 86', label: 'Expo 86', words: 'The fair’s wordmark cuts across the base of the picture.' },
    { part: 'Vancouver Canada', label: 'Vancouver Canada', words: 'The host city fills the gap in the blue ring.' }
  ],
  uses: [WORDMARK],
  links: [
    { label: 'Expo 86', to: { view: 'events', event: 'expo-86' } },
    { label: 'Science World identity', to: { view: 'gallery', logos: 'collected-science-world' } }
  ],
  backSeen: true,
  draw(k) {
    const at = (r, deg) => [152.3 + r * Math.sin(deg * Math.PI / 180), 153 - r * Math.cos(deg * Math.PI / 180)].map((v) => v.toFixed(1)).join(' ')
    const ring = `M${at(104.500, 51)}A104.5 104.5 0 0 1 ${at(104.500, 134)}L${at(94.500, 134)}A94.5 94.5 0 0 0 ${at(94.500, 51)}ZM${at(104.500, -51)}A104.5 104.5 0 0 0 ${at(104.500, -134)}L${at(94.500, -134)}A94.5 94.5 0 0 1 ${at(94.500, -51)}Z`
    const word = (extra) => k.reuse(WORDMARK, { x: 47.500, y: 211.500, w: 202, h: 46.500, all: extra })
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), SAGE)),
      k.layer('Ring', k.p(ring, BLUE)),
      k.layer('Sunset', k.p(k.traced(ID, 'sky'), '#ef8558'), k.p(k.traced(ID, 'orange'), '#f39a1b'), k.p(k.traced(ID, 'yellow'), '#f7cf12'),
        k.l(`M${at(89.8, -134)}A89.8 89.8 0 1 1 ${at(89.8, 134)}`, BLACK, 1.3)),
      k.layer('Expo Centre',
        k.p('M84 187Q88 176 116 173.500V163H187V173.500Q214 176 218.500 187V212L206 224H97L84 212Z', SAND), k.c(152, 137, 38.500, SAND),
        k.p(k.traced(ID, 'lines'), BLACK)),
      k.layer('Expo 86', `<g stroke="${SAGE}" stroke-width="14">${word(SAGE)}</g>`, word(BLUE), k.text('TM', { x: 246, y: 258, h: 2.6, font: 'arimo-700', fill: BLUE })),
      k.layer('Vancouver Canada', k.arcText('VANCOUVER CANADA', { cx: 152.3, cy: 153, r: 94.500, h: 12, at: 0, span: 97, font: 'arimo-700', fill: BLUE, stroke: BLUE, strokeWidth: 1.1 }))
    ]
  }
}

const BLUE = '#4fa9c9'
const BLACK = '#161817'
const GOLD = '#e0b23a'
const WHITE = '#f4f1e8'

export default {
  id: 'victoria-undersea-gardens',
  title: 'I Saw the Amazing Undersea Gardens', place: 'Victoria',
  topic: 'towns',
  listings: ['287793791478'],
  kind: 'round', size: [300, 300], mm: 89, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'An octopus has a golden fish by the tail, and the fish cannot believe it.',
  about: ['Visitors to the Undersea Gardens in Victoria went below the water to look the sea life in the eye. This big button was proof that you had done it.', 'The artist had fun. The octopus wraps itself round the fish’s tail, and the fish gapes and blows bubbles over chunky hand-cut letters.'],
  details: [
    { part: 'Fish', label: 'The fish', words: 'Its mouth hangs open and three bubbles escape. The back fin stands up like a row of tents.' },
    { part: 'Octopus', label: 'The octopus', words: 'Two white eyes in a black head, with long arms that curl right round the button’s edge.' },
    { part: 'Undersea Gardens', label: 'Undersea Gardens', words: 'The letters look snipped from paper, and no two of them sit quite level.' },
    { part: 'Saying', label: 'I saw the amazing', words: 'The word amazing turns gold, in case you had missed the point.' }
  ],
  links: [{ label: 'Victoria identity', to: { view: 'gallery', logos: 'collected-municipality-victoria' } }],
  backSeen: true, backStory: 'A wire safety pin is held by two tabs on a flat closed plate.',
  draw(k) {
    const t = (name, fill) => k.p(k.traced('victoria-undersea-gardens', name), fill)
    const arc = (words, o) => k.arcText(words, { cx: 150, cy: 150, r: 135.500, h: 9.6, font: 'arimo-700', ...o })
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), BLUE)),
      k.layer('Waves', k.p('M228 122.500C240 125 252 118 264 111C272 119 284 122 299 120C290 126 272 126 264 120.500C252 128 238 130 228 122.500ZM26 218C40 220 53 214 65 207.500C74 214 87 214.500 99 211C91 219 77 221.500 65 219C51 224 36 225.500 26 218Z', WHITE)),
      k.layer('Fish',
        t('gold', GOLD), k.p('M84 84L100 80L104 112L78 126Z', GOLD),
        k.c(196.6, 64.6, 7, '#8cc4dc'), k.p('M196.600 64.600V60L203.500 59.500Q204.600 62 204 64.600Z', WHITE), t('fish', BLACK),
        [[261, 57.500, 6.6], [263, 75, 5.6], [246.500, 83.500, 3.6]].map(([x, y, r]) => k.c(x, y, r, WHITE))),
      k.layer('Octopus', t('octopus', BLACK), k.p(k.ellipse(66, 105, 20, 24), BLACK), k.rot(-6, 58.5, 125, k.e(58.5, 125, 2.4, 3.4, WHITE)), k.rot(12, 66.6, 125.6, k.e(66.6, 125.6, 2.6, 3.3, WHITE))),
      k.layer('Undersea Gardens', t('white', WHITE), k.p('M281.500 142L291.500 140.500L305 181L294.500 182L291.500 172.500L285.500 173L283.500 183.500L272.500 185.500ZM286.500 164.500L289.500 164L287.500 152.500Z', WHITE)),
      k.layer('Saying', arc('I SAW THE', { at: -25, span: 40.5, fill: BLACK, stroke: BLACK, strokeWidth: 0.6 }), arc('AMAZING', { at: 19.5, span: 39, fill: '#ecd24a', stroke: '#ecd24a', strokeWidth: 0.6 }),
        k.arcText('VICTORIA, B.C.', { cx: 150, cy: 150, r: 142.500, h: 17, at: 179, inside: true, span: 49, font: 'jost-700', fill: BLACK, stroke: BLACK, strokeWidth: 0.6 }))
    ]
  }
}

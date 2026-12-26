const WHITE = '#f3f1ea'
const PURPLE = '#a0289a'
const BLACK = '#29272a'

export default {
  id: 'prince-george-cjci-620',
  title: 'CJCI 620, the sounds of your life',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['124035466727'],
  kind: 'round',
  size: [300, 300], mm: 57, sizeFrom: 'usual', ground: WHITE,
  blurb: 'Prince George radio in purple and black: CJCI, 620 on the dial, “the sounds of your life”.',
  about: ['CJCI broadcast from Prince George at 620 on the AM dial, and this button carries its slogan, “the sounds of your life”.', 'The slogan is set so tightly that the letters lock together: the d of “sounds” drops down to become the l of “life”, and the o of “your” tucks under the u above it.'],
  details: [
    { part: 'Station mark', label: 'CJ 620', words: 'A small square monogram folds the call letters C and J into each other, next to the dial number.' },
    { part: 'Slogan', label: 'The sounds of your life', words: 'Fat, friendly letters share strokes from one line to the next.' },
    { part: 'Outline', label: 'Purple outline', words: 'One thin line follows the whole block of words, like a sticker cut to shape.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backSeen: true,
  draw(k) {
    const small = { y: 199, h: 8.300, font: 'michroma-400', fill: BLACK }
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Outline', k.p('M40.500 93Q40.500 88.500 45 88.500H78Q82 88.500 83.500 93.500Q83 87.500 88 87.500H129Q132.500 87.500 134.500 91Q137 86.700 141 86.700H172Q175 87 176.500 90Q179 86 183 86H213Q220.500 86 221.500 94L222.500 110Q228 105 233 107Q236 109 236 113V121H252Q258 121.500 259 129Q258 136 262 139.500Q275 139 277 148Q276 152 284 154.500Q294 160 294 171Q293 186 282 189H257V196Q256 201 250 201.500H240Q236 204.500 231 202.500L122 204V198H109V205L73 204.500Q64 204 63 197V191Q50 192 46 181Q43 169 53 158.500H16Q9.500 155 10 146L11.500 136Q6.500 131 9 127Q11 119 17 118H25L40.500 110Z', 'none', PURPLE, 1.300)),
      k.layer('Station mark',
        k.p('M48 98Q48 96.500 49.500 96.500H60.500V103H56.500Q55 103 55 104.500V112.500Q55 114.500 57 114.500H65.500Q67.500 114.500 67.500 112.500V104H74V122H48Z', PURPLE), k.p(k.rect(6, 5.500, 1.500, 68, 95.500), PURPLE),
        k.p(k.rect(31.500, 32, 3.500, 45.300, 93.200), 'none', BLACK, 1.100), k.l('M63.200 93.500V105.500H60Q57.800 105.500 57.800 107.500V110Q57.800 112 60 112H63Q65.200 112 65.200 110V102.300H76.500', BLACK, 1.100),
        k.l('M89 94L84 124.500', BLACK, 1),
        k.text('620', { x: 155.500, y: 121.300, h: 28, w: 118.500, font: 'michroma-400', fill: PURPLE, stroke: PURPLE, strokeWidth: 4.6 })),
      k.layer('Slogan', k.p(k.traced('prince-george-cjci-620', 'words'), BLACK)),
      k.layer('Station', k.text('CJCI', { ...small, x: 87, w: 35 }), k.text('Prince', { ...small, x: 152, w: 50 }), k.text('George', { ...small, x: 220, w: 60 }))
    ]
  }
}

const CREAM = '#efe9d8'
const RED = '#c42b36'
const GREEN = '#1d8a66'

export default {
  id: 'we-love-kelowna',
  title: 'We love Kelowna', place: 'Kelowna', topic: 'towns',
  listings: ['116053752885'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'Give a heart a stem and a leaf, and it is an Okanagan apple.',
  about: [
    'The whole idea fits in one shape. A red heart gets a green stem and a leaf, and turns into an apple from the orchards round Kelowna.',
    'The words are all in small letters, in the soft fat serif that buttons loved in the 1970s.'
  ],
  details: [
    { part: 'Apple', label: 'Heart or apple', words: 'The heart comes to a sharp point like a valentine, but the dip at the top is where the stem goes in.' },
    { part: 'Words', label: 'We love Kelowna', words: 'Three small words in cream, sitting high where the heart is widest.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backing: { pattern: 'smooth', fitting: 'safety-pin' }, backSeen: true,
  draw(k) {
    const line = (words, y, x, w) => k.text(words, { x, y, h: 25, w, font: 'young-serif-400', fill: CREAM, stroke: CREAM, strokeWidth: 0.8 })
    return [
      k.layer('Ground', k.p('M-20 -20H320V320H-20Z', CREAM)),
      k.layer('Apple', k.p('M141 86C124 72 108 70 94 71C60 73 35 100 35 142C35 172 48 196 66 215C88 238 114 252 128 278C142 256 168 240 194 220C222 198 241 176 241 141C241 98 214 75 183 75C166 75 152 78 141 86Z', RED)),
      k.layer('Leaf', k.p('M138 86C138 71 139 60 143 49L141 42L156 38.500L158.500 46H164C170 33 178 25 189 25C201 25 208 33 221 37C222 54 210 63 194 63C180 63 172 52 164 48.500C151 51 148 62 146 84Z', GREEN)),
      k.layer('Words', line('we', 145, 96, 46), line('love', 151, 170, 69), line('kelowna', 178, 135, 143))
    ]
  }
}

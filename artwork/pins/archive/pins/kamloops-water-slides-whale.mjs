const PAPER = '#e4ebe2'
const INK = '#241f1a'
const GREY = '#807f78'

export default {
  id: 'kamloops-water-slides-whale',
  title: 'Had a whale of a day at Kamloops Water Slides',
  place: 'Kamloops',
  topic: 'festivals',
  listings: ['115301156624'],
  kind: 'round',
  size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: PAPER,
  blurb: 'A pleased grey whale tells the world where you spent the day.',
  about: ['A day on the Kamloops Water Slides earned you a whale. This one curls round the button with a sly smile, its tail in the air by the last letter of SLIDES.', 'It is printed in black and grey on white, with hand drawn lettering.'],
  details: [
    { part: 'Whale', label: 'The whale', words: 'The whale has a raised eyebrow, a crooked grin and a tail that breaks into the lettering above.' },
    { part: 'Name', label: 'Kamloops Water Slides', words: 'Brush script leads into SLIDES in fat bulging letters, bent like a chute.' },
    { part: 'Slogan', label: 'Had a whale of a day!!', words: 'The joke is in wobbly outlined capitals, with two exclamation marks.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }, { label: 'I made a splash at Kamloops Waterslide', to: { view: 'pins', pin: 'kamloops-waterslide-orca' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.traced(this.id, name)
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), PAPER)),
      k.layer('Whale',
        k.p(t('body'), GREY), k.p('M240 86C250 83 257 87 264 88.3Q275 90 285.5 89.5Q283 98 276 103Q262 108.5 240 109.5Z', GREY),
        k.p(t('lines'), INK, INK, 1), k.l('M243 85.5C251 83.5 257 87 264 88.3Q275 90 283 89.5M286.5 85Q287 96 276 103.5Q264 109 243 109.8', INK, 2.7)),
      k.layer('Name', k.p(t('script'), INK), k.p(t('slides'), INK)),
      k.layer('Slogan', k.p(t('words') + t('words2') + t('words3'), INK),
        k.l('M56 238Q58 233 63 234L67 236Q70 238 69 242L67 252Q65 256 60 255L54 252Q51 250 52 246ZM58.5 244Q59 239 62 239.5Q64.5 240 64 244Q63 249 60.5 248.5Q58 248 58.5 244ZM74 239L87 242L85 250L79.5 248L78.5 252L84 254L82.5 258L77.5 256L74 262L67.5 259ZM100 248L111 250L114.5 274L106.5 273L104 264L99 264L97 272L88.5 270ZM102 254L106.5 254.5L105.5 261.5L100.5 260.5Z', INK, 2.6))
    ]
  }
}

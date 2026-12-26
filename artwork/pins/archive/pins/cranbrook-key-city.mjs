const WHITE = '#f3f1ef'
const KEY = '#b5773a'
const INK = '#6d625c'

export default {
  id: 'cranbrook-key-city',
  title: 'Cranbrook, Key City of the Kootenays',
  place: 'Cranbrook',
  topic: 'towns',
  listings: ['177223772451'], lot: true,
  kind: 'brooch',
  size: [300, 162], mm: 45, sizeFrom: 'usual', ground: WHITE,
  blurb: 'One old-fashioned gold key, for the Key City of the Kootenays.',
  about: [
    'Cranbrook has long called itself the Key City of the Kootenays, and this badge shows exactly that: a big door key and nothing else.',
    'It is a white capsule with everything printed in warm brown and gold.'
  ],
  details: [
    { part: 'Key', label: 'The key', words: 'A round bow, a long straight shank and one stepped bit, drawn flat like a key on a hook.' },
    { part: 'Lettering', label: 'Name and nickname', words: 'The city’s name is in soft small letters above the key, with the nickname in capitals below.' }
  ],
  links: [
    { label: 'Cranbrook identity', to: { view: 'gallery', logos: 'collected-municipality-cranbrook' } }
  ],
  backColor: '#e6e2dc', backSeen: false,
  cut: 'M81 0H219A81 81 0 0 1 219 162H81A81 81 0 0 1 81 0Z',
  draw(k) {
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Key',
        `<path d="${k.ellipse(43, 71, 23, 43)}${k.ellipse(43, 71, 14, 33)}" fill="${KEY}" fill-rule="evenodd"/>`,
        k.p('M63 51Q70 58 80 60H258V67H240V88H259V96H217V88H229V76H80Q70 78 64 90Q69 71 63 51Z', KEY)),
      k.layer('Lettering',
        k.text('cranbrook bc', { x: 157, y: 51, h: 22, w: 164, font: 'comfortaa-500', fill: '#8a827c' }),
        k.text('KEY CITY', { x: 150, y: 113, h: 17, w: 96, font: 'jost-400', fill: INK, stroke: INK, strokeWidth: 0.6 }),
        k.text('OF THE KOOTENAYS', { x: 149, y: 137, h: 17, w: 194, font: 'jost-400', fill: INK, stroke: INK, strokeWidth: 0.6 }))
    ]
  }
}

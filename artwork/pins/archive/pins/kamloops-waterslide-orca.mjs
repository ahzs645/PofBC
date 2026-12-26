const YELLOW = '#f5da2c'
const INK = '#1a1713'
const WHITE = '#f1f0e6'
const TEAL = '#1b6a86'
const RED = '#c9472c'

export default {
  id: 'kamloops-waterslide-orca',
  title: 'I made a splash at Kamloops Waterslide',
  place: 'Kamloops',
  topic: 'festivals',
  listings: ['115298042505'],
  kind: 'round',
  size: [300, 300], mm: 51, sizeFrom: 'ruler', ground: YELLOW,
  blurb: 'An orca leaps over a red water slide on a bright yellow button.',
  about: ['The Kamloops Waterslide and RV Park sent visitors home with this sunny souvenir, long before anyone had dried off.', 'An orca arcs out of the spray, a red chute pours into the pool, and the park’s name rides in on the wave.'],
  details: [
    { part: 'Orca', label: 'The orca', words: 'The orca jumps clear of the water, far from any ocean, smiling as it goes.' },
    { part: 'Slide', label: 'The slide', words: 'A red chute bends down and drops its water in a big white splash.' },
    { part: 'Name', label: 'Kamloops Waterslide & RV Park', words: 'The name is in quick blue brush lettering.' },
    { part: 'Boast', label: 'I made a splash at', words: 'The boast runs round the top in thin red capitals.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }, { label: 'Had a whale of a day at Kamloops Water Slides', to: { view: 'pins', pin: 'kamloops-water-slides-whale' } }],
  backSeen: true,
  draw(k) {
    const t = (name) => k.traced(this.id, name)
    const place = (words, y, w) => k.text(words, { x: 183, y, h: 8.6, w, font: 'arimo-700', track: 0.12, fill: INK })
    return [
      k.layer('Ground', k.p(k.rect(320, 320, 0, -10, -10), YELLOW)),
      k.layer('Slide',
        k.p('M78 116C62 120 50 142 53 160C54 168 57 174 62 177C55 184 57 196 67 204L120 200L112 176C100 173 91 167 85 160L88 112Z', WHITE, INK, 0.9),
        k.p('M90 112C104 107 120 110 122 122Q122 128 118 132C118 122 110 119 100 124Q106 130 107 138Q98 134 90 137Z', WHITE, INK, 0.9),
        k.p('M243 136C242 112 222 107 207 114C200 130 196 150 188 172C180 192 166 214 149 224L110 215L112 178C126 168 138 158 148 134C150 124 154 118 158 113C168 98 190 88 212 91C236 94 252 108 254 128L250 140Z', WHITE, INK, 0.9),
        k.l('M174 116C186 98 216 94 234 105C246 113 250 124 250 134M187 114C196 101 214 98 228 106C240 114 246 124 246 136M196 115C206 103 222 103 232 112C239 119 242 128 243 136M75 132Q60 140 63 168M70 194Q66 178 80 172M72 184L84 175', TEAL, 1.5),
        k.p(t('foam'), WHITE), k.p(t('red'), RED, INK, 1), k.p(t('edges'), INK), k.p(t('water'), TEAL)),
      k.layer('Orca', k.p(t('black'), INK, INK, 2.6), k.p(t('belly') + t('flank'), WHITE), k.l('M48 97L45 101M57 92L53 97M59 102L57 110M83 67L79 72', TEAL, 2.4)),
      k.layer('Name', k.p(t('name'), TEAL), k.p(t('park'), TEAL), place('BRITISH', 228, 44), place('COLUMBIA', 240.5, 59), place('CANADA', 253.5, 48)),
      k.layer('Boast', k.arcText('I MADE A SPLASH AT', { cx: 149, cy: 158, r: 128, h: 14, at: -1, span: 97, track: 0,  font: 'jost-500', fill: RED }))
    ]
  }
}

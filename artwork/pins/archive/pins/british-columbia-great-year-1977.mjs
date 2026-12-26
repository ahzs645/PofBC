const ARMS = 'research/identity/arms-variants-2026-11-14/reference/stylized-coat-of-arms.svg'
const PAPER = '#efe7d8'
const INK = '#1f1c1a'
const LIGHT = '#2a8f5c'
const DARK = '#115343'
const BLUE = '#2873ae'

export default {
  id: 'british-columbia-great-year-1977',
  title: '1977, a great year for British Columbia', place: 'British Columbia', topic: 'public',
  listings: ['296872246576'],
  kind: 'round', size: [300, 300], mm: 57, sizeFrom: 'ruler', ground: PAPER, when: '1977',
  blurb: 'A green hill rolls down to the sea under some cheerful optimism.',
  about: [
    'Tourism British Columbia was in high spirits when it handed out this button. The slogan leans forward in heavy black letters over two green hills and a strip of blue water.',
    'The emblem was fresh too. By the spring of 1977 the Province had its coat of arms redrawn as plain black shapes inside a rounded band, to bring all its ministries under one sign.'
  ],
  details: [
    { part: 'Slogan', label: 'The slogan', words: '1977, a great year for British Columbia.' },
    { part: 'Arms', label: 'The stylized arms', words: 'The stag, the ram, the crown, the lion and the shield are all there, cut down to silhouettes.' },
    { part: 'Name', label: 'Tourism British Columbia', words: 'Tall, fine capitals, in contrast with the slogan above.' },
    { part: 'Hills', label: 'Hills and water', words: 'One curve in two greens levels out into a shoreline, with a blue stripe below.' }
  ],
  links: [{ label: 'Tourism BC & Destination BC identity', to: { view: 'gallery', logos: 'tourism-bc-destination-bc' } }],
  backing: {}, backSeen: true,
  draw(k) {
    const said = (words, x, y, h, w) => k.text(words, { x, y, h, w, font: 'arimo-700i', fill: INK, stroke: INK, strokeWidth: 1.300 })
    const name = (words, y, w) => k.text(words, { x: 192, y, h: 14.500, w, align: 'left', font: 'belleza-400', fill: INK })
    return [
      k.layer('Ground', k.p(k.rect(300, 300), PAPER)),
      k.layer('Slogan', said('1977', 144.500, 44, 19, 66), said('a great year for', 146, 78.500, 16.500, 188), said('British Columbia', 149.500, 117, 21.500, 261)),
      k.layer('Arms', k.reuse(ARMS, { x: 102, y: 123, w: 85, h: 87, colours: { '#ffffff': INK, '#006837': PAPER } })),
      k.layer('Name', name('TOURISM', 159, 78), name('BRITISH', 177.500, 60), name('COLUMBIA', 196, 92)),
      k.layer('Hills', k.p('M-5 214Q16 209 32 188Q46 161.500 62 161.500Q80 161.500 95 189Q106 212.500 124 212.500H305V242H-5Z', LIGHT), k.p('M-5 226Q20 222 32 208Q46 191 60 191Q74 191 88 210Q100 225.500 117 225.500H305V242H-5Z', DARK), k.p(k.rect(310, 15, 0, -5, 240), BLUE))
    ]
  }
}

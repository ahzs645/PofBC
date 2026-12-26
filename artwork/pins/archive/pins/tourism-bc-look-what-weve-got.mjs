const PAPER = '#f4f2ef'
const INK = '#29262a'
const ID = 'tourism-bc-look-what-weve-got'

export default {
  id: ID,
  title: 'Look What We’ve Got', place: 'British Columbia', topic: 'public',
  listings: ['115817848981'],
  kind: 'square', size: [300, 204], mm: 76, sizeFrom: 'usual', ground: PAPER, maker: 'H.A.S. Buttons, Vancouver',
  blurb: 'A tourism slogan in broad pen strokes that change colour as they go.',
  about: [
    'British Columbia shows off on this wide button. The slogan is drawn with a broad pen, the letters crowding, crossing and hooking into each other as if there were too much to fit in.',
    'The ink itself changes along the way, from black to red to leafy green. Above it the province’s name is written in pale grey script.'
  ],
  details: [
    { part: 'Slogan', label: 'Look what we’ve got', words: 'Two Os overlap, the K kicks up over the W, and the G curls inside another O.' },
    { part: 'British Columbia', label: 'British Columbia', words: 'A long flourish on the C drops through the thin grey rule.' }
  ],
  links: [{ label: 'Tourism BC & Destination BC identity', to: { view: 'gallery', logos: 'tourism-bc-destination-bc' } }],
  backing: {}, backSeen: true,
  cut: 'M3 0H297Q300 0 300 3V201Q300 204 297 204H3Q0 204 0 201V3Q0 0 3 0Z',
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    return [
      k.layer('Ground', k.p(this.cut, PAPER)),
      k.layer('British Columbia', k.p(k.rect(300, 1.200, 0, 0, 66), '#c9c6c0'), t('script', '#c0bdb6')),
      k.layer('Slogan', t('words', INK), t('red', '#b8402f'), t('green', '#437a35'))
    ]
  }
}

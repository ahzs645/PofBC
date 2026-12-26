const GOLD = '#ecd185'
const INK = '#252536'
export const ID = 'kelowna-regatta-1986'

/** The gold twist along the cap's peak: two rows of short slanted strokes on one shallow curve. */
export const braid = (k, colour) => {
  const at = (u) => ({ x: 131 + 97 * u, y: 151 + 27 * u * (1 - u) - 1.5 * u })
  return k.l(k.repeat(26, (i) => {
    const { x, y } = at((i + 0.5) / 26)
    return `M${(x - 1.3).toFixed(1)} ${(y - 0.2).toFixed(1)}L${(x + 1.2).toFixed(1)} ${(y + 3).toFixed(1)}M${(x + 1.2).toFixed(1)} ${(y + 4.4).toFixed(1)}L${(x - 1.3).toFixed(1)} ${(y + 7.6).toFixed(1)}`
  }), colour, 1.5)
}

export default {
  id: ID,
  title: 'Kelowna Regatta 1986',
  place: 'Kelowna', topic: 'festivals',
  listings: ['115298293612'],
  kind: 'round', size: [300, 300], mm: 48, sizeFrom: 'ruler', ground: GOLD, when: 'July 24 to 27, 1986',
  blurb: 'A captain’s cap hangs on the tail of a swooping Regatta.',
  about: [
    'Kelowna’s summer regatta was the city’s big party on Okanagan Lake, and for 1986 it had a logo with plenty of swagger.',
    'The word Regatta throws out long speed lines from both ends. They curl like a wake and wrap round a white captain’s cap, all in dark ink on gold.'
  ],
  details: [
    { part: 'Regatta', label: 'The Regatta lettering', words: 'Chunky open letters climb to the right, with Kelowna tucked into the space over the e and g.' },
    { part: 'Cap', label: 'The captain’s cap', words: 'It has an anchor on the badge, a braid along the peak and a soft, crumpled crown.' },
    { part: 'Dates', label: 'July 24 to 27', words: 'Four days of racing and shows, set in plain bold type along the bottom.' }
  ],
  links: [{ label: 'Kelowna identity', to: { view: 'gallery', logos: 'collected-municipality-kelowna' } }],
  backSeen: true,
  draw(k) {
    return [
      k.layer('Ground', k.p(k.rect(300, 300), GOLD)),
      k.layer('Regatta', k.p(k.traced(ID, 'ink'), INK)),
      k.layer('Cap', k.p(k.traced(ID, 'cap'), GOLD), k.p(k.traced(ID, 'anchor'), GOLD), braid(k, GOLD)),
      k.layer('Dates', k.arcText('JULY 24–27, 1986', { cx: 150, cy: 150, r: 136.500, inside: true, at: 184.500, span: 121, h: 19.5, font: 'arimo-700', fill: INK }))
    ]
  }
}

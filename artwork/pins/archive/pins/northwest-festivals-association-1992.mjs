const NAVY = '#1a2136'
const ID = 'northwest-festivals-association-1992'

export default {
  id: ID,
  title: 'Northwest Festivals Association, Vernon 1992',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['257734673653'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 221], mm: 28, sizeFrom: 'usual', ground: NAVY, when: '1992',
  blurb: 'Festival people met in winter carnival country for their 25th year.',
  about: [
    'The Northwest Festivals Association turned 25 in 1992, and this is Vernon’s pin for it: a line of snowy hills, a clump of firs and a lake, all in silver on midnight blue.',
    'The big snowflake in the corner is a good guess at why everyone came to Vernon, home of the Winter Carnival.'
  ],
  details: [
    { part: 'Snowflake', label: 'The snowflake', words: 'Six rounded arms with forked ends, tucked into the top corner.' },
    { part: 'Landscape', label: 'Hills, firs and lake', words: 'One continuous piece of metal runs from the far ridge down through the trees to the water.' },
    { part: 'Initials', label: 'nfa', words: 'The association’s initials step down the left side, each letter a little lower than the last.' },
    { part: 'Lettering', label: 'Twenty-five years', words: 'Vernon 1992 is at the top, and the years 1967 to 1992 and the full name are at the foot.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M3 0H297Q300 0 300 3V218Q300 221 297 221H3Q0 221 0 218V3Q0 0 3 0Z',
  draw(k) {
    const m = k.metal
    const flake = Array.from({ length: 6 }, (_, i) => k.shift('M0 0H31M17 0L27.500 -8M17 0L27.500 8', { x: 248.500, y: 37, turn: 60 * i })).join('')
    const word = { font: 'jost-400', fill: m, stroke: m, strokeWidth: 1.700 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Snowflake', k.l(flake, m, 7.500)),
      k.layer('Landscape', k.p(k.traced(ID, 'scene'), m, m, 0.500)),
      k.layer('Initials', k.p(k.traced(ID, 'nfa'), m)),
      k.layer('Lettering',
        k.text('VERNON', { x: 72, y: 43, h: 17.500, w: 111, ...word }), k.text('1992', { x: 177, y: 43, h: 17.500, w: 55, ...word }),
        k.text('1967-1992', { x: 183, y: 187.500, h: 18.500, w: 107, ...word }), k.text('25', { x: 271, y: 188, h: 32, w: 38, ...word, strokeWidth: 2.600 }),
        k.text('NORTHWEST FESTIVALS ASSOCIATION', { x: 148.500, y: 210, h: 10.500, w: 285, ...word, strokeWidth: 1.300 })),
      k.layer('Rim', k.p(this.cut, 'none', m, 6))
    ]
  }
}

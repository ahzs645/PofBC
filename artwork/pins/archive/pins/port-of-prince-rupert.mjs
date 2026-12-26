const RED = '#b3161a'

export default {
  id: 'port-of-prince-rupert',
  title: 'Port of Prince Rupert', place: 'Prince Rupert', topic: 'north',
  listings: ['336926594811'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [177, 300], mm: 13, sizeFrom: 'usual', ground: RED,
  blurb: 'An anchor under a crown, drawn in one gold line on red.',
  about: ['The port’s emblem puts a crown on an anchor, a fitting badge for a harbour city named after a prince.', 'Two gold lines like a waterline run under the anchor’s curve, and the port’s name is cut into a solid gold foot.'],
  details: [
    { part: 'Crown', label: 'The crown', words: 'Three sharp points in a single gold outline.' },
    { part: 'Anchor', label: 'The anchor', words: 'Its wide crossbar and barbed arms are all straight lines and one deep curve.' },
    { part: 'Name', label: 'Port of Prince Rupert', words: 'Tall, narrow letters fill the metal at the foot.' }
  ],
  links: [{ label: 'Prince Rupert identity', to: { view: 'gallery', logos: 'collected-municipality-prince-rupert' } }],
  backing: { fitting: 'butterfly-clutch' },
  cut: 'M4 0H173Q177 0 177 4V296Q177 300 173 300H4Q0 300 0 296V4Q0 0 4 0Z',
  draw(k) {
    const line = (d) => k.p(d, RED, k.metal, 5)
    const word = { x: 88.500, font: 'league-gothic-400', fill: k.struck, stroke: k.struck, strokeWidth: 0.8, track: 0.06 }
    return [
      k.layer('Ground', k.p(this.cut, RED)),
      k.layer('Crown', line('M52 26L70 48L88.500 28L107 48L125 26V67H52Z')),
      k.layer('Anchor', line('M52 80H125V104H99V159Q118 154 122 140L115 128H152Q152 183 88.500 185Q25 183 25 128H62L55 140Q59 154 78 163V104H52Z')),
      k.layer('Waterlines', k.l('M0 191H177M0 211H177', k.metal, 5.500)),
      k.layer('Name', k.p('M0 230H177V300H0Z', k.metal), k.text('PORT OF', { ...word, y: 258, h: 21, w: 82 }), k.text('PRINCE RUPERT', { ...word, y: 287, h: 21, w: 148 })),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 17))
    ]
  }
}

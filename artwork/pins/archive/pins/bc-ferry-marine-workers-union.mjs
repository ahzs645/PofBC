const TEAL = '#1f6164'

export default {
  id: 'bc-ferry-marine-workers-union',
  title: 'BC Ferry & Marine Workers’ Union', place: 'British Columbia',
  topic: 'transit',
  listings: ['397325857922'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: TEAL,
  blurb: 'A ferry inside a ring of its own wake, in teal on polished gold.',
  about: [
    'The union of the people who crew the ferries drew its emblem from one simple shape: a ship caught in a ring, with the water running out on either side.',
    'On this pin the emblem and lettering are filled with teal and everything around them is bright gold.'
  ],
  details: [
    { part: 'Ferry', label: 'The ferry', words: 'A blunt working ship, funnel and mast in silhouette, sits on a straight waterline with its hull reflected below.' },
    { part: 'Ring', label: 'The ring', words: 'The arch above sweeps out into two long lines and the crescent below closes the circle.' },
    { part: 'Name', label: 'The union’s name', words: 'BC FERRY & MARINE reads over the top and WORKERS’ UNION along the bottom.' }
  ],
  links: [{ label: 'BC Ferries identity', to: { view: 'gallery', logos: 'bc-ferries' } }],
  backing: { pattern: 'stippled', fitting: 'butterfly-clutch', text: [{ lines: ['FLAGG', 'MADE IN CANADA'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  draw(k) {
    const at = (d) => k.p(k.shift(d, { x: -1.5, y: 1 }), TEAL, k.struck, 1.4)
    const name = { font: 'archivo-narrow-700', fill: TEAL, stroke: TEAL, strokeWidth: 1.8 }
    return [
      k.layer('Ground', k.p('M-5 -5H305V305H-5Z', k.metal)),
      k.layer('Ring', at('M23 131C52 131 68 124 79 106C94 80 118 60 151.500 60C185 60 209 80 224 106C235 124 251 131 280 131V137H217C216 102 190 79 151.500 79C113 79 87 102 86 137H23Z'),
        at('M45 150L84 161C96 190 120 207 151.500 207C183 207 207 190 219 161L258 150C253 204 211 240 151.500 240C92 240 50 204 45 150Z')),
      k.layer('Ferry', at('M23 142H98L104 137L96 129H115L117 119L135 120Q141 118 143 110L151 90L150 108H165L169 96L187 98L174 102L175 110Q184 115 195 118L208 124L211 142H280V146.500Q242 146 225 151Q212 158 205 158H104Q93 158 80 151Q61 146 23 146.500Z'),
        at('M104 163H205Q190 193 154 193Q118 193 104 163Z')),
      k.layer('Name', k.arcText('BC FERRY & MARINE', { cx: 150, cy: 150, r: 100, h: 24.5, at: 1.5, span: 140, ...name }),
        k.arcText('WORKERS’ UNION', { cx: 150, cy: 150, r: 128, h: 24.5, inside: true, at: 180, span: 117, ...name })),
      k.layer('Rim', k.c(150, 150, 148, 'none', k.metal, 6))
    ]
  }
}

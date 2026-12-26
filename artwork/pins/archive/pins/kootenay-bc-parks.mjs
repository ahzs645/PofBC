const WHITE = '#f2eee6'
const SKY = '#55a3cd'
const BROWN = '#4a1811'
const GREEN = '#17501d'

export default {
  id: 'kootenay-bc-parks',
  title: 'BC Parks, Kootenay',
  place: 'Kootenay',
  topic: 'parks',
  listings: ['297874328487'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 19, sizeFrom: 'ruler', ground: WHITE,
  blurb: 'A brown mountain with one tongue of snow, seen past a tall spruce.',
  about: ['The parks of the Kootenays get a mountain of their own on this pin the size of a cent. A last white snowfield lies under its summit.', 'Fine gold lines edge every tree on the ridge, a lot of work for a picture about a centimetre wide.'],
  details: [
    { part: 'Mountain', label: 'The mountain', words: 'Dark brown rock under a clear sky, with a single snowfield left near the top.' },
    { part: 'Forest', label: 'The forest', words: 'One spruce stands close by. Behind it the green hillside breaks into treetops against the rock.' },
    { part: 'Lettering', label: 'BC PARKS, KOOTENAY', words: 'Polished gold capitals sit in a white ring.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'smooth', fitting: 'bar-pin' }, backSeen: true,
  draw(k) {
    const gold = k.metal
    // The picture was drawn 11 degrees round and a little low.
    const at = (...parts) => k.g('translate(-1.5 -7) rotate(11 151.5 157)', parts.join(''))
    const ring = 'M150 -4A154 154 0 1 0 150 304A154 154 0 1 0 150 -4ZM150 45A105 105 0 1 1 150 255A105 105 0 1 1 150 45Z'
    return [
      k.layer('Ground', k.p(k.rect(300, 300), WHITE)),
      k.layer('Sky', k.c(150, 150, 106, SKY)),
      k.layer('Mountain', at(
        k.p('M44 176L58 171L72 165L88 160L92 136L97 130L100 121L109 113L110 105L116 103L115 95L119 89L126 85L133 88L139 95L145 101L155 98L163 99L172 96L184 97L191 103L198 111L205 115L206 124L214 132L221 137L235 140L260 143V200L180 240H70L46 190Z', BROWN, gold, 2.8),
        k.p('M100 121L109 113L111 106L119 109L124 118L135 120L150 122L163 124L170 128L166 133L150 134L136 135L128 138L121 135L116 127L110 122.500Z', WHITE, gold, 2.8))),
      k.layer('Forest', at(k.p('M262 175L250 172L247 158L243 143L239 156L234 155L231 141L225 150L226 163L221 165L217 155L215 143L211 158L207 156L204 143L200 152L195 148L194 168L190 163L188 157L184 164L187 177L183 180L178 169L175 184L170 188L164 186L162 191L163 205L150 208L133 211L120 213L110 206L127 206L121 200L127 199L117 192L128 190L112 178L103 168L111 167L96 151L103 149L88 134L91 131L81 113L72 99L70 112L62 131L69 133L64 143L70 146L63 160L71 163L67 173L72 181L69 192L79 188L72 206L82 204L79 215L74 222L60 245L100 285L151 297L205 285L245 245Z', GREEN, gold, 2.8))),
      k.layer('Ring', `<path d="${ring}" fill-rule="evenodd" fill="${WHITE}"/>`, k.c(150, 150, 105, 'none', gold, 3.5)),
      k.layer('Lettering',
        k.arcText('BC PARKS', { cx: 150, cy: 150, r: 116, h: 17, at: 0, span: 80, font: 'arimo-700', fill: gold, stroke: gold, strokeWidth: 0.9 }),
        k.arcText('KOOTENAY', { cx: 150, cy: 150, r: 132, h: 17, inside: true, span: 74, font: 'arimo-700', fill: gold, stroke: gold, strokeWidth: 0.9 })),
      k.layer('Rim', k.c(150, 150, 146, 'none', gold, 8))
    ]
  }
}

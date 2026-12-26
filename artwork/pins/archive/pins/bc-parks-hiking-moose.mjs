const PIN = 'bc-parks-hiking-moose'
const SKY = '#aed0e6'
const FUR = '#74390f'
const NAVY = '#1c2668'
const GRASS = '#8ea73a'

export default {
  id: PIN,
  title: 'Jerry the Moose goes hiking',
  place: 'British Columbia',
  topic: 'parks',
  listings: ['115577546128'],
  kind: 'enamel', enamel: 'soft', metal: 'silver',
  size: [300, 300], mm: 38, sizeFrom: 'ruler', ground: SKY, when: '2016', maker: 'Sharkz Coins',
  blurb: 'Jerry the Moose strides up a trail with a walking stick, over hills of bare silver.',
  about: ['Jerry the Moose, the parks’ mascot, is off up the trail with a day pack and a stick cut from a branch.', 'Only the moose, the sky and the tufts of grass have colour. The mountains, rocks and pebbles are all modelled in metal, each with its own texture.'],
  details: [
    { part: 'Jerry', label: 'Jerry the Moose', words: 'Leaning into the climb, in a white shirt with a blue strap and a tiny name on it.' },
    { part: 'Mountains', label: 'The mountains', words: 'Peaks and ridges in raised lines on rough silver.' },
    { part: 'Trail', label: 'The trail', words: 'Small round pebbles cover the slope below the rocks.' },
    { part: 'Name', label: 'BC Parks', words: 'Deep blue letters climb with the trail.' }
  ],
  links: [{ label: 'BC Parks identity', to: { view: 'gallery', logos: 'bc-parks' } }],
  backing: { pattern: 'stippled', fitting: 'locking-clutch', text: [{ lines: ['Custom pins & coins', 'www.sharkzcoins.ca', '2016'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  draw(k) {
    const m = k.metal
    const cell = (d, fill, w = 3) => k.p(d, fill, m, w)
    const trace = (name, fill) => k.p(k.traced(PIN, name), fill, m, 3.4) + k.p(k.traced(PIN, name), fill)
    const tuft = (x, y, s = 1) => k.p(k.shift('M0 0Q-3 -12 -14 -17Q-6 -8 0 0ZM0 0Q-2 -14 1 -25Q5 -12 0 0ZM0 0Q4 -12 15 -18Q9 -7 0 0ZM0 0Q-9 -6 -18 -5Q-8 0 0 0ZM0 0Q9 -7 19 -7Q10 0 0 0Z', { x, y, scale: s }), GRASS)
    // Pebbles over the slope, in staggered rows inside the pin, clear of the rocks and the name.
    const pebbles = k.repeat(17, (r) => k.repeat(34, (c) => {
      const [x, y] = [70 + c * 7 + (r % 2) * 3.5, 178 + r * 7]
      const inside = Math.hypot(x - 150, y - 150) < 138 && y > 330 - x * 0.72
      const word = Math.abs(y - (290 - (x - 122) * 0.27 - 14)) < 21 && x > 112 && x < 264
      return inside && !word && !(x < 205 && y < 226) ? k.c(x, y, 1.7, k.struck) : ''
    }))
    return [
      k.layer('Ground', k.p(k.rect(300, 300), SKY)),
      k.layer('Mountains',
        k.p('M-5 168H48Q55 175 72 173L92 177L128 160L150 128L176 109L190 118L205 97L217 112L232 107L252 110L270 116L305 119V310H-5Z', m, k.struck, 2.4),
        k.l('M128 160L160 141L178 138M190 134L232 126M205 97L207 118L200 134M217 112L226 128M232 107L248 132M190 150Q240 148 296 122M128 181L166 170M196 172Q240 172 294 146M252 110L262 126', k.struck, 2)),
      k.layer('Trail', pebbles,
        k.p('M130 214Q130 192 150 185L178 180Q192 184 198 196L204 214L172 224L142 230Z', k.struck), k.l('M150 192Q164 188 180 190M146 206Q150 196 146 214M168 204L186 198M160 218L190 210', m, 2.2),
        k.p('M78 246L95 231L110 236L108 256L90 270Z', k.struck), k.l('M86 246L98 238L102 252', m, 2),
        tuft(118, 224), tuft(172, 208), tuft(198, 194, 1.2), tuft(186, 212, 0.8), tuft(84, 268), tuft(66, 262, 0.7)),
      k.layer('Jerry',
        cell('M183 74Q188 71 191 76L187 100L184 175H179L181 120Z', '#c58a58', 2.6),
        cell('M80 100L104 78Q113 76 121 81L126 93L138 94L156 106L147 121L141 135Q132 141 124 138L90 126L98 112L100 104Z', '#f1e9ef'),
        k.l('M84 100L100 103Q106 111 115 100Q121 90 118 82', m, 2.4), k.l('M91 121Q119 117 125 92', NAVY, 4.6), k.l('M135 95Q142 110 138 130', NAVY, 2.4),
        k.rot(12, 128, 116, k.text('Jerry', { x: 129, y: 118, h: 5.5, w: 14, font: 'arimo-700i', fill: NAVY })),
        trace('brown', FUR), cell('M107 65Q113 61 121 62L122 58Q126 53 132 56Q138 58 137 62Q133 70 128 74L128 88Q120 90 120 74L117 66Q112 68 107 65Z', FUR, 2),
        trace('cream', '#ecd98a'), cell('M111 208Q112 198 121 193L129 194Q130 202 124 208L118 214Z', '#ecd98a', 2), cell('M70 245Q70 234 80 226H88Q90 234 82 238L74 248Z', '#ecd98a', 2),
        k.e(145, 86, 17.5, 18.5, FUR, m, 2.4), k.e(130.5, 65, 3.6, 4.6, '#f7f4ee', m, 1.6), k.e(136.5, 65, 3.2, 4.4, '#f7f4ee', m, 1.6), k.c(131.5, 66.5, 1.4, '#2b1a10'), k.c(136.5, 66.5, 1.4, '#2b1a10'), k.c(148, 95, 2.8, 'none', m, 1.5), k.c(155, 94, 2.8, 'none', m, 1.5)),
      k.layer('Name', k.rot(-15.5, 122, 291, k.text('BC Parks', { x: 122, y: 291, h: 28, w: 133, align: 'left', font: 'arimo-700', fill: NAVY, stroke: m, strokeWidth: 5 }) + k.text('BC Parks', { x: 122, y: 291, h: 28, w: 133, align: 'left', font: 'arimo-700', fill: NAVY }))),
      k.layer('Rim', k.c(150, 150, 147, 'none', m, 6))
    ]
  }
}

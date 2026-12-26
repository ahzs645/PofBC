const [BLACK, RED, WHITE, BLUE] = ['#17171a', '#d3202c', '#f3efe6', '#1c5cc0']
const LEAF = 'M49 0L59 20L69 15L65 44L79 31L82 39L100 35L95 53L100 58L71 81L75 90L52 87L53 104L47 104L48 87L24 90L28 81L0 58L7 53L1 35L18 39L20 31L35 44L31 15L41 20Z'

export default {
  id: 'prince-george-sangerfest-1998',
  title: '33rd Sängerfest, Prince George 1998',
  place: 'Prince George',
  topic: 'festivals',
  listings: ['158234012927'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 27, sizeFrom: 'ruler', ground: WHITE, when: '1998',
  blurb: 'Three flags, a castle and a crown for a festival of song.',
  about: [
    'A Sängerfest is a gathering of German singing societies, and the 33rd of this series came to Prince George in 1998.',
    'The ring is split into black, red and bare gold, the colours of Germany. Inside it a black castle and a gold crown sit on a shield above blue stripes.'
  ],
  details: [
    { part: 'Shield', label: 'Castle and crown', words: 'The castle’s walls and tower are outlined in gold, and the crown is solid gold on top of them.' },
    { part: 'Flags', label: 'Three flags', words: 'Canada at the top, red and white bands on the left, and the Stars and Stripes on the right, all tucked behind the shield.' },
    { part: 'Ring', label: '33. Sängerfest N.P.S.B.', words: 'The name keeps its German dots over the A. In German a full stop after a number means “rd” or “th”.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'woven', fitting: 'butterfly-clutch', post: { x: 0, y: 0.18 } }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const m = k.metal
    const at = (r, a) => `${(150 + r * Math.sin(a * Math.PI / 180)).toFixed(1)} ${(150 - r * Math.cos(a * Math.PI / 180)).toFixed(1)}`
    const part = (a, b, fill) => k.p(`M${at(150, a)}A150 150 0 0 1 ${at(150, b)}L${at(110, b)}A110 110 0 0 0 ${at(110, a)}Z`, fill, m, 4)
    const word = { cx: 150, cy: 150, r: 137, h: 15, inside: true, font: 'saira-500', fill: m, stroke: m, strokeWidth: 0.6 }
    const wall = 'M80 123L78 119Q85 118 87 113V105Q90 99 96 101L99 105L102 103V91H113V96L111 100V110H115V107H119V110H123V107H127V110H131V107H135V96L132 92V84H137V87H141V84H145V87H149V84H153V87H157V84H163V92L159 97V108L176 114L206 122Q214 130 218 137L207 166L104 191L84 146Z'
    const crown = 'M90 131Q98 133 103 139Q105 129 113 129Q121 131 121 139Q120 146 114 148Q118 157 127 157Q134 156 138 147Q127 148 125 139Q125 130 133 129Q137 129 139 130Q136 117 147 116Q159 117 156 130Q167 127 169 138Q167 147 156 147Q160 157 168 157Q176 156 179 148Q172 146 172 139Q173 130 181 129Q189 130 190 139Q196 134 204 131L186 166H108Z'
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Flags', `<clipPath id="field"><path d="${k.ellipse(150, 150, 110)}"/></clipPath><g clip-path="url(#field)">${[
        k.p('M104 30H197V80H104Z', WHITE, BLACK, 1), k.p('M104 30H122V80H104ZM179 30H197V80H179Z', RED), k.p(k.shift(LEAF, { x: 126.5, y: 41, scale: 0.480 }), RED),
        k.p('M34 132L68 126L98 200L58 212Z', WHITE, BLACK, 1), k.p('M34 132L44 130L67 208L58 212ZM66 150L98 200L84 205L68 160Z', RED),
        k.p('M233 126L266 133L240 210L203 200Z', WHITE, BLACK, 1), k.p('M241 127L246 128L222 206H217ZM249 129L254 130L231 208L226 207ZM257 131L262 132L239 209L234 208Z', RED), k.p('M222 167L238 171L228 208L203 201Z', BLUE),
        k.repeat(12, (i) => k.c(225 + (i % 3) * 4.600 - Math.floor(i / 3) * 4.600, 174 + (i % 3) * 1.500 + Math.floor(i / 3) * 8, 1.100, WHITE))
      ].join('')}</g>`),
      k.layer('Ring', part(-73, 73, m), part(73, 183, RED), part(183, 287, BLACK), k.c(150, 150, 110, 'none', m, 4),
        k.arcText('33. SÄNGERFEST N.P.S.B.', { ...word, at: 236, span: 84 }), k.arcText('1998 PRINCE GEORGE BC', { ...word, at: 128, span: 92 })),
      k.layer('Shield', k.p('M65 95Q149 53 233 95Q237 182 149 243Q61 182 65 95Z', WHITE, BLACK, 9),
        k.p('M106 200L209 170L203 181L115 209ZM119 213L200 185L193 194L127 219ZM131 222L190 198L179 208L138 228ZM142 230L176 212Q166 224 149 234Z', BLUE),
        k.p(wall, BLACK, m, 3), k.p('M146 96H152V101H146ZM146 103.500H152V108.500H146Z', WHITE, m, 1.5), k.p(crown, m)),
      k.layer('Rim', k.p(this.cut, 'none', m, 8))
    ]
  }
}

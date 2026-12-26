const [CREAM, GREY, TEAL, INK] = ['#ece5da', '#a9bcc4', '#6d95a4', '#1f1a33']

export default {
  id: 'williams-lake-cowboy-hat',
  title: 'City of Williams Lake cowboy hat', place: 'Williams Lake', topic: 'north',
  listings: ['336927586058'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 208], mm: 23, sizeFrom: 'ruler', ground: CREAM,
  blurb: 'A pale grey cowboy hat, ringed by a gold rope.',
  about: ['The city put a cowboy hat on its pin and left it at that. In Williams Lake, home of the stampede, nobody needs the rest explained.', 'A lariat of polished gold runs all the way round the edge, and the letters are dark on little gold plates of their own.'],
  details: [
    { part: 'Hat', label: 'The hat', words: 'Two greys and a dark shadow are enough to roll the brim and dent the crown.' },
    { part: 'Rope', label: 'The rope', words: 'The rim is modelled as a twisted lariat in raised gold.' },
    { part: 'Words', label: 'City of Williams Lake', words: 'Dark capitals bend round the hat, each word on its own gold plate.' }
  ],
  links: [{ label: 'Williams Lake identity', to: { view: 'gallery', logos: 'collected-municipality-williams-lake' } }],
  backing: {}, backSeen: false,
  cut: 'M0 104A150 104 0 1 1 300 104A150 104 0 1 1 0 104Z',
  draw(k) {
    const strands = k.repeat(60, (i) => { const at = (deg, rx, ry) => { const a = deg * Math.PI / 180; return `${(150 + rx * Math.cos(a)).toFixed(1)} ${(104 + ry * Math.sin(a)).toFixed(1)}` }; return `M${at(6 * i, 149, 103)}Q${at(6 * i + 1.500, 140, 95)} ${at(6 * i + 7, 134, 90)}` })
    const plate = (d) => k.p(d, k.metal, k.metal, 3)
    const word = (text, along, h, w) => k.pathText(text, { along, h, w, font: 'jost-700', fill: INK })
    return [
      k.layer('Ground', k.p(this.cut, CREAM)),
      k.layer('Rope', k.e(150, 104, 141.500, 95.500, 'none', k.metal, 17.500), k.l(strands, k.struck, 2), k.e(150, 104, 130, 86, 'none', k.struck, 1.800)),
      k.layer('Hat',
        k.p('M62 103Q80 92 106 82L110 91L185 108Q205 112 215 100Q225 90 226 72L208 64Q230 62 245 75Q258 92 252 110Q240 128 215 128Q190 125 165 120Q120 119 85 113Q68 110 62 103Z', GREY, k.metal, 3.400),
        k.p('M76 97L104 85L107 91Q86 95 76 97ZM70 102Q100 95 140 99Q165 102 185 110L160 106Q120 101 70 102ZM234 69Q254 82 249 102Q244 116 226 121Q240 110 241 95Q241 80 234 69Z', INK, k.metal, 2),
        k.p('M78 107Q110 105 150 109L176 117Q120 117 85 112Z', TEAL, k.metal, 2.400), k.p('M200 114Q222 105 231 83Q241 90 237 105Q230 118 214 121Q205 119 200 114Z', TEAL),
        k.p('M112 43L125 40L160 40Q182 42 199 47L208 108Q195 110 185 108Q160 96 112 92Z', GREY, k.metal, 3.600), k.p('M114.500 58Q132 66 150 65Q145 82 128 92.500L114.500 91Z', TEAL),
        k.p('M133 38Q138 31 145 31Q172 33 192 41Q200 45 196 49Q190 51 180 46Q150 41 138 43Q132 43 133 38Z', GREY, k.metal, 3), k.p('M113 47Q120 43 135 46L160 49Q172 52 171 57Q168 63 158 62Q140 63 128 55Q113 54 113 47Z', CREAM, k.metal, 3), k.p('M120 49Q130 48 145 54Q155 56 164 56Q150 61 135 55Q122 53 120 49Z', INK),
        k.p('M211 66L218 68Q219 80 214 91L210 82Z', INK, k.metal, 1.600)),
      k.layer('Words', plate('M40 75L46 60L62 47L100 28L104 30V58L95 55L84 64L66 79L52 84Q42 84 40 75Z'), word('CITY', 'M52 81Q66 62 104 50', 17, 57),
        plate('M212 37Q224 28 234 34L252 42L245 62L236 60L234 56Q222 60 212 52Z'), word('OF', 'M212 50Q230 52 248 63', 15.500, 27),
        plate('M39 129L54 111L62 114Q100 138 140 148L180 150L179 178Q120 176 85 160Q55 146 39 134Z'), word('WILLIAMS', 'M43 130Q88 168 178 173', 18, 139),
        plate('M193 147L206 143L215 140L252 118L268 138L240 158L199 174Z'), word('LAKE', 'M199 171Q234 160 266 135', 18, 70)),
      k.layer('Rim', k.p(this.cut, 'none', k.metal, 4))
    ]
  }
}

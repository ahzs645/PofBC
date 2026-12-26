const BLUE = '#123a6b'
const RED = '#a3161d'
const AMBER = '#d69a22'
const PEACH = '#e2b584'
const CREAM = '#e8dcba'
const ID = 'vernon-winter-carnival-clown'

export default {
  id: ID,
  title: 'Vernon Winter Carnival clown',
  place: 'Vernon',
  topic: 'festivals',
  listings: ['385218702654'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [277, 300], mm: 24, sizeFrom: 'ruler', ground: BLUE,
  blurb: 'A clown in a snowflake toque leans over the carnival’s name.',
  about: [
    'Vernon’s Winter Carnival has a clown for a face, and here he hangs over the top of a blue sign, one mitten thrown out to the side.',
    'His toque has a snowflake on it and a red and cream pompom. His hair, his bow tie and his mitten all break the edge of the pin, so no two sides are alike.'
  ],
  details: [
    { part: 'Toque', label: 'The toque', words: 'A blue toque with a gold snowflake, a gold band and a spiky red pompom.' },
    { part: 'Face', label: 'The clown', words: 'Orange hair, a round red nose and an open red mouth, tipped right over on one side.' },
    { part: 'Bow tie', label: 'The bow tie', words: 'A big red bow with a gold ball in the middle fills the space above the name.' },
    { part: 'Lettering', label: 'Vernon Winter Carnival', words: 'Three lines of round gold capitals run downhill with the tilt of the sign.' }
  ],
  links: [{ label: 'Vernon identity', to: { view: 'gallery', logos: 'collected-municipality-vernon' } }],
  backing: { pattern: 'lettered', repeat: 'SOUVENIRS', fitting: 'bar-pin', text: [{ lines: ['SOUVENIRS', 'MADE IN TAIWAN'], x: 0, y: -0.26, style: 'raised' }] }, backSeen: true,
  cut: 'M0 105Q-1 97 7 91Q8 78 20 73Q34 70 52 73Q56 58 78 54Q84 42 102 40H112Q126 26 146 15Q172 5 200 6L217 8Q224 0 236 0Q248 2 256 12Q266 24 264 38Q258 52 246 56L236 59Q232 72 226 84V102Q230 112 242 113Q256 118 256 130Q254 140 251 148Q254 158 262 167Q260 180 249 191L247 200Q257 216 260 240L277 289Q278 298 268 299Q170 294 100 280Q84 276 81 266L68 175L61 128Q46 125 34 130Q18 136 8 126Q2 118 0 105Z',
  draw(k) {
    const m = k.metal
    const word = { font: 'nunito-700', fill: m, stroke: m, strokeWidth: 1.500, h: 16.500 }
    const cell = (d, fill, width = 2.200) => k.p(d, fill, m, width)
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Sign', k.p(k.traced(ID, 'blue'), BLUE), k.p('M80 178L198 206Q204 226 226 230L248 226L262 284L94 270Z', BLUE)),
      k.layer('Toque', cell('M221 7Q232 1 243 6Q256 14 260 26Q262 38 254 45Q246 54 234 54Q227 50 227 40Q218 22 221 7Z', CREAM),
        cell('M178 58Q194 54 208 68Q219 82 213 93Q198 99 185 85Q173 70 178 58Z', CREAM), k.p(k.traced(ID, 'red').split('Z').slice(0, 1).join('') + 'Z', RED)),
      k.layer('Mitten', cell('M5 104Q5 96 12 92Q13 79 30 76Q46 77 58 75Q64 62 78 59L82 84L94 104L78 107L66 118Q50 114 38 124Q24 131 13 122Q6 116 5 104Z', CREAM), k.l('M8 105Q20 112 37 104M12 90Q28 97 45 88M37 104Q42 96 45 88M60 92L70 98M64 84L73 91', m, 2)),
      k.layer('Face',
        cell('M96 74Q90 92 98 108Q100 128 118 131L140 133Q152 142 170 140Q186 136 186 122L174 92L150 70L120 60Z', PEACH),
        cell('M82 66Q84 46 100 43Q116 43 134 52Q160 63 172 74Q186 96 208 98L221 95Q226 104 221 110L210 108L206 118L200 110L196 122L185 134Q184 118 178 108L172 98L169 110L162 94L154 102V88L146 75L140 81L136 67L128 74L124 63L116 71L112 63L104 73L98 68Q93 86 98 106L84 100L86 84Z', AMBER, 1.800),
        k.p(k.shift(k.ellipse(0, 0, 7.500, 10.500), { x: 115, y: 90, turn: -22 }) + k.shift(k.ellipse(0, 0, 9, 11.500), { x: 137, y: 83, turn: -22 }), '#f1e7cf', m, 2), k.p(k.ellipse(118, 92, 2.600) + k.ellipse(140, 86, 2.800), m),
        k.l('M160 102Q176 104 183 120Q184 132 172 131Q160 126 152 114', m, 2)),
      k.layer('Bow tie', k.p(k.traced(ID, 'red').split('Z').slice(1).join('Z'), RED)),
      k.layer('Hand', cell('M206 180Q214 177 224 186L240 197Q249 208 246 215Q240 226 224 226Q206 222 202 206Q200 190 206 180Z', CREAM), k.l('M214 202Q218 212 215 221M224 202Q229 212 226 224M234 203Q239 210 237 220M210 190Q220 196 234 196', m, 2)),
      k.layer('Lettering',
        k.text('VERNON', { x: 138.500, y: 215, w: 104, turn: 11, ...word }), k.text('WINTER', { x: 142, y: 241.500, w: 99, turn: 10, ...word }), k.text('CARNIVAL', { x: 182, y: 275, w: 139, turn: 5, ...word })),
      k.layer('Rim', k.p(this.cut, 'none', m, 7))
    ]
  }
}

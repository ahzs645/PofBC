const CREAM = '#f1e8c8'
const YELLOW = '#ecd01f'
const INK = '#26262a'
const GREEN = '#8fae3a'
const PALE = '#d9dca4'
const BROWN = '#a8623a'
const RED = '#c23a2c'
const ID = 'pne-souvenir-of-the-fair'

export default {
  id: ID,
  title: 'Pacific National Exhibition, Souvenir of the Fair', place: 'Vancouver', topic: 'expo-pne',
  listings: ['364796626025'],
  kind: 'round', size: [300, 300], mm: 44, sizeFrom: 'usual', ground: CREAM,
  blurb: 'A whole country fair on one small button: livestock, harvest and a horse race.',
  about: [
    'A gentle grey horse and a brown bull look out over a banner that reads “Souvenir of the Fair”. The name of the Pacific National Exhibition arches over them.',
    'Below the banner a ram and a pig peer from two leafy wreaths among corn, a watermelon, a pumpkin and apples. In the middle, jockeys in red silks race for the line.'
  ],
  details: [
    { part: 'Horse and bull', label: 'The prize animals', words: 'The two big heads stand against a yellow sun, with ears of wheat beneath them.' },
    { part: 'Banner', label: 'The banner', words: 'Its lettering is in the bold square capitals of an old fair poster.' },
    { part: 'Harvest and race', label: 'Harvest and horse race', words: 'Three horses gallop between the fruit and vegetables at the foot of the button.' }
  ],
  links: [], back: 'open', backSeen: true,
  draw(k) {
    const t = (name, fill) => k.p(k.traced(ID, name), fill)
    const fruit = (x, y, r) => k.c(x, y, r, '#eba23c') + k.c(x + 0.5, y + 0.5, r * 0.68, RED)
    return [
      k.layer('Ground', k.p(k.rect(310, 310, 0, -5, -5), CREAM)),
      k.layer('Field', k.e(152, 158, 122, 112, '#e6dd74'), k.e(152, 142, 122, 52, '#b4c04c'), k.e(152, 184, 112, 78, PALE), k.e(158, 192, 62, 11, '#c3d6c0')),
      k.layer('Sun', k.p('M50 84Q66 58 98 42Q124 29 152 28Q186 28 212 42Q236 56 250 76L238 122H66Z', YELLOW)),
      k.layer('Horse and bull',
        k.p('M44 122Q46 98 58 84Q76 62 103 53L106 41L113 52Q124 45 133 49L140 40L139 54Q143 60 142 72Q149 84 150 92Q150 98 143 101Q136 103 131 98Q127 91 119 88L108 86Q100 96 97 108L116 122Z', '#dcdfcd'), k.p('M108 86Q100 96 97 108L91 104Q97 92 106 82Z', '#c49a72'), k.p('M134 90Q138 89 139 96L134 97Z', RED),
        k.p('M205 122Q212 108 208 98L204 68L228 66Q250 72 262 102L268 122Z', '#c6b98c'), k.p('M155 54Q164 52 173 58Q168 48 172 43L178 42Q172 50 178 56Q188 52 201 57Q207 51 200 44Q210 47 209 58Q218 58 226 65Q218 71 212 68Q212 82 214 92Q214 104 213 112Q208 96 197 96Q191 98 185 103Q176 107 169 102Q165 97 168 90Q173 80 171 66Q162 64 155 54Z', BROWN), k.p('M178 42Q168 41 169 50Q170 57 176 57Q172 50 178 42ZM199 44Q210 47 209 56Q206 62 201 59Q207 52 199 44Z', '#eee6c4'), k.p('M168 92Q176 88 183 91L181 97Q174 95 169 98Z', '#d9bf98'),
        k.p('M48 119Q80 104 118 121Z', '#dcc85e'), k.p('M201 121Q225 106 262 119V121Z', '#dcc85e'), t('ink-heads', INK)),
      k.layer('Banner', k.p('M46 123H126L118.500 113.500Q144 113 158 102.500Q170 114 194 115.500L187 123.500H260L250.500 142.500L262 165H43L57 143Z', CREAM, INK, 2.600), k.text('SOUVENIR', { x: 113.500, y: 140, h: 11.500, w: 101, font: 'archivo-black-400', fill: INK }), k.text('OF THE', { x: 112.500, y: 161, h: 11.500, w: 73, font: 'archivo-black-400', fill: INK }), k.text('FAIR', { x: 207.500, y: 156, h: 26, w: 71, font: 'libre-franklin-800', fill: INK, stroke: INK, strokeWidth: 0.6 })),
      k.layer('Harvest and race',
        k.p('M94 166.500H116L104 176H98ZM194 166.500H216L212 174H206Z', RED), k.p('M100 170Q120 166 140 166.500Q130 176 101 178ZM171 166.500L215 170L214 179Q186 178 171 166.500Z', '#e3cf52'), k.p('M100 179Q124 180 138 171Q118 180 104 190ZM172 170Q186 180 214 181L216 192Q200 180 172 170Z', GREEN),
        k.p('M94 166.500Q103 176 103 186Q102 202 90 209L64 206Q72 200 72 196Q92 200 97 186Q100 176 90 166.500ZM222 166.500Q213 176 214 188Q216 202 230 207L252 210Q256 206 236 196Q222 192 220 184Q219 174 228 166.500Z', GREEN),
        k.p('M84 166.500H92Q100 176 98 188L90 196L82 180ZM222 168L232 167L230 180L220 186Q216 176 222 168Z', '#9fae98'),
        k.p('M70 167H88Q92 172 88 178L94 194Q92 199 86 198L76 194Q68 194 62 202Q58 196 60 190Q50 186 51 178Q54 168 64 169ZM232 170Q240 166 250 168Q258 176 254 190Q250 202 246 202L238 198L224 190L221 184L228 181Z', CREAM),
        fruit(48, 171, 6.500), fruit(69, 211, 6.500), fruit(103, 243, 6.200), fruit(236, 212, 5.500), fruit(212, 232, 5.500),
        k.p('M75 208Q92 204 100 220Q106 236 98 242Q82 242 74 228Q66 214 75 208Z', '#7ea33a'), k.e(221, 217, 11.500, 12.500, '#df7f2c'), k.p('M221 205Q230 206 231 214Q226 222 218 222Q214 212 221 205Z', '#edb63c'),
        k.p('M109 189Q114 186 117 191L114 199L107 197ZM152 201L162 200L164 210L154 211ZM114 200L128 195L132 199L122 203L116 210L104 207Z', RED), k.p('M171 198L176 196L179 204L170 204Z', '#e0a63a'), k.p('M139 212Q150 208 164 213L185 210L190 217L176 217L168 226L140 220Z', BROWN), k.p('M177 206L192 200L200 204L194 206L182 211Z', CREAM),
        k.e(155, 173, 14.700, 10.500, CREAM), t('ink-low', INK)),
      k.layer('Title', ['PACIFIC', 'NATIONAL', 'EXHIBITION'].map((words, i) => k.arcText(words, { cx: 154, cy: 144, r: 116, h: 23.500, at: [-68, -8, 62][i], span: [48.500, 61.500, 68.500][i], font: 'oswald-700', fill: INK })).join(''))
    ]
  }
}

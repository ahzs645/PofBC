const ID = 'richmond-child-of-the-fraser'
const NAVY = '#1b2458'
const WHITE = '#edf0f4'
const YELLOW = '#e3b21f'
const BLUE = '#2a4fc4'
const RED = '#b0231f'
const STEEL = '#8d9da3'
const GREEN = '#1e6630'
const SKIN = '#d29a72'
const HAIR = '#6b4c26'
const BRONZE = '#86692c'

export default {
  id: ID,
  title: 'Richmond, Child of the Fraser', place: 'Richmond', topic: 'towns',
  listings: ['384952312329'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [282, 300], mm: 19, sizeFrom: 'ruler', ground: NAVY,
  blurb: 'Richmond’s coat of arms in full colour, right up to the dove on top.',
  about: [
    'Richmond is built on islands in the mouth of the Fraser River, so its motto is “Child of the Fraser”. The river runs down the middle of the shield as a wavy blue stripe.',
    'Two figures in long white robes hold the shield. Above it are a helmet, a red crown and a white dove whose wing breaks out over the edge of the pin.'
  ],
  details: [
    { part: 'Crest', label: 'Dove and crown', words: 'The dove carries a sprig in its beak and stands on a red crown set with white flowers.' },
    { part: 'Shield', label: 'The shield', words: 'A gold field is split by the river, with its waves curling along the stream.' },
    { part: 'Supporters', label: 'The two figures', words: 'One wears a green sash of leaves and the other a red collar.' },
    { part: 'Motto', label: 'Child of the Fraser', words: 'The motto is raised on a scroll that is wider than the pin.' }
  ],
  links: [{ label: 'Richmond identity', to: { view: 'gallery', logos: 'collected-municipality-richmond' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M37 10.500H140.500C146 4 153 0 159 3L165 5C170 3 175 1 178 0L181 10.500H246Q259 10.500 259 23V209L271 204L280 207Q283.500 212 281 232L271 236V249L259 252V287Q259 300 246 300H37Q24 300 24 287V256L14 252L13 240L3 236Q-1 226 1 214L8 209L24 213V23Q24 10.500 37 10.500Z',
  draw(k) {
    const M = k.metal
    const t = (name) => k.traced(ID, name)
    const cell = (d, fill) => k.p(d, fill, M, 2)
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Rim', k.p(this.cut, 'none', M, 8)),
      k.layer('Hill', cell('M42 213Q56 204 100 204H182Q228 205 243 213Q200 241 140 241Q86 241 42 213Z', GREEN)),
      k.layer('Shield', cell('M98 127H183V172Q182 202 156 224L140 236L124 224Q99 202 98 172Z', BRONZE), k.p(t('river'), BLUE, M, 3), k.p(t('river'), BLUE)),
      k.layer('Edges', k.p(t('edges'), M)),
      k.layer('Crest', k.p(t('yellow'), YELLOW), cell('M65 79L76 76Q80 83 86 81Q92 70 95 54L102 52.500Q104 67 93 86L96 88Q93 97 98 107Q90 107 84 96Q76 84 65 79Z', BLUE), k.p(t('blue'), BLUE), k.p(t('helmet'), STEEL), k.p(t('red'), RED), k.l('M57 57Q68 51 78 46M77 67Q74 56 80 48M84 50L96 52M83 57L95 58M59 45L70 42', M, 1.800), k.l('M103 99Q126 103 140 88M114 101Q126 108 129 121M131 121Q142 113 157 116', M, 1.800), k.l('M104 20L112 28M106 25L113 23M109 17L111 25', M, 2.4)),
      k.layer('Supporters', k.p(t('white'), WHITE),
        cell('M58 100C59 90 66 86 72 87C78 89 80 98 79 106L82 120H60C61 112 58 107 58 100Z', HAIR), cell('M62 100Q68 92 75 100V108Q74 112 72 113L79 122H61L66 113Q63 110 62 107Z', SKIN),
        cell('M57 121C52 127 48 134 47 140L54 141C56 135 60 130 61 124ZM81 121C84 127 88 134 91 140L94 137C92 131 87 123 81 121Z', SKIN), cell('M58 213H67V224Q62 227 58 222ZM84 216L96 215L105 223Q100 227 94 225Z', SKIN),
        cell('M202 101C202 92 207 88 213 88C220 88 224 95 224 103L222 114H203C205 109 202 106 202 101Z', HAIR), cell('M205 99Q211 91 218 99V107Q217 111 215 112L219 117H204L208 112Q205 109 205 106Z', SKIN),
        cell('M199 121C194 127 191 136 192 146L197 141C199 135 203 130 203 124ZM225 121C227 130 230 138 238 142C239 134 236 125 232 121Z', SKIN), cell('M184 213H192L190 225Q185 226 183 222Z', SKIN),
        k.p(t('leaf'), GREEN, M, 2), k.p(k.traced(ID, 'red'), RED), k.l('M43 107Q48 118 57 113', M, 2.6)),
      k.layer('Motto', k.p('M24 214L8 209.500L1.500 214Q0 226 4 235L15 239V251L25 255L34 246Q140 288 248 243L259 251L270 248V235L280 231Q282.500 213 279.500 207.500L271 204.500L257 210Q200 241 140 241Q80 241 24 214Z', BRONZE, M, 3), k.l('M4 235L24 241L36 247M280 231L258 238L246 244', M, 3), k.pathText('CHILD OF THE FRASER', { along: 'M44 238.500Q140 275 236 236.500', h: 11, w: 186, font: 'arimo-700', fill: M, stroke: M, strokeWidth: 0.5 })),
      k.layer('Richmond', k.text('RICHMOND', { x: 122, y: 287.500, h: 15.500, w: 171, font: 'arimo-400', fill: M, stroke: M, strokeWidth: 1.500 }), k.text('B.C.', { x: 236, y: 287.500, h: 11.500, w: 30, font: 'arimo-400', fill: M, stroke: M, strokeWidth: 1.300 }))
    ]
  }
}

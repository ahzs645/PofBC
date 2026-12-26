const NAVY = '#1b1d2c'
const SAND = '#b0894a'

const TEETH = Array.from({ length: 92 }, (_, i) => {
  const a = Math.PI * i / 46
  const r = i % 2 ? 143 : 150.500
  return `${(150 + r * Math.sin(a)).toFixed(1)} ${(150 - r * Math.cos(a)).toFixed(1)}`
}).join('L')

export default {
  id: 'fort-george-railway',
  title: 'Fort George Railway',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['366732295531'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: SAND,
  blurb: 'A little steam engine on a gold disc with a toothed edge, like a cog or a bottle cap.',
  about: ['The Fort George Railway gives Prince George a steam engine of its own, small in size and full of character.', 'Its pin puts the engine in the middle of a rough gold disc, with a toothed rim that could be a cog from the works.'],
  details: [
    { part: 'Engine', label: 'The engine', words: 'A tall open cab, a short boiler and a big round-topped stack, picked out in dark enamel.' },
    { part: 'Name', label: 'Fort George Railway', words: 'Rounded, hand-cut capitals run right round the disc.' },
    { part: 'Rim', label: 'Toothed rim', words: 'Forty-six small points make the edge catch the light.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  backing: { pattern: 'pebbled' }, backSeen: true,
  cut: `M${TEETH}Z`,
  draw(k) {
    const face = { cx: 150, cy: 150, h: 22, font: 'fredoka-700', fill: NAVY, stroke: NAVY, strokeWidth: 0.800 }
    const wheel = (x, y, r) => k.c(x, y, r, NAVY, k.metal, 3) + k.l(`M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}`, k.metal, 2.600)
    return [
      k.layer('Ground', k.p(this.cut, k.metal)),
      k.layer('Rim', k.c(150, 150, 139, SAND)),
      k.layer('Disc', k.c(152, 144, 77, k.metal, k.struck, 1.600)),
      k.layer('Engine',
        k.p('M89 110.500L141 115L140.500 120L137 122L136 142.500L92 140.500L94 121L89.500 117Z', NAVY), k.p('M92 146L137 148.500L136 170L86.500 167.500Q91 160 92 146Z', NAVY), k.p('M89 172.500L131 177L129 183H113L110 179H89Z', NAVY),
        k.p('M142 159V150H151V136.500L161 137V149.500H168.500V140L179 141V150L187 150.500V142L197 143V150.500H201V144H205V150.500H210V143H215L218 153L215 161Z', NAVY), k.p('M213 162L218 164L213 174H209V162Z', NAVY),
        k.p('M200.500 122Q202 116.500 208 116.500Q214 116.500 216 122ZM199 128H216L210.500 137.500H203Z', NAVY),
        k.p('M142 162.500L208 165.500V168L142 165ZM142 169L161 170V172.500L142 171.500ZM166 171.500L190 173V177L166 175.500Z', NAVY),
        k.p('M155 177L167 178V188H158ZM194 174L207 175V186H214L221 181V190L192 189V180Z', NAVY), k.p('M95 187H222V190H95Z', k.struck),
        wheel(144, 185, 9.500), wheel(180, 187, 8), k.l('M86 194L222 198M96 194V200M112 195V201M128 196V202M144 196V202M160 197V203M176 197V203M192 198V204M208 198V204', k.struck, 1.600)),
      k.layer('Name', k.arcText('FORT GEORGE RAILWAY', { ...face, r: 102, h: 21, at: -1, span: 184 }), k.arcText('PRINCE GEORGE BC', { ...face, r: 122, h: 21, at: 180, inside: true, span: 150 }), k.c(44, 172, 3.500, NAVY), k.c(258, 170, 3.500, NAVY))
    ]
  }
}

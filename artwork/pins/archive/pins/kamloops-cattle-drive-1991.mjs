const BLACK = '#17161a'
const RED = '#a3181a'
const WHITE = '#f4f2ee'
const ID = 'kamloops-cattle-drive-1991'

export default {
  id: ID,
  title: 'Drive of ’91, Kamloops',
  place: 'Kamloops', topic: 'festivals',
  listings: ['386889362312'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 250], mm: 24, sizeFrom: 'ruler', ground: BLACK, when: '1991',
  blurb: 'A lone rider follows the herd under a blood red evening sky.',
  about: [
    'Kamloops is ranch country, and in 1991 it had a cattle drive worth a pin. A cowboy sits his horse on a ridge while a longhorn moves off ahead of him.',
    'Everything on the ground is black against a red sunset, picked out with fine gold lines. The border is worked like the stitching on a leather belt buckle.'
  ],
  details: [
    { part: 'Rider', label: 'The rider', words: 'Hat, shoulders and horse make one dark shape with a gold edge all the way round.' },
    { part: 'Herd', label: 'The herd', words: 'A longhorn’s back and curving horn stand up against the last of the light.' },
    { part: 'Stitching', label: 'The stitching', words: 'Short gold stitches run right round the oval inside the rim.' },
    { part: 'Lettering', label: 'The lettering', words: 'Chunky white letters edged in gold sit above and below the scene.' }
  ],
  links: [{ label: 'Kamloops identity', to: { view: 'gallery', logos: 'collected-municipality-kamloops' } }],
  backing: { pattern: 'smooth', fitting: 'butterfly-clutch', boxes: [{ x: 0, y: -0.26, w: 0.44, h: 0.22 }], text: [{ lines: ['TAIWAN'], style: 'raised' }] }, backSeen: true,
  cut: 'M0 125A150 125 0 1 1 300 125A150 125 0 1 1 0 125Z',
  draw(k) {
    const g = k.metal
    const face = { cx: 150, cy: 125, font: 'nunito-900' }
    const words = [['DRIVE', { r: 104, ry: 83, at: -32.5, span: 56, h: 24 }], ['OF', { r: 104, ry: 83, at: 17, span: 23, h: 23 }], ['’91', { r: 101, ry: 90, at: 51, span: 23, h: 22 }],
      ['KAMLOOPS', { r: 119, ry: 107, inside: true, at: 178, span: 101, h: 21 }]]
    // Stitches lie end to end along an ellipse, each a little askew.
    const stitches = k.repeat(46, (i) => {
      const at = (a, out) => `${(150 + (138.500 + out) * Math.sin(a)).toFixed(1)} ${(125 - (113.500 + out) * Math.cos(a)).toFixed(1)}`
      const a = 2 * Math.PI * (i + 0.5) / 46
      return `M${at(a - 0.042, 1.2)}L${at(a + 0.042, -1.2)}`
    })
    return [
      k.layer('Ground', k.p(this.cut, BLACK)),
      k.layer('Sky', k.p('M18 86C26 72 36 62 48 58C70 46 100 48 128 50C146 52 150 62 166 69C182 75 196 77 210 82C230 90 252 90 286 88Q293 106 290 122L280 128L276 180L20 168L12 146C8 124 10 102 18 86Z', RED, g, 3),
        k.l('M22 104L31 97M26 114L59 89M52 108L81 83M69 110L89 89M78 117L98 96M90 115L97 107', g, 2.800)),
      k.layer('Clouds', k.l('M146 52Q156 45 168 46M170 54L181 44M172 63Q182 55 190 53M189 66L204 50M200 70L214 53M212 74L225 60M226 78L238 66M238 81L250 70M248 85L262 74M262 86L272 78M276 86L281 72M152 58L160 53', g, 2.600)),
      k.layer('Herd', k.p('M190 162L188 136Q190 126 200 122Q212 117 222 126Q230 129 231 122L229 114Q238 118 236 131Q246 135 256 132Q264 130 264 118Q262 110 266 108Q271 112 268 124Q270 130 280 127L292 125L280 180H190Z', BLACK, g, 3),
        k.l('M266 136V160Q262 164 262 156Q262 150 250 152L253 158M242 161L245 169M206 157L209 165H218Q222 160 212 158Z', g, 2.600)),
      k.layer('Ridge', k.p('M12 146Q24 137 36 141Q46 144 52 149Q74 150 98 143L104 168L196 163L280 166L262 200H40Z', BLACK), k.l('M13 146Q24 137 36 141Q46 144 52 149Q74 150 97 143M154 154Q172 159 194 163', g, 3), k.l('M25 169Q60 170 98 166M150 166H194', g, 3)),
      k.layer('Rider', k.p('M113 62Q118 69 123 68L122 60Q126 55 129 58Q134 54 136 60L135 68Q142 68 146 63Q143 76 134 77Q134 81 141 85Q147 94 148 106Q154 98 162 94L164 86L170 90L177 83L180 92Q184 98 187 108L190 116Q187 122 180 120Q172 115 164 120Q158 128 162 140L158 166H104Q96 146 104 130Q112 120 118 114Q118 92 122 84Q125 80 125 77Q114 74 113 62Z', BLACK, g, 3),
        k.l('M108 142L114 166M118 144V166M124 146H140L138 166M126 154L140 152M146 144L150 166M156 150V166M176 120Q168 124 170 130Q176 128 184 121', g, 2.400)),
      k.layer('Stitching', k.l(stitches, g, 5.800)),
      k.layer('Lettering', words.map(([line, spot]) => k.arcText(line, { ...face, ...spot, fill: g, stroke: g, strokeWidth: 6.500 }) + k.arcText(line, { ...face, ...spot, fill: WHITE, stroke: WHITE, strokeWidth: 1.4 })).join('')),
      k.layer('Rim', k.p(this.cut, 'none', g, 9))
    ]
  }
}

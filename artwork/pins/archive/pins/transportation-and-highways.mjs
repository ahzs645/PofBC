const SNOW = '#c6d5d9'
const BLUE = '#2065b2'
const NAVY = '#1f2350'
const GREEN = '#42823a'
const YELLOW = '#d8c52b'
const RED = '#a8232c'
const ROAD = '#17171a'

export default {
  id: 'transportation-and-highways',
  title: 'B.C. Transportation & Highways',
  place: 'British Columbia',
  topic: 'public',
  listings: ['325317774961'],
  kind: 'enamel', enamel: 'soft', metal: 'brass',
  size: [300, 270], mm: 25, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A highway runs off to the lake, under snowy mountains and a rising sun.',
  about: ['The provincial highways ministry put its best view on a pin: an open road through green country, blue water, big pale mountains and the sun coming up behind them.', 'The bands of red, white and navy round the sun are borrowed from the provincial flag.'],
  details: [
    { part: 'Sun', label: 'The rising sun', words: 'The yellow sun has a jagged crown. Stripes in the flag’s colours fan out behind it.' },
    { part: 'Mountains', label: 'Mountains and water', words: 'Two pale slopes meet in a valley, with the lake shining at their feet.' },
    { part: 'Road', label: 'The highway', words: 'The black road narrows to a point at the shore, with its painted lines worked in fine metal.' },
    { part: 'Bands', label: 'British Columbia Transportation & Highways', words: 'The name is cut into two raised bands that stand out past the round edge of the pin.' }
  ],
  links: [],
  backing: { pattern: 'brushed', fitting: 'butterfly-clutch' }, backSeen: true,
  cut: 'M44 46Q46 36 54 32Q98 0 150 0Q204 0 247 32Q256 37 257 47Q297 82 297 135Q298 152 294 164Q300 170 300 178Q299 188 292 197Q240 270 150 270Q60 270 8 197Q1 188 0 178Q0 170 6 164Q2 152 3 135Q3 82 44 46Z',
  draw(k) {
    const cut = this.cut
    const part = (d, colour) => k.p(d, colour, k.metal, 3)
    return [
      k.layer('Ground', k.p(cut, GREEN)),
      k.layer('Sun',
        k.p('M0 100V30H300V100Z', BLUE), k.p('M62 40H240V90H100Z', NAVY),
        part('M50 40L85 40L106 80L88 84Z', SNOW), part('M96 38L108 38L118 76L108 82Z', SNOW), part('M122 34L140 34L137 62L124 66Z', SNOW), part('M140 34H159L156 58L148 46L140 60Z', RED), part('M160 34L178 36L175 62L164 60Z', SNOW),
        part('M196 36L216 40L192 72L186 64Z', SNOW), part('M224 44L240 50L210 78L196 82Z', SNOW),
        part('M100 90L112 75L119 74L121 63L129 64L134 57L140 60L148 45L154 59L161 57L168 50L172 62L180 64L187 58L189 68L192 84L170 104H125Z', YELLOW)),
      k.layer('Water', k.p('M100 126H300V172H100Z', BLUE)),
      k.layer('Mountains',
        part('M136 102Q142 97 165 96Q185 92 195 82Q210 78 218 69Q226 63 236 68Q245 72 250 78L257 84L262 77L280 84L305 90V129.500H210Q180 125 150 114Q140 108 136 102Z', SNOW),
        part('M-5 119V92Q20 78 48 64Q62 68 70 76L85 82L90 78Q100 82 106 90Q115 96 127 100Q140 112 150 114L170 117Q182 122 195 126Q215 134 232 142L247 148.500L85 142Q80 136 60 134Q45 132 30 122Q20 118 -5 119Z', SNOW)),
      k.layer('Fields', part('M-5 119Q20 118 30 122Q45 132 60 134Q80 136 85 142L118 147Q124 152 140 157Q160 158 170 163Q180 167 200 167Q215 170 226 166Q240 161 258 160Q276 152 305 149V280H-5Z', GREEN)),
      k.layer('Road',
        part('M190 167H211Q170 192 132 240H90L50 206Q100 178 190 167Z', ROAD),
        k.l('M186 171L172 176M164 179L149 184.500M141 188L125 195M116 199L97 208.500', k.metal, 2.200), k.l('M200 170Q150 188 96 222', k.metal, 2.200)),
      k.layer('Bands',
        k.p(cut, 'none', k.metal, 18),
        k.p('M44 46Q46 36 54 32Q98 0 150 0Q204 0 247 32Q256 37 257 47L245 60Q204 37 150 37Q98 37 57 60Z', k.metal),
        k.p('M6 164Q22 158 33 168Q50 190 66 200Q100 231 150 231Q200 231 234 200Q250 190 267 168Q278 158 294 164Q300 170 300 178Q299 188 292 197Q240 270 150 270Q60 270 8 197Q1 188 0 178Q0 170 6 164Z', k.metal),
        k.pathText('BRITISH COLUMBIA', { along: 'M61 49Q98 25 150 25Q202 25 240 49', h: 16, fit: true, font: 'rokkitt-800', fill: k.struck }),
        k.pathText('TRANSPORTATION & HIGHWAYS', { along: 'M10 178Q18 196 40 215Q86 257.500 150 257.500Q214 257.500 260 215Q282 196 290 178', h: 15.500, fit: true, font: 'rokkitt-800', fill: k.struck }))
    ]
  }
}

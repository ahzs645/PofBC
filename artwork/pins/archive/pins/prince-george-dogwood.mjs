const GREEN = '#33422a'
const YELLOW = '#ddd48a'
const WHITE = '#efe8ea'
const GREY = '#a3a8b8'
const STEM = '#74291a'

export default {
  id: 'prince-george-dogwood',
  title: 'Prince George dogwood',
  place: 'Prince George',
  topic: 'prince-george',
  listings: ['266760536238'],
  kind: 'enamel', enamel: 'hard', metal: 'copper',
  size: [214, 300], mm: 19, sizeFrom: 'usual', ground: WHITE,
  blurb: 'British Columbia’s flower in white enamel and copper, over a Prince George banner.',
  about: ['The Pacific dogwood is British Columbia’s floral emblem, and this pin gives Prince George a whole branch of it.', 'The outline follows every leaf and petal, so the pin itself is the shape of the plant, standing on a curved white banner.'],
  details: [
    { part: 'Flower', label: 'The flower', words: 'Four broad white petals, each with the small curled notch that dogwoods have at the tip.' },
    { part: 'Leaves', label: 'Leaves', words: 'Two colours of enamel meet inside a single leaf, dark green running into pale yellow.' },
    { part: 'Stem', label: 'Stem', words: 'A red-brown stem forks up through a ground of tiny copper beads.' },
    { part: 'Banner', label: 'The banner', words: 'The city’s name is in heavy dark capitals on a gentle curve.' }
  ],
  links: [{ label: 'Prince George identity', to: { view: 'gallery', logos: 'collected-municipality-prince-george' } }],
  cut: 'M107 0Q113 9 128 11.500L133 17L147 15Q155 20 155 30L152 37Q163 41 170 55L186 53Q190 62 183 77L173 91L182 107L181 118Q198 125 202 143L199 149L175 153Q181 185 170 211Q160 226 147 252L199 236.500L214 271Q108 324 0 276L15 238L70 253Q67 226 56 205Q53 190 56 179L28 177L22 168L15 141L9 126Q24 129 33 140L46 134Q41 110 47 94L22 88V78L36 66L21 52Q26 46 35 47L42 33L54 32Q53 17 60 11L83 12Q91 2 107 0Z',
  draw(k) {
    const m = k.metal
    const leaf = (d, fill = GREEN) => k.p(d, fill, m, 2.800)
    const two = (d, green) => k.p(d, YELLOW) + k.p(green, GREEN) + k.p(d, 'none', m, 2.800)
    const petal = (d, shade) => k.p(d, WHITE) + k.p(shade, GREY) + k.p(d, 'none', m, 2.800)
    const beads = Array.from({ length: 15 }, (_, row) => k.repeat(18, (i) => {
      const [x, y] = [66 + i * 5.200 + (row % 2) * 2.600, 184 + row * 4.900]
      return k.c(x.toFixed(1), y.toFixed(1), 1.300, k.struck)
    })).join('')
    return [
      k.layer('Ground', k.p(this.cut, m)),
      k.layer('Rim', k.p(this.cut, 'none', m, 5)),
      k.layer('Beads', beads),
      k.layer('Stem',
        k.p('M122.500 172L130 179L131 197L138 176L143 183Q133 205 134 230L137 257H122L124.500 215Q125 190 122.500 172Z', STEM, m, 2.800), k.p('M127 171L138 164L141 175L132 194Z', STEM, m, 2.800)),
      k.layer('Leaves',
        leaf('M57 22Q70 16 82 20L80 45L64 47.500Q55 35 57 22Z'), leaf('M84 24Q92 5 106 5Q110 15 129 18Q126 36 105 44L87 47.500Z'), k.p('M71 31Q80 36 82 47Q89 60 94 74M91 34Q90 44 82 47', 'none', m, 3.200),
        leaf('M25.500 53Q38 54 44 64Q32 63 25.500 53Z'), leaf('M41 41Q50 50 45 63Q36 52 41 41Z'), leaf('M131 43Q140 37 154 38Q148 57 131 57.500Q126 50 131 43Z'),
        two('M25 83Q31 70 48 64Q75 60 93 79Q60 83 25 83Z', 'M38 74Q48 65 62 63Q82 65 91 78Q62 83 45 80Z'),
        two('M143 70Q155 57 186 55.500Q185 75 170 89.500L143 88Z', 'M144 72Q155 62 165 66Q176 78 169 88L144 87Z'),
        two('M141 135Q168 126 187 126Q197 133 199 144L172 149Q155 154 143 152.500Z', 'M142 136Q160 129 170 134Q178 143 171 148Q155 153 144 151Z'),
        leaf('M13.500 130Q28 135 34 150Q18 147 13.500 130Z'), leaf('M25 171Q35 150 60 148Q76 150 80 160Q65 172 50 176Q36 176 25 171Z'),
        two('M62 180L79 164Q90 175 107 174.500L98 202L67 225Q56 205 62 180Z', 'M63 178L79 165Q90 175 105 175.500L99 192L80 187Q70 189 62 184Z'),
        leaf('M112 175Q124 190 122 210L108 228Q99 215 98 196Z'), leaf('M140 154.500L172 152Q181 185 168 213L163 221Q160 200 152 188Q137 175 140 154.500Z')),
      k.layer('Flower',
        petal('M96 78Q97 62 108 59L112 65Q118 69 124 59Q140 60 142 74Q141 88 129 98Q113 93 102 97.500Q94 88 96 78Z', 'M99 88L136 87L129 97Q113 93 102 96.500Z'),
        petal('M46 108Q45 95 52 91Q55 101 63 99Q69 95 67 83Q84 83 99 100L93 122Q80 133 62 134Q46 128 46 108Z', 'M84 95L98 100L92 122L84 127Z'),
        petal('M130 100Q145 88 160 90Q168 93 166 102Q167 111 178 113Q172 128 140 133Q132 124 130 100Z', 'M131 100L138 95V131Q132 124 131 108Z'),
        petal('M96 127L129 126Q140 135 142 150Q138 168 120 170Q116 160 104 161L88 168Q78 155 82 145Q88 132 96 127Z', 'M95 128L129 127L135 134H90Z'),
        k.l('M111 57Q113 50 118 53Q125 52 124 59M52 91Q55 85 60 90Q66 88 67 83M160 90Q170 96 166 102Q172 108 178 113M88 168Q98 171 104 161Q112 164 112 174', k.struck, 2.200),
        k.e(110, 111, 18, 14, YELLOW, m, 3.400)),
      k.layer('Banner', k.p('M16 242Q108 276 198 240.500L211 270Q108 318 4 275Z', WHITE, m, 3), k.pathText('PRINCE GEORGE', { along: 'M11 270.500Q108 309 206 267', h: 18, w: 192, font: 'arimo-700', fill: '#2a231d', stroke: '#2a231d', strokeWidth: 1.200 }))
    ]
  }
}

const SKY = '#7cac46'
const OLIVE = '#435e34'
const DARK = '#203329'
const RED = '#93301c'
const SUN = '#f2a51d'

export default {
  id: 'vancouver-seabus',
  title: 'SeaBus on Burrard Inlet', place: 'Vancouver',
  topic: 'transit',
  listings: ['336803519229'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: SKY,
  blurb: 'The harbour ferry throws up a golden bow wave under the North Shore mountains.',
  about: [
    'SeaBus carries people across Burrard Inlet between Vancouver and the North Shore, and this pin catches the little ferry at full tilt.',
    'The whole scene is done in greens, from pale sky to near-black slopes, so the gold boat and the orange sun behind the peaks do all the shining.'
  ],
  details: [
    { part: 'Boat', label: 'The SeaBus', words: 'A wide gold hull with a wheelhouse on top, red bands below the roof and spray rolling off the bow.' },
    { part: 'Sun', label: 'The sun', words: 'It sits in the notch between two mountains.' },
    { part: 'Mountains', label: 'The mountains', words: 'Three dark slopes with thin gold edges stand over the water.' },
    { part: 'Name', label: 'SeaBus', words: 'The name is dashed off in loose handwriting, right across the waves.' }
  ],
  links: [{ label: 'SeaBus identity', to: { view: 'gallery', logos: 'collected-seabus' } }],
  backing: { pattern: 'waffle', fitting: 'butterfly-clutch' }, backSeen: true,
  draw(k) {
    const g = k.metal
    const cut = (d, w = 1.6) => k.l(d, k.struck, w)
    return [
      k.layer('Ground', k.p(k.rect(300, 300), SKY)),
      k.layer('Sun', k.c(104, 75, 27, SUN, g, 2.5)),
      k.layer('Mountains', k.p('M229 91L246 74L305 95V150H229Z', OLIVE, g, 2.5), k.p('M108 94L145 52L159 62L185 51L300 150H108Z', DARK, g, 2.5), k.p('M-5 109L61 64L160 124V150H-5Z', OLIVE, g, 2.5)),
      k.layer('Water', k.p('M-5 144H305V192H-5Z', DARK, g, 2.5), k.p('M-5 192H305V242H-5Z', OLIVE, g, 2.5), k.l('M4 167H40M262 166H298M22 217H76M103 217H160M183 217H192M206 217H212M230 217H272M80 268H222', g, 2.5)),
      k.layer('Boat',
        k.p('M174 188L166 173L262 163L246 175Z', DARK, g, 2.5),
        k.p('M36 178V163L39 158L52 143L107 141V134H134L136 122L141 120L135 114V108H146V94H152V74Q153 69 159 69Q165 69 165 75V84L171 82H175L178 88L176 94L171 97V106H179Q184 107 183 113L177 121H196L208 131H240L256 150L262 153V165L166 175L160 178Z', g),
        k.p('M50 145H156L155 149.500H53Z', RED), k.p('M58 151H152L148 163H69L68 161H56Z', '#1b1a17'),
        k.p('M162 165L258 156V163.500L166 173Z', RED), k.repeat(12, (i) => k.l(`M${168 + i * 7.6} ${172 - i * 0.85}L${166 + i * 7.6} ${163 - i * 0.7}`, g, 2.5)),
        k.p('M142 115H177L174 120.500H143Z', '#1b1a17'), k.l('M158 115V121', g, 2.5),
        cut('M107 141H188L191 126L186 122M136 122H186M191 140L211 137L240 131M208 131L211 137M160 145L190 141L240 138M146 108H179M152 76V105M165 84V106M157 149L160 170M146 94V106'),
        k.repeat(10, (i) => cut(`M${171 + i * 8} ${161 - i * 0.7}Q${171 + i * 8} ${150 - i * 0.6} ${165 + i * 8} ${147 - i * 0.7}`)),
        k.p('M10 191Q11 184 18 183Q22 178 28 182Q32 185 36 185Q42 177 52 182Q62 175 73 181Q78 170 90 173Q98 170 104 176Q116 168 128 178Q138 170 150 173Q160 176 166 181Q172 183 175 190Q150 194 120 193Q60 190 10 193Z', g, k.struck, 1.6),
        cut('M104 176Q101 180 102 184M128 178Q124 181 125 185M73 181Q70 184 71 187M36 185Q34 187 35 189')),
      k.layer('Name', k.l('M104 215Q99 210 92 213Q80 216 76 226Q77 231 85 229Q97 226 100 232Q102 240 92 247Q82 254 73 253Q66 250 69 244M103 236Q113 236 117 229Q120 220 114 220Q106 224 105 236Q105 246 113 245Q121 243 126 236M142 220Q133 218 128 230Q125 241 131 240Q138 237 145 220Q139 236 142 240Q147 240 152 234M168 200L158 239M157 206Q166 197 178 198Q188 200 183 209Q178 216 166 217Q182 217 185 224Q186 233 174 236Q165 239 158 238M196 207Q189 226 194 229Q200 230 209 206Q204 224 207 228Q210 229 213 226M238 207Q242 198 233 197Q222 197 217 207Q218 213 228 213Q239 214 235 224Q229 233 218 232Q212 230 214 224', g, 3.2)),
      k.layer('Rim', k.c(150, 150, 148, 'none', g, 5))
    ]
  }
}

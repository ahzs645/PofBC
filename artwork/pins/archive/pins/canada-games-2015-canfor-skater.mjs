import goalie, { canfor, canforLinks, lockup } from './canada-games-2015-canfor-goalie.mjs'

const [WHITE, RED, MINT] = ['#f6f5f3', '#c8161d', '#cbe6e2']
const [ROSE, PETAL, HEART, LEAF] = ['#cc5170', '#e88ea4', '#86131f', '#9ccb2f']
const [HAIR, SKIN, SKY, BLUE] = ['#f4ba22', '#f9dcc9', '#7dbfdc', '#1f63ab']

export default {
  id: 'canada-games-2015-canfor-skater',
  title: 'Canfor figure skater, 2015 Canada Winter Games',
  place: 'Prince George',
  topic: 'games',
  listings: ['401822276584'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [259, 300], mm: 28, sizeFrom: 'usual', ground: WHITE, when: '2015',
  blurb: 'A skater spins with one leg up while a giant rose lands on the ice.',
  about: ['The figure skating pin from Canfor’s set for the 2015 Canada Winter Games.', 'Crowds throw flowers to skaters they like. This rose is bigger than the skater, and it hangs right off the side of the pin.'],
  details: [
    { part: 'Skater', label: 'The skater', words: 'A blonde bun, pink cheeks and a blue costume, balanced on one white skate.' },
    { part: 'Rose', label: 'The rose', words: 'Folded pink petals on bright green leaves, with the stem reaching down onto the ice.' }
  ],
  uses: goalie.uses,
  links: canforLinks,
  cut: 'M56 46H111L112 36Q116 18 132 10L150 5.500Q155 0 163 1Q173 4 174 16Q186 30 188 42L194 46H255Q259 46 259 50V296Q259 300 255 300H57Q53 300 53 296V182Q44 188 32 185Q15 180 8 169L18 152L8 136Q0 126 0 112V84Q5 70 18 61Q32 52 53 55V49Q53 46 56 46Z',
  draw(k) {
    const eye = (x, y) => k.c(x, y, 5, '#4d9cc8') + k.c(x - 2.200, y - 2, 2.600, '#fff') + k.l(`M${x - 5} ${y - 1}Q${x} ${y - 7} ${x + 5.500} ${y - 2}`, '#3c7fae', 1.400)
    return [
      k.layer('Ground', k.p(this.cut, WHITE)),
      k.layer('Rink', k.p('M53 40H259V117H53Z', RED), k.p('M0 117H259V186H0Z', MINT), k.e(182, 167, 53, 10, '#a0cbde')),
      k.layer('Rose',
        k.p('M66 159L71 155L86 186H80Z', LEAF), k.p('M80 108L93 106Q99 120 95 132Q88 148 73 152L57 172Q42 176 9 169L18 152Q32 158 52 158Q76 152 80 132Z', LEAF),
        k.p('M8 169Q24 165 42 168Q54 170 57 176Q48 188 32 185Q15 180 8 169Z', '#d2e78f'),
        k.p('M0 84Q5 70 18 61Q32 52 53 55Q68 60 70 74L80 118Q82 140 70 150Q52 162 32 156Q16 150 8 136Q0 126 0 112Z', ROSE),
        k.p('M29 99Q12 84 14 74Q20 62 32 62Q42 64 40 74Q36 88 29 99Z', HEART),
        k.p('M70 73L80 118Q82 140 70 150Q52 162 32 156Q20 152 18 142Q22 120 42 99ZM0 84L4 80L27 101L0 103Z', PETAL),
        k.p('M0 106Q9 116 10 132L20 143Q19 152 13 147Q0 134 0 116Z', '#f7dfe4')),
      k.layer('Skater',
        k.p('M174 150L176 143L188 129L198 137L195 151Z', SKIN), k.p('M174 149Q186 154 197 148V162L182 166H168Q168 156 174 149Z', '#fff'), k.l('M168 168L188 165V161', '#8a4a2b', 2),
        k.p('M197 112L212 92Q218 80 228 80Q237 82 235 91Q231 98 221 96L210 112Z', SKIN), k.l('M230 83L238 79', '#b5733f', 2),
        k.p('M183 104Q190 92 213 85L202 109L190 105ZM180 112L188 120L184 128L190 131L176 142L168 154L159 140Z', BLUE),
        k.p('M121 91L150 97L177 89L184 104L190 106L176 118L166 138L159 141L136 104Z', SKY),
        k.c(196, 119.5, 13.5, SKIN), k.p('M99 88Q97 76 110 73L120 80Q126 90 118 98Q102 102 99 88Z', SKIN),
        k.p('M112 74Q132 60 160 46Q168 66 188 70Q186 84 176 90Q160 100 140 96Q120 92 113 78Z', SKIN),
        k.p('M104 78L111 44Q113 20 132 10L150 5.500Q155 0 163 1Q173 4 174 16Q186 28 188 42Q200 52 199 66Q195 82 168 90L186 71Q168 66 160 48Q136 64 115 69Z', HAIR),
        eye(128, 66), eye(164, 65), k.c(123, 82, 5, '#f2a5ad'), k.c(172, 82, 5.500, '#f2a5ad')),
      k.layer('Canfor', canfor(k, 230, 61, 46)),
      k.layer('Games', lockup(k, 73, 213, 167))
    ]
  }
}

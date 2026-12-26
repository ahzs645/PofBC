import { border, CUT } from './new-hazelton-mountain.mjs'

const ID = 'new-hazelton-logging-truck'
const [GREEN, SKY, LILAC, BLUE, WHITE] = ['#1f4637', '#6accf4', '#dbd3e2', '#2c4aa8', '#f8f5e8']

export default {
  id: ID,
  title: 'New Hazelton logging truck', place: 'New Hazelton', topic: 'north',
  listings: ['227531425809'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: GREEN,
  blurb: 'A loaded logging truck comes straight at you, out of the mountains.',
  about: ['This is the lively one of New Hazelton’s two pins. A blue truck with a full load of logs drives out of the picture, and its front wheels cross the border.', 'The mountains behind are pale lilac, and the district’s name and dogwoods run round the green band.'],
  details: [
    { part: 'Truck', label: 'The truck', words: 'Blue fenders and bumper, a wide windshield and a big gold grille.' },
    { part: 'Logs', label: 'The load', words: 'Each log shows its cut end, some with their rings.' },
    { part: 'Mountains', label: 'The mountains', words: 'Lilac slopes under a bright blue sky.' },
    { part: 'Dogwoods', label: 'The dogwoods', words: 'British Columbia’s flower stands on each side of the band.' }
  ],
  links: [{ label: 'New Hazelton identity', to: { view: 'gallery', logos: 'collected-municipality-new-hazelton' } }, { label: 'New Hazelton’s mountain pin', to: { view: 'pins', pin: 'new-hazelton-mountain' } }],
  backing: { pattern: 'smooth' }, backSeen: true,
  cut: CUT,
  draw(k) {
    const part = (name, fill) => k.p(k.traced(ID, name), fill)
    const log = (x, y, r, dot = 0) => k.c(x, y, r, 'none', k.struck, 2.200) + (dot ? k.c(x, y, dot, 'none', k.struck, 1.800) : '')
    const blue = (d) => k.p(d, BLUE)
    const grille = k.repeat(7, (row) => k.repeat(4, (i) => k.p(k.rect(6, 1.900, 0, 127.500 + 11.300 * i, 174.500 + 5.400 * row), k.struck)))
    return [
      ...border(k, GREEN),
      k.layer('Mountains', k.c(149.500, 150, 95, k.metal), part('sky', SKY), part('lilac', LILAC)),
      k.layer('Logs', k.p('M106 125L108 108L118 104L122 92L130 91L136 97L152 98L153 90L170 89L174 83L184 83L187 92L194 102V215H106Z', k.metal),
        log(126.500, 101, 4.500), log(118.500, 117.500, 7.300, 1.500), log(141, 111.500, 9.200, 3.600), log(161.500, 102.500, 7.800, 1.500), log(178.500, 95.500, 4.200), log(181.500, 112, 9.200, 2.400), log(160.500, 119, 5.700), log(133, 134.500, 8, 2.200), log(150, 130.500, 5, 1), log(170, 134, 9.200, 3),
        k.p('M109 127H119V138L114 139L112 148H109ZM119 142L128 143L126 149H121ZM145 143Q150 138 157 143V145H145ZM185 127Q190 124 192 128V134Q187 135 185 131ZM184 140Q190 137 191 142V147Q186 148 184 144ZM182 152L188 151L187 160L183 158ZM178 158H181V166H178ZM182 166L188 164L186 170ZM184 173L191 171V174L185 176ZM187 178L192 176V184L187 182ZM178 180H181V187H178ZM116 151H118V156H116ZM109 163H111V168H109ZM117 161H119V168H116Z', k.struck)),
      k.layer('Truck', k.p('M101 189H124V171Q125 151 124 147Q150 142 176 147L177 189H194V227H190V243H164V233H128V243H101Z', k.metal, k.metal, 3),
        k.p('M125 152Q150 146 174 152Q176 158 174 164Q150 160 126 164Q123 158 125 152Z', WHITE), blue('M129.500 172Q131 166 149 165.500Q167 166 168.500 172L163 170.500L156 172L149 170.500L142 172L136 170.500Z'), grille,
        blue('M110 172H117V175H110ZM109 179H118V186.500H109ZM105 190H123L121 211H103V204ZM172 190H190V211H171ZM102 214H190V222L172 229H122L102 222ZM106 227L121 233V240H104ZM187 227L171 233L168 240H187Z'),
        k.p(k.rect(11, 7.500, 3, 106, 195) + k.rect(11, 7.500, 3, 177, 195) + k.rect(15, 2.200, 1, 105, 206) + k.rect(15, 2.200, 1, 174, 206) + k.rect(9, 4, 2, 112, 217.500) + k.rect(8, 4, 2, 173, 217.500), WHITE)),
      k.layer('Rim', k.p(CUT, 'none', k.metal, 7))
    ]
  }
}

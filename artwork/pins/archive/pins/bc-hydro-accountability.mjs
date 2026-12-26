import { gamesMarks } from './bc-hydro-sprouting-bulb.mjs'

const ICE = '#f0eee6'
const SKY = '#06789f'
const GREEN = '#128436'
const BLACK = '#1b1416'
const SKIN = '#e9a884'
const HYDRO = 'public/identity-collected/northern-bc-travel-guides/bc-hydro-for-generations-2012.svg'
const ID = 'bc-hydro-accountability'
// The pale seams of the racing suits.
const SEAMS = 'M130 153Q142 163 138 178Q135 191 124 207L106 238M136 146Q138 163 144 173Q151 180 162 180.500H186M141 173Q155 172 162 167L167 163M129 210Q148 200 160 182L154 212M130 210L153 205M104 208L99 235M72 240L100 231M190 155Q200 155 212 149M194 158Q212 163 232 160M219 164L212 187M192 189L213 184M238 143Q243 150 252 149.500H272'

export default {
  id: ID,
  title: 'BC Hydro Accountability',
  place: 'British Columbia',
  topic: 'public',
  listings: ['175162260428'],
  kind: 'enamel', enamel: 'printed', metal: 'silver',
  size: [300, 300], mm: 25, sizeFrom: 'usual', ground: SKY, when: '2010',
  blurb: 'Three speed skaters in BC Hydro green, leaning into the same turn.',
  about: ['BC Hydro gave its values their own pins for the Vancouver 2010 Winter Games. For accountability it chose a team of speed skaters, each one counting on the others.', 'The three move as one, arm for arm and stride for stride, across a curve of white ice.'],
  details: [
    { part: 'Skaters', label: 'The skaters', words: 'Three racers in green suits and white helmets tuck in close behind one another, one arm each flung up behind at the same angle.' },
    { part: 'Accountability', label: 'Accountability', words: 'The value is named in plain dark capitals on the ice.' },
    { part: 'Marks', label: 'BC Hydro and the Games', words: 'The Vancouver 2010 marks and BC Hydro’s name share the sky, divided by a thin line.' }
  ],
  uses: [HYDRO], links: [],
  backing: {}, backSeen: false,
  cut: 'M52 0Q150 -1 248 0Q300 0 300 52Q301 150 300 248Q300 300 248 300Q150 301 52 300Q0 300 0 248Q-1 150 0 52Q0 0 52 0Z',
  draw(k) {
    const cut = this.cut
    return [
      k.layer('Ground', k.p(cut, SKY)),
      k.layer('Ice', k.p('M-5 259Q50 226 113 195Q205 158 305 153V305H-5Z', ICE)),
      k.layer('Skaters', ['white', 'green'].map((name) => k.p(k.traced(ID, name), name === 'white' ? ICE : GREEN)),
        k.l(SEAMS, ICE, 1.300),
        k.p('M167 156Q176 151 186 155Q187 163 183 168Q176 172 170 167Q166 162 167 156ZM212 139Q220 135 230 138Q231 145 227 150Q220 154 215 149Q212 145 212 139ZM258 133Q264 130 272 133Q272 139 268 142Q262 143 259 139Z', SKIN),
        k.p(k.traced(ID, 'black'), BLACK)),
      k.layer('Accountability', k.text('ACCOUNTABILITY', { x: 149, y: 284, h: 15, w: 201, font: 'libre-franklin-500', fill: BLACK })),
      k.layer('Marks',
        gamesMarks(k, { stones: [21, 34, 0.840], rings: [27, 81.500, 0.840], slopes: [86, 22, 1.040], sweeps: [94, 80, 1] }),
        k.p(k.rect(1.600, 81, 0, 146, 10), ICE), k.reuse(HYDRO, { crop: [22.579, 40.925, 78.019, 14.2], x: 161, y: 21, w: 111, h: 21, all: ICE })),
      k.layer('Rim', k.p(cut, 'none', k.metal, 10))
    ]
  }
}

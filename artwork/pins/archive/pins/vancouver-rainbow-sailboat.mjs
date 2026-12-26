const NAVY = '#1f3f78'
const YELLOW = '#f3da2b'
const ORANGE = '#cb6a3f'
const PINK = '#d48b98'
const MAUVE = '#94817c'
const GREEN = '#3d9164'
const CREAM = '#f8efcf'

export default {
  id: 'vancouver-rainbow-sailboat',
  title: 'Vancouver rainbow sailboat', place: 'Vancouver',
  topic: 'towns',
  listings: ['147667126920'],
  kind: 'enamel', enamel: 'hard', metal: 'gold',
  size: [300, 252], mm: 25, sizeFrom: 'usual', ground: NAVY,
  blurb: 'A yellow sloop runs before a five-band rainbow.',
  about: ['The rainbow and the sail share one outline here. The arch rises on the left, meets the top of the mast, and the edge of the sail brings it back down to the sea.', 'Five bands, in yellow, orange, pink, mauve and green, land right on top of the city’s name.'],
  details: [
    { part: 'Boat', label: 'The sailboat', words: 'Two cream sails on a navy mast, and a yellow hull with the waves already biting into it.' },
    { part: 'Rainbow', label: 'The rainbow', words: 'Each band is fenced in with a line of gold.' },
    { part: 'Name', label: 'Vancouver, Canada', words: 'Pen-drawn letters in cream. The first V and C hang over the edge of the pin.' }
  ],
  links: [{ label: 'Vancouver identity', to: { view: 'gallery', logos: 'collected-municipality-vancouver' } }],
  backing: {}, backSeen: false,
  cut: 'M0 161C15 91 90 1 206 0H222Q229 0 232 7L299 150Q301 157 296 161L288 169C284 174 282 179 283 180Q292 178 293 185Q292 190 287 192C276 206 270 220 268 234L266 249Q265 252 261 252H14Q11 252 11 249V208Q10 205 6 205Q2 205 2 201L0 172Z',
  draw(k) {
    const M = k.metal
    const arcs = [['M2 161C17 91 90 4 206 2', YELLOW], ['M24 184C30 104 90 28 210 26', ORANGE], ['M41 184C46 122 100 50 200 45', PINK], ['M59 184C65 136 112 76 186 64', MAUVE], ['M76 184C82 144 118 98 172 83', GREEN], ['M92 184C98 150 125 118 164 101', NAVY]]
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Rainbow', arcs.map(([d, fill]) => k.p(d + 'L216 160V190H20Z', fill)), arcs.slice(1).map(([d]) => k.l(d, M, 3))),
      k.layer('Sea', k.p('M92 179L134 142L206 26L211 4L228 4L300 152V170L262 190V252H8V205L0 179Z', NAVY)),
      k.layer('Boat',
        k.p('M209 25L200 146L134.500 142Z', CREAM, M, 3.4), k.p('M231 12L296 151L222 147L230 20Z', CREAM, M, 3.4), k.l('M210 6L200 148M219 6L211 148M230 6L222 148', M, 3),
        k.p('M127 149L299 158L263 187C266 179 258 177 246 180C236 182 228 189 217 189C222 184 224 178 215 177.500C204 178 195 185 187 188Z', YELLOW, M, 3.4), k.l('M126 148.500L300 157.500', M, 5),
        k.p('M260 189C271 187 281 180 293 182Q292 190 286 190C278 188 270 191 260 189Z', M)),
      k.layer('Rim', k.p(this.cut, 'none', M, 7)),
      k.layer('Name', k.p(k.traced('vancouver-rainbow-sailboat', 'words'), M, M, 8), k.p(k.traced('vancouver-rainbow-sailboat', 'words'), CREAM))
    ]
  }
}

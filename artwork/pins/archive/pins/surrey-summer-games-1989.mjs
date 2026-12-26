const NAVY = '#25303c'
const TAN = '#bdb17a'
const FLAG = '#33425a'
const RED = '#9c2a35'
const FLAME = '#d18d1e'

/**
 * The colour torch the BC Games wore from 1989, from 62 to 238 across and 68 to 226 down. Without
 * `handle` it is the flag, cup and flame alone; `square` drops the near fold of the flag straight down.
 */
export function flagTorch(k, { navy = FLAG, red = RED, flame = FLAME, line = k.metal, width = 3, handle = true, square = false }) {
  const at = (d, fill) => k.p(d, fill, line, width)
  return {
    flag: (square
      ? at('M78 88C92 86 106 90 116 107L113 108L109 121V148C98 150 88 156 78 164Z', navy) + at('M78 87C94 84 112 90 116 107C104 100 92 97 78 99Z', red) + at('M78 119C88 112 98 109 113 109L110 122C98 122 88 127 78 134Z', red) + k.l('M78 149C88 142 98 138 109 136', line, width)
      : at('M78 88C92 86 106 90 116 107L113 108L109 121L108 148C92 150 76 158 62 173Z', navy) + at('M78 87C94 84 112 90 116 107C104 100 92 97 77 98Z', red) + at('M75 119C86 111 98 109 113 109L110 122C96 122 84 126 71 135Z', red) + k.l('M68 151C80 142 94 136 109 135', line, width))
      + at('M80 86C88 79 100 76 113 74C121 77 119 84 121 90L130 87L128 98L117 106C114 96 104 86 80 86Z', navy)
      + at('M132 85C140 78 146 76 152 73L149 91L129 99Z', red) + at('M152 73C158 65 164 68 163 76C163 84 165 84 171 82C179 80 186 74 197 69C200 76 196 80 195 87L149 91Z', navy) + at('M175 85L193 73L186 87Z', red)
      + at('M149 132C150 122 157 114 170 113L187 118L185 144C172 146 162 152 151 156L147 151Z', navy) + at('M151 127C154 118 162 113 180 115C170 118 160 121 151 127Z', red) + k.l('M149 142C162 136 174 130 186 130', line, width),
    torch: (handle ? at('M111 149H143L112 226Z', red) + k.l('M125 160H138M122 173H132M117 185H127M115 198H122M113 211H117', line, width * 0.9) : '') + at('M109 134H149L147 149H108Z', red),
    flame: at('M109 133C110 118 112 110 120 104C134 90 152 86 172 85C194 86 212 84 226 74C228 86 214 94 200 104C214 104 230 98 238 88C240 106 222 122 204 122C190 120 186 114 170 113C156 114 151 122 149 133Z', flame)
  }
}

export default {
  id: 'surrey-summer-games-1989',
  title: 'BC Summer Games, Surrey 1989',
  place: 'Surrey',
  topic: 'games',
  listings: ['296872246720'],
  kind: 'enamel', enamel: 'soft', metal: 'gold',
  size: [300, 300], mm: 25, sizeFrom: 'ruler', ground: NAVY, when: '1989',
  blurb: 'A striped flag unrolls from a torch, for the summer Surrey hosted.',
  about: [
    'Surrey was home to the BC Summer Games in 1989, and this neat round pin carries the Games torch in full colour. The flame blows back over a flag of red and blue ribbons.',
    'The letters around the edge are thin and rounded, like the numerals on an old dashboard.'
  ],
  details: [
    { part: 'Flag', label: 'The flag', words: 'Bent stripes of red and slate blue show the flag folding in the wind.' },
    { part: 'Torch', label: 'The torch', words: 'A red cup and a long pointed handle, with five short grip lines.' },
    { part: 'Flame', label: 'The flame', words: 'One sweep of amber splits into two tips and just touches the ring.' },
    { part: 'Lettering', label: 'Surrey', words: 'The host city sits between two dots at the foot.' }
  ],
  links: [
    { label: 'BC Games identity', to: { view: 'gallery', logos: 'collected-bc-games-society' } },
    { label: 'Surrey identity', to: { view: 'gallery', logos: 'collected-municipality-surrey' } }
  ],
  backing: { pattern: 'dotted' }, backSeen: true,
  cut: 'M150 0A150 150 0 1 0 150 300A150 150 0 1 0 150 0Z',
  draw(k) {
    const g = k.metal
    const mark = flagTorch(k, {})
    const word = { cx: 150, cy: 150, font: 'varela-round-400', fill: g, stroke: g, strokeWidth: 0.6 }
    return [
      k.layer('Ground', k.p(this.cut, NAVY)),
      k.layer('Disc', k.c(145, 142, 94, TAN, g, 4)),
      k.layer('Flag', mark.flag), k.layer('Torch', mark.torch), k.layer('Flame', mark.flame),
      k.layer('Year', k.text('1989', { x: 180, y: 192, h: 20, w: 64, font: 'varela-round-400', fill: g, stroke: g, strokeWidth: 1.4 })),
      k.layer('Lettering',
        k.arcText('BC', { ...word, r: 113, h: 23, span: 20, at: -72 }), k.arcText('SUMMER', { ...word, r: 112, h: 23, span: 72, at: -14 }), k.arcText('GAMES', { ...word, r: 112, h: 23, span: 55, at: 57 }),
        k.arcText('SURREY', { ...word, r: 134, h: 24, span: 78, at: 180, inside: true }), k.c(62, 238, 3.800, g), k.c(238, 238, 3.800, g)),
      k.layer('Rim', k.p(this.cut, 'none', g, 8))
    ]
  }
}
